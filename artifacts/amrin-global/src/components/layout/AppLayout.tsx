import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MessageCircle } from "lucide-react";
import { LoadingScreen } from "./LoadingScreen";
import { CustomCursor } from "./CustomCursor";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <div 
      className="min-h-[100dvh] flex flex-col bg-[#F9F6EE] relative"
      onMouseMove={handleMouseMove}
    >
      <LoadingScreen />
      <CustomCursor />
      
      {/* Global Mouse Glow */}
      <motion.div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
           // @ts-ignore
          "--x": mouseX,
          "--y": mouseY,
          background: "radial-gradient(400px circle at calc(var(--x) * 1px) calc(var(--y) * 1px), rgba(201,173,152,0.02), transparent 100%)"
        }}
      />

      <Navbar />
      <main className="flex-1 w-full relative z-10">{children}</main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/+919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 hover:shadow-2xl"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
