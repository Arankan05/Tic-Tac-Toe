# Tic Tac Toe

An interactive, animated edition of Tic Tac Toe built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Play offline against a friend or test your skills against our unbeatable Minimax AI!

## ⚡ Key Features

- **Cyber Neon Theme**: Dark mode interface featuring glassmorphic overlays, vibrant gradients, and floating, breathing ambient neon lights.
- **Unbeatable Minimax AI**: Play against an advanced computer opponent. In *Impossible* mode, the AI evaluates all future moves using the recursive Minimax decision tree (with depth penalties) and will never lose.
- **Web Audio Sound Effects**: Retro-futuristic plucks, arpeggios, and draw signals synthesized dynamically in real-time using the browser's native **HTML Web Audio API** (requires no external audio files).
- **Responsive Animations**: Squares scale on hover, click, and spring-bounce into place. Status bars transition smoothly using Framer Motion's `AnimatePresence`.
- **Persisted Stats Scoreboard**: Automatically tracks and saves player wins and draw counts into the browser's `localStorage`.
- **Mobile Friendly**: Fully optimized for mobile viewports, tablets, and desktop resolutions.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19, Vite, HTML5
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Special Effects**: React Confetti (triggered upon winning)
- **Audio**: Web Audio API (Synthesizers)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone or download this project workspace.
2. Open a terminal inside the root directory and install dependencies:
   ```bash
   npm install
   ```

3. Start the local Vite development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

---

## 🧠 Behind the AI: Minimax

The AI in **Impossible Mode** utilizes the classic game theory algorithm **Minimax**:
1. The AI (Player O) evaluates every possible grid cell choice recursively.
2. It assumes the human (Player X) will play optimally to minimize O's score, while O plays to maximize it.
3. Wins are evaluated as `10 - depth` (to incentivize winning faster), and losses as `-10 + depth` (to delay losing as long as possible).
4. Because the search space is limited (at most 9! combinations), the calculation finishes in milliseconds, ensuring a seamless, unbeatable gaming experience.
