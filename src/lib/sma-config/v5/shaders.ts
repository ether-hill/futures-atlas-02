// SMA Config V3 shaders: V1's (../engine/shaders.ts) with a STAGE. The
// deposit pass and the fullscreen vertex shader are reused unchanged; the three
// passes that need to know where the world ends are forked here.
//
// uShape: 0 = rectangle (the whole frame), 1 = circle (a dish inscribed in it)
// uEdge:  0 = wrap  (V1's torus: leave the right edge, come back on the left; rectangle only)
//         1 = walls (agents bounce off the edge, and the edge holds scent, so
//             trails run along it the way a slime mould follows a dish wall)
//         2 = open  (no edge at all: agents that walk off are gone, and beyond
//             the edge there is nothing to sense)
// A lost agent is parked far off the stage (LOST) and never moves or deposits again.
//
// V5 adds, all off by default (and then the passes do exactly what V4's do):
// uShape 2 = SPHERE: the trail is an equirectangular map (x = longitude,
//   y = latitude, south at the bottom), agents walk great circles, and the
//   display ray-traces a globe;
// LIFE: an agent's energy rides in the fraction of its species slot
//   (w = species + energy, energy 0..0.999). It feeds on its own species'
//   trail where it stands, pays a cost each step, divides into an empty slot
//   when full, and dies (is parked at LOST) when empty;
// MEMBRANE: starving agents lay a second chemical in the trail's alpha; it
//   decays slowly and agents cannot walk up into a thick patch of it.
export { FULLSCREEN_VERT } from "../engine/shaders";

const SPECIES_MASK = /* glsl */ `
vec3 speciesMask(float s) {
  return s < 0.5 ? vec3(1.0, 0.0, 0.0)
       : s < 1.5 ? vec3(0.0, 1.0, 0.0)
                 : vec3(0.0, 0.0, 1.0);
}`;

// true when p (px) is on the stage
const INSIDE = /* glsl */ `
const float PI = 3.14159265;
const float LOST = -100000.0;
float rimR() { return min(uRes.x, uRes.y) * 0.5 - 1.0; }
bool inside(vec2 p) {
  if (uShape == 2) return true; // a sphere has no edge
  if (uShape == 1) return distance(p, uRes * 0.5) <= rimR();
  return p.x >= 0.0 && p.y >= 0.0 && p.x < uRes.x && p.y < uRes.y;
}
// the nearest point on the stage: what a wall "smells like" from outside
vec2 toEdge(vec2 p) {
  if (uShape == 1) { vec2 c = uRes * 0.5; vec2 d = p - c; float l = length(d); return l > rimR() ? c + d / max(l, 1e-4) * rimR() : p; }
  return clamp(p, vec2(0.5), uRes - 0.5);
}`;

const SPH = /* glsl */ `
// ---- the sphere: px on the map <-> points and headings on the unit sphere
vec3 sphAt(vec2 px) {
  float lon = px.x / uRes.x * 2.0 * PI, lat = clamp((px.y / uRes.y - 0.5) * PI, -1.5707, 1.5707);
  return vec3(cos(lat) * cos(lon), cos(lat) * sin(lon), sin(lat));
}
vec2 sphPx(vec3 q) {
  float lon = atan(q.y, q.x); if (lon < 0.0) lon += 2.0 * PI;
  float lat = asin(clamp(q.z, -1.0, 1.0));
  return vec2(lon / (2.0 * PI) * uRes.x, (lat / PI + 0.5) * uRes.y);
}
void sphFrame(vec3 q, out vec3 e, out vec3 n) {
  e = normalize(vec3(-q.y, q.x, 0.0) + vec3(1e-6, 0.0, 0.0)); // east (any direction at a pole)
  n = cross(q, e);                                          // north
}
// the trail at a map position (wraps in longitude, clamps at the poles)
vec4 sphTex(vec2 px) { return texture(uTrail, vec2(px.x / uRes.x, clamp(px.y / uRes.y, 0.5 / uRes.y, 1.0 - 0.5 / uRes.y))); }
`;

