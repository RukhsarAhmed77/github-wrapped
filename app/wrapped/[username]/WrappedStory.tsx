"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { WrappedStats } from "@/lib/github";

const SLIDE_MS = 5000;

const langColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#dea584",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#ffac45",
  Kotlin: "#A97BFF",
};

const colorFor = (lang: string) =>
  langColors[lang] ??
  `hsl(${Array.from(lang).reduce((a, c) => a + c.charCodeAt(0), 0) % 360}, 70%, 60%)`;

export default function WrappedStory({ data }: { data: WrappedStats }) {
  const slides = buildSlides(data);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || i >= slides.length - 1) return;
    const t = setTimeout(() => setI((x) => x + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, slides.length]);

  const next = () => setI((x) => Math.min(x + 1, slides.length - 1));
  const prev = () => setI((x) => Math.max(x - 1, 0));

  return (
    <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-3 sm:px-4 py-4 sm:py-6">
      <div className="w-full max-w-[min(420px,calc(100dvh*9/16))] flex gap-1 mb-2 sm:mb-3 px-1">
        {slides.map((_, idx) => (
          <div
            key={idx}
            className="h-[3px] flex-1 rounded-full bg-white/15 overflow-hidden"
          >
            <motion.div
              key={`${idx}-${i}`}
              className="h-full bg-white"
              initial={{ width: idx < i ? "100%" : "0%" }}
              animate={{
                width: idx < i ? "100%" : idx === i ? "100%" : "0%",
              }}
              transition={{
                duration: idx === i ? SLIDE_MS / 1000 : 0,
                ease: "linear",
              }}
            />
          </div>
        ))}
      </div>

      <div
        className="relative w-full max-w-[min(420px,calc((100dvh-9rem)*9/16))] aspect-[9/16] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
        onMouseDown={() => setPaused(true)}
        onMouseUp={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <button
          aria-label="previous"
          onClick={prev}
          className="absolute left-0 top-0 bottom-0 w-1/3 z-20"
        />
        <button
          aria-label="next"
          onClick={next}
          className="absolute right-0 top-0 bottom-0 w-2/3 z-20"
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            {slides[i]}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 sm:mt-5 flex gap-2 sm:gap-3">
        <Link
          href="/"
          className="rounded-full bg-white/10 hover:bg-white/20 px-4 sm:px-5 py-2 text-xs sm:text-sm transition"
        >
          ← Back
        </Link>
        {i === slides.length - 1 && (
          <button
            onClick={() => {
              const url = typeof window !== "undefined" ? window.location.href : "";
              if (navigator.share) navigator.share({ url, title: "My GitHub Wrapped" });
              else navigator.clipboard?.writeText(url);
            }}
            className="rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-600 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition"
          >
            Share ↗
          </button>
        )}
      </div>
    </main>
  );
}

function buildSlides(d: WrappedStats) {
  return [
    <SlideIntro key="intro" d={d} />,
    <SlideTotals key="totals" d={d} />,
    <SlideLanguages key="langs" d={d} />,
    <SlideTopRepo key="repo" d={d} />,
    <SlideHabits key="habits" d={d} />,
    <SlidePersonality key="personality" d={d} />,
    <SlideFinale key="final" d={d} />,
  ];
}

function SlideShell({
  bg,
  children,
}: {
  bg: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="@container absolute inset-0 flex flex-col items-center justify-center p-[6%] text-center"
      style={{ background: bg }}
    >
      {children}
    </div>
  );
}

function SlideIntro({ d }: { d: WrappedStats }) {
  return (
    <SlideShell bg="linear-gradient(160deg,#1a0033 0%,#4a148c 60%,#880e4f 100%)">
      <motion.img
        src={d.user.avatar_url}
        alt={d.user.login}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="w-[28cqi] h-[28cqi] max-w-28 max-h-28 rounded-full border-4 border-white/30 shadow-xl"
      />
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-[4cqi] font-mono uppercase tracking-[0.3em] text-[clamp(0.55rem,2.5cqi,0.75rem)] text-fuchsia-200"
      >
        Hey there
      </motion.p>
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-[2cqi] text-[clamp(1.5rem,8cqi,2.25rem)] font-extrabold break-all"
      >
        @{d.user.login}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-[4cqi] text-[clamp(0.85rem,4cqi,1.125rem)] text-zinc-100/90"
      >
        Let&apos;s look back at your code.
      </motion.p>
    </SlideShell>
  );
}

