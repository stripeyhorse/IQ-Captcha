<div align="center">

# IQ Captcha

### Prove your intelligence before you can proceed.

An IQ-based CAPTCHA system that replaces annoying image puzzles with genuinely challenging cognitive questions. Score 60%+ or get blocked.

[Live Demo](#) · [Report Bug](#) · [Request Feature](#)

![SvelteKit](https://img.shields.io/badge/SvelteKit-2.x-ff3e00?style=flat-square&logo=svelte&logoColor=white)
![Svelte](https://img.shields.io/badge/Svelte-5-ff3e00?style=flat-square&logo=svelte&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-latest-fbf0df?style=flat-square&logo=bun&logoColor=black)

</div>

---

## What is this?

Traditional CAPTCHAs are broken. Clicking on traffic lights doesn't prove anything. **IQ Captcha** takes a different approach: present users with genuinely hard cognitive challenges and require a 60%+ pass rate. Questions span logic, sequences, math, patterns, spatial reasoning, and analogies — all calibrated for 120+ IQ territory.

## Features

- **30+ curated questions** across 6 cognitive categories (sequences, logic, math, patterns, spatial, analogies)
- **IQ estimation algorithm** — combines question difficulty, accuracy, and response speed into a single score
- **Time pressure** — per-question timers (15–45s) and a 5-minute total session limit
- **Animated UI** — glassmorphism, gradient effects, and 5 custom CSS animations
- **Zero dependencies** — no database, no external APIs, no auth providers
- **Dark theme** — because light mode is a war crime

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [SvelteKit](https://kit.svelte.dev/) |
| UI | [Svelte 5](https://svelte.dev/) (runes syntax) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Build | [Vite 6](https://vitejs.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) (strict mode) |
| Package Manager | [Bun](https://bun.sh/) |

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0+)

### Installation

```bash
git clone <your-repo-url>
cd iq-captcha
bun install
```

### Development

```bash
bun dev
```

Open [http://localhost:5173](http://localhost:5173).

### Production

```bash
bun build
bun preview
```

## How It Works

### User Flow

1. **Landing page** — dark-themed hero with animated background orbs and a "Prove Your Intelligence" button
2. **Quiz** — 5 randomly selected questions with countdown timers and progress navigation
3. **Results** — circular score gauge, estimated IQ, per-question breakdown with explanations, pass/fail verdict

### IQ Estimation

```
IQ = 100 + difficultyBonus + accuracyBonus + speedBonus
```

| Factor | Formula |
|--------|---------|
| Difficulty | `(avgDifficulty - 3) × 15` |
| Accuracy | `percentage × 0.4` |
| Speed | `max(0, (120 - elapsed) × 0.1)` |

Pass threshold: **60% correct**.

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/captcha` | Creates a session, returns 5 random questions (without answers) |
| `POST` | `/api/captcha` | Validates answers, returns score, IQ estimate, and pass/fail |

Sessions are stored in-memory with httpOnly cookies and auto-expire after 10 minutes.

## Question Categories

| Category | Example |
|----------|---------|
| Sequences | Fibonacci, look-and-say, primes, cubes |
| Logic | Syllogisms, liar paradox, balance scale |
| Math | Bat & ball, Gauss sum, snail problem |
| Patterns | Clock angles, paper folding, number grids |
| Spatial | Painted cube |
| Analogies | Bird:Sky :: Pen:Writer |

## Scripts

| Command | Description |
|---------|-------------|
| `bun dev` | Start development server |
| `bun build` | Build for production |
| `bun preview` | Preview production build |
| `bun check` | Run svelte-check |
| `bun lint` | Run ESLint |
| `bun format` | Format with Prettier |

## Project Structure

```
iq-captcha/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   └── IQCaptcha.svelte    # Main CAPTCHA widget
│   │   └── server/
│   │       └── questions.ts         # Question bank (30+ questions)
│   └── routes/
│       ├── +page.svelte             # Landing page
│       └── api/captcha/
│           └── +server.ts           # Session + validation API
├── svelte.config.js
├── vite.config.ts
└── package.json
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT
