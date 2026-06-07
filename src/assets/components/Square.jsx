import { motion } from "framer-motion";

function Square({ value, onClick, theme }) {
  // Get style classes based on the square's value (X, O, or empty)
  const getDynamicStyles = () => {
    if (value === "X") {
      return theme.xStyle;
    }
    if (value === "O") {
      return theme.oStyle;
    }
    // Default empty state styling with interactive hover transitions
    return theme.emptyStyle;
  };

  return (
    <motion.button
      // Fade and scale-up entrance animation when the square renders on page load
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      
      // Interactive motion triggers
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      
      onClick={onClick}
      className={`
        w-20 h-20
        md:w-24 md:h-24
        border-2
        rounded-2xl
        text-3xl font-black
        transition-colors duration-300
        flex items-center justify-center
        ${getDynamicStyles()}
      `}
    >
      {/* Animate the value (X/O) with a spring bounce when it is placed */}
      <motion.span
        key={value}
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        {value}
      </motion.span>
    </motion.button>
  );
}

export default Square;