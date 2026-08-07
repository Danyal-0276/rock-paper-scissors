# Rock Paper Scissors

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=nextdotjs)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Socket.io](https://img.shields.io/badge/Socket.io-4-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Rock Paper Scissors** is a Next.js web app with three ways to play:

1. **Local** — hot-seat on the same browser (Player 1 locks hidden, then Player 2)
2. **Vs Computer** — play against the AI with **Easy**, **Normal**, or **Hard** difficulty
3. **Online** — create a room, share a 6-character code, lock choices privately, reveal together (Socket.io)

Evolved from a vanilla HTML/CSS/JS game — same win rules and scoreboard idea, now with React state, SVG choice icons, and a navy cinematic UI.

## Features

- **Local hot-seat** — sequential lock/reveal so players cannot peek
- **AI difficulties** — Easy (often loses), Normal (random), Hard (counters frequent picks)
- **Online rooms** — host creates a code; guest joins; both lock; server reveals
- **Leaderboard** — wins / losses / draws per mode in browser `localStorage`
- **Polished UI** — Syne + DM Sans, Unsplash backdrop, circular choice buttons, result animations

## Architecture

```
Browser (Next.js App Router · JavaScript)
   │
   ├─ Local / Vs Computer  → pure JS game engine (+ AI) in the client
   │
   └─ Online               → Socket.io (create / join-by-code / lockChoice)
                                    │
                             Custom Node server (server.js)
                             Ephemeral in-memory rooms
```

## Project structure

```
rock-paper-scissors/
├── server.js
├── package.json
├── .env.example
├── public/assets/            # hero background + home art
├── README.md
└── src/
    ├── app/                  # Home, local, vs-computer, online, leaderboard
    ├── components/
    ├── hooks/
    ├── lib/game/
    ├── lib/stats/
    ├── lib/socket/
    └── styles/globals.css
```

## Leaderboard

Stats are **device-local** (no account / no server DB):

| Mode | Names tracked |
|------|----------------|
| Local | Custom Player 1 / Player 2 names |
| Vs Computer | `You` vs `Computer` |
| Online | Your nickname vs `Opponent` |

## Setup

### Prerequisites

- Node.js 20+

### Install & run

```bash
git clone https://github.com/Danyal-0276/rock-paper-scissors.git
cd rock-paper-scissors
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Online multiplayer needs the custom Node server (`npm run dev` / `npm start`). Long-lived Socket.io connections need a Node host (not plain Vercel serverless alone).

### Production

```bash
npm run build
npm start
```

## How to play online

1. Player A opens **Online** → sets nickname → **Create room** → copies the code  
2. Player B opens **Online** → enters the code → **Join room**  
3. Both lock rock / paper / scissors privately  
4. When both are locked, the round reveals and scores update  
5. Hit **Next round** to play again  

## Image credits

Background and home art photos from [Unsplash](https://unsplash.com).

## License

MIT — free to use and modify for learning.
