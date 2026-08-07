"use client";

import { useState } from "react";

interface RoomCodePanelProps {
  code: string;
}

export function RoomCodePanel({ code }: RoomCodePanelProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="online-panel">
      <h2>Room code</h2>
      <p>Share this code so a friend can join from another device.</p>
      <div className="room-code" aria-live="polite">
        {code}
      </div>
      <div className="actions" style={{ marginTop: 0 }}>
        <button type="button" className="btn" onClick={copyCode}>
          {copied ? "Copied!" : "Copy code"}
        </button>
      </div>
    </div>
  );
}
