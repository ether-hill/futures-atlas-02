// Physarium shaders (GLSL ES 3.00, WebGL2).
//
// State:
//   agents  RGBA32F, one texel per agent: x, y (stage px, y up), heading, species
//   trail   RGBA16F at stage size: R, G, B = the three species' trails,
//           A = FOOD (1 = untouched agar, eaten by trail, grows back)
//
// Per step: UPDATE (sense, steer, move) → DEPOSIT (points, additive) → FIELD
// (diffuse, decay with flux adaptation, food eaten and regrown).
// Per frame: COMPOSE (the look, at stage size, into a float image whose alpha
// is the depth-of-field blur radius) → mipmaps → FINAL (depth of field, bloom,
// tone, grain, vignette) to the canvas or the motion camera's view.
//
// The stage (shape, edges, padding), seed, dive and pulse are SMA Config V7's,
// carried over so presets and exports behave the same way. Ideas from Enes
// Altun's cuneus physarum shader (food, sources, flux adaptation, species
// affinities, wet relief, thin-film colour, depth of field) are reimplemented
// here; no code is shared with it.
export { FULLSCREEN_VERT } from "../sma-config/engine/shaders";

const STAGE = /* glsl */ `
const float LOST = -100000.0;
float rimR() { return min(uRes.x, uRes.y) * 0.5 - 1.0; }
bool inside(vec2 p) {
  if (uShape == 1) return distance(p, uRes * 0.5) <= rimR();
  return p.x >= 0.0 && p.y >= 0.0 && p.x < uRes.x && p.y < uRes.y;
}
vec2 toEdge(vec2 p) {
  if (uShape == 1) { vec2 c = uRes * 0.5; vec2 d = p - c; float l = length(d); return l > rimR() ? c + d / max(l, 1e-4) * rimR() : p; }
  return clamp(p, vec2(0.5), uRes - 0.5);
}
bool wraps() { return uEdge == 0 && uShape == 0; }
// the shortest offset from a to b (across the seam on a torus)
vec2 delta(vec2 a, vec2 b) { vec2 d = b - a; if (wraps()) d -= uRes * floor(d / uRes + 0.5); return d; }`;

// food sources: xy = position (px), z = strength (0..1, fading in and out), w unused
const SOURCES = /* glsl */ `
uniform vec4  uSrc[8];
uniform int   uSrcN;
uniform float uSrcR;
float sources(vec2 p) {
  float a = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= uSrcN) break;
    vec2 d = delta(uSrc[i].xy, p);
    a += uSrc[i].z * exp(-dot(d, d) / (uSrcR * uSrcR));
  }
  return a;
}`;

// overflow-safe tanh (the built-in returns NaN for large arguments on some drivers)
const TANH = /* glsl */ `
float th(float x) { x = clamp(x, -9.0, 9.0); float e = exp(2.0 * x); return (e - 1.0) / (e + 1.0); }
vec3 th(vec3 x) { return vec3(th(x.x), th(x.y), th(x.z)); }`;