export const UPDATE_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uAgents;
uniform sampler2D uTrail;
uniform vec2  uRes;
uniform int   uEdge;
uniform int   uShape;
uniform float uSensorAngle;
uniform float uSensorDist;
uniform float uTurnSpeed;
uniform float uStepSize;
uniform float uFrame;
uniform float uAvoid;
uniform vec2  uMouse;
uniform float uMouseStr;
uniform float uMouseRad;
uniform float uDive;   // V4 dive: positions scale out from the centre by this each step (1 = off)
uniform int   uLife;      // 1: energy, feeding, division, death
uniform float uFeed;      // energy gained per unit of own trail, per step
uniform float uCost;      // energy spent per step
uniform float uSplit;     // divide at this energy
uniform int   uPairMask;  // this step's pairing: slot i is partnered with slot i ^ mask
uniform float uAgentTexW;
uniform int   uMem;       // 1: the membrane walls agents in
uniform float uMemWall;   // membrane this thick stops an agent
out vec4 outState;
${SPECIES_MASK}
${INSIDE}
${SPH}
float senseAt(vec2 pos, vec3 mask) {
  vec3 t;
  if (uShape == 2) t = sphTex(pos).rgb;                                     // sphere: pos is already on the map
  else if (uEdge == 0 && uShape == 0) t = texture(uTrail, fract(pos / uRes)).rgb; // seamless torus
  else if (inside(pos)) t = texture(uTrail, pos / uRes).rgb;
  else if (uEdge == 2) return 0.0;                                         // open: nothing out there
  else t = texture(uTrail, toEdge(pos) / uRes).rgb;                        // walls: the scent at the wall
  float s = dot(t, mask) - uAvoid * dot(t, 1.0 - mask);
  if (uMouseStr > 0.0) {
    float d = distance(pos, uMouse);
    s += exp(-(d * d) / (2.0 * uMouseRad * uMouseRad)) * uMouseStr * 3.0;
  }
  return s;
}
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
// where a sensor at heading a sits: straight out on the plane, along a great circle on the sphere
vec2 sensePos(vec2 pos, float a) {
  if (uShape != 2) return pos + vec2(cos(a), sin(a)) * uSensorDist;
  vec3 p = sphAt(pos), e, n; sphFrame(p, e, n);
  float th = uSensorDist / (uRes.x / (2.0 * PI));
  return sphPx(p * cos(th) + (cos(a) * e + sin(a) * n) * sin(th));
}
void main() {
  ivec2 coord = ivec2(gl_FragCoord.xy);
  vec4 s = texelFetch(uAgents, coord, 0);
  float spc = floor(s.w), energy = fract(s.w);
  bool dead = s.x <= LOST * 0.5;
  if (uLife == 1) {
    // division: this step every slot has one partner (i ^ mask, which has it back).
    // A full living agent and an empty slot paired together become two halves.
    int W = int(uAgentTexW);
    int idx = (coord.y * W + coord.x) ^ uPairMask;
    vec4 q = texelFetch(uAgents, ivec2(idx % W, idx / W), 0);
    bool qDead = q.x <= LOST * 0.5;
    if (dead) {
      if (!qDead && fract(q.w) >= uSplit) {
        // born: beside the parent, facing away from it, with half its energy
        outState = vec4(q.xy, q.z + PI + (hash(vec2(coord) + uFrame) - 0.5), floor(q.w) + fract(q.w) * 0.5);
      } else outState = s;
      return;
    }
    if (qDead && energy >= uSplit) energy *= 0.5; // the parent keeps the other half
  } else if (dead) { outState = s; return; } // walked off an open edge earlier
  vec2 pos = s.xy;
  float angle = s.z;
  float sp = spc;
  vec3 mask = speciesMask(sp);

  float f = senseAt(sensePos(pos, angle), mask);
  float l = senseAt(sensePos(pos, angle + uSensorAngle), mask);
  float r = senseAt(sensePos(pos, angle - uSensorAngle), mask);

  float rnd = hash(pos + uFrame);
  if (f > l && f > r) {
  } else if (f < l && f < r) {
    angle += (rnd < 0.5 ? -1.0 : 1.0) * uTurnSpeed;
  } else if (r > l) {
    angle -= uTurnSpeed;
  } else if (l > r) {
    angle += uTurnSpeed;
  }

  vec2 dir = vec2(cos(angle), sin(angle));
  vec2 npos = pos + dir * uStepSize;
  if (uShape == 2) {
    // a great-circle step; the heading is carried along and re-read in the new place's frame
    vec3 p = sphAt(pos), e, n; sphFrame(p, e, n);
    vec3 d = cos(angle) * e + sin(angle) * n;
    float th = uStepSize / (uRes.x / (2.0 * PI));
    vec3 p2 = normalize(p * cos(th) + d * sin(th));
    vec3 d2 = d * cos(th) - p * sin(th);
    vec3 e2, n2; sphFrame(p2, e2, n2);
    npos = sphPx(p2);
    angle = atan(dot(d2, n2), dot(d2, e2));
  } else if (uEdge == 0 && uShape == 0) {
    npos = mod(npos, uRes);
  } else if (!inside(npos) && uEdge == 2) {
    npos = vec2(LOST);  // open: off the stage for good
  } else if (!inside(npos)) {
    // bounce: mirror the heading off the edge, with a little scatter so agents
    // do not lock into a perfect billiard path, and stay where they were
    vec2 n;
    if (uShape == 1) n = normalize(pos - uRes * 0.5);
    else n = vec2(npos.x < 0.0 ? 1.0 : (npos.x >= uRes.x ? -1.0 : 0.0), npos.y < 0.0 ? 1.0 : (npos.y >= uRes.y ? -1.0 : 0.0));
    if (dot(n, n) > 0.0) {
      n = normalize(n);
      if (uShape == 1) n = -n; // the rim's inward normal
      vec2 d = reflect(dir, n);
      angle = atan(d.y, d.x) + (hash(pos.yx + uFrame) - 0.5) * 0.6;
    } else {
      angle += 3.14159265;
    }
    npos = pos;
  }
  if (uMem == 1 && npos.x > LOST * 0.5) {
    // the membrane: no walking up into a thick patch of it (out of one is allowed)
    float mHere = uShape == 2 ? sphTex(pos).a : texture(uTrail, pos / uRes).a;
    float mNext = uShape == 2 ? sphTex(npos).a : texture(uTrail, npos / uRes).a;
    if (mNext > uMemWall && mNext > mHere) { npos = pos; angle += PI + (hash(pos + uFrame * 1.7) - 0.5) * 1.2; }
  }
  if (uLife == 1 && npos.x > LOST * 0.5) {
    // metabolism: feed on your own species' trail where you stand, pay the cost of living
    vec3 t = uShape == 2 ? sphTex(npos).rgb : texture(uTrail, npos / uRes).rgb;
    energy += uFeed * min(dot(t, mask), 4.0) - uCost;
    if (energy <= 0.0) { outState = vec4(LOST, LOST, angle, sp); return; } // starved
    energy = min(energy, 0.999);
  }
  if (uDive > 1.0 && uShape != 2) {
    // the dive: the world grows about its centre, the agents with it; whoever is
    // pushed off the stage comes back in at a random point, so the colony stays as dense
    vec2 cen = uRes * 0.5;
    if (npos.x > LOST * 0.5) npos = cen + (npos - cen) * uDive;
    if (npos.x <= LOST * 0.5 || !inside(npos)) {
      float h1 = hash(vec2(coord) * 0.7311 + uFrame), h2 = hash(vec2(coord).yx * 1.917 + uFrame * 1.3);
      if (uShape == 1) { float a = h2 * 6.2831853; npos = cen + vec2(cos(a), sin(a)) * sqrt(h1) * (rimR() - 1.0); }
      else npos = vec2(h1, h2) * (uRes - 1.0);
      angle = hash(vec2(coord) * 0.31 + uFrame * 0.7) * 6.2831853;
    }
  }
  outState = vec4(npos, angle, sp + (uLife == 1 ? energy : fract(s.w)));
}`;

// Diffuse + decay. Wrap blurs across the seam; walls and circle clamp at the edge.
export const DECAY_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uTrail;
uniform vec2  uRes;
uniform int   uEdge;
uniform int   uShape;
uniform float uDecay;
uniform float uDiffuse;
uniform float uDive;   // V4 dive: the trail is read magnified by this about the centre (1 = off)
const float PI = 3.14159265;
uniform float uMemDecay;   // the membrane (alpha): its own decay and spread
uniform float uMemDiffuse;
out vec4 outColor;
vec4 finish(vec4 orig, vec4 blur) {
  return vec4(mix(orig.rgb, blur.rgb, uDiffuse) * uDecay, mix(orig.a, blur.a, uMemDiffuse) * uMemDecay);
}
void main() {
  if (uShape == 2) {
    // the sphere: wrap in longitude, clamp at the poles; sideways neighbours are
    // stretched by 1/cos(latitude) so the blur is the same size everywhere on the globe
    vec2 px = gl_FragCoord.xy;
    float lat = (px.y / uRes.y - 0.5) * PI;
    float sx = 1.0 / max(cos(lat), 0.02);
    vec4 sum = vec4(0.0);
    for (int dy = -1; dy <= 1; dy++)
      for (int dx = -1; dx <= 1; dx++) {
        vec2 q = px + vec2(float(dx) * min(sx, uRes.x * 0.25), float(dy));
        q.y = clamp(q.y, 0.5, uRes.y - 0.5);
        sum += texture(uTrail, q / uRes);
      }
    outColor = finish(texture(uTrail, px / uRes), sum / 9.0);
    return;
  }
  if (uDive > 1.0) {
    // the same blur + decay, read from the slightly smaller region this pixel grew out of
    // (bilinear: the agents redraw the fine detail faster than the resampling softens it)
    vec2 cen = uRes * 0.5;
    vec2 src = cen + (gl_FragCoord.xy - cen) / uDive;
    vec4 sum = vec4(0.0);
    for (int dy = -1; dy <= 1; dy++)
      for (int dx = -1; dx <= 1; dx++)
        sum += texture(uTrail, (src + vec2(dx, dy)) / uRes);
    outColor = finish(texture(uTrail, src / uRes), sum / 9.0);
    return;
  }
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec2 sz = ivec2(uRes);
  vec4 sum = vec4(0.0);
  for (int dy = -1; dy <= 1; dy++) {
    for (int dx = -1; dx <= 1; dx++) {
      ivec2 q = c + ivec2(dx, dy);
      q = (uEdge == 0 && uShape == 0) ? (q + sz) % sz : clamp(q, ivec2(0), sz - 1);
      sum += texelFetch(uTrail, q, 0);
    }
  }
  outColor = finish(texelFetch(uTrail, c, 0), sum / 9.0);
}`;

