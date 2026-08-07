import type { Choice, RoundResult, Score, Seat } from "@/lib/game/types";

export type RoomPhase = "waiting" | "picking" | "revealed";

export interface RoomPublicState {
  code: string;
  you: Seat | null;
  waiting: boolean;
  opponentLeft: boolean;
  phase: RoomPhase;
  score: Score;
  youLocked: boolean;
  opponentLocked: boolean;
  lastRound: RoundResult | null;
  players: { A: string | null; B: string | null };
}

export type ClientToServerEvents = {
  createRoom: (
    callback: (payload: { ok: true; state: RoomPublicState } | { ok: false; error: string }) => void
  ) => void;
  joinRoom: (
    code: string,
    callback: (payload: { ok: true; state: RoomPublicState } | { ok: false; error: string }) => void
  ) => void;
  lockChoice: (
    choice: Choice,
    callback: (payload: { ok: true } | { ok: false; error: string }) => void
  ) => void;
  nextRound: (
    callback: (payload: { ok: true } | { ok: false; error: string }) => void
  ) => void;
  resetScores: (
    callback: (payload: { ok: true } | { ok: false; error: string }) => void
  ) => void;
};

export type ServerToClientEvents = {
  roomState: (state: RoomPublicState) => void;
};
