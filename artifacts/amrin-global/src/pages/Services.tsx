import { motion } from "framer-motion";
import { Link } from "wouter";
import { useListServices } from "@workspace/api-client-react";
import { ArrowRight, PackageSearch, ShieldCheck, Ship, Plane, Warehouse, Briefcase, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Services() {
  const { data: services, isLoading } = useListServices();

  const iconMap: Record<string, any> = {
    "Product Sourcing": PackageSearch,
    "Supplier Verification": ShieldCheck,
    "Sea Freight": Ship,
    "Air Freight": Plane,
    "Warehousing": Warehouse,
    "Private Label": Briefcase,
    "Door-to-Door Logistics": Truck,
    "Customs Clearance": ShieldCheck
  };

  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      {/* Header */}
      <section className="bg-[#142334] py-20 text-white text-center border-b border-[#C9AD98]/30">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-6"
          >
            Comprehensive <span className="text-[#C9AD98]">Logistics</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            End-to-end solutions designed for enterprise-scale international trade. We handle the complexity so you can focus on growth.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center text-[#142334]">Loading premium services...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services?.map((service, index) => {
                const Icon = iconMap[service.name] || PackageSearch;
                return (
                  <motion.div 
                    key={service.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeIn}
                    className="bg-white p-10 border border-[#EAE3E0] shadow-sm hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="w-16 h-16 rounded-none bg-[#EAE3E0] flex items-center justify-center mb-8 group-hover:bg-[#142334] transition-colors">
                      <Icon size={32} className="text-[#142334] group-hover:text-[#C9AD98] transition-colors" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-[#142334] mb-4">{service.name}</h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">{service.description}</p>
                    <div className="pt-6 border-t border-[#EAE3E0]">
                      <Link href="/quote">
                        <span className="text-[#142334] font-bold uppercase tracking-widest text-xs flex items-center group-hover:text-[#C9AD98] transition-colors cursor-pointer">
                          Request Service <ArrowRight size={14} className="ml-2" />
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#EAE3E0] text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif text-[#142334] font-bold mb-6">Need a Custom Solution?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Our logistics architects can design a tailored supply chain strategy for your specific enterprise requirements.</p>
          <Link href="/contact">
            <Button className="bg-[#142334] hover:bg-[#1a2d42] text-white rounded-none px-8 py-6 uppercase tracking-widest text-sm font-bold">
              Consult an Expert
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