// Display, plus the circle's surround: outside the dish is a flat colour, with
// a one-pixel antialiased rim so the edge does not stair-step.
export const DISPLAY_FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTrail;
uniform vec2  uRes;
uniform int   uShape;
uniform int   uMode;
uniform vec3  uBg, uLo, uHi;
uniform vec3  uColR, uColG, uColB;
uniform vec3  uSurround;
uniform float uIntensity, uGamma;
uniform vec3  uMemCol;     // the membrane's colour (alpha channel), shown when uMemShow > 0
uniform float uMemShow;
uniform mat3  uGlobe;      // sphere: view -> globe rotation (spin, tilt)
uniform float uShade;      // sphere: how much the globe is lit from one side
out vec4 frag;
void main() {
  vec2 uv = vUv;
  float globeK = 1.0, light = 1.0;
  if (uShape == 2) {
    // ray-trace a globe filling the (square) viewport, and read the map where the ray lands
    vec2 q = (vUv * 2.0 - 1.0) / 0.94;
    float r2 = dot(q, q);
    float pxr = 2.0 / (0.94 * min(uRes.x * 0.5, uRes.y));   // one screen pixel, in globe radii
    globeK = clamp((1.0 - sqrt(r2)) / pxr + 0.5, 0.0, 1.0); // antialiased limb
    if (r2 >= 1.0) { frag = vec4(uSurround, 1.0); return; }
    vec3 nv = vec3(q, sqrt(1.0 - r2));                      // view space: +z towards you
    vec3 w = uGlobe * vec3(nv.z, nv.x, nv.y);               // globe space: lon 0 faces you at rest
    float lon = atan(w.y, w.x); if (lon < 0.0) lon += 6.2831853;
    uv = vec2(lon / 6.2831853, asin(clamp(w.z, -1.0, 1.0)) / 3.14159265 + 0.5);
    light = mix(1.0, 0.25 + 0.75 * max(0.0, dot(nv, normalize(vec3(-0.45, 0.5, 0.75)))), uShade);
  }
  vec4 T = texture(uTrail, uv);
  vec3 t = T.rgb * uIntensity;
  vec3 col;
  if (uMode == 0) {
    float v = pow(clamp(t.r, 0.0, 1.0), uGamma);
    col = mix(uBg, uLo, smoothstep(0.0, 0.5, v));
    col = mix(col, uHi, smoothstep(0.5, 1.0, v));
  } else {
    t = pow(clamp(t, 0.0, 1.0), vec3(uGamma));
    col = uBg + t.r * uColR + t.g * uColG + t.b * uColB;
  }
  if (uMemShow > 0.0) col = mix(col, uMemCol, clamp(T.a * uMemShow, 0.0, 1.0));
  if (uShape == 2) { frag = vec4(mix(uSurround, col * light, globeK), 1.0); return; }
  if (uShape == 1) {
    vec2 p = vUv * uRes;
    float rad = min(uRes.x, uRes.y) * 0.5 - 1.0;
    float k = clamp(rad - distance(p, uRes * 0.5) + 0.5, 0.0, 1.0);
    col = mix(uSurround, col, k);
  }
  frag = vec4(col, 1.0);
}`;


// Deposit: V1's, plus the sphere's area correction (a map texel near a pole is a
// sliver of the globe, so the same deposit there is denser) and the membrane
// (alpha), laid by agents in proportion to how starved they are.
export const DEPOSIT_VERT = /* glsl */ `#version 300 es
uniform sampler2D uAgents;
uniform float uAgentTexW;
uniform vec2  uRes;
uniform int   uShape;
uniform int   uLife;
uniform float uSplit;
uniform float uMemDep;
flat out vec3 vMask;
flat out float vK;
flat out float vMem;
${SPECIES_MASK}
void main() {
  int id = gl_VertexID;
  int w = int(uAgentTexW);
  ivec2 coord = ivec2(id % w, id / w);
  vec4 st = texelFetch(uAgents, coord, 0);
  vMask = speciesMask(floor(st.w));
  vK = uShape == 2 ? 1.0 / max(cos((st.y / uRes.y - 0.5) * 3.14159265), 0.05) : 1.0;
  vMem = uLife == 1 ? uMemDep * clamp(1.0 - fract(st.w) / max(uSplit * 0.5, 0.01), 0.0, 1.0) : 0.0;
  vec2 clip = (st.xy / uRes) * 2.0 - 1.0;
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = 1.0;
}`;

export const DEPOSIT_FRAG = /* glsl */ `#version 300 es
precision highp float;
flat in vec3 vMask;
flat in float vK;
flat in float vMem;
uniform float uDeposit;
out vec4 outColor;
void main() { outColor = vec4(vMask * uDeposit * vK, vMem * vK); }`;
