import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/china-sourcing", label: "China Sourcing" },
  { href: "/trade-intelligence", label: "Intelligence" },
  { href: "/tracking", label: "Tracking" },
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
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-[#142334] border-[#C9AD98]/20 shadow-lg py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <span className="font-serif text-2xl font-bold text-[#C9AD98] tracking-wider cursor-pointer">
              AMRIN GLOBAL
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={cn(
                    "text-sm font-medium tracking-wide transition-colors cursor-pointer hover:text-[#C9AD98]",
                    location === link.href
                      ? "text-[#C9AD98]"
                      : isScrolled
                      ? "text-white"
                      : "text-white"
                  )}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/quote">
              <Button
                variant="outline"
                className={cn(
                  "border-[#C9AD98] text-[#C9AD98] hover:bg-[#C9AD98] hover:text-[#142334] rounded-none px-6 tracking-widest uppercase text-xs font-bold transition-all",
                  !isScrolled && "bg-[#142334]/50 backdrop-blur-sm"
                )}
              >
                Get a Quote
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#142334] border-t border-[#C9AD98]/20 shadow-xl py-4 flex flex-col">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={cn(
                  "block px-6 py-3 text-sm font-medium tracking-wide border-l-4 transition-colors cursor-pointer",
                  location === link.href
                    ? "border-[#C9AD98] text-[#C9AD98] bg-white/5"
                    : "border-transparent text-white/80 hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <div className="px-6 pt-4 pb-2">
            <Link href="/quote">
              <Button className="w-full bg-[#C9AD98] hover:bg-[#b09480] text-[#142334] rounded-none uppercase tracking-widest text-xs font-bold">
                Get a Quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
