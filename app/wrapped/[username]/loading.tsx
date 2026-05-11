export default function Loading() {
  return (
    <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 30%, rgba(168,85,247,0.25) 0%, transparent 60%)",
        }}
      />
      <div className="flex flex-col items-center">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-white/10" />
          <div className="absolute inset-0 rounded-full border-4 border-t-fuchsia-400 animate-spin" />
        </div>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-fuchsia-300/80">
          Reading the commits
        </p>
        <p className="mt-3 text-zinc-400 text-sm max-w-xs text-center">
          Pulling repos, counting stars, decoding your coding spirit…
        </p>
      </div>
    </main>
  );
}
