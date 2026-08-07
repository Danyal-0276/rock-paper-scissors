"use client";

import { useCallback, useEffect, useState } from "react";
import { getSocket } from "@/lib/socket/client";
import type { Choice } from "@/lib/game/types";
import type { RoomPublicState } from "@/lib/socket/types";

export function useOnlineGame(initialCode?: string) {
  const [connected, setConnected] = useState(false);
  const [room, setRoom] = useState<RoomPublicState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const socket = getSocket();
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onRoomState = (state: RoomPublicState) => {
      setRoom(state);
      setError(null);
    };

    setConnected(socket.connected);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("roomState", onRoomState);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("roomState", onRoomState);
    };
  }, []);

  useEffect(() => {
    if (!initialCode) return;
    const socket = getSocket();
    const code = initialCode.trim().toUpperCase();
    if (!code) return;

    const tryJoin = () => {
      setJoining(true);
      socket.emit("joinRoom", code, (payload) => {
        setJoining(false);
        if (!payload.ok) {
          setError(payload.error);
          return;
        }
        setRoom(payload.state);
      });
    };

    if (socket.connected) tryJoin();
    else socket.once("connect", tryJoin);
  }, [initialCode]);

  const createRoom = useCallback(() => {
    const socket = getSocket();
    setError(null);
    setJoining(true);
    const run = () => {
      socket.emit("createRoom", (payload) => {
        setJoining(false);
        if (!payload.ok) {
          setError(payload.error);
          return;
        }
        setRoom(payload.state);
      });
    };
    if (socket.connected) run();
    else socket.once("connect", run);
  }, []);

  const lockChoice = useCallback((choice: Choice) => {
    const socket = getSocket();
    socket.emit("lockChoice", choice, (payload) => {
      if (!payload.ok) setError(payload.error);
    });
  }, []);

  const nextRound = useCallback(() => {
    const socket = getSocket();
    socket.emit("nextRound", (payload) => {
      if (!payload.ok) setError(payload.error);
    });
  }, []);

  const resetScores = useCallback(() => {
    const socket = getSocket();
    socket.emit("resetScores", (payload) => {
      if (!payload.ok) setError(payload.error);
    });
  }, []);

  return {
    connected,
    room,
    error,
    joining,
    createRoom,
    lockChoice,
    nextRound,
    resetScores,
    setError,
  };
}
