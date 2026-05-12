import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { LoadingScreen } from "./LoadingScreen";
import { CustomCursor } from "./CustomCursor";
import { SmartFloatingCTA } from "./SmartFloatingCTA";
import { ExitIntentPopup } from "./ExitIntentPopup";
import { TradeAssistant } from "@/components/chat/TradeAssistant";
import { motion, useMotionValue } from "framer-motion";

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
      <ExitIntentPopup />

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

      <SmartFloatingCTA />
      <TradeAssistant />
    </div>
  );
}
