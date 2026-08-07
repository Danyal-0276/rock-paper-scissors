"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import {
  entriesForMode,
  loadLeaderboard,
  resetLeaderboard,
} from "@/lib/stats/leaderboard";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "local", label: "Local" },
  { id: "ai", label: "AI" },
  { id: "online", label: "Online" },
];

export default function LeaderboardPage() {
  const [filter, setFilter] = useState("all");
  const [store, setStore] = useState(null);

  const refresh = useCallback(() => {
    setStore(loadLeaderboard());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const entries = store ? entriesForMode(store, filter) : [];

  function handleReset() {
    if (
      !window.confirm(
        "Reset all leaderboard stats on this device? This cannot be undone."
      )
    ) {
      return;
    }
    resetLeaderboard();
    refresh();
  }

  return (
    <main className="app-shell">
      <div className="page-header">
        <h1>Leaderboard</h1>
        <Link href="/" className="back-link">
          ← Modes
        </Link>
      </div>

      <p className="tagline">
        Wins, losses, and draws saved on this browser. Ranked by wins.
      </p>

      <div className="filter-row" role="group" aria-label="Mode filter">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`btn filter-chip ${filter === f.id ? "active" : "btn-ghost"}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <LeaderboardTable entries={entries} />

      <div className="actions">
        <button type="button" className="btn btn-danger" onClick={handleReset}>
          Reset stats
        </button>
      </div>
    </main>
  );
}
