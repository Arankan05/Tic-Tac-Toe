import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";

import Header from "./assets/components/Header";
import GameMode from "./assets/components/GameMode";
import DifficultySelector from "./assets/components/DifficultySelector";
import ScoreBoard from "./assets/components/ScoreBoard";
import Board from "./assets/components/Board";
import ThemeEffects from "./assets/components/ThemeEffects";

// ==========================================
// THEME CONFIGURATIONS (5 Curated Themes)
// ==========================================
const themes = {
  standard: {
    name: "Standard",
    bgClass: "bg-zinc-950",
    glow1: "bg-slate-500/5",
    glow2: "bg-zinc-500/5",
    cardClass: "bg-zinc-900/60 border-zinc-800/80 hover:border-slate-500/20",
    textClass: "text-zinc-200",
    titleClass: "from-zinc-100 via-slate-300 to-zinc-400 drop-shadow-[0_0_15px_rgba(244,244,245,0.25)]",
    xStyle: "border-slate-500 text-slate-300 shadow-[0_0_15px_rgba(148,163,184,0.3)] bg-zinc-800/80",
    oStyle: "border-zinc-700 text-zinc-400 shadow-[0_0_15px_rgba(161,161,170,0.3)] bg-zinc-800/80",
    emptyStyle: "border-zinc-800 text-transparent bg-zinc-900/40 hover:border-slate-500 hover:shadow-[0_0_12px_rgba(148,163,184,0.2)] hover:bg-zinc-800/50",
    xCardClass: "bg-zinc-950/40 border border-slate-500/20 shadow-[0_0_15px_rgba(148,163,184,0.05)]",
    oCardClass: "bg-zinc-950/40 border border-zinc-700/20 shadow-[0_0_15px_rgba(161,161,170,0.05)]",
    drawCardClass: "bg-zinc-950/40 border border-zinc-800/30",
    xColor: "text-slate-300",
    oColor: "text-zinc-400",
    drawColor: "text-slate-400",
    buttonX: "bg-slate-500 text-white border-slate-400 shadow-[0_0_20px_rgba(148,163,184,0.5)]",
    buttonO: "bg-zinc-700 text-white border-zinc-600 shadow-[0_0_20px_rgba(113,113,122,0.5)]",
    inactiveButton: "bg-zinc-900/50 text-zinc-500 border-zinc-850 hover:text-slate-300 hover:border-slate-500/50 hover:shadow-[0_0_15px_rgba(148,163,184,0.25)]",
    xGlowClass: "text-slate-300 border-slate-500/40 bg-slate-950/20 shadow-[0_0_15px_rgba(148,163,184,0.3)]",
    oGlowClass: "text-zinc-400 border-zinc-700/40 bg-zinc-950/20 shadow-[0_0_15px_rgba(161,161,170,0.3)]",
    drawGlowClass: "text-slate-400 border-slate-800/40 bg-slate-950/20 shadow-[0_0_15px_rgba(148,163,184,0.2)]",
    thinkingClass: "text-zinc-450 font-bold",
    turnXClass: "text-slate-300 bg-slate-950/30 border border-slate-500/20",
    turnOClass: "text-zinc-400 bg-zinc-950/30 border border-zinc-700/20"
  },
  nature: {
    name: "Nature",
    bgClass: "bg-stone-950",
    glow1: "bg-emerald-500/10 animate-float-cyan",
    glow2: "bg-lime-500/10 animate-float-purple",
    cardClass: "bg-stone-900/60 border-stone-800/80 hover:border-emerald-500/20",
    textClass: "text-stone-200",
    titleClass: "from-emerald-400 via-teal-300 to-lime-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.35)]",
    xStyle: "border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)] bg-stone-800/80",
    oStyle: "border-lime-500 text-lime-400 shadow-[0_0_15px_rgba(132,204,22,0.4)] bg-stone-800/80",
    emptyStyle: "border-stone-800 text-transparent bg-stone-950/40 hover:border-emerald-400 hover:shadow-[0_0_12px_rgba(16,185,129,0.25)] hover:bg-stone-800/50",
    xCardClass: "bg-stone-950/40 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]",
    oCardClass: "bg-stone-950/40 border border-lime-500/20 shadow-[0_0_15px_rgba(132,204,22,0.05)]",
    drawCardClass: "bg-stone-950/40 border border-stone-800/30",
    xColor: "text-emerald-400",
    oColor: "text-lime-400",
    drawColor: "text-amber-400",
    buttonX: "bg-emerald-500 text-white border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.5)]",
    buttonO: "bg-lime-600 text-white border-lime-500 shadow-[0_0_20px_rgba(132,204,22,0.5)]",
    inactiveButton: "bg-stone-900/50 text-stone-500 border-stone-850 hover:text-emerald-400 hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.25)]",
    xGlowClass: "text-emerald-400 border-emerald-500/40 bg-emerald-950/20 shadow-[0_0_15px_rgba(16,185,129,0.3)]",
    oGlowClass: "text-lime-400 border-lime-500/40 bg-lime-950/20 shadow-[0_0_15px_rgba(132,204,22,0.3)]",
    drawGlowClass: "text-amber-400 border-amber-500/40 bg-amber-950/20 shadow-[0_0_15px_rgba(245,158,11,0.3)]",
    thinkingClass: "text-lime-400 font-bold",
    turnXClass: "text-emerald-400 bg-emerald-950/30 border border-emerald-500/20",
    turnOClass: "text-lime-400 bg-lime-950/30 border border-lime-500/20"
  },
  neon: {
    name: "Neon",
    bgClass: "bg-slate-950",
    glow1: "bg-cyan-500/10 animate-float-cyan",
    glow2: "bg-purple-500/10 animate-float-purple",
    cardClass: "bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 hover:border-cyan-500/20",
    textClass: "text-slate-200",
    titleClass: "from-cyan-400 via-teal-300 to-purple-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]",
    xStyle: "border-cyan-500 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)] bg-slate-800/80",
    oStyle: "border-purple-500 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)] bg-slate-800/80",
    emptyStyle: "border-slate-700/80 text-transparent bg-slate-900/40 hover:border-cyan-400 hover:shadow-[0_0_12px_rgba(6,182,212,0.25)] hover:bg-slate-800/50",
    xCardClass: "bg-slate-950/40 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.05)]",
    oCardClass: "bg-slate-950/40 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.05)]",
    drawCardClass: "bg-slate-950/40 border border-slate-700/30",
    xColor: "text-cyan-400",
    oColor: "text-purple-400",
    drawColor: "text-amber-400",
    buttonX: "bg-cyan-500 text-white border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)]",
    buttonO: "bg-purple-600 text-white border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.6)]",
    inactiveButton: "bg-slate-900/50 text-slate-400 border-slate-800 hover:text-cyan-400 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.35)]",
    xGlowClass: "text-cyan-400 border-cyan-500/40 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.3)]",
    oGlowClass: "text-purple-400 border-purple-500/40 bg-purple-950/20 shadow-[0_0_15px_rgba(168,85,247,0.3)]",
    drawGlowClass: "text-amber-400 border-amber-500/40 bg-amber-950/20 shadow-[0_0_15px_rgba(245,158,11,0.3)]",
    thinkingClass: "text-purple-400 font-bold",
    turnXClass: "text-cyan-400 bg-cyan-950/30 border border-cyan-500/20",
    turnOClass: "text-purple-400 bg-purple-950/30 border border-purple-500/20"
  },
  water: {
    name: "Water",
    bgClass: "bg-sky-955",
    glow1: "bg-blue-500/10 animate-float-cyan",
    glow2: "bg-teal-500/10 animate-float-purple",
    cardClass: "bg-sky-900/40 border-sky-850 hover:border-teal-500/20",
    textClass: "text-sky-100",
    titleClass: "from-sky-400 via-cyan-300 to-teal-400 drop-shadow-[0_0_15px_rgba(14,165,233,0.4)]",
    xStyle: "border-sky-500 text-sky-400 shadow-[0_0_15px_rgba(14,165,233,0.4)] bg-sky-950/80",
    oStyle: "border-teal-500 text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.4)] bg-sky-950/80",
    emptyStyle: "border-sky-850 text-transparent bg-sky-950/40 hover:border-sky-400 hover:shadow-[0_0_12px_rgba(14,165,233,0.25)] hover:bg-sky-900/30",
    xCardClass: "bg-sky-950/40 border border-sky-500/20 shadow-[0_0_15px_rgba(14,165,233,0.05)]",
    oCardClass: "bg-sky-950/40 border border-teal-500/20 shadow-[0_0_15px_rgba(20,184,166,0.05)]",
    drawCardClass: "bg-sky-950/40 border border-sky-900/30",
    xColor: "text-sky-400",
    oColor: "text-teal-400",
    drawColor: "text-cyan-400",
    buttonX: "bg-sky-500 text-white border-sky-400 shadow-[0_0_20px_rgba(14,165,233,0.5)]",
    buttonO: "bg-teal-600 text-white border-teal-500 shadow-[0_0_20px_rgba(20,184,166,0.5)]",
    inactiveButton: "bg-sky-950/50 text-sky-400 border-sky-900 hover:text-sky-300 hover:border-sky-500/50 hover:shadow-[0_0_15px_rgba(14,165,233,0.25)]",
    xGlowClass: "text-sky-400 border-sky-500/40 bg-sky-950/20 shadow-[0_0_15px_rgba(14,165,233,0.3)]",
    oGlowClass: "text-teal-400 border-teal-500/40 bg-teal-950/20 shadow-[0_0_15px_rgba(20,184,166,0.3)]",
    drawGlowClass: "text-cyan-400 border-cyan-500/40 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.3)]",
    thinkingClass: "text-teal-400 font-bold",
    turnXClass: "text-sky-400 bg-sky-950/30 border border-sky-500/20",
    turnOClass: "text-teal-400 bg-sky-950/30 border border-teal-500/20"
  },
  space: {
    name: "Space",
    bgClass: "bg-neutral-950",
    glow1: "bg-fuchsia-500/10 animate-float-cyan",
    glow2: "bg-indigo-500/10 animate-float-purple",
    cardClass: "bg-neutral-900/50 border-neutral-800 hover:border-fuchsia-500/20",
    textClass: "text-neutral-200",
    titleClass: "from-fuchsia-400 via-rose-350 to-indigo-500 drop-shadow-[0_0_15px_rgba(217,70,239,0.45)]",
    xStyle: "border-fuchsia-500 text-fuchsia-400 shadow-[0_0_15px_rgba(217,70,239,0.4)] bg-neutral-800/80",
    oStyle: "border-indigo-500 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.4)] bg-neutral-800/80",
    emptyStyle: "border-neutral-850 text-transparent bg-neutral-950/40 hover:border-fuchsia-400 hover:shadow-[0_0_12px_rgba(217,70,239,0.25)] hover:bg-neutral-800/50",
    xCardClass: "bg-neutral-950/40 border border-fuchsia-500/20 shadow-[0_0_15px_rgba(217,70,239,0.05)]",
    oCardClass: "bg-neutral-950/40 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.05)]",
    drawCardClass: "bg-neutral-950/40 border border-neutral-800/30",
    xColor: "text-fuchsia-400",
    oColor: "text-indigo-400",
    drawColor: "text-rose-400",
    buttonX: "bg-fuchsia-500 text-white border-fuchsia-400 shadow-[0_0_20px_rgba(217,70,239,0.5)]",
    buttonO: "bg-indigo-600 text-white border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)]",
    inactiveButton: "bg-neutral-900/50 text-neutral-400 border-neutral-800 hover:text-fuchsia-400 hover:border-fuchsia-500/50 hover:shadow-[0_0_15px_rgba(217,70,239,0.25)]",
    xGlowClass: "text-fuchsia-400 border-fuchsia-500/40 bg-fuchsia-950/20 shadow-[0_0_15px_rgba(217,70,239,0.3)]",
    oGlowClass: "text-indigo-400 border-indigo-500/40 bg-indigo-950/20 shadow-[0_0_15px_rgba(99,102,241,0.3)]",
    drawGlowClass: "text-rose-400 border-rose-500/40 bg-rose-950/20 shadow-[0_0_15px_rgba(244,63,94,0.3)]",
    thinkingClass: "text-indigo-400 font-bold",
    turnXClass: "text-fuchsia-400 bg-fuchsia-950/30 border border-fuchsia-500/20",
    turnOClass: "text-indigo-400 bg-indigo-950/30 border border-indigo-500/20"
  }
};