function Stat({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay }}
      className="flex flex-col items-center"
    >
      <span className="text-[clamp(1.5rem,11cqi,2.75rem)] font-extrabold tracking-tight leading-none">
        {value}
      </span>
      <span className="mt-1 text-[clamp(0.6rem,2.5cqi,0.75rem)] uppercase tracking-widest text-white/70">
        {label}
      </span>
    </motion.div>
  );
}

function SlideTotals({ d }: { d: WrappedStats }) {
  return (
    <SlideShell bg="linear-gradient(160deg,#0d1b2a 0%,#1b4965 60%,#5fa8d3 100%)">
      <p className="font-mono uppercase tracking-[0.3em] text-[clamp(0.55rem,2.5cqi,0.75rem)] text-cyan-200">
        The numbers
      </p>
      <div className="mt-[6cqi] grid grid-cols-2 gap-x-[8cqi] gap-y-[6cqi]">
        <Stat value={`${d.totals.stars}`} label="stars earned" delay={0.2} />
        <Stat value={`${d.totals.repos}`} label="public repos" delay={0.35} />
        <Stat value={`${d.user.followers}`} label="followers" delay={0.5} />
        <Stat value={`${d.totals.accountAgeYears}y`} label="on github" delay={0.65} />
      </div>
    </SlideShell>
  );
}

