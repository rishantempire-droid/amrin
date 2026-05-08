import { useState } from "react";
import { motion } from "framer-motion";
import { useGetShipmentTracking } from "@workspace/api-client-react";
import { Search, MapPin, Package, Calendar, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function Tracking() {
  const [trackingInput, setTrackingInput] = useState("");
  const [activeTracking, setActiveTracking] = useState("");

  const { data: trackingData, isLoading, isError } = useGetShipmentTracking(activeTracking, {
    query: {
      enabled: !!activeTracking,
      queryKey: ["/api/tracking", activeTracking]
    }
  });

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      setActiveTracking(trackingInput.trim());
    }
  };

  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      <section className="bg-[#142334] py-20 text-white border-b border-[#C9AD98]/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Track Your Cargo</h1>
          <p className="text-gray-400 mb-10 text-lg">Real-time visibility into your global supply chain. Enter your Amrin Global tracking number below. (Try: AG-2025-001)</p>
          
          <form onSubmit={handleTrack} className="flex max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Input 
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter Tracking Number (e.g., AG-2025-001)"
                className="w-full pl-12 h-14 rounded-none bg-white/10 border-[#C9AD98]/30 text-white placeholder:text-gray-500 focus-visible:ring-[#C9AD98] text-lg"
              />
            </div>
            <Button type="submit" className="h-14 px-8 bg-[#C9AD98] hover:bg-[#b09480] text-[#142334] rounded-none uppercase tracking-widest font-bold">
              Track
            </Button>
          </form>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {isLoading && <div className="text-center text-[#142334] py-10 font-bold">Locating shipment...</div>}
          
          {isError && (
            <div className="bg-red-50 text-red-800 p-6 border-l-4 border-red-500 text-center">
              Tracking number not found. Please verify the number and try again.
            </div>
          )}

          {trackingData && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-[#EAE3E0] shadow-xl">
              <div className="p-8 border-b border-[#EAE3E0] flex flex-wrap justify-between items-center bg-gray-50">
                <div>
                  <div className="text-sm uppercase tracking-widest text-gray-500 mb-1">Tracking Number</div>
                  <div className="text-2xl font-serif font-bold text-[#142334]">{trackingData.trackingNumber}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm uppercase tracking-widest text-gray-500 mb-1">Status</div>
                  <div className="inline-flex items-center px-4 py-2 bg-[#142334] text-[#C9AD98] font-bold text-sm uppercase">
                    {trackingData.status.replace('_', ' ')}
                  </div>
                </div>
              </div>

              <div className="p-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-[#EAE3E0]">
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider flex items-center mb-2"><Package size={14} className="mr-2"/> Product</div>
                  <div className="font-medium text-[#142334]">{trackingData.product}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider flex items-center mb-2"><MapPin size={14} className="mr-2"/> Origin</div>
                  <div className="font-medium text-[#142334]">{trackingData.origin}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider flex items-center mb-2"><MapPin size={14} className="mr-2"/> Destination</div>
                  <div className="font-medium text-[#142334]">{trackingData.destination}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider flex items-center mb-2"><Calendar size={14} className="mr-2"/> Est. Delivery</div>
                  <div className="font-medium text-[#142334]">{new Date(trackingData.estimatedDelivery).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="p-8">
                <h3 className="font-serif text-xl font-bold text-[#142334] mb-8">Shipment History</h3>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-[#EAE3E0]">
                  {trackingData.events.map((event, index) => (
                    <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className={cn("flex items-center justify-center w-8 h-8 rounded-full border-4 border-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10", event.completed ? "bg-[#C9AD98]" : "bg-[#EAE3E0]")}>
                        {event.completed ? <CheckCircle2 size={14} className="text-white" /> : <Clock size={14} className="text-gray-400" />}
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 border border-[#EAE3E0] shadow-sm rounded">
                        <div className="flex items-center justify-between mb-1">
                          <div className="font-bold text-[#142334]">{event.location}</div>
                          <time className="text-xs font-medium text-gray-500">{new Date(event.timestamp).toLocaleString()}</time>
                        </div>
                        <div className="text-sm text-gray-600">{event.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