export const UPDATE_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uAgents;
uniform sampler2D uTrail;
uniform vec2  uRes;
uniform int   uEdge;
uniform int   uShape;
uniform float uSensorAngle, uSensorDist, uTurnSpeed, uStepSize, uJitter;
uniform float uFrame;
uniform vec4  uSpec[3];   // per species: angle ×, distance ×, turn ×, step ×
uniform vec4  uSpec2[3];  // per species: deposit ×, extra jitter, self-pull ×, -
uniform vec4  uRule[27];  // behaviour map: 3 species × 3 terms × (weights, coefficients, outputs)
uniform float uBehaviour;
uniform float uSelfPull;
uniform vec3  uAff[3];    // per species: how much each OTHER channel attracts (own channel 0)
uniform float uFoodPull;
uniform float uSrcPull;
uniform vec2  uMouse;
uniform float uMouseStr, uMouseRad;
uniform float uDive;
uniform sampler2D uHeight; // terrain: h, dh/du, dh/dv (a flat 1×1 when off)
uniform float uGravity;    // pull downhill (negative: uphill), 0 = off
uniform vec2  uSlopeK;     // gradient → rise over run in px
out vec4 outState;
${STAGE}
${SOURCES}
${TANH}
vec4 readTrail(vec2 p) {
  if (wraps()) return texture(uTrail, fract(p / uRes));
  if (inside(p)) return texture(uTrail, p / uRes);
  if (uEdge == 2) return vec4(0.0);
  return texture(uTrail, toEdge(p) / uRes);
}
// own trail, the other species (weighted by affinity), and everything else that calls
vec3 sense(vec2 p, int sp) {
  vec4 t = readTrail(p);
  float own = sp == 0 ? t.r : (sp == 1 ? t.g : t.b);
  float other = dot(t.rgb, uAff[sp]);
  float lure = t.a * uFoodPull;
  if (uSrcN > 0) lure += sources(p) * uSrcPull;
  if (uMouseStr > 0.0) { vec2 d = delta(uMouse, p); lure += exp(-dot(d, d) / (2.0 * uMouseRad * uMouseRad)) * uMouseStr * 3.0; }
  return vec3(own, other, lure);
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
vec3 mapTerms(vec4 inp, int sp) {
  vec3 r = vec3(0.0);
  for (int k = 0; k < 3; k++) {
    int o = (sp * 3 + k) * 3;
    vec4 w = uRule[o], c = uRule[o + 1], q = uRule[o + 2];
    float s = th(dot(inp, w));
    float t = th(dot(inp, w.yzwx));
    float s2 = 2.0 * s * s - 1.0, t2 = 2.0 * t * t - 1.0, s3 = s * (4.0 * s * s - 3.0);
    r += q.xyz * (c.x * s * t + c.y * s2 + c.z * s * t2 + c.w * s3 * t);
  }
  return r;
}
// forward change, turn, sideways drift; mirror-symmetric (a mirrored scene gets the mirrored answer)
vec3 behave(vec4 inp, int sp) {
  vec3 a = mapTerms(inp, sp);
  vec3 b = mapTerms(vec4(inp.x, -inp.y, inp.z, -inp.w), sp);
  return th(vec3(a.x + b.x, a.y - b.y, a.z - b.z) * 0.5);
}
void main() {
  ivec2 coord = ivec2(gl_FragCoord.xy);
  vec4 s = texelFetch(uAgents, coord, 0);
  if (s.x <= LOST * 0.5) { outState = s; return; }
  vec2 pos = s.xy;
  float angle = s.z;
  int sp = clamp(int(s.w + 0.5), 0, 2);
  vec4 m = uSpec[sp], m2 = uSpec2[sp];
  float sa = uSensorAngle * m.x, sd = uSensorDist * m.y, ts = uTurnSpeed * m.z, st = uStepSize * m.w;
  float self = uSelfPull * m2.z;

  vec3 F = sense(pos + vec2(cos(angle), sin(angle)) * sd, sp);
  vec3 L = sense(pos + vec2(cos(angle + sa), sin(angle + sa)) * sd, sp);
  vec3 R = sense(pos + vec2(cos(angle - sa), sin(angle - sa)) * sd, sp);
  float f = F.x * self + F.y + F.z, l = L.x * self + L.y + L.z, r = R.x * self + R.y + R.z;

  // classic Jones steering
  float rnd = hash(pos + uFrame);
  float dc = 0.0;
  if (f > l && f > r) {}
  else if (f < l && f < r) dc = (rnd < 0.5 ? -1.0 : 1.0) * ts;
  else if (r > l) dc = -ts;
  else if (l > r) dc = ts;

  // the species' own behaviour map
  vec3 b = vec3(0.0);
  if (uBehaviour > 0.0) {
    vec4 inp = vec4(F.x * self + F.z, (L.x - R.x) * self + (L.z - R.z), F.y, L.y - R.y) * 1.5;
    b = behave(inp, sp);
  }
  angle += mix(dc, b.y * ts * 1.5, uBehaviour);
  angle += (hash(pos.yx * 1.31 + uFrame * 0.73) - 0.5) * (uJitter + m2.y);
  angle = mod(angle, 6.28318531);
  float stepLen = st * max(0.1, 1.0 + uBehaviour * b.x * 0.75);
  // terrain gravity (SMA Config V7's): turn towards downhill by the slope and by
  // how far the heading is from downhill, then run faster down and slower up
  if (uGravity != 0.0) {
    vec2 slope = texture(uHeight, pos / uRes).gb * uSlopeK;
    float sl = length(slope);
    if (sl > 1e-5) {
      vec2 dn = -slope / sl;
      vec2 d0 = vec2(cos(angle), sin(angle));
      angle += uGravity * min(sl, 1.5) * (d0.x * dn.y - d0.y * dn.x) * 0.35;
    }
    stepLen *= clamp(1.0 - uGravity * dot(vec2(cos(angle), sin(angle)), slope) * 0.8, 0.15, 2.5);
  }
  vec2 dir = vec2(cos(angle), sin(angle));
  vec2 npos = pos + dir * stepLen + vec2(-dir.y, dir.x) * (uBehaviour * b.z * st * 0.6);

  if (wraps()) {
    npos = mod(npos, uRes);
  } else if (!inside(npos) && uEdge == 2) {
    npos = vec2(LOST);
  } else if (!inside(npos)) {
    vec2 n;
    if (uShape == 1) n = -normalize(pos - uRes * 0.5);
    else n = vec2(npos.x < 0.0 ? 1.0 : (npos.x >= uRes.x ? -1.0 : 0.0), npos.y < 0.0 ? 1.0 : (npos.y >= uRes.y ? -1.0 : 0.0));
    if (dot(n, n) > 0.0) {
      vec2 d = reflect(dir, normalize(n));
      angle = atan(d.y, d.x) + (hash(pos.yx + uFrame) - 0.5) * 0.6;
    } else angle += 3.14159265;
    npos = pos;
  }
  if (uDive > 1.0) {
    vec2 cen = uRes * 0.5;
    if (npos.x > LOST * 0.5) npos = cen + (npos - cen) * uDive;
    if (npos.x <= LOST * 0.5 || !inside(npos)) {
      float h1 = hash(vec2(coord) * 0.7311 + uFrame), h2 = hash(vec2(coord).yx * 1.917 + uFrame * 1.3);
      if (uShape == 1) { float a = h2 * 6.2831853; npos = cen + vec2(cos(a), sin(a)) * sqrt(h1) * (rimR() - 1.0); }
      else npos = vec2(h1, h2) * (uRes - 1.0);
      angle = hash(vec2(coord) * 0.31 + uFrame * 0.7) * 6.2831853;
    }
  }
  outState = vec4(npos, angle, s.w);
}`;

// One point per agent, into its species' channel. Well-fed agents (on uneaten
// agar) lay more: the vertex shader reads the food under the agent.
export const DEPOSIT_VERT = /* glsl */ `#version 300 es
uniform sampler2D uAgents;
uniform sampler2D uTrail;
uniform float uAgentTexW;
uniform vec2  uRes;
uniform vec4  uSpec2[3];
uniform float uDeposit;
uniform float uFeed;
flat out vec3 vAmt;
void main() {
  int id = gl_VertexID;
  int w = int(uAgentTexW);
  vec4 st = texelFetch(uAgents, ivec2(id % w, id / w), 0);
  int sp = clamp(int(st.w + 0.5), 0, 2);
  vec3 mask = sp == 0 ? vec3(1.0, 0.0, 0.0) : (sp == 1 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
  float food = texture(uTrail, st.xy / uRes).a;
  float fed = mix(1.0, 0.15 + 1.0 * clamp(food, 0.0, 1.0), uFeed);
  vAmt = mask * uDeposit * uSpec2[sp].x * fed;
  gl_Position = vec4((st.xy / uRes) * 2.0 - 1.0, 0.0, 1.0);
  gl_PointSize = 1.0;
}`;

export const DEPOSIT_FRAG = /* glsl */ `#version 300 es
precision highp float;
flat in vec3 vAmt;
out vec4 outColor;
void main() { outColor = vec4(vAmt, 0.0); }`;

// Diffuse + decay + food. Flux adaptation: a busy vein decays slower than
// `decay`, a faint path faster, so the network thins to its main routes.
export const FIELD_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uTrail;
uniform vec2  uRes;
uniform int   uEdge;
uniform int   uShape;
uniform float uDecay, uDiffuse, uFlux;
uniform float uEat, uRegrow;
uniform float uDive;
uniform sampler2D uHeight;
uniform float uFlow;       // terrain: the trail runs downhill, px per step at a 1:1 slope (0 = off)
uniform vec2  uSlopeK;
out vec4 outColor;
${STAGE}
${SOURCES}
void main() {
  vec4 orig;
  vec3 blur;
  if (uDive > 1.0) {
    // V4's dive: read magnified about the centre, interpolated in full precision
    vec2 cen = uRes * 0.5;
    vec2 src = cen + (gl_FragCoord.xy - cen) / uDive - 0.5;
    vec2 i0 = floor(src), f = src - i0;
    ivec2 sz = ivec2(uRes) - 1;
    vec4 o = vec4(0.0); vec3 sum = vec3(0.0);
    for (int j = -1; j <= 2; j++) {
      float wy = j == -1 ? 1.0 - f.y : (j == 2 ? f.y : 1.0);
      float oy = j == 0 ? 1.0 - f.y : (j == 1 ? f.y : 0.0);
      for (int i = -1; i <= 2; i++) {
        float wx = i == -1 ? 1.0 - f.x : (i == 2 ? f.x : 1.0);
        float ox = i == 0 ? 1.0 - f.x : (i == 1 ? f.x : 0.0);
        vec4 t = texelFetch(uTrail, clamp(ivec2(i0) + ivec2(i, j), ivec2(0), sz), 0);
        sum += wx * wy * t.rgb;
        o += ox * oy * t;
      }
    }
    orig = o; blur = sum / 9.0;
  } else {
    ivec2 c = ivec2(gl_FragCoord.xy);
    ivec2 sz = ivec2(uRes);
    vec3 sum = vec3(0.0);
    for (int dy = -1; dy <= 1; dy++) for (int dx = -1; dx <= 1; dx++) {
      ivec2 q = c + ivec2(dx, dy);
      q = wraps() ? (q + sz) % sz : clamp(q, ivec2(0), sz - 1);
      sum += texelFetch(uTrail, q, 0).rgb;
    }
    orig = texelFetch(uTrail, c, 0);
    blur = sum / 9.0;
    if (uFlow > 0.0) {
      // read the trail from uphill, so what is here moves down; the food (alpha) stays put
      vec2 pc = vec2(c) + 0.5;
      vec2 slope = clamp(texture(uHeight, pc / uRes).gb * uSlopeK, -2.0, 2.0);
      orig.rgb = texture(uTrail, (pc + slope * uFlow) / uRes).rgb;
    }
  }
  vec3 v = mix(orig.rgb, blur, uDiffuse);
  float tot = v.r + v.g + v.b;
  float dk = uDecay;
  if (uFlux > 0.0) dk = pow(uDecay, mix(1.0 + 2.5 * uFlux, max(1.0 - 0.7 * uFlux, 0.15), smoothstep(0.15, 1.4, tot)));
  v = min(v * dk, vec3(6.0));
  float fd = orig.a;
  vec2 p = gl_FragCoord.xy;
  float src = uSrcN > 0 ? sources(p) : 0.0;
  fd += uRegrow * 0.004 * (1.0 - fd) + src * 0.02;
  fd -= uEat * 0.006 * fd * min(tot, 2.5);
  outColor = vec4(v, clamp(fd, 0.0, 1.0));
}`;

// The look, at stage size. rgb = linear colour, a = depth-of-field blur radius (0..1).
export const COMPOSE_FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTrail;
uniform vec2  uRes;
uniform int   uEdge;
uniform int   uShape;
uniform int   uLook;      // 0 glow, 1 relief, 2 microscope, 3 volume, 4 classic, 5 ramp
uniform vec3  uBg, uC1, uC2, uC3, uCore, uSurround;
uniform float uIntensity, uGamma;
uniform float uRelief, uShine, uIri, uOutline, uSeams, uTrace;
uniform float uOcc, uShadow, uFuzz, uSss;
uniform float uDof, uFocusR, uFocusDepth;
uniform vec2  uFocus;
uniform sampler2D uHeight; // terrain, for the hillshade in the flat view
uniform float uShade;      // 0 = none
uniform float uHRelief;    // terrain height, share of the long edge
uniform vec3  uSun;
out vec4 frag;
${STAGE}
vec4 T(vec2 p) {
  vec2 uv = wraps() ? fract(p / uRes) : clamp(p, vec2(0.5), uRes - 0.5) / uRes;
  vec4 t = texture(uTrail, uv);
  return vec4(pow(max(t.rgb * uIntensity, 0.0), vec3(uGamma)), t.a);
}
float H(vec2 p) { vec3 t = T(p).rgb; float x = t.r + t.g + t.b; return x / (x + 1.2); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float hash2(vec2 q) { q = fract(q * vec2(0.1031, 0.1030)); q += dot(q, q.yx + 33.33); return fract((q.x + q.y) * q.x); }
float vnoise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + 1.0), f.x), f.y);
}
// fibres: noise stretched along four fixed directions, weighted by how well each
// lines up with the vein (tangent t), so the strands run along it and the field
// stays continuous where the direction turns
float fibres(vec2 p, vec2 t, float sure) {
  float acc = 0.0, wsum = 0.0;
  for (int k = 0; k < 4; k++) {
    float a = float(k) * 0.7853982;
    vec2 d = vec2(cos(a), sin(a));
    float w = mix(1.0, pow(abs(dot(d, t)), 6.0), sure) + 1e-3;
    vec2 q = vec2(dot(p, d), dot(p, vec2(-d.y, d.x)));
    acc += w * (vnoise(q * vec2(0.07, 0.8) + float(k) * 17.0) * 0.65 + vnoise(q * vec2(0.14, 1.7) + float(k) * 5.0) * 0.35);
    wsum += w;
  }
  return acc / wsum;
}
void main() {
  vec2 p = vUv * uRes;
  vec4 t4 = T(p);
  vec3 tr = t4.rgb;
  float tt = tr.r + tr.g + tr.b;
  vec3 w = tr / max(tt, 1e-4);
  vec3 alb = uC1 * w.r + uC2 * w.g + uC3 * w.b;
  float hc = tt / (tt + 1.2);
  float cover = smoothstep(0.03, 0.35, tt);
  float eaten = (1.0 - t4.a) * uTrace;
  // where two or three species overlap
  float mix3 = (tr.r * tr.g + tr.g * tr.b + tr.b * tr.r) / (tt * tt + 1e-4) * 3.0;
  float seam = smoothstep(0.25, 0.7, mix3) * cover * uSeams;
  vec3 col;

  // relief normal (fine and broad slopes blended, so thin threads still catch light)
  vec2 e1 = vec2(1.5, 0.0), e2 = vec2(4.0, 0.0);
  vec2 g = 0.5 * vec2(H(p + e1) - H(p - e1), H(p + e1.yx) - H(p - e1.yx))
         + 0.25 * vec2(H(p + e2) - H(p - e2), H(p + e2.yx) - H(p - e2.yx));
  vec3 n = normalize(vec3(-g * uRelief * 16.0, 1.0));
  vec3 l1 = normalize(vec3(0.4, 0.55, 0.75)), l2 = normalize(vec3(-0.65, -0.35, 0.7));
  vec3 vd = vec3(0.0, 0.0, 1.0);
  float diff = max(dot(n, l1), 0.0) * 0.75 + max(dot(n, l2), 0.0) * 0.35;
  float spec = (pow(max(dot(n, normalize(l1 + vd)), 0.0), mix(14.0, 200.0, uShine))
             + 0.5 * pow(max(dot(n, normalize(l2 + vd)), 0.0), mix(14.0, 200.0, uShine))) * uShine * 2.2;
  float fres = pow(1.0 - n.z, 3.0);
  // thin film: optical path from the height, fringes faded where they would alias
  float opd = 0.35 + hc * 2.4;
  vec3 film = 0.5 + 0.5 * cos(6.2831853 * 2.0 * opd / vec3(0.65, 0.53, 0.45));
  float iri = uIri * smoothstep(0.2, 0.65, hc);
  // the dark lip where the slime meets the agar
  float edge = smoothstep(0.015, 0.1, tt) * (1.0 - smoothstep(0.1, 0.32, tt));
  edge = max(edge, smoothstep(0.02, 0.09, length(g)) * (1.0 - smoothstep(0.35, 0.8, hc)));

  // ---- depth: occlusion from rings of heights around the pixel, cast shadow by
  // marching toward a low light across the height field, fibres along the veins
  float ao = 1.0, shadowF = 1.0, fib = 0.5, fibX = 0.5;
  float a1 = 0.0, a2 = 0.0;
  if (uOcc > 0.0 || uLook == 3 || uFuzz > 0.0) {
    for (int k = 0; k < 8; k++) {
      float a = float(k) * 0.7853982 + 0.39;
      vec2 d = vec2(cos(a), sin(a));
      a1 += H(p + d * 5.0); a2 += H(p + d * 14.0);
    }
    a1 /= 8.0; a2 /= 8.0;
    float occ = clamp((a1 - hc) * 2.6, 0.0, 1.0) * 0.55 + clamp((a2 - hc) * 2.0, 0.0, 1.0) * 0.45;
    ao = 1.0 - uOcc * occ;
  }
  if (uShadow > 0.0) {
    vec2 L = normalize(vec2(-0.62, 0.78)); // toward the light: up and to the left
    float Z = 42.0 * uRelief, sh = 0.0;
    for (int k = 1; k <= 8; k++) {
      float d = float(k * k) * 0.55 + float(k) * 1.4;
      float rise = (H(p + L * d) - hc) * Z - d * 0.45;
      sh = max(sh, clamp(rise / 5.0, 0.0, 1.0) * (1.0 - float(k) / 11.0));
    }
    shadowF = 1.0 - uShadow * 0.8 * sh;
  }
  if (uFuzz > 0.0) {
    float gl = length(g);
    vec2 tdir = gl > 1e-5 ? vec2(-g.y, g.x) / gl : vec2(1.0, 0.0);
    float sure = smoothstep(0.004, 0.03, gl);
    fib = fibres(p, tdir, sure);
    // hairs standing out from the vein: the same strands, turned across it
    fibX = fibres(p + 31.0, vec2(-tdir.y, tdir.x), sure);
  }

  if (uLook == 0) {
    // glow: each species adds its own light, the densest veins burn to the core colour
    vec3 f = 1.0 - exp(-tr * 1.4);
    col = uBg + uC1 * f.r + uC2 * f.g + uC3 * f.b;
    float e = 1.0 - exp(-tt);
    col += uCore * smoothstep(0.6, 1.0, e) * e * 0.8;
    col += mix(alb, vec3(1.0), 0.5) * seam * 0.45;
    col += alb * spec * cover * 0.25 * uRelief;
    col = mix(col, col * film * 1.6, iri * 0.5);
    col += mix(alb, vec3(0.6), 0.5) * eaten * 0.12 * (1.0 - cover);
    col *= 1.0 - edge * uOutline * 0.5 * (1.0 - cover * 0.5);
  } else if (uLook == 1) {
    // wet relief: lit, glossy, with a dark lip and thin-film colour on the thick veins
    vec3 base = alb * (0.3 + 0.7 * (1.0 - exp(-tt * 1.3)));
    base = mix(base, uCore * max(max(alb.r, alb.g), alb.b), smoothstep(0.55, 0.95, hc) * 0.55);
    base *= 1.0 - seam * 0.45;
    vec3 lit = base * (diff + 0.22) + base * fres * 1.5;
    lit = mix(lit, lit * film * 1.7, iri * 0.6) + film * iri * 0.06;
    lit += vec3(1.0, 0.98, 0.95) * spec * cover;
    vec3 ground = uBg + mix(alb, vec3(0.5), 0.5) * eaten * 0.1;
    col = mix(ground, lit, cover);
    col *= 1.0 - edge * uOutline * 0.85;
  } else if (uLook == 3) {
    // volume: matte and sculpted, lit from the upper left, with soft shadow,
    // occlusion, fur and light through the thin parts. A broader slope than the
    // relief look's, so a vein reads as a rounded body, not a ridge.
    vec2 e3 = vec2(9.0, 0.0);
    vec2 gb = 0.5 * vec2(H(p + e2) - H(p - e2), H(p + e2.yx) - H(p - e2.yx))
            + 0.5 * vec2(H(p + e3) - H(p - e3), H(p + e3.yx) - H(p - e3.yx));
    vec2 gv = g * 0.35 + gb * 0.65;
    vec3 nv = normalize(vec3(-gv * uRelief * 20.0 * (1.0 + (fib - 0.5) * uFuzz * 0.8), 1.0));
    vec3 key = normalize(vec3(-0.5, 0.62, 0.6));
    float wrap = 0.3;
    float dif = clamp((dot(nv, key) + wrap) / (1.0 + wrap), 0.0, 1.0);
    float sky = 0.35 + 0.35 * nv.z;
    // a little edge fuzz: the cover threshold breaks up along the fibres
    float fc = smoothstep(0.02, 0.3, tt * (1.0 + (fib - 0.5) * 2.2 * uFuzz));
    vec3 base = alb * (0.62 + 0.38 * (1.0 - exp(-tt * 1.5)));
    base = mix(base, uCore * max(max(alb.r, alb.g), alb.b), smoothstep(0.6, 0.95, hc) * 0.45);
    base *= 1.0 - seam * 0.3;
    vec3 lit = base * (dif * 0.95 * shadowF * vec3(1.0, 0.97, 0.92) + sky * ao * 0.55);
    // light through: thin parts and edges glow in the core colour, more where the key is behind
    float thin = (1.0 - smoothstep(0.15, 0.7, hc)) * fc;
    lit += mix(alb, uCore, 0.6) * uSss * thin * (0.35 + 0.4 * (1.0 - dif)) * ao;
    // velvet: fur catches light at grazing angles
    lit += base * pow(1.0 - nv.z, 2.0) * uFuzz * 0.6 * shadowF;
    lit += vec3(1.0) * pow(max(dot(nv, normalize(key + vd)), 0.0), mix(10.0, 80.0, uShine)) * uShine * 0.35 * shadowF;
    lit = mix(lit, lit * film * 1.5, iri * 0.4);
    lit *= 1.0 + (fib - 0.5) * uFuzz * 0.9;
    // the ground takes the same shadow and occlusion: contact shadows are most of the depth
    vec3 ground = uBg * (0.55 + 0.45 * shadowF) * mix(1.0, ao, 0.9) + mix(alb, vec3(0.5), 0.5) * eaten * 0.08;
    // a halo of hairs around every vein, thinning out with distance, in the vein's own colour
    float near = smoothstep(0.01, 0.4, a1 * 0.65 + a2 * 0.35);
    float hair = smoothstep(0.45, 0.85, fibX) * 1.3 + 0.25;
    ground += mix(alb, uCore, 0.3) * near * hair * uFuzz * 0.55 * (0.6 + 0.4 * shadowF);
    col = mix(ground, lit, fc);
    col *= 1.0 - edge * uOutline * 0.5;
  } else if (uLook == 4 || uLook == 5) {
    // the classic looks: SMA Config's display shader exactly (clamp, then gamma)
    vec2 cuv = wraps() ? fract(p / uRes) : clamp(p, vec2(0.5), uRes - 0.5) / uRes;
    vec3 raw = texture(uTrail, cuv).rgb * uIntensity;
    if (uLook == 4) {
      // classic: each species adds its own colour (SMA's rgb mode)
      vec3 c = pow(clamp(raw, 0.0, 1.0), vec3(uGamma));
      col = uBg + c.r * uC1 + c.g * uC2 + c.b * uC3;
    } else {
      // ramp: background → species 1's colour → the vein core, over the whole trail (SMA's palette mode)
      float v = pow(clamp(raw.r + raw.g + raw.b, 0.0, 1.0), uGamma);
      col = mix(uBg, uC1, smoothstep(0.0, 0.5, v));
      col = mix(col, uCore, smoothstep(0.5, 1.0, v));
    }
  } else {
    // microscope: light through a stained film (Beer–Lambert), embossed by the relief
    vec3 ab = (1.0 - uC1) * log(1.0 + tr.r) + (1.0 - uC2) * log(1.0 + tr.g) + (1.0 - uC3) * log(1.0 + tr.b);
    ab = ab * 1.6 + (1.0 - uCore) * smoothstep(0.55, 0.95, hc) * 0.9;
    ab += seam * 0.8;
    col = uBg * exp(-min(ab, vec3(4.0)));
    col *= clamp(1.0 + uRelief * 0.6 * dot(n.xy, vec2(0.7071, -0.7071)) * 3.0, 0.4, 1.6);
    col = mix(col, col * film * 1.5, iri * 0.5);
    col += vec3(1.0) * spec * cover * 0.35;
    col *= 1.0 - (1.0 - vec3(0.85, 0.75, 0.55)) * eaten * 0.35 * (1.0 - cover);
    col *= 1.0 - edge * uOutline * 0.7;
  }

  if (uLook != 3) col *= ao * shadowF * (1.0 + (fib - 0.5) * uFuzz * 0.6 * cover);

  // terrain, seen from straight above: the hills shade the picture, and a faint
  // light on the glow look's black ground so the landscape reads there too
  if (uShade > 0.0) {
    vec3 hg = texture(uHeight, vUv).rgb;
    float L = max(uRes.x, uRes.y);
    vec3 hn = normalize(vec3(-uHRelief * hg.g * L / uRes.x, -uHRelief * hg.b * L / uRes.y, 1.0));
    float lam = max(dot(hn, uSun), 0.0);
    float shade = 0.45 + 0.75 * lam / max(uSun.z, 0.2);
    col *= mix(1.0, shade, uShade);
    if (uLook == 0) col += uShade * 0.045 * lam * (0.4 + hg.r);
  }

  // depth of field: depth from the height (agar far, vein tops near) and a radial falloff
  vec2 fd = (p - uFocus * uRes) / min(uRes.x, uRes.y);
  float z = hc * 2.0 - 1.0;
  float coc = uDof * (abs(z - (uFocusDepth * 2.0 - 1.0)) * 0.45 * cover + smoothstep(uFocusR, uFocusR + 0.55, length(fd)));
  if (uShape == 1) {
    float k = clamp(rimR() - distance(p, uRes * 0.5) + 0.5, 0.0, 1.0);
    col = mix(uSurround, col, k);
    coc *= k;
  }
  frag = vec4(max(col, 0.0), clamp(coc, 0.0, 1.0));
}`;

// Depth of field from the mip chain, bloom from its wider levels, then tone.
export const FINAL_FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uImg;
uniform vec2  uRes;
uniform float uBloom, uThr, uVig, uGrain, uSat, uSeed;
uniform float uTone;      // 0 = no highlight shoulder (the classic looks)
uniform float uMaxLod;
out vec4 frag;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float shoulder(float x) { return x < 0.8 ? x : 0.8 + 0.2 * (1.0 - exp(-(x - 0.8) / 0.2)); }
void main() {
  vec4 c = textureLod(uImg, vUv, 0.0);
  vec3 col = c.rgb;
  float coc = c.a;
  if (coc > 0.01) {
    float lod = min(coc * 4.5, uMaxLod);
    vec2 r = exp2(lod) * 0.6 / uRes;
    vec3 b = textureLod(uImg, vUv, lod).rgb * 0.36;
    b += textureLod(uImg, vUv + vec2(r.x, r.y * 0.4), lod).rgb * 0.16;
    b += textureLod(uImg, vUv + vec2(-r.x * 0.4, r.y), lod).rgb * 0.16;
    b += textureLod(uImg, vUv + vec2(-r.x, -r.y * 0.4), lod).rgb * 0.16;
    b += textureLod(uImg, vUv + vec2(r.x * 0.4, -r.y), lod).rgb * 0.16;
    col = mix(col, b, smoothstep(0.0, 0.3, coc));
  }
  if (uBloom > 0.0) {
    vec3 bl = vec3(0.0);
    bl += textureLod(uImg, vUv, min(2.0, uMaxLod)).rgb * 0.3;
    bl += textureLod(uImg, vUv, min(3.0, uMaxLod)).rgb * 0.28;
    bl += textureLod(uImg, vUv, min(4.0, uMaxLod)).rgb * 0.24;
    bl += textureLod(uImg, vUv, min(5.0, uMaxLod)).rgb * 0.2;
    bl += textureLod(uImg, vUv, min(6.0, uMaxLod)).rgb * 0.16;
    // only what stands out from the ground glows: a light agar must not bloom all over
    vec3 ground = textureLod(uImg, vUv, uMaxLod).rgb;
    float thr = max(uThr, lum(ground) + 0.08);
    col += max(bl - thr, 0.0) * uBloom * 1.6;
  }
  float m = max(max(col.r, col.g), col.b);
  if (uTone > 0.5 && m > 0.8) col *= shoulder(m) / m;
  col = mix(vec3(lum(col)), col, uSat);
  vec2 vc = vUv - 0.5;
  col *= 1.0 - dot(vc, vc) * uVig * 1.4;
  col += (hash(gl_FragCoord.xy + uSeed) - 0.5) * uGrain * 0.07;
  frag = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;
