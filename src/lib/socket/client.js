"use client";

import { io } from "socket.io-client";

let socket = null;

export function getSocket() {
  if (typeof window === "undefined") {
    throw new Error("Socket is client-only");
  }
  if (!socket) {
    socket = io(window.location.origin, {
      path: "/api/socketio",
      autoConnect: true,
    });
  }
  return socket;
}
