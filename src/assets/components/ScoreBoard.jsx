import { motion } from "framer-motion";

function ScoreBoard({ scores, xLabel = "X (You)", oLabel = "O (Opponent)", theme }) {
  return (
    <motion.div
      // Fade and slide-up entrance animation
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="grid grid-cols-3 gap-3 w-full mb-4"
    >
      {/* Player X Wins Score Card */}
      <div className={`backdrop-blur-md p-2.5 rounded-2xl text-center transition-all duration-300 ${theme.xCardClass}`}>
        <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider truncate px-1">
          {xLabel}
        </p>
        <motion.p
          key={scores.xWins}
          initial={{ scale: 0.7, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
          className={`text-2xl font-black mt-1 ${theme.xColor}`}
        >
          {scores.xWins}
        </motion.p>
      </div>

      {/* Draws Score Card */}
      <div className={`backdrop-blur-md p-2.5 rounded-2xl text-center transition-all duration-300 ${theme.drawCardClass}`}>
        <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider">Draws</p>
        <motion.p
          key={scores.draws}
          initial={{ scale: 0.7, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
          className={`text-2xl font-black mt-1 ${theme.drawColor}`}
        >
          {scores.draws}
        </motion.p>
      </div>

      {/* Player O Wins Score Card */}
      <div className={`backdrop-blur-md p-2.5 rounded-2xl text-center transition-all duration-300 ${theme.oCardClass}`}>
        <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider truncate px-1">
          {oLabel}
        </p>
        <motion.p
          key={scores.oWins}
          initial={{ scale: 0.7, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
          className={`text-2xl font-black mt-1 ${theme.oColor}`}
        >
          {scores.oWins}
        </motion.p>
      </div>
    </motion.div>
  );
}

export default ScoreBoard;
