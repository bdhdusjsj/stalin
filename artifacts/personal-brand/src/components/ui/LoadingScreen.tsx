import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background pointer-events-auto"
    >
      <div className="flex flex-col items-center gap-6 w-full max-w-sm px-6">
        <motion.h1
          initial={{ letterSpacing: "0em" }}
          animate={{ letterSpacing: "0.2em" }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-primary text-center uppercase tracking-widest"
        >
          Stalin Solanki
        </motion.h1>
        
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden relative">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-cyan-400 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
