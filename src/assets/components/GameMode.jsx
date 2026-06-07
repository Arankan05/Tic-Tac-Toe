import { motion } from "framer-motion";

function GameMode({ isComputerMode, onModeChange, theme }) {
  return (
    <div className="flex gap-4 mb-4 justify-center">
      {/* 2 Players Mode Button */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onModeChange(false)}
        className={`
          px-4 py-2 rounded-xl font-bold border transition-all duration-300 cursor-pointer
          ${
            !isComputerMode
              ? theme.buttonX
              : theme.inactiveButton
          }
        `}
      >
        2 Players
      </motion.button>

      {/* vs Computer Mode Button */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onModeChange(true)}
        className={`
          px-4 py-2 rounded-xl font-bold border transition-all duration-300 cursor-pointer
          ${
            isComputerMode
              ? theme.buttonO
              : theme.inactiveButton
          }
        `}
      >
        vs Computer
      </motion.button>
    </div>
  );
}

export default GameMode;