import { motion } from "framer-motion";
import Square from "./Square";

function Board({ board, handleClick, theme, winningLine, strokeColor }) {
  // Helper to resolve coordinates for the winning line (in percentages of the container)
  const getLineCoordinates = (line) => {
    if (!line) return null;
    const sorted = [...line].sort((a, b) => a - b).join(",");

    switch (sorted) {
      // Rows
      case "0,1,2": return { x1: "15%", y1: "16.7%", x2: "85%", y2: "16.7%" };
      case "3,4,5": return { x1: "15%", y1: "50%", x2: "85%", y2: "50%" };
      case "6,7,8": return { x1: "15%", y1: "83.3%", x2: "85%", y2: "83.3%" };
      // Columns
      case "0,3,6": return { x1: "16.7%", y1: "15%", x2: "16.7%", y2: "85%" };
      case "1,4,7": return { x1: "50%", y1: "15%", x2: "50%", y2: "85%" };
      case "2,5,8": return { x1: "83.3%", y1: "15%", x2: "83.3%", y2: "85%" };
      // Diagonals
      case "0,4,8": return { x1: "15%", y1: "15%", x2: "85%", y2: "85%" };
      case "2,4,6": return { x1: "85%", y1: "15%", x2: "15%", y2: "85%" };
      default: return null;
    }
  };

  const coords = getLineCoordinates(winningLine);
  const winnerSymbol = winningLine ? board[winningLine[0]] : null;
  const lineColor = winnerSymbol === "X" ? strokeColor.x : strokeColor.o;

  // Container animation variants for entrance transition and staggered loading of squares
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.05,
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-3 gap-4 relative"
    >
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => handleClick(index)}
          theme={theme}
        />
      ))}

      {coords && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible">
          {/* Glowing background line */}
          <motion.line
            x1={coords.x1}
            y1={coords.y1}
            x2={coords.x2}
            y2={coords.y2}
            stroke={lineColor}
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.45"
            style={{ filter: "blur(4px)" }}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          {/* Sharp core line */}
          <motion.line
            x1={coords.x1}
            y1={coords.y1}
            x2={coords.x2}
            y2={coords.y2}
            stroke={lineColor}
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </svg>
      )}
    </motion.div>
  );
}

export default Board;