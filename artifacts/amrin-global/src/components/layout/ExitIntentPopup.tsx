import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Shield, Clock, Globe } from "lucide-react";

export function ExitIntentPopup() {
  const [visible, setVisible] = useState(false);
  const triggered = useRef(false);

  useEffect(() => {
    // Show after 30s idle OR on exit intent (mouse leaving top of viewport)
    const timer = setTimeout(() => {
      if (!triggered.current && !sessionStorage.getItem("ag_popup_seen")) {
        triggered.current = true;
        setVisible(true);
      }
    }, 30000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5 && !triggered.current && !sessionStorage.getItem("ag_popup_seen")) {
        triggered.current = true;
        setVisible(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleClose = () => {
    setVisible(false);
    sessionStorage.setItem("ag_popup_seen", "1");
  };

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[201] w-full max-w-lg"
          >
            <div className="bg-[#142334] text-white relative overflow-hidden">
              {/* Decorative top bar */}
              <div className="h-1 w-full bg-gradient-to-r from-[#C9AD98] via-[#EAE3E0] to-[#C9AD98]" />

              {/* Close */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
              >
                <X size={18} />
              </button>

              {/* Background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9AD98] opacity-5 rounded-full blur-[80px] pointer-events-none" />

              <div className="p-8 md:p-10 relative z-10">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#C9AD98] mb-4">
                  Before You Go
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3 leading-tight">
                  Need Help Importing<br />From <span className="text-[#C9AD98]">China?</span>
                </h2>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Get a free trade consultation from our China specialists — no commitment, no hidden fees.
                </p>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { icon: Shield, label: "Verified Suppliers" },
                    { icon: Clock, label: "24hr Response" },
                    { icon: Globe, label: "End-to-End" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="text-center">
                      <div className="w-10 h-10 bg-[#C9AD98]/10 border border-[#C9AD98]/20 flex items-center justify-center mx-auto mb-2">
                        <Icon size={16} className="text-[#C9AD98]" />
                      </div>
                      <p className="text-xs text-gray-400 font-medium">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/quote" onClick={handleClose} className="flex-1">
                    <span className="flex items-center justify-center gap-2 w-full bg-[#C9AD98] text-[#142334] px-6 py-3.5 font-bold text-sm hover:bg-[#b89a84] transition-colors">
                      Get Free Quote <ArrowRight size={16} />
                    </span>
                  </Link>
                  <a
                    href="https://wa.me/+919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-[#C9AD98]/40 text-[#C9AD98] px-6 py-3.5 font-bold text-sm hover:bg-[#C9AD98]/10 transition-colors"
                  >
                    WhatsApp Us
                  </a>
                </div>

                <button onClick={handleClose} className="mt-4 text-xs text-gray-500 hover:text-gray-400 transition-colors underline underline-offset-2 w-full text-center">
                  No thanks, I'll continue browsing
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