// ==========================================
// PURE UTILITIES & STATIC CONSTANTS
// ==========================================

// Game winning combinations
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// Helper to determine board status (returns "X", "O", or null)
const checkWinner = (currentBoard) => {
  for (let combination of winningCombinations) {
    const [a, b, c] = combination;
    if (
      currentBoard[a] &&
      currentBoard[a] === currentBoard[b] &&
      currentBoard[a] === currentBoard[c]
    ) {
      return currentBoard[a];
    }
  }
  return null;
};

// Helper to determine the winning combination (returns [a, b, c] or null)
const getWinningCombination = (currentBoard) => {
  for (let combination of winningCombinations) {
    const [a, b, c] = combination;
    if (
      currentBoard[a] &&
      currentBoard[a] === currentBoard[b] &&
      currentBoard[a] === currentBoard[c]
    ) {
      return combination;
    }
  }
  return null;
};

// Static evaluation function scoring the board state for Minimax
const evaluateBoard = (tempBoard, depth, aiSymbol, humanSymbol) => {
  const scoreWinner = checkWinner(tempBoard);
  if (scoreWinner === aiSymbol) return 10 - depth; // Win faster, lose slower
  if (scoreWinner === humanSymbol) return -10 + depth;
  if (!tempBoard.includes(null)) return 0; // Draw
  return null;
};

