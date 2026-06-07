import { motion } from "framer-motion";

function DifficultySelector({ difficulty, onChangeDifficulty }) {
  return (
    <motion.div
      // Fluid expand and fade in transition when Computer mode is selected
      initial={{ opacity: 0, height: 0, marginBottom: 0 }}
      animate={{ opacity: 1, height: "auto", marginBottom: 16 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="w-full overflow-hidden"
    >
      <div className="flex flex-col items-center justify-center">
        <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">AI Difficulty</p>
        
        <div className="flex gap-3 w-full max-w-[280px]">
          {/* Easy AI Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChangeDifficulty("easy")}
            className={`
              flex-1 py-1.5 px-3 rounded-xl text-sm font-bold border transition-all duration-300 cursor-pointer
              ${
                difficulty === "easy"
                  ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.25)]"
                  : "bg-slate-950/40 text-slate-400 border-slate-800 hover:text-emerald-400 hover:border-emerald-500/30"
              }
            `}
          >
            Easy
          </motion.button>

          {/* Impossible AI (Minimax) Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChangeDifficulty("impossible")}
            className={`
              flex-1 py-1.5 px-3 rounded-xl text-sm font-bold border transition-all duration-300 cursor-pointer
              ${
                difficulty === "impossible"
                  ? "bg-rose-500/15 text-rose-450 border-rose-500/50 shadow-[0_0_12px_rgba(244,63,94,0.25)]"
                  : "bg-slate-950/40 text-slate-400 border-slate-800 hover:text-rose-400 hover:border-rose-500/30"
              }
            `}
          >
            Impossible
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default DifficultySelector;
