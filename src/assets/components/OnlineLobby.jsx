import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { socket } from "../../socket/socket";
import { fetchMatchHistory } from "../../services/api";
import MatchHistory from "./MatchHistory";

function OnlineLobby({
  username,
  setUsername,
  error,
  setError,
  onCreateRoom,
  onJoinRoom,
  onCancel
}) {
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [joinCodeInput, setJoinCodeInput] = useState("");

  // Retrieve match history & synchronize socket connection state
  useEffect(() => {
    const loadHistory = async () => {
      setHistoryLoading(true);
      const data = await fetchMatchHistory();
      setHistory(data);
      setHistoryLoading(false);
    };
    loadHistory();

    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    // Auto-connect if username exists in local state
    if (username.trim()) {
      socket.connect();
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [username]);

  // Connect socket manually when clicking "Connect"
  const handleConnectClick = () => {
    if (!username.trim()) {
      setError("Please input a valid username.");
      return;
    }
    setError(null);
    socket.connect();
    // Cache username in localStorage for persistence
    localStorage.setItem("cyber_tictactoe_username", username.trim());
  };

  const handleCreate = () => {
    if (!isConnected) {
      setError("Not connected to game server.");
      return;
    }
    onCreateRoom();
  };

  const handleJoin = () => {
    if (!joinCodeInput.trim()) {
      setError("Enter room code to join.");
      return;
    }
    if (!isConnected) {
      setError("Not connected to game server.");
      return;
    }
    onJoinRoom(joinCodeInput.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full flex flex-col items-center gap-5"
    >
      {/* Network Status Header */}
      <div className="flex items-center justify-between w-full border-b border-slate-800/80 pb-3 mb-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Online Lobby</span>
        
        <div className="flex items-center gap-2">
          {/* Glowing dot for connection status */}
          <span className={`w-2.5 h-2.5 rounded-full ${
            isConnected
              ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)] animate-pulse"
              : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.7)]"
          }`} />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            {isConnected ? "CONNECTED" : "OFFLINE"}
          </span>
        </div>
      </div>

      {/* Username Setup Form */}
      {!isConnected ? (
        <div className="w-full space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
              Enter Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. CyberKnight"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950/40 border border-slate-800 focus:border-cyan-500/50 focus:shadow-[0_0_12px_rgba(6,182,212,0.15)] text-slate-200 outline-none transition-all duration-300 placeholder:text-slate-600 text-sm font-semibold"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleConnectClick}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold transition-all duration-300 shadow-[0_0_12px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] text-sm cursor-pointer"
          >
            Connect Server
          </motion.button>
        </div>
      ) : (
        /* Room actions shown once socket is active */
        <div className="w-full space-y-4">
          <div className="flex gap-2.5">
            {/* Join Room Code Input */}
            <input
              type="text"
              maxLength={6}
              value={joinCodeInput}
              onChange={(e) => setJoinCodeInput(e.target.value)}
              placeholder="Enter Room Code"
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950/40 border border-slate-800 focus:border-purple-500/50 focus:shadow-[0_0_12px_rgba(168,85,247,0.15)] text-slate-200 uppercase tracking-widest text-center outline-none transition-all duration-300 placeholder:normal-case placeholder:text-slate-650 placeholder:tracking-normal text-sm font-bold"
            />
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleJoin}
              className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm border border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.3)] hover:shadow-[0_0_20px_rgba(168,85,247,0.55)] cursor-pointer transition-all"
            >
              Join
            </motion.button>
          </div>

          <div className="flex items-center my-3">
            <div className="flex-1 border-t border-slate-800/80"></div>
            <span className="px-3 text-[9px] font-bold text-slate-600 uppercase tracking-widest">or</span>
            <div className="flex-1 border-t border-slate-800/80"></div>
          </div>

          {/* Create Room Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCreate}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold transition-all duration-300 shadow-[0_0_12px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] text-sm cursor-pointer"
          >
            Create Match Room
          </motion.button>
        </div>
      )}

      {/* error Message Banner */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-semibold text-rose-450 mt-1"
        >
          ⚠️ {error}
        </motion.p>
      )}

      {/* Match History logs */}
      <div className="w-full border-t border-slate-800/80 pt-4 mt-2">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Global History logs</p>
        <MatchHistory history={history} loading={historyLoading} />
      </div>

      {/* Back to Local Button */}
      <button
        onClick={onCancel}
        className="text-xs font-bold text-slate-600 hover:text-slate-400 transition-colors uppercase tracking-widest mt-2 cursor-pointer"
      >
        Cancel & Exit
      </button>
    </motion.div>
  );
}

export default OnlineLobby;
