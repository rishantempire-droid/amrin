import { motion } from "framer-motion";

const BRANDS = [
  { name: "Reliance Industries", sector: "Petrochemicals" },
  { name: "Tata Motors", sector: "Automotive" },
  { name: "Mahindra Group", sector: "Industrial" },
  { name: "Flipkart", sector: "E-Commerce" },
  { name: "HDFC Bank", sector: "Banking" },
  { name: "Sun Pharma", sector: "Pharmaceuticals" },
  { name: "Havells India", sector: "Electrical" },
  { name: "Asian Paints", sector: "Consumer Goods" },
  { name: "Godrej Industries", sector: "FMCG" },
  { name: "JSW Steel", sector: "Steel & Metals" },
  { name: "Wipro", sector: "Technology" },
  { name: "ITC Limited", sector: "Diversified" },
];

function BrandCard({ name, sector }: { name: string; sector: string }) {
  return (
    <div className="flex-shrink-0 w-44 mx-4 px-6 py-5 bg-white border border-[#EAE3E0] flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="text-xs font-bold uppercase tracking-[0.15em] text-[#142334] mb-1">{name}</div>
        <div className="text-[10px] text-[#C9AD98] uppercase tracking-widest">{sector}</div>
      </div>
    </div>
  );
}

export function TrustedBrands() {
  return (
    <section className="py-16 bg-[#F9F6EE] border-y border-[#EAE3E0] overflow-hidden">
      <div className="container mx-auto px-4 mb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-[#C9AD98] text-xs uppercase tracking-[0.4em] font-bold mb-3">Trusted By</div>
          <h2 className="text-2xl md:text-3xl font-serif text-[#142334]">
            India's Leading Enterprises Choose Amrin Global
          </h2>
        </motion.div>
      </div>

      {/* Carousel row 1 — left to right */}
      <div className="relative flex overflow-hidden mb-4" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}>
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <BrandCard key={i} name={b.name} sector={b.sector} />
          ))}
        </motion.div>
      </div>

      {/* Carousel row 2 — right to left */}
      <div className="relative flex overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}>
        <motion.div
          className="flex"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 35, ease: "linear", repeat: Infinity }}
        >
          {[...BRANDS.slice(6), ...BRANDS.slice(0, 6), ...BRANDS.slice(6), ...BRANDS.slice(0, 6)].map((b, i) => (
            <BrandCard key={i} name={b.name} sector={b.sector} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
