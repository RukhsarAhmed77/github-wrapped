const GH = "https://api.github.com";

const headers = () => {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
};

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(`${GH}${path}`, {
    headers: headers(),
    next: { revalidate: 60 * 30 },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`GitHub ${res.status}: ${body.slice(0, 200)}`);
  }
  return res.json() as Promise<T>;
}

export type GhUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
  created_at: string;
  html_url: string;
};

export type GhRepo = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  created_at: string;
};

type GhEvent = {
  type: string;
  created_at: string;
  repo: { name: string };
  payload?: { commits?: unknown[] };
};

export type WrappedStats = {
  user: GhUser;
  totals: {
    stars: number;
    forks: number;
    repos: number;
    accountAgeYears: number;
  };
  topLanguages: { name: string; bytes: number; pct: number }[];
  topRepo: GhRepo | null;
  hourHistogram: number[];
  peakHour: number;
  personality: {
    title: string;
    subtitle: string;
    emoji: string;
  };
  recentPushCount: number;
};

export async function fetchWrapped(username: string): Promise<WrappedStats> {
  const user = await gh<GhUser>(`/users/${encodeURIComponent(username)}`);

  const repos = await gh<GhRepo[]>(
    `/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`
  );
  const ownRepos = repos.filter((r) => !r.fork);

  const topByStars = [...ownRepos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 20);

  const languageBytes = new Map<string, number>();
  await Promise.all(
    topByStars.slice(0, 15).map(async (r) => {
      try {
        const langs = await gh<Record<string, number>>(
          `/repos/${r.full_name}/languages`
        );
        for (const [name, bytes] of Object.entries(langs)) {
          languageBytes.set(name, (languageBytes.get(name) ?? 0) + bytes);
        }
      } catch {
        // ignore individual repo failures
      }
    })
  );

  const totalBytes = [...languageBytes.values()].reduce((a, b) => a + b, 0) || 1;
  const topLanguages = [...languageBytes.entries()]
    .map(([name, bytes]) => ({
      name,
      bytes,
      pct: Math.round((bytes / totalBytes) * 1000) / 10,
    }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 5);

  let events: GhEvent[] = [];
  try {
    events = await gh<GhEvent[]>(
      `/users/${encodeURIComponent(username)}/events/public?per_page=100`
    );
  } catch {
    events = [];
  }

  const hourHistogram = new Array(24).fill(0) as number[];
  let recentPushCount = 0;
  for (const e of events) {
    const h = new Date(e.created_at).getUTCHours();
    hourHistogram[h] += 1;
    if (e.type === "PushEvent") {
      recentPushCount += e.payload?.commits?.length ?? 1;
    }
  }
  const peakHour = hourHistogram.indexOf(Math.max(...hourHistogram));

  const totals = {
    stars: ownRepos.reduce((s, r) => s + r.stargazers_count, 0),
    forks: ownRepos.reduce((s, r) => s + r.forks_count, 0),
    repos: ownRepos.length,
    accountAgeYears:
      Math.round(
        ((Date.now() - new Date(user.created_at).getTime()) /
          (1000 * 60 * 60 * 24 * 365.25)) *
          10
      ) / 10,
  };

  const personality = derivePersonality({
    peakHour,
    topLang: topLanguages[0]?.name,
    stars: totals.stars,
    pushCount: recentPushCount,
  });

  return {
    user,
    totals,
    topLanguages,
    topRepo: topByStars[0] ?? null,
    hourHistogram,
    peakHour,
    personality,
    recentPushCount,
  };
}

function derivePersonality(p: {
  peakHour: number;
  topLang?: string;
  stars: number;
  pushCount: number;
}): WrappedStats["personality"] {
  const h = p.peakHour;
  let timeVibe = { title: "The Day Coder", emoji: "☀️" };
  if (h >= 22 || h <= 4) timeVibe = { title: "The Night Owl", emoji: "🌙" };
  else if (h >= 5 && h <= 9) timeVibe = { title: "The Early Bird", emoji: "🐦" };
  else if (h >= 17 && h <= 21) timeVibe = { title: "The Evening Hacker", emoji: "🌆" };

  let activity = "Steady builder";
  if (p.pushCount >= 50) activity = "Commit machine";
  else if (p.pushCount >= 20) activity = "Active shipper";
  else if (p.pushCount === 0) activity = "Quiet observer";

  const lang = p.topLang ? ` who lives in ${p.topLang}` : "";
  return {
    title: timeVibe.title,
    emoji: timeVibe.emoji,
    subtitle: `${activity}${lang}.`,
  };
}
