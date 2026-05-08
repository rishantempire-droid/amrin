import { Link } from "wouter";
import { MapPin, Phone, Mail, ArrowRight, Linkedin, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#142334] text-white pt-20 pb-10 border-t border-[#C9AD98]/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/">
              <span className="font-serif text-2xl font-bold text-[#C9AD98] tracking-wider cursor-pointer block">
                AMRIN GLOBAL
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Elite China-to-India sourcing and logistics corporation. Delivering operational excellence, global reach, and uncompromised quality for Fortune 500 enterprises and ambitious growing businesses.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-[#C9AD98]/30 flex items-center justify-center text-[#C9AD98] hover:bg-[#C9AD98] hover:text-[#142334] transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#C9AD98]/30 flex items-center justify-center text-[#C9AD98] hover:bg-[#C9AD98] hover:text-[#142334] transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#C9AD98]/30 flex items-center justify-center text-[#C9AD98] hover:bg-[#C9AD98] hover:text-[#142334] transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "China Sourcing", href: "/china-sourcing" },
                { label: "Trade Intelligence", href: "/trade-intelligence" },
                { label: "Shipment Tracking", href: "/tracking" },
                { label: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-gray-400 hover:text-[#C9AD98] text-sm transition-colors cursor-pointer flex items-center group">
                      <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#C9AD98]" />
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white tracking-wide">Core Services</h4>
            <ul className="space-y-3">
              {[
                "Product Sourcing",
                "Customs Clearance",
                "Sea & Air Freight",
                "Supplier Verification",
                "Warehousing Solutions",
                "Door-to-Door Logistics",
              ].map((service) => (
                <li key={service}>
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white tracking-wide">Global Offices</h4>
            <div className="space-y-4">
              <div className="flex items-start text-gray-400">
                <MapPin size={18} className="mr-3 text-[#C9AD98] mt-1 shrink-0" />
                <div className="text-sm">
                  <strong className="text-white block mb-1">Mumbai HQ</strong>
                  Level 42, World Trade Centre, Cuffe Parade, Mumbai 400005
                </div>
              </div>
              <div className="flex items-start text-gray-400">
                <MapPin size={18} className="mr-3 text-[#C9AD98] mt-1 shrink-0" />
                <div className="text-sm">
                  <strong className="text-white block mb-1">Shanghai Office</strong>
                  Suite 2801, Shanghai Tower, Lujiazui, Pudong, Shanghai
                </div>
              </div>
              <div className="flex items-center text-gray-400 pt-2 border-t border-white/10">
                <Phone size={18} className="mr-3 text-[#C9AD98]" />
                <span className="text-sm">+91 22 6123 4567</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Mail size={18} className="mr-3 text-[#C9AD98]" />
                <span className="text-sm">corporate@amringlobal.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Amrin Global. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#C9AD98] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#C9AD98] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#C9AD98] transition-colors">Legal Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
