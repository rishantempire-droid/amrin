import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, Activity, RefreshCw, AlertTriangle, Newspaper, BarChart2 } from "lucide-react";
import { useGetCurrencyRates } from "@workspace/api-client-react";
import { useState } from "react";

const PORT_STATUS = [
  { port: "Nhava Sheva (JNPT)", location: "Mumbai", congestion: 62, status: "Moderate", vessels: 42, waitHours: 18, trend: "improving" },
  { port: "Mundra", location: "Gujarat", congestion: 34, status: "Clear", vessels: 28, waitHours: 6, trend: "stable" },
  { port: "Chennai", location: "Tamil Nadu", congestion: 55, status: "Moderate", vessels: 31, waitHours: 14, trend: "worsening" },
  { port: "Kolkata", location: "West Bengal", congestion: 78, status: "High", vessels: 19, waitHours: 32, trend: "stable" },
];

const TRADE_NEWS = [
  {
    date: "May 2026",
    tag: "Policy",
    title: "India Reduces Basic Customs Duty on Electronic Components",
    body: "Ministry of Finance announces duty cuts on 47 electronic sub-components under HS Chapter 85, effective June 1. Direct impact on PCB, capacitor, and display panel imports from China.",
    impact: "positive",
  },
  {
    date: "Apr 2026",
    tag: "Freight",
    title: "Guangzhou Port Automated Terminal Phase-2 Live",
    body: "COSCO and Guangzhou Port Group complete Phase-2 automation, adding 2.4M TEU annual capacity. Booking lead times at GZP drop from 14 days to 9 days.",
    impact: "positive",
  },
  {
    date: "Apr 2026",
    tag: "Compliance",
    title: "BIS Mandatory Certification Extended to Power Banks",
    body: "Bureau of Indian Standards mandates IS 16161 certification for all lithium-ion power banks imported after May 15. Ensure supplier compliance before placing orders.",
    impact: "warning",
  },
  {
    date: "Mar 2026",
    tag: "Market",
    title: "CNY Strengthens 1.8% vs INR on Export Data Beat",
    body: "China's February export data beat consensus by $18B, pushing CNY appreciation. Effective landed cost for Indian importers rises ~1.8% on CNY-priced contracts.",
    impact: "neutral",
  },
  {
    date: "Mar 2026",
    tag: "Logistics",
    title: "India–China Direct Rail Cargo Corridor Under Study",
    body: "Ministry of Railways confirms feasibility study for a China–Nepal–India multimodal rail corridor. If greenlit, transit time for northern India corridors could fall to 12 days.",
    impact: "positive",
  },
];

const FREIGHT_ROUTES = [
  { route: "Shanghai → Nhava Sheva", rate: 1450, bar: 60, transit: "22–26 days" },
  { route: "Ningbo → Mundra", rate: 1380, bar: 55, transit: "20–24 days" },
  { route: "Shenzhen → Chennai", rate: 1600, bar: 70, transit: "23–27 days" },
  { route: "Guangzhou → Kolkata", rate: 1720, bar: 75, transit: "25–30 days" },
  { route: "Tianjin → Nhava Sheva", rate: 1290, bar: 50, transit: "24–28 days" },
];

const CURRENCY_PAIRS = [
  { pair: "USD/INR", base: "USD", target: "INR", label: "US Dollar → Rupee" },
  { pair: "CNY/INR", base: "CNY", target: "INR", label: "Yuan → Rupee" },
  { pair: "USD/CNY", base: "USD", target: "CNY", label: "US Dollar → Yuan" },
  { pair: "AED/INR", base: "AED", target: "INR", label: "Dirham → Rupee" },
];

function congestionColor(pct: number) {
  if (pct < 40) return { bar: "bg-green-500", text: "text-green-600", bg: "bg-green-50" };
  if (pct < 65) return { bar: "bg-amber-500", text: "text-amber-600", bg: "bg-amber-50" };
  return { bar: "bg-red-500", text: "text-red-600", bg: "bg-red-50" };
}

function impactDot(impact: string) {
  if (impact === "positive") return "bg-green-500";
  if (impact === "warning") return "bg-amber-500";
  return "bg-[#C9AD98]";
}

