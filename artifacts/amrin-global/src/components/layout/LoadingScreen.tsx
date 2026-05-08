import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const text = "AMRIN GLOBAL";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#142334]"
        >
          <div className="flex flex-col items-center z-10">
            <div className="flex mb-4">
              {text.split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="font-serif text-3xl md:text-5xl font-bold text-[#C9AD98] tracking-widest"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="text-white text-xs uppercase tracking-[0.3em] mb-12"
            >
              Connecting China to India
            </motion.div>

            {/* Trade Route Animation */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative w-64 h-16 mb-8"
            >
              <svg className="w-full h-full" viewBox="0 0 256 64" fill="none">
                {/* Dashed line */}
                <path
                  d="M 20 32 Q 128 -16 236 32"
                  stroke="#C9AD98"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  strokeOpacity="0.4"
                  fill="none"
                />
                {/* Cities */}
                <circle cx="20" cy="32" r="4" fill="#C9AD98" />
                <circle cx="236" cy="32" r="4" fill="#C9AD98" />
                
                {/* Moving dot */}
                <circle r="4" fill="#FFFFFF">
                  <animateMotion
                    dur="1.5s"
                    repeatCount="1"
                    path="M 20 32 Q 128 -16 236 32"
                    calcMode="linear"
                  />
                </circle>
              </svg>
            </motion.div>

            {/* Progress Bar */}
            <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                className="absolute inset-0 bg-[#C9AD98]"
              />
            </div>
          </div>

          {/* Background Glow */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <div className="w-96 h-96 bg-[#C9AD98] rounded-full blur-[100px]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
