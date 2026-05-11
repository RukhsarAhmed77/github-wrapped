import { fetchWrapped } from "@/lib/github";
import WrappedStory from "./WrappedStory";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function WrappedPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  try {
    const data = await fetchWrapped(decodeURIComponent(username));
    return <WrappedStory data={data} />;
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Something went wrong";
    const notFound = msg.includes("404");
    return (
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">
          {notFound ? "User not found" : "Couldn't load wrapped"}
        </h1>
        <p className="text-zinc-400 max-w-md font-mono text-sm">{msg}</p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-white/10 hover:bg-white/20 px-6 py-2 transition"
        >
          ← Try another username
        </Link>
      </main>
    );
  }
}
