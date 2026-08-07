"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useOnlineGame } from "@/hooks/useOnlineGame";
import { loadOnlineNick, saveOnlineNick } from "@/lib/stats/leaderboard";

export default function OnlineLobbyPage() {
  const router = useRouter();
  const { connected, createRoom, room, error, joining, setError } =
    useOnlineGame();
  const [codeInput, setCodeInput] = useState("");
  const [nick, setNick] = useState("You");

  useEffect(() => {
    setNick(loadOnlineNick());
  }, []);

  useEffect(() => {
    if (room?.code) {
      router.replace(`/online/${room.code}`);
    }
  }, [room?.code, router]);

  function persistNick(value) {
    setNick(value);
    saveOnlineNick(value);
  }

  function handleJoin(e) {
    e.preventDefault();
    saveOnlineNick(nick);
    const code = codeInput.trim().toUpperCase();
    if (code.length < 4) {
      setError("Enter a valid room code.");
      return;
    }
    router.push(`/online/${code}`);
  }

  function handleCreate() {
    saveOnlineNick(nick);
    createRoom();
  }

  return (
    <main className="app-shell">
      <div className="page-header">
        <h1>Online multiplayer</h1>
        <Link href="/" className="back-link">
          ← Modes
        </Link>
      </div>

      <p className="tagline">
        Create a room and share the code, or join a friend&apos;s game with their
        code. Choices stay private until both players lock in.
      </p>

      <div className="meta-row">
        <span className="pill">
          {connected ? "Connected" : "Connecting…"}
        </span>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="online-panel">
        <h2>Your nickname</h2>
        <p>Used on this device&apos;s leaderboard for online games.</p>
        <div>
          <label htmlFor="online-nick">Nickname</label>
          <input
            id="online-nick"
            className="field-input"
            value={nick}
            onChange={(e) => persistNick(e.target.value)}
            maxLength={24}
            autoComplete="off"
          />
        </div>
      </div>

      <div className="online-panel">
        <h2>Create a room</h2>
        <p>You are Player A. Your friend joins as Player B.</p>
        <div
          className="actions"
          style={{ marginTop: 0, justifyContent: "flex-start" }}
        >
          <button
            type="button"
            className="btn"
            disabled={!connected || joining}
            onClick={handleCreate}
          >
            {joining ? "Creating…" : "Create room"}
          </button>
        </div>
      </div>

      <form className="online-panel" onSubmit={handleJoin}>
        <h2>Join with a code</h2>
        <p>Enter the 6-character code your friend shared.</p>
        <div>
          <label htmlFor="room-code">Room code</label>
          <input
            id="room-code"
            name="room-code"
            className="code-input"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
            placeholder="XK7P2M"
            maxLength={8}
            autoComplete="off"
          />
        </div>
        <div
          className="actions"
          style={{ marginTop: 0, justifyContent: "flex-start" }}
        >
          <button type="submit" className="btn" disabled={!connected}>
            Join room
          </button>
        </div>
      </form>
    </main>
  );
}
