import { NextResponse } from "next/server";
import { fetchWrapped } from "@/lib/github";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ username: string }> }
) {
  const { username } = await ctx.params;
  try {
    const data = await fetchWrapped(username);
    return NextResponse.json(data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    const status = msg.includes("404") ? 404 : msg.includes("403") ? 429 : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
