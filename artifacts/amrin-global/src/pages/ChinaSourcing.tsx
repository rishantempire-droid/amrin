import { motion } from "framer-motion";
import { Link } from "wouter";
import { MapPin, Search, FileCheck, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChinaSourcing() {
  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      {/* Header */}
      <section className="bg-[#142334] py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none bg-[url('https://images.unsplash.com/photo-1541888046894-390466be8e43?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">
              The <span className="text-[#C9AD98]">China</span> Advantage
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed border-l-4 border-[#C9AD98] pl-6">
              Direct access to the world's factory. We don't just source; we audit, verify, and secure your supply chain on the ground in China.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Locations */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 border border-[#EAE3E0] shadow-sm relative"
            >
              <MapPin size={48} className="text-[#C9AD98] mb-6" />
              <h2 className="text-3xl font-serif font-bold text-[#142334] mb-4">Yiwu Market</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                The world's largest wholesale market for small commodities. Our Yiwu team provides direct access to over 75,000 booths, negotiating best prices and consolidating mixed container loads seamlessly.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 border border-[#EAE3E0] shadow-sm relative"
            >
              <MapPin size={48} className="text-[#C9AD98] mb-6" />
              <h2 className="text-3xl font-serif font-bold text-[#142334] mb-4">Guangzhou Region</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                The manufacturing heartland. We specialize in electronics, machinery, and textiles sourcing directly from Guangzhou factories, bypassing trading companies to maximize your margins.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-[#142334] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Verification Protocol</h2>
            <div className="w-24 h-1 bg-[#C9AD98] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto rounded-full border border-[#C9AD98] flex items-center justify-center mb-6">
                <Search size={32} className="text-[#C9AD98]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Supplier Identification</h3>
              <p className="text-gray-400">We bypass generic portals to find actual manufacturers, leveraging our local network.</p>
            </div>
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto rounded-full border border-[#C9AD98] flex items-center justify-center mb-6">
                <FileCheck size={32} className="text-[#C9AD98]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Factory Audits</h3>
              <p className="text-gray-400">On-site inspections of production capacity, quality control systems, and business licenses.</p>
            </div>
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto rounded-full border border-[#C9AD98] flex items-center justify-center mb-6">
                <ShieldAlert size={32} className="text-[#C9AD98]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Pre-Shipment Inspection</h3>
              <p className="text-gray-400">Rigorous quality checks before loading to ensure compliance with your specifications.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 text-center">
        <h2 className="text-3xl font-serif text-[#142334] font-bold mb-6">Ready to source with confidence?</h2>
        <Link href="/quote">
          <Button className="bg-[#C9AD98] hover:bg-[#b09480] text-[#142334] rounded-none px-8 py-6 uppercase tracking-widest text-sm font-bold">
            Start Sourcing
          </Button>
        </Link>
      </section>
    </div>
  );
}
