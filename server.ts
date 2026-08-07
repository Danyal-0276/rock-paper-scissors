import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { Server } from "socket.io";
import {
  applyScore,
  emptyScore,
  resolveRound,
} from "./src/lib/game/engine";
import type { Choice, RoundResult, Score, Seat } from "./src/lib/game/types";
import type {
  ClientToServerEvents,
  RoomPhase,
  RoomPublicState,
  ServerToClientEvents,
} from "./src/lib/socket/types";

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = Number(process.env.PORT || 3000);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

interface Room {
  code: string;
  players: { A: string | null; B: string | null };
  score: Score;
  locks: { A: Choice | null; B: Choice | null };
  lastRound: RoundResult | null;
  phase: RoomPhase;
}

const rooms = new Map<string, Room>();

function generateCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
}

function uniqueCode(): string {
  let code = generateCode();
  while (rooms.has(code)) code = generateCode();
  return code;
}

function seatOf(room: Room, socketId: string): Seat | null {
  if (room.players.A === socketId) return "A";
  if (room.players.B === socketId) return "B";
  return null;
}

function buildPublicState(
  room: Room,
  socketId: string,
  opponentLeft = false
): RoomPublicState {
  const you = seatOf(room, socketId);
  const waiting = !room.players.A || !room.players.B;
  const youLocked = you ? room.locks[you] !== null : false;
  const opponentLocked = you
    ? room.locks[you === "A" ? "B" : "A"] !== null
    : false;

  return {
    code: room.code,
    you,
    waiting,
    opponentLeft,
    phase: waiting ? "waiting" : room.phase,
    score: { ...room.score },
    youLocked,
    opponentLocked,
    lastRound: room.phase === "revealed" ? room.lastRound : null,
    players: { ...room.players },
  };
}

function emitRoom(
  io: Server<ClientToServerEvents, ServerToClientEvents>,
  room: Room,
  opponentLeftIds: Set<string> = new Set()
) {
  for (const id of [room.players.A, room.players.B]) {
    if (!id) continue;
    io.to(id).emit(
      "roomState",
      buildPublicState(room, id, opponentLeftIds.has(id))
    );
  }
}

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  const io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, {
    path: "/api/socketio",
  });

  io.on("connection", (socket) => {
    let joinedCode: string | null = null;

    socket.on("createRoom", (callback) => {
      try {
        const code = uniqueCode();
        const room: Room = {
          code,
          players: { A: socket.id, B: null },
          score: emptyScore(),
          locks: { A: null, B: null },
          lastRound: null,
          phase: "picking",
        };
        rooms.set(code, room);
        joinedCode = code;
        socket.join(code);
        callback({ ok: true, state: buildPublicState(room, socket.id) });
      } catch {
        callback({ ok: false, error: "Could not create room." });
      }
    });

    socket.on("joinRoom", (rawCode, callback) => {
      const code = (rawCode || "").trim().toUpperCase();
      const room = rooms.get(code);
      if (!room) {
        callback({
          ok: false,
          error: "Room not found. Check the code and try again.",
        });
        return;
      }
      if (room.players.A === socket.id || room.players.B === socket.id) {
        joinedCode = code;
        socket.join(code);
        callback({ ok: true, state: buildPublicState(room, socket.id) });
        return;
      }
      if (room.players.A && room.players.B) {
        callback({ ok: false, error: "This room is already full." });
        return;
      }
      if (!room.players.A) room.players.A = socket.id;
      else room.players.B = socket.id;

      joinedCode = code;
      socket.join(code);
      room.phase = "picking";
      callback({ ok: true, state: buildPublicState(room, socket.id) });
      emitRoom(io, room);
    });

    socket.on("lockChoice", (choice, callback) => {
      if (!joinedCode) {
        callback({ ok: false, error: "You are not in a room." });
        return;
      }
      const room = rooms.get(joinedCode);
      if (!room) {
        callback({ ok: false, error: "Room no longer exists." });
        return;
      }
      if (!room.players.A || !room.players.B) {
        callback({ ok: false, error: "Waiting for opponent to join." });
        return;
      }
      if (room.phase !== "picking") {
        callback({ ok: false, error: "Round is already resolved. Start next round." });
        return;
      }
      const you = seatOf(room, socket.id);
      if (!you) {
        callback({ ok: false, error: "You are not a player in this room." });
        return;
      }
      if (room.locks[you]) {
        callback({ ok: false, error: "You already locked a choice." });
        return;
      }
      if (choice !== "rock" && choice !== "paper" && choice !== "scissors") {
        callback({ ok: false, error: "Invalid choice." });
        return;
      }

      room.locks[you] = choice;

      if (room.locks.A && room.locks.B) {
        const result = resolveRound(room.locks.A, room.locks.B);
        room.lastRound = result;
        room.score = applyScore(room.score, result);
        room.phase = "revealed";
      }

      callback({ ok: true });
      emitRoom(io, room);
    });

    socket.on("nextRound", (callback) => {
      if (!joinedCode) {
        callback({ ok: false, error: "You are not in a room." });
        return;
      }
      const room = rooms.get(joinedCode);
      if (!room) {
        callback({ ok: false, error: "Room no longer exists." });
        return;
      }
      if (!room.players.A || !room.players.B) {
        callback({ ok: false, error: "Need two players." });
        return;
      }
      room.locks = { A: null, B: null };
      room.lastRound = null;
      room.phase = "picking";
      callback({ ok: true });
      emitRoom(io, room);
    });

    socket.on("resetScores", (callback) => {
      if (!joinedCode) {
        callback({ ok: false, error: "You are not in a room." });
        return;
      }
      const room = rooms.get(joinedCode);
      if (!room) {
        callback({ ok: false, error: "Room no longer exists." });
        return;
      }
      room.score = emptyScore();
      room.locks = { A: null, B: null };
      room.lastRound = null;
      room.phase = "picking";
      callback({ ok: true });
      emitRoom(io, room);
    });

    socket.on("disconnect", () => {
      if (!joinedCode) return;
      const room = rooms.get(joinedCode);
      if (!room) return;

      const leftIds = new Set<string>();
      if (room.players.A === socket.id) {
        room.players.A = null;
        room.locks.A = null;
        if (room.players.B) leftIds.add(room.players.B);
      }
      if (room.players.B === socket.id) {
        room.players.B = null;
        room.locks.B = null;
        if (room.players.A) leftIds.add(room.players.A);
      }

      room.phase = "picking";
      room.lastRound = null;

      if (!room.players.A && !room.players.B) {
        rooms.delete(joinedCode);
        return;
      }

      emitRoom(io, room, leftIds);
    });
  });

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
