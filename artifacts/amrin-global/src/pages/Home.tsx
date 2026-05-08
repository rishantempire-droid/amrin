import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Globe, Shield, Anchor, Zap } from "lucide-react";
import { useGetTradeStatsOverview, useListServices } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  const { data: stats } = useGetTradeStatsOverview();
  const { data: services } = useListServices();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center bg-[#142334] overflow-hidden">
        {/* Animated Background - World Map Placeholder */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <svg className="w-full h-full" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100,200 Q400,100 800,250" stroke="#C9AD98" strokeWidth="2" strokeDasharray="5,5" fill="none">
                 <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite" />
              </path>
              <circle cx="100" cy="200" r="5" fill="#C9AD98" />
              <circle cx="800" cy="250" r="5" fill="#C9AD98" />
           </svg>
        </div>
        
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
          >
            Elite China-to-India <br/>
            <span className="text-[#C9AD98]">Sourcing & Logistics</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10"
          >
            Empowering Fortune 500 enterprises with intelligent trade solutions. Experience unparalleled operational excellence across borders.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link href="/quote">
              <Button className="bg-[#C9AD98] hover:bg-[#b09480] text-[#142334] rounded-none px-8 py-6 uppercase tracking-widest text-sm font-bold border-2 border-[#C9AD98] hover:border-[#b09480] transition-all mr-4">
                Request Quote
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" className="bg-transparent border-[#C9AD98] text-[#C9AD98] hover:bg-[#C9AD98] hover:text-[#142334] rounded-none px-8 py-6 uppercase tracking-widest text-sm font-bold transition-all">
                Explore Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#EAE3E0]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats && (
              <>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                  <div className="text-4xl md:text-5xl font-serif text-[#142334] font-bold mb-2">{stats.countriesServed}+</div>
                  <div className="text-sm uppercase tracking-wider text-gray-600">Countries Served</div>
                </motion.div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                  <div className="text-4xl md:text-5xl font-serif text-[#142334] font-bold mb-2">{stats.shipmentsDelivered.toLocaleString()}</div>
                  <div className="text-sm uppercase tracking-wider text-gray-600">Shipments Delivered</div>
                </motion.div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                  <div className="text-4xl md:text-5xl font-serif text-[#142334] font-bold mb-2">{stats.trustedSuppliers}+</div>
                  <div className="text-sm uppercase tracking-wider text-gray-600">Trusted Suppliers</div>
                </motion.div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                  <div className="text-4xl md:text-5xl font-serif text-[#142334] font-bold mb-2">{stats.clientSatisfactionPercent}%</div>
                  <div className="text-sm uppercase tracking-wider text-gray-600">Client Satisfaction</div>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#F9F6EE]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-[#142334] font-bold mb-4">Core Competencies</h2>
            <div className="w-24 h-1 bg-[#C9AD98] mx-auto"></div>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {services?.slice(0, 3).map((service) => (
              <motion.div key={service.id} variants={fadeIn} className="bg-white p-8 border border-[#EAE3E0] shadow-sm hover:shadow-xl transition-shadow group">
                <div className="w-16 h-16 rounded-full bg-[#142334] text-[#C9AD98] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Globe size={32} />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#142334] mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <Link href="/services">
                  <span className="text-[#C9AD98] uppercase text-xs font-bold tracking-widest flex items-center group-hover:text-[#142334] transition-colors cursor-pointer">
                    Learn More <ArrowRight size={14} className="ml-2" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* China Specialization */}
      <section className="py-24 bg-[#142334] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white">The China Advantage</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                With established presence in Yiwu and Guangzhou, our specialized teams navigate the complexities of Chinese manufacturing with precision. We don't just connect you to suppliers; we audit, verify, and secure your supply chain.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center"><Shield className="text-[#C9AD98] mr-4" /> Rigorous Factory Audits</li>
                <li className="flex items-center"><Anchor className="text-[#C9AD98] mr-4" /> Seamless Freight Forwarding</li>
                <li className="flex items-center"><Zap className="text-[#C9AD98] mr-4" /> Accelerated Customs Clearance</li>
              </ul>
              <Link href="/china-sourcing">
                <Button className="bg-[#C9AD98] hover:bg-[#b09480] text-[#142334] rounded-none px-8 py-6 uppercase tracking-widest text-sm font-bold">
                  Discover Our Reach
                </Button>
              </Link>
            </motion.div>
            <div className="relative h-[500px] border border-[#C9AD98]/30 p-4">
              <div className="absolute inset-0 bg-[#C9AD98]/5 m-4 flex items-center justify-center">
                <span className="font-serif text-2xl text-[#C9AD98] opacity-50 uppercase tracking-widest">Global Network</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
