import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/china-sourcing", label: "China Sourcing" },
  { href: "/trade-intelligence", label: "Intelligence" },
  { href: "/blog", label: "Blog" },
  { href: "/portal", label: "Portal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-[100] transition-all duration-500 border-b border-transparent",
          isScrolled
            ? "bg-[#142334]/95 backdrop-blur-md border-[#C9AD98]/30 py-4 shadow-xl"
            : "bg-white/5 backdrop-blur-sm py-6"
        )}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 z-50 relative">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="#C9AD98" strokeWidth="1.5"/>
                <ellipse cx="12" cy="12" rx="4" ry="10" stroke="#C9AD98" strokeWidth="1.5"/>
                <path d="M2 12H22" stroke="#C9AD98" strokeWidth="1.5"/>
              </svg>
              <span className="font-serif text-xl font-bold text-[#C9AD98] tracking-widest uppercase">
                AMRIN GLOBAL
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="relative group overflow-hidden py-2">
                  <span
                    className={cn(
                      "text-xs font-medium tracking-widest uppercase transition-colors duration-300",
                      location === link.href ? "text-[#C9AD98]" : "text-white group-hover:text-white"
                    )}
                  >
                    {link.label}
                  </span>
                  <span 
                    className={cn(
                      "absolute bottom-0 left-0 w-full h-[1px] bg-[#C9AD98] transform origin-left transition-transform duration-300 ease-out",
                      location === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              ))}
              <Link href="/quote" className="ml-4">
                <Button
                  className={cn(
                    "rounded-none px-6 py-5 tracking-widest uppercase text-xs font-bold transition-all duration-300 border",
                    isScrolled 
                      ? "bg-[#C9AD98] text-[#142334] border-[#C9AD98] hover:bg-white hover:border-white"
                      : "bg-transparent text-white border-white/30 hover:border-[#C9AD98] hover:text-[#C9AD98]"
                  )}
                >
                  Get a Quote
                </Button>
              </Link>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-white p-2 z-[100]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-[90] lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[280px] bg-[#142334]/95 backdrop-blur-lg z-[95] shadow-2xl flex flex-col lg:hidden border-l border-[#C9AD98]/20"
            >
              <div className="flex justify-end p-6">
                <button
                  className="text-white p-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col px-8 py-4 space-y-6 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link href={link.href} className="block">
                      <span
                        className={cn(
                          "text-xl font-serif tracking-wide transition-colors",
                          location === link.href ? "text-[#C9AD98]" : "text-white"
                        )}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="p-8 pb-12 relative">
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#C9AD98]/10 to-transparent pointer-events-none" />
                <Link href="/quote" className="block relative z-10">
                  <Button className="w-full bg-[#C9AD98] hover:bg-white text-[#142334] rounded-none py-6 uppercase tracking-widest text-xs font-bold transition-colors">
                    Get a Quote
                  </Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
