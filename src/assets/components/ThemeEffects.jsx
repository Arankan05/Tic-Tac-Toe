import { useState } from "react";

function ThemeEffects({ themeName }) {
  // Initialize a stable set of random particle seeds on mount to avoid useEffect triggers
  const [particles] = useState(() => {
    const list = [];
    for (let i = 0; i < 40; i++) {
      list.push({
        id: i,
        left: Math.random() * 100, // random x-position percent
        top: Math.random() * 100,  // random y-position
        size: Math.random() * 12 + 6, // random diameter sizing in px
        delay: Math.random() * 8,   // animation delay offset
        duration: Math.random() * 10 + 6 // speed timing
      });
    }
    return list;
  });

  // 1. STANDARD: Minimal Silver Dust Drift
  if (themeName === "standard") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particles.slice(0, 15).map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-slate-400/10 shadow-[0_0_4px_rgba(203,213,225,0.2)]"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size / 4}px`,
              height: `${p.size / 4}px`,
              animation: `drift ${p.duration + 4}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>
    );
  }

  // 2. NATURE: Falling & Rotating Leaves
  if (themeName === "nature") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particles.slice(0, 15).map((p) => (
          <div
            key={p.id}
            className="absolute bg-emerald-500/15"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 1.5}px`, // leaf aspect ratio
              borderRadius: "50% 0 50% 0", // leaf shape styling
              animation: `fall ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`,
              top: "-30px",
              transformOrigin: "center"
            }}
          />
        ))}
      </div>
    );
  }

  // 3. NEON: Diagonal Sliding Cyan & Purple Light Streaks
  if (themeName === "neon") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particles.slice(0, 6).map((p, idx) => {
          const isCyan = idx % 2 === 0;
          return (
            <div
              key={p.id}
              className={`absolute rounded-full ${
                isCyan 
                  ? "bg-gradient-to-b from-cyan-400/20 to-transparent shadow-[0_0_10px_rgba(6,182,212,0.15)]" 
                  : "bg-gradient-to-b from-purple-400/20 to-transparent shadow-[0_0_10px_rgba(168,85,247,0.15)]"
              }`}
              style={{
                left: `${p.left}%`,
                width: "2px",
                height: `${p.size * 8}px`, // long streaks
                animation: `neon-slide ${p.duration + 5}s linear infinite`,
                animationDelay: `${p.delay}s`,
                top: "-150px"
              }}
            />
          );
        })}
      </div>
    );
  }

  // 4. WATER: Rising Transparent Bubbles
  if (themeName === "water") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particles.slice(0, 15).map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full border border-sky-400/20 bg-sky-300/5 shadow-[0_0_8px_rgba(56,189,248,0.15)]"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `rise ${p.duration}s ease-in infinite`,
              animationDelay: `${p.delay}s`,
              bottom: "-30px"
            }}
          />
        ))}
      </div>
    );
  }

  // 5. SPACE: Twinkling Stardust Field
  if (themeName === "space") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particles.slice(0, 35).map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-white/70 shadow-[0_0_6px_rgba(255,255,255,0.7)]"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size / 5}px`,
              height: `${p.size / 5}px`,
              animation: `fly ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}

export default ThemeEffects;
