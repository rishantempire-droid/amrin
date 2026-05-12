import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Link } from "wouter";
import { useEffect, useRef, useState } from "react";
import { 
  ArrowRight, Globe, Shield, Anchor, Zap, 
  Search, FileCheck, Ship, Plane, ShieldCheck, 
  Warehouse, Tag, MapPin, Building, Check, Award, Star
} from "lucide-react";
import { useGetTradeStatsOverview, useListServices } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { ActivityTicker } from "@/components/home/ActivityTicker";
import { QuoteCalculator } from "@/components/home/QuoteCalculator";
import { TrustedBrands } from "@/components/home/TrustedBrands";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

function AnimatedCounter({ from, to, duration = 2 }: { from: number, to: number, duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut" as const,
        onUpdate(v) {
          setValue(Math.floor(v));
        }
      });
      return controls.stop;
    }
    return undefined;
  }, [from, to, inView, duration]);

  return <span ref={nodeRef}>{value.toLocaleString()}</span>;
}

export default function Home() {
  const { data: stats } = useGetTradeStatsOverview();
  const { data: services } = useListServices();

  const serviceIcons = [
    <Search size={24} />, <FileCheck size={24} />, <Ship size={24} />, <Plane size={24} />,
    <ShieldCheck size={24} />, <Warehouse size={24} />, <Tag size={24} />, <MapPin size={24} />
  ];

  return (
    <div className="w-full bg-[#F9F6EE] overflow-hidden">
      
      {/* Section 1: HERO */}
      <section className="relative min-h-[100dvh] flex items-center bg-[#142334] overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#142334] via-[#1a2f42] to-[#0d1a24] z-0" />
        <div 
          className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(#C9AD98 1px, transparent 1px), linear-gradient(90deg, #C9AD98 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#C9AD98] opacity-5 blur-[120px] pointer-events-none z-0" />

        <div className="container mx-auto px-4 md:px-8 z-10 flex flex-col lg:flex-row items-center justify-between">
          {/* Left Side */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-[60%] py-20 lg:py-32"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-[#C9AD98]" />
              <span className="text-[#C9AD98] text-xs uppercase tracking-[0.3em] font-bold">
                China — India Trade Specialists
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-[1.1]">
              Connecting China To India Through <br/>
              <span className="text-[#C9AD98] block mt-2">Intelligent Global Trade</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 font-light leading-relaxed">
              Trusted by leading enterprises across 42 countries. Premium sourcing, verification, and logistics from factory floor to your doorstep.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-6 mb-16">
              <Link href="/quote">
                <Button className="w-full sm:w-auto bg-[#C9AD98] hover:bg-white text-[#142334] rounded-none px-10 py-7 uppercase tracking-widest text-xs font-bold transition-colors">
                  Request Quote
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="w-full sm:w-auto bg-transparent border-[#C9AD98] text-[#C9AD98] hover:bg-[#C9AD98] hover:text-[#142334] rounded-none px-10 py-7 uppercase tracking-widest text-xs font-bold transition-colors">
                  Explore Services
                </Button>
              </Link>
            </motion.div>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-8 md:gap-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#C9AD98]/30 flex items-center justify-center">
                  <Ship className="text-[#C9AD98]" size={18} />
                </div>
                <span className="text-white font-serif text-lg tracking-wide">15,800+ Shipments</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#C9AD98]/30 flex items-center justify-center">
                  <ShieldCheck className="text-[#C9AD98]" size={18} />
                </div>
                <span className="text-white font-serif text-lg tracking-wide">850+ Suppliers</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#C9AD98]/30 flex items-center justify-center">
                  <Award className="text-[#C9AD98]" size={18} />
                </div>
                <span className="text-white font-serif text-lg tracking-wide">98.6% Satisfaction</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side Map Animation (Desktop Only) */}
          <div className="hidden lg:block w-[40%] h-[600px] relative">
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 400 600" fill="none">
              <path 
                d="M 320 200 Q 200 100 120 350" 
                stroke="#C9AD98" 
                strokeWidth="1.5" 
                strokeDasharray="8 4" 
                className="opacity-50"
              />
              <circle cx="320" cy="200" r="6" fill="#C9AD98">
                <animate attributeName="r" values="6;8;6" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="120" cy="350" r="6" fill="#C9AD98">
                <animate attributeName="r" values="6;8;6" dur="2s" repeatCount="indefinite" begin="1s" />
              </circle>
              
              <text x="340" y="205" fill="white" fontSize="12" className="font-serif tracking-wider">SHANGHAI</text>
              <text x="50" y="355" fill="white" fontSize="12" className="font-serif tracking-wider">MUMBAI</text>

              <circle r="4" fill="#FFFFFF" className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
                <animateMotion dur="4s" repeatCount="indefinite" path="M 320 200 Q 200 100 120 350" />
              </circle>
            </svg>

            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 right-10 bg-white/5 backdrop-blur-md border border-[#C9AD98]/20 px-4 py-3 rounded-lg flex items-center gap-3"
            >
              <Globe className="text-[#C9AD98]" size={16} />
              <span className="text-white text-xs tracking-wider">500+ Active Routes</span>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-40 left-10 bg-white/5 backdrop-blur-md border border-[#C9AD98]/20 px-4 py-3 rounded-lg flex items-center gap-3"
            >
              <Ship className="text-[#C9AD98]" size={16} />
              <span className="text-white text-xs tracking-wider">FCL & LCL</span>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-60 left-0 bg-white/5 backdrop-blur-md border border-[#C9AD98]/20 px-4 py-3 rounded-lg flex items-center gap-3"
            >
              <Plane className="text-[#C9AD98]" size={16} />
              <span className="text-white text-xs tracking-wider">Air & Sea</span>
            </motion.div>

            {/* Particles */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-[#C9AD98]"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                }}
                animate={{
                  y: [0, -40],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <ActivityTicker />
      <TrustedBrands />

      {/* Section 2: FLOATING TRUST BAR */}
      <section className="bg-[#EAE3E0] py-12 relative z-20 border-y border-[#C9AD98]/20 shadow-xl">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-x-0 md:divide-x border-[#C9AD98]/30 text-center">
            <div className="flex flex-col items-center justify-center px-4">
              <div className="text-4xl md:text-5xl font-serif text-[#142334] font-bold mb-2">
                <AnimatedCounter from={0} to={stats?.countriesServed || 42} />+
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Countries Served</div>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <div className="text-4xl md:text-5xl font-serif text-[#142334] font-bold mb-2">
                <AnimatedCounter from={0} to={stats?.shipmentsDelivered || 15800} />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Shipments Delivered</div>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <div className="text-4xl md:text-5xl font-serif text-[#142334] font-bold mb-2">
                <AnimatedCounter from={0} to={stats?.trustedSuppliers || 850} />+
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Verified Suppliers</div>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <div className="text-4xl md:text-5xl font-serif text-[#142334] font-bold mb-2">
                <AnimatedCounter from={0} to={stats?.clientSatisfactionPercent || 98} />%
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: SERVICES SECTION */}
      <section className="py-32 bg-[#F9F6EE]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-[#142334] mb-6">Our Core Competencies</h2>
            <div className="w-24 h-[2px] bg-[#C9AD98] mx-auto" />
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          >
            {services?.map((service, i) => (
              <motion.div 
                key={service.id} 
                variants={fadeIn} 
                whileHover={{ y: -8, boxShadow: "0 0 20px rgba(201,173,152,0.3)" }}
                className="bg-white/60 backdrop-blur-md p-8 border border-[#EAE3E0] hover:border-[#C9AD98] transition-all duration-300 group flex flex-col h-full"
              >
                <div className="w-14 h-14 rounded-full bg-[#142334] text-[#C9AD98] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  {serviceIcons[i % serviceIcons.length]}
                </div>
                <h3 className="text-xl font-serif text-[#142334] mb-4">{service.name}</h3>
                <p className="text-gray-600 mb-8 flex-grow text-sm leading-relaxed">{service.description}</p>
                <Link href="/services">
                  <span className="text-[#C9AD98] uppercase text-xs font-bold tracking-[0.2em] flex items-center group-hover:text-[#142334] transition-colors cursor-pointer w-fit">
                    Learn More <ArrowRight size={14} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Section 4: CHINA SPECIALIZATION */}
      <section className="py-32 bg-[#142334] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <div className="text-white">
              <motion.div 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={staggerContainer}
              >
                <motion.div variants={fadeIn} className="text-[#C9AD98] text-xs uppercase tracking-[0.3em] font-bold mb-6">
                  Our Specialization
                </motion.div>
                <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                  The China Advantage — <br/>
                  Your Competitive Edge
                </motion.h2>
                <motion.p variants={fadeIn} className="text-gray-400 text-lg mb-10 leading-relaxed font-light">
                  With established presence in Yiwu and Guangzhou, our specialized teams navigate the complexities of Chinese manufacturing with precision. We don't just connect you to suppliers; we audit, verify, and secure your entire supply chain.
                </motion.p>
                
                <div className="space-y-5 mb-12">
                  {[
                    "Factory Verification & Auditing",
                    "Yiwu Market Sourcing",
                    "Guangzhou Trade Specialists",
                    "Alibaba Supplier Verification",
                    "Quality Control & Inspection"
                  ].map((item, i) => (
                    <motion.div key={i} variants={fadeIn} className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-[#C9AD98]" />
                      <span className="text-gray-200 tracking-wide">{item}</span>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div variants={fadeIn}>
                  <Link href="/china-sourcing">
                    <Button className="bg-[#C9AD98] hover:bg-white text-[#142334] rounded-none px-10 py-7 uppercase tracking-widest text-xs font-bold transition-colors">
                      Explore China Sourcing
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            <div className="grid gap-4">
              {[
                { title: "Factory Audit", desc: "On-site 50-point verification process", icon: <ShieldCheck size={20} /> },
                { title: "Yiwu Sourcing", desc: "Direct access to the world's largest wholesale market", icon: <MapPin size={20} /> },
                { title: "Guangzhou Hub", desc: "Consolidation and premium quality control center", icon: <Building size={20} /> },
                { title: "Alibaba Verified", desc: "We cross-check online claims with physical realities", icon: <Check size={20} /> },
                { title: "Quality Lab", desc: "Pre-shipment inspection to ISO standards", icon: <Award size={20} /> }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.02, borderColor: "rgba(201,173,152,0.6)" }}
                  className="bg-white/5 backdrop-blur-md border border-[#C9AD98]/20 p-6 flex items-start gap-6 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-[#142334] border border-[#C9AD98]/30 text-[#C9AD98] flex items-center justify-center shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-xl mb-2">{feature.title}</h4>
                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Section 5: ANIMATED PROCESS TIMELINE */}
      <section className="py-32 bg-[#EAE3E0]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif text-[#142334] mb-6">Our Trade Process</h2>
            <div className="w-24 h-[2px] bg-[#C9AD98] mx-auto" />
          </div>

          <div className="relative">
            {/* Desktop Timeline Line */}
            <div className="hidden lg:block absolute top-10 left-12 right-12 h-[2px] bg-white">
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-full bg-[#C9AD98] origin-left"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-4 relative z-10">
              {[
                { title: "Source Product", desc: "Identifying the perfect manufacturer" },
                { title: "Verify Supplier", desc: "Rigorous background & site checks" },
                { title: "Quality Inspection", desc: "Mid-production & pre-shipment checks" },
                { title: "Global Shipping", desc: "Optimized routing via air or sea" },
                { title: "Customs Clearance", desc: "Hassle-free documentation & duties" },
                { title: "India Delivery", desc: "Last-mile logistics to your warehouse" }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-20 h-20 rounded-full bg-[#F9F6EE] border-2 border-[#C9AD98] flex items-center justify-center text-2xl font-serif text-[#142334] mb-6 relative group-hover:bg-[#C9AD98] group-hover:text-white transition-colors duration-300 z-10 shadow-lg">
                    {i + 1}
                  </div>
                  <h4 className="font-serif text-[#142334] text-lg mb-3 font-bold">{step.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed px-2">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: TESTIMONIALS */}
      <section className="py-32 bg-[#142334] overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">What Our Clients Say</h2>
          <div className="w-24 h-[2px] bg-[#C9AD98] mx-auto" />
        </div>

        <div className="relative w-full flex overflow-hidden mask-edges pb-10">
          <div className="scroll-auto-infinite flex gap-6 px-4">
            {[...Array(2)].map((_, arrayIndex) => (
              <div key={arrayIndex} className="flex gap-6">
                {[
                  { quote: "Amrin Global transformed our supply chain. We reduced sourcing costs by 34% in the first year.", author: "Rajesh Mehta", role: "Director Operations", company: "TechComponents India" },
                  { quote: "The factory audit process is the most rigorous I've seen. Total confidence in every shipment.", author: "Priya Sharma", role: "CEO", company: "HomeDecor Exports" },
                  { quote: "From Yiwu to our Delhi warehouse in 22 days. Consistently. That's what sets them apart.", author: "Vikram Singh", role: "Supply Chain Head", company: "FurnitureMart" },
                  { quote: "Their customs clearance team handled everything flawlessly. Zero delays, zero stress.", author: "Anita Patel", role: "MD", company: "Textile Importers Co" },
                  { quote: "98% satisfaction rating is earned. These people actually care about your business.", author: "Suresh Kumar", role: "Director", company: "ElectroHub" },
                  { quote: "China sourcing used to be a headache. With Amrin Global, it's our biggest competitive advantage.", author: "Kavya Nair", role: "Founder", company: "LifestyleBrands" }
                ].map((test, i) => (
                  <div 
                    key={i} 
                    className="w-[340px] shrink-0 bg-white/5 backdrop-blur-md border border-[#C9AD98]/20 p-8 flex flex-col justify-between hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <div className="flex gap-1 mb-6 text-[#C9AD98]">
                        {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                      </div>
                      <p className="text-gray-300 italic mb-8 text-sm leading-relaxed tracking-wide">"{test.quote}"</p>
                    </div>
                    <div>
                      <h5 className="text-white font-serif font-bold text-lg">{test.author}</h5>
                      <div className="text-xs uppercase tracking-widest text-[#C9AD98] mt-2">{test.role}</div>
                      <div className="text-xs text-gray-500 mt-1">{test.company}</div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteCalculator />

      {/* Section 7: PREMIUM CTA */}
      <section className="relative py-40 bg-[#142334] overflow-hidden border-t border-[#C9AD98]/10">
        {/* Animated Glow */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-[800px] h-[800px] rounded-full bg-radial-gradient from-[#C9AD98] to-transparent bg-[radial-gradient(circle,_rgba(201,173,152,1)_0%,_transparent_70%)]" />
        </motion.div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="text-[#C9AD98] text-xs uppercase tracking-[0.4em] font-bold mb-6">Ready to scale?</div>
            <h2 className="text-5xl md:text-6xl font-serif text-white mb-8 leading-tight">Start Your Global Trade Journey With Amrin Global</h2>
            <p className="text-gray-400 text-xl font-light mb-12">Join 500+ businesses transforming their supply chains today.</p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/contact">
                <Button className="w-full sm:w-auto bg-[#C9AD98] hover:bg-white text-[#142334] rounded-none px-10 py-7 uppercase tracking-widest text-xs font-bold transition-colors">
                  Schedule Consultation
                </Button>
              </Link>
              <Link href="/quote">
                <Button variant="outline" className="w-full sm:w-auto bg-transparent border-[#C9AD98] text-[#C9AD98] hover:bg-[#C9AD98] hover:text-[#142334] rounded-none px-10 py-7 uppercase tracking-widest text-xs font-bold transition-colors">
                  Request Quote
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      
    </div>
  );
}
