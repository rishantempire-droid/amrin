import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import NotFound from "@/pages/not-found";
import { AnimatePresence, motion } from "framer-motion";

// Pages
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import ChinaSourcing from "@/pages/ChinaSourcing";
import Tracking from "@/pages/Tracking";
import Quote from "@/pages/Quote";
import Contact from "@/pages/Contact";
import TradeIntelligence from "@/pages/TradeIntelligence";
import About from "@/pages/About";
import Admin from "@/pages/Admin";
import Blog from "@/pages/Blog";
import Portal from "@/pages/Portal";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="w-full h-full"
      >
        <Switch location={location}>
          <Route path="/" component={Home} />
          <Route path="/services" component={Services} />
          <Route path="/china-sourcing" component={ChinaSourcing} />
          <Route path="/tracking" component={Tracking} />
          <Route path="/quote" component={Quote} />
          <Route path="/contact" component={Contact} />
          <Route path="/trade-intelligence" component={TradeIntelligence} />
          <Route path="/about" component={About} />
          <Route path="/admin" component={Admin} />
          <Route path="/blog" component={Blog} />
          <Route path="/portal" component={Portal} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
          <AppLayout>
            <AnimatedRoutes />
          </AppLayout>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
