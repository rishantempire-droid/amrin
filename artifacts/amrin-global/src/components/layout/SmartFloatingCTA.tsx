import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Tag, Ship, X, ChevronUp } from "lucide-react";

export function SmartFloatingCTA() {
  const [expanded, setExpanded] = useState(false);

  const actions = [
    {
      label: "Get a Quote",
      icon: Tag,
      href: "/quote",
      bg: "bg-[#142334]",
      text: "text-[#C9AD98]",
      border: "border-[#C9AD98]/30",
      isLink: true,
    },
    {
      label: "Track Shipment",
      icon: Ship,
      href: "/tracking",
      bg: "bg-[#EAE3E0]",
      text: "text-[#142334]",
      border: "border-[#EAE3E0]",
      isLink: true,
    },
    {
      label: "WhatsApp Us",
      icon: MessageCircle,
      href: "https://wa.me/+919876543210",
      bg: "bg-[#25D366]",
      text: "text-white",
      border: "border-transparent",
      isLink: false,
      external: true,
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-2 items-end"
          >
            {actions.map((action) => {
              const Icon = action.icon;
              const className = `flex items-center gap-3 px-4 py-3 shadow-xl border ${action.bg} ${action.text} ${action.border} font-bold text-sm whitespace-nowrap hover:opacity-90 transition-opacity`;

              if (action.isLink) {
                return (
                  <Link key={action.label} href={action.href} onClick={() => setExpanded(false)}>
                    <span className={className}>
                      <Icon size={16} />
                      {action.label}
                    </span>
                  </Link>
                );
              }
              return (
                <a
                  key={action.label}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  <Icon size={16} />
                  {action.label}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setExpanded((p) => !p)}
        whileTap={{ scale: 0.93 }}
        className="w-14 h-14 bg-[#C9AD98] text-[#142334] shadow-2xl flex items-center justify-center relative"
        aria-label="Toggle quick actions"
      >
        <AnimatePresence mode="wait">
          {expanded ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span key="up" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <ChevronUp size={22} />
            </motion.span>
          )}
        </AnimatePresence>
        {/* Pulse ring */}
        {!expanded && (
          <span className="absolute inset-0 animate-ping opacity-20 bg-[#C9AD98]" />
        )}
      </motion.button>
    </div>
  );
}
