export type StatsMode = "local" | "ai" | "online";

export type LeaderboardEntry = {
  name: string;
  wins: number;
  losses: number;
  draws: number;
};

export type LeaderboardStore = Record<StatsMode, Record<string, LeaderboardEntry>>;

const STORAGE_KEY = "rps-leaderboard-v1";
const NICK_KEY = "rps-online-nick";
const LOCAL_NAMES_KEY = "rps-local-names";

const EMPTY: LeaderboardStore = {
  local: {},
  ai: {},
  online: {},
};

function emptyEntry(name: string): LeaderboardEntry {
  return { name, wins: 0, losses: 0, draws: 0 };
}

function ensureEntry(
  bucket: Record<string, LeaderboardEntry>,
  name: string
): LeaderboardEntry {
  const key = name.trim() || "Player";
  if (!bucket[key]) bucket[key] = emptyEntry(key);
  return bucket[key]!;
}

export function loadLeaderboard(): LeaderboardStore {
  if (typeof window === "undefined") return structuredClone(EMPTY);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(EMPTY);
    const parsed = JSON.parse(raw) as LeaderboardStore;
    return {
      local: parsed.local ?? {},
      ai: parsed.ai ?? {},
      online: parsed.online ?? {},
    };
  } catch {
    return structuredClone(EMPTY);
  }
}

function saveLeaderboard(store: LeaderboardStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function resetLeaderboard() {
  localStorage.removeItem(STORAGE_KEY);
}

export function recordResult(opts: {
  mode: StatsMode;
  winnerName?: string | null;
  loserName?: string | null;
  drawNames?: [string, string];
}) {
  const store = loadLeaderboard();
  const bucket = store[opts.mode];

  if (opts.drawNames) {
    const [a, b] = opts.drawNames;
    ensureEntry(bucket, a).draws += 1;
    ensureEntry(bucket, b).draws += 1;
  } else if (opts.winnerName && opts.loserName) {
    ensureEntry(bucket, opts.winnerName).wins += 1;
    ensureEntry(bucket, opts.loserName).losses += 1;
  }

  saveLeaderboard(store);
  return store;
}

export function entriesForMode(
  store: LeaderboardStore,
  mode: StatsMode | "all"
): LeaderboardEntry[] {
  if (mode !== "all") {
    return Object.values(store[mode]).sort(compareEntries);
  }

  const merged: Record<string, LeaderboardEntry> = {};
  for (const m of ["local", "ai", "online"] as StatsMode[]) {
    for (const entry of Object.values(store[m])) {
      const cur = ensureEntry(merged, entry.name);
      cur.wins += entry.wins;
      cur.losses += entry.losses;
      cur.draws += entry.draws;
    }
  }
  return Object.values(merged).sort(compareEntries);
}

function compareEntries(a: LeaderboardEntry, b: LeaderboardEntry) {
  if (b.wins !== a.wins) return b.wins - a.wins;
  if (a.losses !== b.losses) return a.losses - b.losses;
  const gamesA = a.wins + a.losses + a.draws;
  const gamesB = b.wins + b.losses + b.draws;
  if (gamesB !== gamesA) return gamesB - gamesA;
  return a.name.localeCompare(b.name);
}

export function winPercent(entry: LeaderboardEntry): number {
  const total = entry.wins + entry.losses + entry.draws;
  if (total === 0) return 0;
  return Math.round((entry.wins / total) * 100);
}

export function loadOnlineNick(): string {
  if (typeof window === "undefined") return "You";
  return localStorage.getItem(NICK_KEY) || "You";
}

export function saveOnlineNick(nick: string) {
  localStorage.setItem(NICK_KEY, nick.trim() || "You");
}

export function loadLocalNames(): { a: string; b: string } {
  if (typeof window === "undefined") {
    return { a: "Player 1", b: "Player 2" };
  }
  try {
    const raw = localStorage.getItem(LOCAL_NAMES_KEY);
    if (!raw) return { a: "Player 1", b: "Player 2" };
    const parsed = JSON.parse(raw) as { a?: string; b?: string };
    return {
      a: parsed.a?.trim() || "Player 1",
      b: parsed.b?.trim() || "Player 2",
    };
  } catch {
    return { a: "Player 1", b: "Player 2" };
  }
}

export function saveLocalNames(a: string, b: string) {
  localStorage.setItem(
    LOCAL_NAMES_KEY,
    JSON.stringify({
      a: a.trim() || "Player 1",
      b: b.trim() || "Player 2",
    })
  );
}
