"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const go = () => {
    const u = username.trim().replace(/^@/, "");
    console.log("[wrapped] go clicked, username =", JSON.stringify(u));
    if (!u) {
      alert("Type a GitHub username first.");
      return;
    }
    setLoading(true);
    const target = `/wrapped/${encodeURIComponent(u)}`;
    console.log("[wrapped] navigating to", target);
    router.push(target);
  };

  return (
    <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 30%, rgba(168,85,247,0.25) 0%, transparent 60%), radial-gradient(40% 40% at 80% 80%, rgba(236,72,153,0.20) 0%, transparent 60%)",
        }}
      />
      <div className="w-full max-w-xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-fuchsia-300/80">
          2026 edition
        </p>
        <h1 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-br from-fuchsia-300 via-purple-300 to-amber-200 bg-clip-text text-transparent">
            GitHub
          </span>{" "}
          <span className="text-white">Wrapped</span>
        </h1>
        <p className="mt-6 text-lg text-zinc-300/90">
          Your year on GitHub, told like a story. Enter a username — get a
          shareable recap of stars, languages, and coding habits.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
              @
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") go();
              }}
              placeholder="github username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              className="w-full rounded-full border border-white/15 bg-white/5 backdrop-blur pl-9 pr-4 py-3 text-base outline-none focus:border-fuchsia-400 transition"
            />
          </div>
          <button
            type="button"
            onClick={go}
            disabled={loading}
            className="rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-600 px-6 py-3 font-semibold text-white hover:opacity-95 disabled:opacity-40 transition cursor-pointer active:scale-95"
          >
            {loading ? "Loading…" : "Wrap it →"}
          </button>
        </div>

        <p className="mt-6 text-xs text-zinc-500">
          Try{" "}
          <button
            type="button"
            onClick={() => setUsername("torvalds")}
            className="underline underline-offset-4 hover:text-fuchsia-300 cursor-pointer"
          >
            torvalds
          </button>
          ,{" "}
          <button
            type="button"
            onClick={() => setUsername("gaearon")}
            className="underline underline-offset-4 hover:text-fuchsia-300 cursor-pointer"
          >
            gaearon
          </button>
          , or{" "}
          <button
            type="button"
            onClick={() => setUsername("sindresorhus")}
            className="underline underline-offset-4 hover:text-fuchsia-300 cursor-pointer"
          >
            sindresorhus
          </button>
        </p>
      </div>

      <footer className="absolute bottom-6 left-0 right-0 text-center text-xs text-zinc-500">
        built by <span className="text-zinc-300">Rukhsar Ahmed</span>
      </footer>
    </main>
  );
}