function SlideLanguages({ d }: { d: WrappedStats }) {
  const langs = d.topLanguages;
  if (langs.length === 0) {
    return (
      <SlideShell bg="linear-gradient(160deg,#1f1147 0%,#3a0ca3 60%,#7209b7 100%)">
        <p className="text-[clamp(1rem,5cqi,1.5rem)]">No language data yet.</p>
      </SlideShell>
    );
  }
  return (
    <SlideShell bg="linear-gradient(160deg,#1f1147 0%,#3a0ca3 60%,#7209b7 100%)">
      <p className="font-mono uppercase tracking-[0.3em] text-[clamp(0.55rem,2.5cqi,0.75rem)] text-purple-200">
        Your love language
      </p>
      <h3 className="mt-[3cqi] text-[clamp(1.25rem,7cqi,1.875rem)] font-extrabold">{langs[0].name}</h3>
      <div className="mt-[6cqi] w-full space-y-[2.5cqi]">
        {langs.map((l, idx) => (
          <motion.div
            key={l.name}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 + idx * 0.15 }}
          >
            <div className="flex justify-between text-[clamp(0.7rem,3cqi,0.875rem)] mb-1">
              <span className="font-semibold">{l.name}</span>
              <span className="text-white/70">{l.pct}%</span>
            </div>
            <div className="h-[1.5cqi] min-h-[6px] rounded-full bg-white/15 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: colorFor(l.name) }}
                initial={{ width: 0 }}
                animate={{ width: `${l.pct}%` }}
                transition={{ delay: 0.3 + idx * 0.15, duration: 0.8 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </SlideShell>
  );
}

function SlideTopRepo({ d }: { d: WrappedStats }) {
  if (!d.topRepo) {
    return (
      <SlideShell bg="linear-gradient(160deg,#3a0a35 0%,#7b1d4d 60%,#c9184a 100%)">
        <p className="text-[clamp(1rem,5cqi,1.5rem)]">No public repos yet — go ship something!</p>
      </SlideShell>
    );
  }
  return (
    <SlideShell bg="linear-gradient(160deg,#3a0a35 0%,#7b1d4d 60%,#c9184a 100%)">
      <p className="font-mono uppercase tracking-[0.3em] text-[clamp(0.55rem,2.5cqi,0.75rem)] text-pink-200">
        Crowd favorite
      </p>
      <motion.h3
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className="mt-[4cqi] text-[clamp(1.25rem,7cqi,1.875rem)] font-extrabold break-all"
      >
        {d.topRepo.name}
      </motion.h3>
      {d.topRepo.description && (
        <p className="mt-[3cqi] text-[clamp(0.7rem,3cqi,0.875rem)] text-white/80 line-clamp-3">
          {d.topRepo.description}
        </p>
      )}
      <div className="mt-[6cqi] flex gap-[6cqi]">
        <Stat value={`★ ${d.topRepo.stargazers_count}`} label="stars" delay={0.4} />
        <Stat value={`⑂ ${d.topRepo.forks_count}`} label="forks" delay={0.55} />
      </div>
      {d.topRepo.language && (
        <p className="mt-[5cqi] text-[clamp(0.6rem,2.5cqi,0.75rem)] font-mono text-white/70">
          {d.topRepo.language}
        </p>
      )}
    </SlideShell>
  );
}

function SlideHabits({ d }: { d: WrappedStats }) {
  const max = Math.max(1, ...d.hourHistogram);
  return (
    <SlideShell bg="linear-gradient(160deg,#0b0033 0%,#1a1a40 60%,#4a3fb8 100%)">
      <p className="font-mono uppercase tracking-[0.3em] text-[clamp(0.55rem,2.5cqi,0.75rem)] text-indigo-200">
        When you code (UTC)
      </p>
      <h3 className="mt-[3cqi] text-[clamp(1.25rem,7cqi,1.875rem)] font-extrabold">
        {formatHour(d.peakHour)}
      </h3>
      <p className="text-white/70 text-[clamp(0.7rem,3cqi,0.875rem)]">peak coding hour</p>
      <div className="mt-[6cqi] flex items-end justify-center gap-[2px] h-[30cqi] w-full">
        {d.hourHistogram.map((n, h) => (
          <motion.div
            key={h}
            initial={{ height: 0 }}
            animate={{ height: `${(n / max) * 100}%` }}
            transition={{ delay: 0.2 + h * 0.02, duration: 0.4 }}
            className={`flex-1 rounded-t ${
              h === d.peakHour ? "bg-fuchsia-400" : "bg-white/40"
            }`}
            style={{ minHeight: 2 }}
            title={`${h}:00 — ${n}`}
          />
        ))}
      </div>
      <div className="mt-2 flex w-full justify-between text-[clamp(0.5rem,2cqi,0.65rem)] font-mono text-white/40">
        <span>00</span>
        <span>06</span>
        <span>12</span>
        <span>18</span>
        <span>23</span>
      </div>
    </SlideShell>
  );
}

function formatHour(h: number) {
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour} ${period}`;
}

function SlidePersonality({ d }: { d: WrappedStats }) {
  return (
    <SlideShell bg="linear-gradient(160deg,#1b0033 0%,#5a189a 60%,#ff6f00 100%)">
      <p className="font-mono uppercase tracking-[0.3em] text-[clamp(0.55rem,2.5cqi,0.75rem)] text-amber-200">
        Your coding spirit
      </p>
      <motion.div
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className="mt-[5cqi] text-[clamp(3rem,18cqi,4.5rem)] leading-none"
      >
        {d.personality.emoji}
      </motion.div>
      <motion.h3
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-[4cqi] text-[clamp(1.5rem,8cqi,2.25rem)] font-extrabold"
      >
        {d.personality.title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-[3cqi] text-[clamp(0.8rem,3.5cqi,1rem)] text-white/85 max-w-[80%]"
      >
        {d.personality.subtitle}
      </motion.p>
    </SlideShell>
  );
}

function SlideFinale({ d }: { d: WrappedStats }) {
  return (
    <SlideShell bg="linear-gradient(160deg,#000 0%,#1a0033 60%,#4a148c 100%)">
      <p className="font-mono uppercase tracking-[0.3em] text-[clamp(0.55rem,2.5cqi,0.75rem)] text-fuchsia-300">
        Wrapped • 2026
      </p>
      <img
        src={d.user.avatar_url}
        alt={d.user.login}
        className="mt-[5cqi] w-[22cqi] h-[22cqi] max-w-20 max-h-20 rounded-full border-2 border-white/30"
      />
      <h3 className="mt-[3cqi] text-[clamp(1.1rem,5.5cqi,1.5rem)] font-extrabold break-all">@{d.user.login}</h3>
      <div className="mt-[5cqi] grid grid-cols-2 gap-x-[5cqi] gap-y-[2.5cqi] text-left text-[clamp(0.7rem,3cqi,0.875rem)]">
        <span className="text-white/60">Top language</span>
        <span className="font-semibold">{d.topLanguages[0]?.name ?? "—"}</span>
        <span className="text-white/60">Stars earned</span>
        <span className="font-semibold">{d.totals.stars}</span>
        <span className="text-white/60">Peak hour</span>
        <span className="font-semibold">{formatHour(d.peakHour)} UTC</span>
        <span className="text-white/60">Spirit</span>
        <span className="font-semibold">
          {d.personality.emoji} {d.personality.title}
        </span>
      </div>
      <p className="mt-[6cqi] text-[clamp(0.55rem,2.5cqi,0.75rem)] text-white/40">
        share this • github-wrapped
      </p>
    </SlideShell>
  );
}
