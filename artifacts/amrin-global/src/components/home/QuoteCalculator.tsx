import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Calculator, ArrowRight, Ship, Plane, Zap } from "lucide-react";

const METHODS = [
  { key: "sea", label: "Sea Freight", icon: Ship, rate: 0.8, days: 25 },
  { key: "air", label: "Air Freight", icon: Plane, rate: 4.5, days: 7 },
  { key: "express", label: "Express", icon: Zap, rate: 8.0, days: 3 },
] as const;

type Method = typeof METHODS[number]["key"];

function calcCost(weight: number, qty: number, method: Method) {
  const m = METHODS.find((x) => x.key === method)!;
  const effectiveWeight = Math.max(weight, qty * 0.5);
  const freight = Math.round(effectiveWeight * m.rate * 100 + qty * 15) / 100;
  const duty = Math.round(freight * 0.185 * 100) / 100;
  const total = Math.round((freight + duty) * 100) / 100;
  return { freight, duty, total, days: m.days };
}

export function QuoteCalculator() {
  const [weight, setWeight] = useState(100);
  const [qty, setQty] = useState(500);
  const [method, setMethod] = useState<Method>("sea");
  const [calculated, setCalculated] = useState(false);

  const result = calcCost(weight, qty, method);

  return (
    <section className="py-24 bg-[#142334] relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#C9AD98 1px, transparent 1px), linear-gradient(90deg, #C9AD98 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9AD98] opacity-5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-[#C9AD98]" />
              <span className="text-[#C9AD98] text-xs uppercase tracking-[0.3em] font-bold">
                Instant Estimate
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-5 leading-tight">
              Calculate Your<br />
              <span className="text-[#C9AD98]">Import Cost</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Get an instant freight + customs duty estimate for your China-to-India shipment. Adjust weight, quantity, and shipping method to find your optimal route.
            </p>
            <div className="space-y-3 text-sm text-gray-400">
              {[
                "Includes estimated customs duty (18.5% avg)",
                "Based on live China–India freight rates",
                "Final quote provided by our trade team",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-[#C9AD98] mt-0.5">—</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Calculator */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white/5 border border-[#C9AD98]/20 p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Calculator size={18} className="text-[#C9AD98]" />
              <span className="text-white font-bold text-sm uppercase tracking-widest">Cost Estimator</span>
            </div>

            {/* Shipping Method */}
            <div className="mb-6">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 block">Shipping Method</label>
              <div className="grid grid-cols-3 gap-2">
                {METHODS.map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => { setMethod(key); setCalculated(false); }}
                    className={`flex flex-col items-center gap-2 p-3 border text-xs font-bold transition-all ${
                      method === key
                        ? "border-[#C9AD98] bg-[#C9AD98]/10 text-[#C9AD98]"
                        : "border-white/10 text-gray-400 hover:border-white/30"
                    }`}
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  min={1}
                  value={weight}
                  onChange={(e) => { setWeight(Number(e.target.value)); setCalculated(false); }}
                  className="w-full bg-white/5 border border-white/10 text-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9AD98] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">
                  Units / Qty
                </label>
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => { setQty(Number(e.target.value)); setCalculated(false); }}
                  className="w-full bg-white/5 border border-white/10 text-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9AD98] transition-colors"
                />
              </div>
            </div>

            {/* Calculate Button */}
            <button
              onClick={() => setCalculated(true)}
              className="w-full bg-[#C9AD98] text-[#142334] py-3 font-bold text-sm hover:bg-[#b89a84] transition-colors mb-4"
            >
              Calculate Estimate
            </button>

            {/* Result */}
            {calculated && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-[#C9AD98]/30 bg-[#C9AD98]/5 p-5 space-y-3"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Freight Cost</span>
                  <span className="text-white font-bold">${result.freight.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Est. Import Duty</span>
                  <span className="text-white font-bold">${result.duty.toLocaleString()}</span>
                </div>
                <div className="h-px bg-[#C9AD98]/20" />
                <div className="flex justify-between">
                  <span className="text-gray-300 font-bold text-sm">Total Estimate</span>
                  <span className="text-[#C9AD98] font-bold text-xl font-serif">${result.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Transit Time</span>
                  <span>{result.days} days</span>
                </div>
                <p className="text-xs text-gray-500 pt-1">
                  * Estimate only. Actual costs depend on product category, HS code, and current freight rates.
                </p>
                <Link href="/quote">
                  <span className="flex items-center justify-center gap-2 w-full bg-[#142334] border border-[#C9AD98]/30 text-[#C9AD98] py-2.5 text-xs font-bold hover:bg-[#1e3448] transition-colors mt-2">
                    Get Exact Quote <ArrowRight size={13} />
                  </span>
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
