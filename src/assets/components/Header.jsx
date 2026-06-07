import { motion } from "framer-motion";

function Header({ theme }) {
  // If theme is not loaded, fallback to neon default classes
  const titleClass = theme?.titleClass || "from-cyan-400 via-teal-300 to-purple-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]";

  return (
    <motion.div
      // Animation entry: Slide down from y:-50 and fade in
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center mb-4"
    >
      {/* Dynamic gradient title matching the active theme */}
      <h1 className={`text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r tracking-wide ${titleClass}`}>
        Tic Tac Toe
      </h1>
    </motion.div>
  );
}

export default Header;