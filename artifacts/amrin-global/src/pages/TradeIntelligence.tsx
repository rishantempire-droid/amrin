import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, Activity } from "lucide-react";

export default function TradeIntelligence() {
  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      <section className="bg-[#142334] py-20 text-white text-center border-b border-[#C9AD98]/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Trade <span className="text-[#C9AD98]">Intelligence</span></h1>
          <p className="text-gray-400 mb-10 text-lg">Market data, currency metrics, and policy updates to inform your strategic decisions.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          
          {/* Currency Data */}
          <h2 className="text-2xl font-serif font-bold text-[#142334] mb-8">Live FX Reference</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {[
              { pair: "USD/INR", value: "83.15", trend: "up", change: "+0.12%" },
              { pair: "CNY/INR", value: "11.45", trend: "down", change: "-0.05%" },
              { pair: "USD/CNY", value: "7.23", trend: "up", change: "+0.08%" },
              { pair: "AED/INR", value: "22.64", trend: "up", change: "+0.15%" },
            ].map((currency, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 border border-[#EAE3E0] shadow-sm flex items-center justify-between"
              >
                <div>
                  <div className="text-sm font-bold text-gray-500 mb-1">{currency.pair}</div>
                  <div className="text-2xl font-serif text-[#142334] font-bold">{currency.value}</div>
                </div>
                <div className={`flex flex-col items-end ${currency.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {currency.trend === 'up' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                  <span className="text-xs font-bold mt-1">{currency.change}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Market Insights */}
            <div>
               <h2 className="text-2xl font-serif font-bold text-[#142334] mb-8 flex items-center">
                 <Activity className="mr-3 text-[#C9AD98]" /> Market Insights
               </h2>
               <div className="space-y-6">
                 {[
                   { date: "Oct 2025", title: "Guangzhou Port Congestion Easing", text: "Wait times at major southern Chinese ports have reduced by 15% following new automated terminal deployments." },
                   { date: "Sep 2025", title: "Electronics Component Shortage Update", text: "IC manufacturers in Shenzhen report stabilization in production lines. Lead times dropping to 4-6 weeks." },
                   { date: "Aug 2025", title: "India Import Duty Adjustments", text: "Recent policy shifts affect HS Code Chapter 84 & 85 (Machinery). Consult our customs team for precise calculations." }
                 ].map((insight, idx) => (
                   <div key={idx} className="bg-white p-6 border-l-4 border-[#C9AD98] shadow-sm">
                     <span className="text-xs font-bold uppercase tracking-widest text-[#C9AD98] mb-2 block">{insight.date}</span>
                     <h3 className="font-bold text-[#142334] text-lg mb-2">{insight.title}</h3>
                     <p className="text-gray-600 text-sm leading-relaxed">{insight.text}</p>
                   </div>
                 ))}
               </div>
            </div>

            {/* Freight Indices */}
            <div>
               <h2 className="text-2xl font-serif font-bold text-[#142334] mb-8 flex items-center">
                 <DollarSign className="mr-3 text-[#C9AD98]" /> Global Freight Index
               </h2>
               <div className="bg-[#142334] p-8 text-white">
                 <p className="text-gray-400 mb-8 text-sm">Estimated container rates (40HQ) based on a 30-day moving average.</p>
                 
                 <div className="space-y-6">
                   <div>
                     <div className="flex justify-between mb-2">
                       <span className="font-bold">Shanghai → Nhava Sheva</span>
                       <span className="text-[#C9AD98]">$1,450</span>
                     </div>
                     <div className="w-full bg-white/10 h-1">
                       <div className="bg-[#C9AD98] h-1" style={{width: '60%'}}></div>
                     </div>
                   </div>
                   
                   <div>
                     <div className="flex justify-between mb-2">
                       <span className="font-bold">Ningbo → Mundra</span>
                       <span className="text-[#C9AD98]">$1,380</span>
                     </div>
                     <div className="w-full bg-white/10 h-1">
                       <div className="bg-[#C9AD98] h-1" style={{width: '55%'}}></div>
                     </div>
                   </div>
                   
                   <div>
                     <div className="flex justify-between mb-2">
                       <span className="font-bold">Shenzhen → Chennai</span>
                       <span className="text-[#C9AD98]">$1,600</span>
                     </div>
                     <div className="w-full bg-white/10 h-1">
                       <div className="bg-[#C9AD98] h-1" style={{width: '70%'}}></div>
                     </div>
                   </div>
                 </div>

                 <div className="mt-8 pt-6 border-t border-white/10 text-xs text-gray-500">
                   * Rates are indicative and subject to GRIs, BAF, and seasonal surcharges. Contact us for firm quotes.
                 </div>
               </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
