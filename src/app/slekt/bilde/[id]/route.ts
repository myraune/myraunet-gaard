import { lesBilde } from "@/lib/slekt";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const bilde = await lesBilde((await params).id);
  if (!bilde) return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  return new Response(new Uint8Array(bilde), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "private, max-age=86400", "X-Robots-Tag": "noindex" },
  });
}