// The recursive Minimax decision function
const minimax = (tempBoard, depth, isMaximizing, aiSymbol, humanSymbol) => {
  const score = evaluateBoard(tempBoard, depth, aiSymbol, humanSymbol);
  if (score !== null) {
    return score;
  }

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (tempBoard[i] === null) {
        tempBoard[i] = aiSymbol; // Simulate AI move
        const currentScore = minimax(tempBoard, depth + 1, false, aiSymbol, humanSymbol);
        tempBoard[i] = null; // Revert
        bestScore = Math.max(bestScore, currentScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (tempBoard[i] === null) {
        tempBoard[i] = humanSymbol; // Simulate Human move
        const currentScore = minimax(tempBoard, depth + 1, true, aiSymbol, humanSymbol);
        tempBoard[i] = null; // Revert
        bestScore = Math.min(bestScore, currentScore);
      }
    }
    return bestScore;
  }
};

// Find the optimal move offset using Minimax
const findBestMove = (currentBoard, aiSymbol, humanSymbol) => {
  let bestScore = -Infinity;
  let bestMove = -1;

  const tempBoard = [...currentBoard];

  for (let i = 0; i < 9; i++) {
    if (tempBoard[i] === null) {
      tempBoard[i] = aiSymbol; // Try simulate
      const score = minimax(tempBoard, 0, false, aiSymbol, humanSymbol);
      tempBoard[i] = null; // Revert

      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  return bestMove;
};

// Color mappings for the welcome screen illustration
const strokeColors = {
  standard: { grid: "#4B5563", x: "#94A3B8", o: "#4B5563" },
  nature: { grid: "#059669", x: "#34D399", o: "#A3E635" },
  neon: { grid: "#0891B2", x: "#22D3EE", o: "#A855F7" },
  water: { grid: "#0284C7", x: "#38BDF8", o: "#14B8A6" },
  space: { grid: "#C084FC", x: "#F472B6", o: "#6366F1" }
};

// ==========================================
// MAIN COMPONENT
// ==========================================

function App() {
  // --- Local / Offline Scoreboard State (persisted using localStorage) ---
  const [scores, setScores] = useState(() => {
    const saved = localStorage.getItem("cyber_tictactoe_scores");
    return saved ? JSON.parse(saved) : { xWins: 0, oWins: 0, draws: 0 };
  });

  // Save scores to local storage on update
  useEffect(() => {
    localStorage.setItem("cyber_tictactoe_scores", JSON.stringify(scores));
  }, [scores]);

  // --- Theme State (persisted using localStorage) ---
  const [themeName, setThemeName] = useState(() => {
    const saved = localStorage.getItem("cyber_tictactoe_theme");
    return saved && themes[saved] ? saved : "neon";
  });

  // Fetch active theme configurations
  const theme = themes[themeName] || themes.neon;
  const strokeColor = strokeColors[themeName] || strokeColors.neon;

  // --- Game Mode & AI Difficulty States ---
  const [isComputerMode, setIsComputerMode] = useState(false);
  const [difficulty, setDifficulty] = useState("easy"); // "easy" or "impossible"
  const [playerSymbol, setPlayerSymbol] = useState("X"); // "X" or "O"
  const [showWelcome, setShowWelcome] = useState(true);
  const [loadingText, setLoadingText] = useState("Initializing grid...");

  // --- Core Game Grid States ---
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true); // Player X (Human) vs Player O (AI / Opponent)
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [isComputerThinking, setIsComputerThinking] = useState(false);

  // --- Sound Effects using HTML Web Audio API (No files required) ---
  const playSound = (type) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      if (type === "click") {
        // Short cyber pop sound
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === "ready") {
        // High-tech welcome chime
        const notes = [523.25, 659.25]; // C5 -> E5
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
          gain.gain.setValueAtTime(0.04, ctx.currentTime + idx * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.15);
          osc.start(ctx.currentTime + idx * 0.1);
          osc.stop(ctx.currentTime + idx * 0.1 + 0.2);
        });
      } else if (type === "win") {
        // Cyber synth arpeggio win melody
        const melody = [261.63, 329.63, 392.00, 523.25]; // C4 -> E4 -> G4 -> C5
        melody.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
          gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.07 + 0.18);
          osc.start(ctx.currentTime + idx * 0.07);
          osc.stop(ctx.currentTime + idx * 0.07 + 0.2);
        });
      } else if (type === "draw") {
        // Descending cyber sci-fi buzz
        const buzz = [220, 180, 150];
        buzz.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
          gain.gain.setValueAtTime(0.05, ctx.currentTime + idx * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.22);
          osc.start(ctx.currentTime + idx * 0.1);
          osc.stop(ctx.currentTime + idx * 0.1 + 0.25);
        });
      }
    } catch (e) {
      console.warn("Audio Context is blocked or unsupported: ", e);
    }
  };

  // --- Confetti Window Sizer ---
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 400,
    height: typeof window !== "undefined" ? window.innerHeight : 800
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle welcome screen timeouts and chime
  useEffect(() => {
    if (!showWelcome) return;

    const t1 = setTimeout(() => setLoadingText("Loading theme particles..."), 700);
    const t2 = setTimeout(() => setLoadingText("Optimizing AI systems..."), 1400);
    const t3 = setTimeout(() => {
      setLoadingText("Ready!");
      playSound("ready");
    }, 2200);
    const t4 = setTimeout(() => {
      setShowWelcome(false);
    }, 2850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [showWelcome]);

  // --- Handlers ---

  // Click handler on board cells
  const handleClick = (index) => {
    // Block action if game is finished, occupied, or thinking
    const isComputerTurn = isComputerMode && ((playerSymbol === "X" && !isXTurn) || (playerSymbol === "O" && isXTurn));
    if (
      board[index] ||
      winner ||
      isDraw ||
      isComputerThinking ||
      isComputerTurn
    ) {
      return;
    }

    playSound("click");

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);

    // Evaluate outcome
    const nextWinner = checkWinner(newBoard);
    if (nextWinner) {
      setWinner(nextWinner);
      setWinningLine(getWinningCombination(newBoard));
      playSound("win");
      setScores((prev) => ({
        ...prev,
        xWins: nextWinner === "X" ? prev.xWins + 1 : prev.xWins,
        oWins: nextWinner === "O" ? prev.oWins + 1 : prev.oWins
      }));
    } else if (!newBoard.includes(null)) {
      setIsDraw(true);
      playSound("draw");
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    } else {
      setIsXTurn(!isXTurn);
      if (isComputerMode) {
        setIsComputerThinking(true);
      }
    }
  };

  // Trigger Computer AI Move inside useEffect hook
  useEffect(() => {
    const isComputerTurn = isComputerMode && ((playerSymbol === "X" && !isXTurn) || (playerSymbol === "O" && isXTurn));

    if (isComputerTurn && !winner && !isDraw) {
      setIsComputerThinking(true);

      const timer = setTimeout(() => {
        const emptySquares = board
          .map((value, idx) => (value === null ? idx : null))
          .filter((value) => value !== null);

        if (emptySquares.length > 0) {
          const aiSymbol = playerSymbol === "X" ? "O" : "X";
          const humanSymbol = playerSymbol;

          const selectedIndex =
            difficulty === "easy"
              ? emptySquares[Math.floor(Math.random() * emptySquares.length)]
              : findBestMove(board, aiSymbol, humanSymbol);

          if (selectedIndex !== -1) {
            const newBoard = [...board];
            newBoard[selectedIndex] = aiSymbol;
            setBoard(newBoard);
            playSound("click");

            const nextWinner = checkWinner(newBoard);
            if (nextWinner) {
              setWinner(nextWinner);
              setWinningLine(getWinningCombination(newBoard));
              playSound("win");
              setScores((prev) => ({
                ...prev,
                xWins: nextWinner === "X" ? prev.xWins + 1 : prev.xWins,
                oWins: nextWinner === "O" ? prev.oWins + 1 : prev.oWins
              }));
            } else if (!newBoard.includes(null)) {
              setIsDraw(true);
              playSound("draw");
              setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
            } else {
              setIsXTurn(playerSymbol === "X");
            }
          }
        }
        setIsComputerThinking(false);
      }, 600); // 600ms AI latency delay

      return () => clearTimeout(timer);
    }
  }, [isComputerMode, isXTurn, board, winner, isDraw, difficulty, playerSymbol]);

  // Restart Round
  const restartGame = () => {
    playSound("click");
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
    setWinningLine(null);
    setIsDraw(false);
    setIsComputerThinking(false);
  };

  // Change game modes and restart session
  const selectGameMode = (selectedMode) => {
    playSound("click");
    setIsComputerMode(selectedMode);
    
    // Reset Board and Scores
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
    setWinningLine(null);
    setIsDraw(false);
    setIsComputerThinking(false);
    setScores({ xWins: 0, oWins: 0, draws: 0 });
  };

  // Select player symbol and reset session
  const selectPlayerSymbol = (symbol) => {
    playSound("click");
    setPlayerSymbol(symbol);
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
    setWinningLine(null);
    setIsDraw(false);
    setIsComputerThinking(false);
  };

  // Reset local scores
  const resetScores = () => {
    playSound("click");
    setScores({ xWins: 0, oWins: 0, draws: 0 });
  };

  // Configure Scoreboard Player Labels based on modes
  const xLabel = isComputerMode
    ? (playerSymbol === "X" ? "X (You)" : "CPU (X)")
    : "X (P1)";
  const oLabel = isComputerMode
    ? (playerSymbol === "O" ? "O (You)" : "CPU (O)")
    : "O (P2)";

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center px-4 py-4 relative overflow-hidden transition-all duration-500 ${theme.bgClass}`}>
      
      {/* Dynamic theme particles background effects */}
      <ThemeEffects themeName={themeName} />
      
      {/* Confetti celebration for game wins */}
      {winner && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={150}
          recycle={false}
        />
      )}

      {/* Background Animated Theme-matched Glows */}
      <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-all duration-700 ${theme.glow1}`} />
      <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-all duration-700 ${theme.glow2}`} />

      <AnimatePresence mode="wait">
        {showWelcome ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={`backdrop-blur-xl border transition-all duration-500 p-8 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] w-full max-w-md relative z-10 text-center flex flex-col justify-between py-12 ${theme.cardClass} min-h-[520px]`}
          >
            {/* Top section: Status badge */}
            <div className="flex justify-center">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border bg-slate-950/40 ${
                themeName === "standard" ? "text-slate-400 border-slate-800" :
                themeName === "nature" ? "text-emerald-400 border-emerald-950/80" :
                themeName === "neon" ? "text-cyan-400 border-cyan-950/80" :
                themeName === "water" ? "text-sky-400 border-sky-950/80" :
                "text-fuchsia-400 border-fuchsia-950/80"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                  themeName === "standard" ? "bg-slate-400" :
                  themeName === "nature" ? "bg-emerald-400" :
                  themeName === "neon" ? "bg-cyan-400" :
                  themeName === "water" ? "bg-sky-400" :
                  "bg-fuchsia-400"
                }`}></span>
                {theme.name} Edition Active
              </span>
            </div>

            {/* Middle section: Animated SVG & Typography */}
            <div className="my-6">
              {/* SVG drawing Tic Tac Toe Grid */}
              <svg width="90" height="90" viewBox="0 0 100 100" className="mx-auto mb-6">
                {/* Vertical grid line 1 */}
                <motion.line 
                  x1="33" y1="5" x2="33" y2="95" 
                  stroke={strokeColor.grid} strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: "easeInOut" }}
                />
                {/* Vertical grid line 2 */}
                <motion.line 
                  x1="66" y1="5" x2="66" y2="95" 
                  stroke={strokeColor.grid} strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: "easeInOut" }}
                />
                {/* Horizontal grid line 1 */}
                <motion.line 
                  x1="5" y1="33" x2="95" y2="33" 
                  stroke={strokeColor.grid} strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: "easeInOut" }}
                />
                {/* Horizontal grid line 2 */}
                <motion.line 
                  x1="5" y1="66" x2="95" y2="66" 
                  stroke={strokeColor.grid} strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeInOut" }}
                />
                
                {/* Draw X in center square */}
                <motion.line 
                  x1="43" y1="43" x2="57" y2="57"
                  stroke={strokeColor.x} strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3, delay: 1.0, ease: "easeOut" }}
                />
                <motion.line 
                  x1="57" y1="43" x2="43" y2="57"
                  stroke={strokeColor.x} strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3, delay: 1.15, ease: "easeOut" }}
                />
                
                {/* Draw O in top right square */}
                <motion.circle 
                  cx="83" cy="17" r="7"
                  fill="none" stroke={strokeColor.o} strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 1.45, ease: "easeOut" }}
                />
              </svg>

              {/* Title texts */}
              <span className="text-[11px] font-black tracking-[0.25em] text-slate-500 uppercase block mb-1">
                Welcome To
              </span>
              <h1 className={`text-4xl font-extrabold tracking-wider bg-gradient-to-r bg-clip-text text-transparent select-none uppercase ${theme.titleClass}`}>
                Tic Tac Toe
              </h1>
              <p className="text-[10px] font-bold text-slate-400 tracking-widest mt-2 uppercase opacity-80">
                Play Offline Edition
              </p>
            </div>

            {/* Bottom section: Loading Progress */}
            <div className="w-full">
              <div className="w-48 h-1 bg-slate-950/60 rounded-full overflow-hidden mx-auto border border-slate-900 shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)] mb-3">
                <motion.div 
                  className={`h-full bg-gradient-to-r ${
                    themeName === "standard" ? "from-slate-400 to-zinc-500" :
                    themeName === "nature" ? "from-emerald-400 to-lime-400" :
                    themeName === "neon" ? "from-cyan-400 to-purple-500" :
                    themeName === "water" ? "from-sky-400 to-teal-400" :
                    "from-fuchsia-400 to-indigo-500"
                  }`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                />
              </div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 h-3 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping"></span>
                {loadingText}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`backdrop-blur-xl border hover:border-cyan-500/20 transition-all duration-500 p-6 md:p-7 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] w-full max-w-md relative z-10 ${theme.cardClass}`}
          >
            
            {/* Title/Header Component */}
            <Header theme={theme} />

            {/* 5-Theme Selector Bar */}
            <div className="flex justify-center flex-wrap gap-1.5 mb-4 text-[9px] font-black uppercase tracking-wider">
              {Object.keys(themes).map((tKey) => (
                <button
                  key={tKey}
                  onClick={() => {
                    setThemeName(tKey);
                    localStorage.setItem("cyber_tictactoe_theme", tKey);
                    playSound("click");
                  }}
                  className={`px-2.5 py-1 rounded-full border transition-all duration-300 cursor-pointer ${
                    themeName === tKey
                      ? "bg-white text-slate-900 border-white font-black scale-105"
                      : "bg-slate-900/40 text-slate-500 border-slate-800/80 hover:text-slate-350 hover:border-slate-600"
                  }`}
                >
                  {themes[tKey].name}
                </button>
              ))}
            </div>

            {/* Game Mode Switcher */}
            <GameMode
              isComputerMode={isComputerMode}
              onModeChange={selectGameMode}
              theme={theme}
            />

            {/* Symbol Selector */}
            <div className="flex flex-col items-center mb-4">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1.5">
                Play As
              </span>
              <div className="flex gap-3 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => selectPlayerSymbol("X")}
                  className={`w-10 h-10 rounded-xl font-black border flex items-center justify-center transition-all duration-300 cursor-pointer text-lg ${
                    playerSymbol === "X"
                      ? theme.buttonX
                      : theme.inactiveButton
                  }`}
                >
                  X
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => selectPlayerSymbol("O")}
                  className={`w-10 h-10 rounded-xl font-black border flex items-center justify-center transition-all duration-300 cursor-pointer text-lg ${
                    playerSymbol === "O"
                      ? theme.buttonO
                      : theme.inactiveButton
                  }`}
                >
                  O
                </motion.button>
              </div>
            </div>

            {/* AI Difficulty Selector (animated entry if vs Computer is active) */}
            <AnimatePresence>
              {isComputerMode && (
                <DifficultySelector
                  difficulty={difficulty}
                  onChangeDifficulty={setDifficulty}
                />
              )}
            </AnimatePresence>

            {/* score display cards */}
            <ScoreBoard
              scores={scores}
              xLabel={xLabel}
              oLabel={oLabel}
              theme={theme}
            />

            {/* Playable Grid */}
            <Board
              board={board}
              handleClick={handleClick}
              theme={theme}
              winningLine={winningLine}
              strokeColor={strokeColor}
            />

            {/* Game Info and Reset Buttons */}
            <div className="mt-4 text-center flex flex-col items-center justify-center">
              
              {/* Status Display Area */}
              <div className="h-12 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {winner ? (
                    <motion.div
                      key="winner"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className={`text-xl font-extrabold tracking-wide uppercase px-6 py-1.5 rounded-xl border ${
                        winner === "X" ? theme.xGlowClass : theme.oGlowClass
                      }`}
                    >
                      🏆 Winner: {winner}
                    </motion.div>
                  ) : isDraw ? (
                    <motion.div
                      key="draw"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className={`text-xl font-extrabold tracking-wide uppercase px-6 py-1.5 rounded-xl border ${theme.drawGlowClass}`}
                    >
                      🤝 It's a Draw!
                    </motion.div>
                  ) : isComputerThinking ? (
                    <motion.p
                      key="thinking"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`text-lg font-bold animate-pulse flex items-center gap-2 ${theme.thinkingClass}`}
                    >
                      <span className="w-2 h-2 bg-current rounded-full animate-ping"></span>
                      Computer thinking...
                    </motion.p>
                  ) : (
                    <motion.p
                      key="turn"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-lg text-slate-300 font-semibold"
                    >
                      Current Turn:
                      <span className={`font-extrabold ml-2 px-3 py-1 rounded-lg ${
                        isXTurn ? theme.turnXClass : theme.turnOClass
                      }`}>
                        {isXTurn ? "X" : "O"}
                      </span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col items-center gap-2 mt-4">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={restartGame}
                  className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white px-8 py-2.5 rounded-xl font-bold transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.3)] hover:shadow-[0_0_25px_rgba(239,68,68,0.5)] cursor-pointer text-sm"
                >
                  Restart Game
                </motion.button>
                
                <button
                  onClick={resetScores}
                  className="text-[10px] text-slate-500 hover:text-red-400 mt-2 transition-colors duration-300 font-semibold uppercase tracking-widest cursor-pointer"
                >
                  Reset Scores
                </button>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;