import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ship, CheckCircle, Package, Plane } from "lucide-react";

const ACTIVITIES = [
  { icon: CheckCircle, color: "text-green-400", text: "Shipment AG-2025-099 delivered to Mumbai", time: "2 min ago" },
  { icon: Ship, color: "text-blue-400", text: "Container departed Guangzhou — 420 cartons, electronics", time: "8 min ago" },
  { icon: Package, color: "text-[#C9AD98]", text: "New order placed — Yiwu to Delhi, textiles & home goods", time: "14 min ago" },
  { icon: Plane, color: "text-purple-400", text: "Air freight cleared Mumbai customs — medical devices", time: "21 min ago" },
  { icon: CheckCircle, color: "text-green-400", text: "Supplier verification complete — Shenzhen factory, 5-star audit", time: "35 min ago" },
  { icon: Ship, color: "text-blue-400", text: "Shipment AG-2025-112 departed Nhava Sheva port", time: "1 hr ago" },
  { icon: Package, color: "text-[#C9AD98]", text: "Quality inspection passed — 800 units, furniture, Foshan", time: "1.5 hr ago" },
  { icon: CheckCircle, color: "text-green-400", text: "Customs clearance complete — Chennai port, 12 tonnes", time: "2 hr ago" },
];

export function ActivityTicker() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % ACTIVITIES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const activity = ACTIVITIES[current];
  const Icon = activity.icon;

  return (
    <div className="bg-[#142334] border-y border-[#C9AD98]/20 py-3 overflow-hidden">
      <div className="container mx-auto px-4 flex items-center gap-4">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C9AD98] flex-shrink-0 hidden sm:block">
          Live Activity
        </span>
        <div className="w-px h-4 bg-[#C9AD98]/30 flex-shrink-0 hidden sm:block" />
        <div className="flex-1 overflow-hidden relative h-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="flex items-center gap-2 absolute inset-0"
            >
              <Icon size={13} className={`flex-shrink-0 ${activity.color}`} />
              <p className="text-sm text-white/80 truncate">{activity.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="text-xs text-gray-500 flex-shrink-0">{activity.time}</span>
      </div>
    </div>
  );
}
