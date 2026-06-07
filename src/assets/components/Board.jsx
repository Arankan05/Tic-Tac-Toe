import { motion } from "framer-motion";
import Square from "./Square";

function Board({ board, handleClick, theme }) {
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
      className="grid grid-cols-3 gap-4"
    >
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => handleClick(index)}
          theme={theme}
        />
      ))}
    </motion.div>
  );
}

export default Board;