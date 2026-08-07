import Image from "next/image";
import Link from "next/link";
import { ModeCard } from "@/components/ModeCard";

export default function HomePage() {
  return (
    <main className="app-shell">
      <div className="home-hero-art">
        <Image
          src="/assets/home-art.jpg"
          alt="Hands ready for a game of rock paper scissors"
          width={800}
          height={800}
          priority
        />
      </div>
      <h1 className="brand">Rock Paper Scissors</h1>
      <p className="tagline">
        Local hot-seat, vs computer with three difficulties, or online rooms with
        a shareable join code — plus a personal leaderboard on this device.
      </p>

      <div className="mode-grid">
        <ModeCard
          href="/local"
          title="Local"
          description="Two players on the same device. Player 1 locks first (hidden), then Player 2."
          cta="Play locally"
        />
        <ModeCard
          href="/vs-computer"
          title="Vs Computer"
          description="Challenge the AI. Pick Easy, Normal, or Hard pattern-counter play."
          cta="Play vs AI"
        />
        <ModeCard
          href="/online"
          title="Online"
          description="Create a room, share the code, and lock choices privately across devices."
          cta="Play online"
        />
      </div>

      <div className="actions" style={{ marginTop: "2rem" }}>
        <Link href="/leaderboard" className="btn btn-ghost">
          View leaderboard
        </Link>
      </div>
    </main>
  );
}
