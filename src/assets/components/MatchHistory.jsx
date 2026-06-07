import { motion } from "framer-motion";

function MatchHistory({ history, loading }) {
  if (loading) {
    return (
      <div className="text-center text-slate-500 py-4 animate-pulse text-xs font-semibold uppercase tracking-widest">
        Fetching cyber logs...
      </div>
    );
  }

  if (!history || history.length === 0) {
    return (
      <div className="text-center text-slate-500 py-6 text-xs font-semibold uppercase tracking-wider">
        No records found.
      </div>
    );
  }

  return (
    <div className="w-full max-h-[160px] overflow-y-auto pr-1 space-y-2 scrollbar-thin scrollbar-thumb-slate-800">
      {history.map((match, idx) => {
        // Format Timestamp
        const dateStr = new Date(match.timestamp).toLocaleDateString([], {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });

        // Determine outcome label
        const winnerLabel = match.winner
          ? `${match.winner === "X" ? match.playerX : match.playerO} Won`
          : "Draw";

        return (
          <motion.div
            key={match._id || idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-center justify-between bg-slate-950/35 border border-slate-900/50 p-2.5 rounded-xl text-xs"
          >
            <div className="flex flex-col gap-0.5">
              <div className="text-slate-300 font-semibold">
                <span className="text-cyan-400">{match.playerX}</span> vs{" "}
                <span className="text-purple-400">{match.playerO}</span>
              </div>
              <div className="text-slate-500 text-[10px]">{dateStr}</div>
            </div>
            
            <div
              className={`font-black uppercase tracking-widest text-[9px] md:text-[10px] px-2 py-1 rounded-lg border ${
                match.winner
                  ? match.winner === "X"
                    ? "text-cyan-400 border-cyan-500/20 bg-cyan-950/20 shadow-[0_0_8px_rgba(6,182,212,0.1)]"
                    : "text-purple-400 border-purple-500/20 bg-purple-950/20 shadow-[0_0_8px_rgba(168,85,247,0.1)]"
                  : "text-amber-400 border-amber-500/20 bg-amber-950/20"
              }`}
            >
              {winnerLabel}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default MatchHistory;