function CurrencyConverter({ rates }: { rates: Record<string, number> | undefined }) {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");

  const currencies = rates ? ["USD", ...Object.keys(rates)] : ["USD", "INR", "CNY", "AED", "EUR", "GBP"];

  function convert(): string {
    if (!rates) return "—";
    const num = parseFloat(amount) || 0;
    if (from === "USD") {
      const result = num * (rates[to] ?? 1);
      return result.toLocaleString("en-IN", { maximumFractionDigits: 2 });
    }
    const fromRate = rates[from] ?? 1;
    const toRate = to === "USD" ? 1 : rates[to] ?? 1;
    const result = (num / fromRate) * toRate;
    return result.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  }

  return (
    <div className="bg-[#142334] p-6 border border-[#C9AD98]/20">
      <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Currency Converter</h3>
      <div className="space-y-3">
        <div className="flex gap-2">
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            className="flex-1 bg-white/10 text-white px-3 py-2 text-sm border border-white/20 focus:outline-none focus:border-[#C9AD98]"
            placeholder="Amount"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-gray-400 text-xs block mb-1">From</label>
            <select value={from} onChange={e => setFrom(e.target.value)} className="w-full bg-white/10 text-white px-3 py-2 text-sm border border-white/20 focus:outline-none cursor-pointer">
              {currencies.map(c => <option key={c} value={c} className="bg-[#142334]">{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-gray-400 text-xs block mb-1">To</label>
            <select value={to} onChange={e => setTo(e.target.value)} className="w-full bg-white/10 text-white px-3 py-2 text-sm border border-white/20 focus:outline-none cursor-pointer">
              {currencies.map(c => <option key={c} value={c} className="bg-[#142334]">{c}</option>)}
            </select>
          </div>
        </div>
        <div className="bg-white/5 border border-[#C9AD98]/30 px-4 py-3">
          <div className="text-xs text-gray-400 mb-1">{amount || "0"} {from} =</div>
          <div className="text-2xl font-serif text-[#C9AD98] font-bold">{convert()} <span className="text-sm">{to}</span></div>
        </div>
        {!rates && <div className="text-xs text-gray-500 text-center">Loading live rates...</div>}
      </div>
    </div>
  );
}

export default function TradeIntelligence() {
  const { data: currencyData, isLoading: ratesLoading, dataUpdatedAt } = useGetCurrencyRates();

  const rates = currencyData?.rates as Record<string, number> | undefined;
  const lastUpdated = dataUpdatedAt ? new Date(dataUpdatedAt).toLocaleTimeString() : null;

  function getRateValue(pair: typeof CURRENCY_PAIRS[0]): string {
    if (!rates) return "—";
    if (pair.base === "USD" && pair.target !== "USD") {
      return (rates[pair.target] ?? 0).toFixed(2);
    }
    if (pair.target === "CNY" && pair.base === "USD") {
      return (rates["CNY"] ?? 0).toFixed(2);
    }
    if (pair.base === "CNY" && pair.target === "INR") {
      const r = (rates["INR"] ?? 0) / (rates["CNY"] ?? 1);
      return r.toFixed(2);
    }
    if (pair.base === "AED" && pair.target === "INR") {
      const r = (rates["INR"] ?? 0) / (rates["AED"] ?? 1);
      return r.toFixed(2);
    }
    return "—";
  }

  function getTrend(pair: typeof CURRENCY_PAIRS[0]): "up" | "down" {
    if (pair.pair === "CNY/INR") return "down";
    return "up";
  }

  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      {/* Hero */}
      <section className="bg-[#142334] py-20 text-white text-center border-b border-[#C9AD98]/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-[#C9AD98] text-xs uppercase tracking-[0.4em] font-bold mb-4">Live Intelligence</div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Trade <span className="text-[#C9AD98]">Intelligence</span>
          </h1>
          <p className="text-gray-400 mb-6 text-lg max-w-2xl mx-auto">
            Live FX rates, port congestion status, freight indices, and policy news — the data your sourcing decisions deserve.
          </p>
          {lastUpdated && (
            <div className="inline-flex items-center gap-2 text-xs text-gray-500">
              <RefreshCw size={11} className="animate-spin" style={{ animationDuration: "3s" }} />
              Rates updated {lastUpdated}
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl space-y-16">

          {/* Live FX Rates */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-serif font-bold text-[#142334] flex items-center gap-3">
                <DollarSign className="text-[#C9AD98]" size={24} />
                Live FX Reference
              </h2>
              {ratesLoading && <span className="text-xs text-gray-400 flex items-center gap-1"><RefreshCw size={11} className="animate-spin" /> Fetching...</span>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {CURRENCY_PAIRS.map((cp, idx) => {
                const val = getRateValue(cp);
                const trend = getTrend(cp);
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white p-6 border border-[#EAE3E0] shadow-sm flex items-center justify-between group hover:border-[#C9AD98] transition-colors"
                  >
                    <div>
                      <div className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-widest">{cp.pair}</div>
                      <div className="text-2xl font-serif text-[#142334] font-bold">
                        {ratesLoading ? <span className="text-gray-300">—</span> : val}
                      </div>
                      <div className="text-[10px] text-gray-400 mt-1">{cp.label}</div>
                    </div>
                    <div className={`flex flex-col items-end ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {trend === "up" ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Converter */}
            <CurrencyConverter rates={rates as Record<string, number> | undefined} />
          </div>

          {/* Port Congestion */}
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#142334] mb-8 flex items-center gap-3">
              <Activity className="text-[#C9AD98]" size={24} />
              Port Congestion — India Major Ports
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PORT_STATUS.map((port, i) => {
                const colors = congestionColor(port.congestion);
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white border border-[#EAE3E0] p-5 hover:border-[#C9AD98] transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-bold text-[#142334] text-sm">{port.port}</div>
                        <div className="text-xs text-gray-400">{port.location}</div>
                      </div>
                      <div className={`text-xs font-bold px-2 py-1 ${colors.bg} ${colors.text}`}>
                        {port.status}
                      </div>
                    </div>
                    <div className="w-full bg-gray-100 h-1.5 mb-3">
                      <div className={`h-1.5 transition-all duration-1000 ${colors.bar}`} style={{ width: `${port.congestion}%` }} />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500">
                      <span>{port.vessels} vessels at anchor</span>
                      <span>Avg wait: {port.waitHours}h</span>
                      <span className="capitalize">{port.trend}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Freight Index + News in 2-col */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Freight Indices */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-[#142334] mb-8 flex items-center gap-3">
                <BarChart2 className="text-[#C9AD98]" size={24} />
                Global Freight Index
              </h2>
              <div className="bg-[#142334] p-8 text-white">
                <p className="text-gray-400 mb-6 text-xs">Indicative 40HQ container rates · 30-day moving average</p>
                <div className="space-y-5">
                  {FREIGHT_ROUTES.map((r, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm font-bold">{r.route}</span>
                        <div className="text-right">
                          <span className="text-[#C9AD98] font-bold">${r.rate.toLocaleString()}</span>
                          <span className="text-[10px] text-gray-500 ml-2">{r.transit}</span>
                        </div>
                      </div>
                      <div className="w-full bg-white/10 h-1">
                        <motion.div
                          className="bg-[#C9AD98] h-1"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${r.bar}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1, duration: 1.2, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-5 border-t border-white/10 text-[10px] text-gray-500">
                  Rates are indicative and subject to GRIs, BAF, and seasonal surcharges. Contact us for firm quotes.
                </div>
              </div>
            </div>

            {/* Trade News */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-[#142334] mb-8 flex items-center gap-3">
                <Newspaper className="text-[#C9AD98]" size={24} />
                Trade Policy &amp; Market News
              </h2>
              <div className="space-y-4">
                {TRADE_NEWS.map((news, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-white p-4 border-l-4 border-[#C9AD98] shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-2 h-2 ${impactDot(news.impact)}`} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9AD98]">{news.tag}</span>
                      <span className="text-[10px] text-gray-400 ml-auto">{news.date}</span>
                    </div>
                    <h3 className="font-bold text-[#142334] text-sm mb-1.5 leading-tight">{news.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{news.body}</p>
                    {news.impact === "warning" && (
                      <div className="flex items-center gap-1 mt-2 text-amber-600 text-[10px] font-bold">
                        <AlertTriangle size={11} /> Action required — check compliance before ordering
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
