import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WavyBackground } from "./wavy-background";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== "undefined") {
      return !sessionStorage.getItem("loaded");
    }
    return true;
  });
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!isLoading) return;

    // Prevent body scroll during loading animation
    document.body.style.overflow = "hidden";

    // Timing helper: delay progress start for 500ms (Phases 1 and 2 of title animation)
    const delayTimer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1; // 1 increments every 20ms reaches 100 in 2000ms (Phase 3)
        });
      }, 20);

      return () => clearInterval(interval);
    }, 500);

    return () => {
      clearTimeout(delayTimer);
    };
  }, [isLoading]);

  useEffect(() => {
    if (!isLoading) return;

    if (progress === 100) {
      // Phase 4: Wait 500ms then exit loading screen
      const timer = setTimeout(() => {
        setIsExiting(true);
        
        // Wait 500ms for exit animation to complete before removing from DOM
        const finalTimer = setTimeout(() => {
          setIsLoading(false);
          sessionStorage.setItem("loaded", "true");
          document.body.style.overflow = "unset";
        }, 500);

        return () => clearTimeout(finalTimer);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [progress, isLoading]);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      <motion.div
        id="loading-screen"
        initial={{ opacity: 1, y: 0 }}
        animate={isExiting ? { opacity: 0, y: "-100%" } : { opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: "-100%" }}
        transition={{ duration: 0.5, ease: "easeIn" }}
        className="fixed inset-0 bg-[#0d1a0d] z-[9999] flex flex-col items-center justify-center overflow-hidden"
      >
        <WavyBackground 
          backgroundFill="#0d1a0d" 
          waveOpacity={0.3} 
          containerClassName="absolute inset-0 w-full h-full"
          className="flex flex-col items-center justify-center min-h-screen w-full relative z-10"
          colors={["#1a2e1a", "#2d5016", "#4ade80", "#14532d", "#166534"]}
        >
          <div className="flex flex-col items-center text-center px-6">
            {/* Phase 1 Animation: "EVERGREEN" fades in + slides up (0ms - 300msed) */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="text-white text-4xl md:text-6xl font-black uppercase tracking-[0.25em] md:tracking-[0.4em] mb-1 select-none"
            >
              EVERGREEN
            </motion.h1>

            {/* Phase 2 Animation: "ACADEMY" fades in + slides up with 200ms delay (200ms - 500ms) */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
              className="text-[#4ade80] text-sm md:text-lg font-bold uppercase tracking-[0.3em] md:tracking-[0.5em] select-none text-center"
            >
              ACADEMY
            </motion.span>

            {/* Loading controls container */}
            <div className="flex items-center gap-4 mt-12 w-[280px] justify-center">
              {/* Green dot pulse animation */}
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-2.5 h-2.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80] shrink-0"
              />

              {/* Loading Bar */}
              <div className="relative w-[180px] h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-[#2d5016] rounded-full transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Percentage Counter */}
              <span className="font-mono text-white/60 text-xs md:text-sm w-12 text-right">
                {progress}%
              </span>
            </div>
          </div>
        </WavyBackground>
      </motion.div>
    </AnimatePresence>
  );
}
