"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ChoicePicker } from "@/components/ChoicePicker";
import { RoomCodePanel } from "@/components/RoomCodePanel";
import { RoundResultBanner } from "@/components/RoundResultBanner";
import { ScoreBoard } from "@/components/ScoreBoard";
import { useOnlineGame } from "@/hooks/useOnlineGame";
import { useRecordRound } from "@/hooks/useRecordRound";
import { outcomeForSeat } from "@/lib/game/engine";
import { labelChoice } from "@/lib/game/types";
import { loadOnlineNick } from "@/lib/stats/leaderboard";

export default function OnlineRoomPage() {
  const params = useParams();
  const code = (params.code || "").toUpperCase();
  const {
    connected,
    room,
    error,
    joining,
    lockChoice,
    nextRound,
    resetScores,
  } = useOnlineGame(code);
  const [nick, setNick] = useState("You");

  useEffect(() => {
    setNick(loadOnlineNick());
  }, []);

  const yourOutcome = useMemo(() => {
    if (!room?.lastRound || !room.you) return null;
    return outcomeForSeat(room.lastRound, room.you);
  }, [room?.lastRound, room?.you]);

  const roundId = useMemo(() => {
    if (!room?.lastRound || room.phase !== "revealed") return null;
    const r = room.lastRound;
    return `${room.code}-${r.aChoice}-${r.bChoice}-${room.score.a}-${room.score.b}`;
  }, [room]);

  useRecordRound({
    mode: "online",
    roundId,
    outcome: yourOutcome,
    aName: nick.trim() || "You",
    bName: "Opponent",
    enabled: Boolean(room?.you) && !room?.waiting && room?.phase === "revealed",
  });

  const aLabel = room?.you === "A" ? nick.trim() || "You" : "Opponent";
  const bLabel = room?.you === "B" ? nick.trim() || "You" : "Opponent";

  let message = "";
  if (room?.lastRound && yourOutcome) {
    const r = room.lastRound;
    if (yourOutcome === "draw") message = "Draw! Same choice.";
    else if (yourOutcome === "win") {
      const mine = room.you === "A" ? r.aChoice : r.bChoice;
      const theirs = room.you === "A" ? r.bChoice : r.aChoice;
      message = `You win! Your ${labelChoice(mine)} beats ${labelChoice(theirs)}`;
    } else {
      const mine = room.you === "A" ? r.aChoice : r.bChoice;
      const theirs = room.you === "A" ? r.bChoice : r.aChoice;
      message = `You lost. ${labelChoice(theirs)} beats your ${labelChoice(mine)}`;
    }
  }

  const canPick =
    room &&
    !room.waiting &&
    room.phase === "picking" &&
    room.you &&
    !room.youLocked;

  return (
    <main className="app-shell">
      <div className="page-header">
        <h1>Online room</h1>
        <Link href="/online" className="back-link">
          ← Lobby
        </Link>
      </div>

      <div className="meta-row">
        <span className="pill">{connected ? "Connected" : "Reconnecting…"}</span>
        {room?.you && <span className="pill">You are Player {room.you}</span>}
        <span className="pill">{nick.trim() || "You"}</span>
      </div>

      {error && <p className="error-text">{error}</p>}

      {room && <RoomCodePanel code={room.code} />}

      {room && (
        <ScoreBoard
          aLabel={nick.trim() || "You"}
          bLabel="Opponent"
          aScore={
            room.you === "B" ? room.score.b : room.score.a
          }
          bScore={
            room.you === "B" ? room.score.a : room.score.b
          }
        />
      )}

      {room?.waiting && (
        <p className="phase-hint">Waiting for opponent to join…</p>
      )}

      {room?.opponentLeft && (
        <p className="error-text">Opponent disconnected</p>
      )}

      {room && !room.waiting && room.phase === "picking" && (
        <p className="phase-hint">
          {room.youLocked
            ? "Locked in — waiting for opponent…"
            : room.opponentLocked
              ? "Opponent is ready — lock your choice"
              : "Pick rock, paper, or scissors"}
        </p>
      )}

      {canPick && <ChoicePicker onPick={lockChoice} />}

      {room?.phase === "revealed" && room.lastRound && (
        <RoundResultBanner
          aLabel={aLabel}
          bLabel={bLabel}
          aChoice={
            room.you === "B" ? room.lastRound.bChoice : room.lastRound.aChoice
          }
          bChoice={
            room.you === "B" ? room.lastRound.aChoice : room.lastRound.bChoice
          }
          outcome={yourOutcome || "draw"}
          message={message}
        />
      )}

      {room && !room.waiting && (
        <div className="actions">
          {room.phase === "revealed" && (
            <button type="button" className="btn" onClick={nextRound}>
              Next round
            </button>
          )}
          <button type="button" className="btn btn-ghost" onClick={resetScores}>
            Reset scores
          </button>
          <Link href="/online" className="btn btn-ghost">
            Leave
          </Link>
        </div>
      )}

      {!room && !error && (
        <p className="status-note">
          {joining ? "Joining room…" : "Connecting to room…"}
        </p>
      )}
    </main>
  );
}
