import { motion } from "framer-motion";
import { Link } from "wouter";
import { Building, Award, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      <section className="bg-[#142334] py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">
              Our <span className="text-[#C9AD98]">Legacy</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Bridging the gap between Chinese manufacturing excellence and India's growing enterprise demands with unwavering integrity.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#142334] mb-6">The Amrin Standard</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded on the principles of transparency and operational excellence, Amrin Global has evolved into a premier B2B logistics partner. We understood early that international trade is not just about moving boxes—it's about mitigating risk, ensuring quality, and protecting our clients' margins.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Today, we manage supply chains for leading Indian conglomerates, offering a fortified bridge to China's industrial hubs. Our proprietary supplier verification frameworks and deep logistics networks ensure that your cargo is secure, compliant, and on time.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-[#C9AD98] pl-4">
                  <div className="text-3xl font-serif font-bold text-[#142334]">15+</div>
                  <div className="text-sm uppercase tracking-widest text-gray-500 mt-1">Years Experience</div>
                </div>
                <div className="border-l-2 border-[#C9AD98] pl-4">
                  <div className="text-3xl font-serif font-bold text-[#142334]">AEO</div>
                  <div className="text-sm uppercase tracking-widest text-gray-500 mt-1">Certified Status</div>
                </div>
              </div>
            </div>
            <div className="bg-[#EAE3E0] p-8 md:p-12 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#C9AD98] z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#142334] z-0"></div>
              <div className="bg-white p-8 relative z-10 shadow-xl">
                <h3 className="font-serif text-2xl font-bold text-[#142334] mb-6 border-b border-[#EAE3E0] pb-4">Our Mission</h3>
                <p className="text-gray-600 italic leading-relaxed text-lg">
                  "To architect and execute flawless global trade pathways, allowing our clients to source with absolute confidence and scale without friction."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#142334] text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Corporate Pillars</h2>
            <div className="w-24 h-1 bg-[#C9AD98] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center p-6">
              <Building className="text-[#C9AD98] mx-auto mb-6" size={40} />
              <h3 className="text-xl font-bold mb-4">Infrastructure</h3>
              <p className="text-gray-400">Owning our network allows us to bypass middlemen, reduce latency, and maintain strict control over the cargo lifecycle.</p>
            </div>
            <div className="text-center p-6">
              <Target className="text-[#C9AD98] mx-auto mb-6" size={40} />
              <h3 className="text-xl font-bold mb-4">Precision</h3>
              <p className="text-gray-400">Data-driven logistics planning ensures optimized routing, predictable costs, and zero surprises at customs.</p>
            </div>
            <div className="text-center p-6">
              <Award className="text-[#C9AD98] mx-auto mb-6" size={40} />
              <h3 className="text-xl font-bold mb-4">Compliance</h3>
              <p className="text-gray-400">Rigorous adherence to international trade laws, protecting your business from regulatory liabilities and delays.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 text-center bg-[#EAE3E0]">
        <h2 className="text-3xl font-serif text-[#142334] font-bold mb-6">Partner with Industry Leaders</h2>
        <Link href="/contact">
          <Button className="bg-[#142334] hover:bg-[#1a2d42] text-white rounded-none px-8 py-6 uppercase tracking-widest text-sm font-bold">
            Contact Our Team
          </Button>
        </Link>
      </section>
    </div>
  );
}
