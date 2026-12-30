import { readFile } from "node:fs/promises";
import path from "node:path";

const FILES = ["box-tshirt.pdf", "box-hoodie.pdf", "paper-models.pdf", "verse-cards.pdf", "printer-brief.pdf"];

/** The printer files sit outside the site, and only the preview hands them out. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (process.env.NODE_ENV === "production" || !FILES.includes(file)) return new Response("Not found", { status: 404 });
  const body = await readFile(path.join(/* turbopackIgnore: true */ process.cwd(), "..", "packaging", file));
  return new Response(new Uint8Array(body), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="for-faith-${file}"` } });
}
