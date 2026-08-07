"use client";

import type { LeaderboardEntry } from "@/lib/stats/leaderboard";
import { winPercent } from "@/lib/stats/leaderboard";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  if (entries.length === 0) {
    return (
      <div className="leaderboard-wrap">
        <p className="leaderboard-empty">
          No rounds recorded yet. Play a match and your wins, losses, and draws
          will show up here.
        </p>
      </div>
    );
  }

  return (
    <div className="leaderboard-wrap">
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th scope="col">Rank</th>
            <th scope="col">Name</th>
            <th scope="col">Wins</th>
            <th scope="col">Losses</th>
            <th scope="col">Draws</th>
            <th scope="col">Win %</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, i) => (
            <tr key={entry.name}>
              <td className="rank">{i + 1}</td>
              <td className="name">{entry.name}</td>
              <td>{entry.wins}</td>
              <td>{entry.losses}</td>
              <td>{entry.draws}</td>
              <td>{winPercent(entry)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
