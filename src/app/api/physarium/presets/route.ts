import { NextResponse, type NextRequest } from "next/server";
import { getEditor } from "@/lib/editor";
import { deletePublishedPreset, readPublishedPresets, writePublishedPreset } from "@/lib/store";

/**
 * Physarium's published presets.
 *   GET    anyone: the list the studio shows under Featured.
 *   POST   editors: { name, snap } publishes a preset; { id, name, snap }
 *          replaces one already published.
 *   DELETE editors: ?id= unpublishes.
 * The middleware closes /api/physarium while the project is a draft
 * (DRAFT_PROJECT_APIS); the writes check for an editor here as well, so they
 * stay editor-only once it is live.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 128 * 1024;
const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "preset";

export async function GET() {
  const list = await readPublishedPresets();
  if (!list) return NextResponse.json({ presets: [], store: false });
  return NextResponse.json({ presets: list, store: true }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const editor = await getEditor();
  if (!editor) return NextResponse.json({ error: "Sign in as an editor to publish." }, { status: 401 });
  const text = await req.text();
  if (text.length > MAX_BYTES) return NextResponse.json({ error: "Preset too large." }, { status: 413 });
  let body: { id?: unknown; name?: unknown; snap?: unknown };
  try { body = JSON.parse(text); } catch { return NextResponse.json({ error: "Not JSON." }, { status: 400 }); }
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
  const snap = body.snap as Record<string, unknown> | undefined;
  if (!name) return NextResponse.json({ error: "A preset needs a name." }, { status: 400 });
  if (!snap || typeof snap !== "object" || !["physarium", "physaria"].includes(snap.app as string)) {
    return NextResponse.json({ error: "Not a Physarium preset." }, { status: 400 });
  }
  const id = typeof body.id === "string" && /^p-[a-z0-9-]+$/.test(body.id)
    ? body.id
    : `p-${slug(name)}-${Date.now().toString(36)}`;
  const preset = { id, name, by: editor.id, at: Date.now(), snap: { ...snap, name } };
  if (!(await writePublishedPreset(preset))) {
    return NextResponse.json({ error: "The preset store is not available." }, { status: 503 });
  }
  return NextResponse.json({ preset });
}

export async function DELETE(req: NextRequest) {
  const editor = await getEditor();
  if (!editor) return NextResponse.json({ error: "Sign in as an editor to unpublish." }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!/^p-[a-z0-9-]+$/.test(id)) return NextResponse.json({ error: "Bad id." }, { status: 400 });
  if (!(await deletePublishedPreset(id))) {
    return NextResponse.json({ error: "The preset store is not available." }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
