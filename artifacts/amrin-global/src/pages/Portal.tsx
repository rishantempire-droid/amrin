import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Ship, Tag, FileText, Clock, CheckCircle, MapPin, Package, ArrowRight } from "lucide-react";
import { useGetShipmentTracking, useListQuotes } from "@workspace/api-client-react";
import { Link } from "wouter";

const DEMO_IDS = ["AG-2025-001", "AG-2025-002"];

function TrackingTimeline({ events }: { events: { timestamp: string; location: string; description: string; completed: boolean }[] }) {
  return (
    <div className="space-y-0">
      {events.map((event, idx) => (
        <div key={idx} className="flex gap-4 pb-6 last:pb-0">
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 mt-1 flex-shrink-0 ${event.completed ? "bg-[#C9AD98]" : "border-2 border-[#EAE3E0] bg-white"}`} />
            {idx < events.length - 1 && <div className="w-px flex-1 bg-[#EAE3E0] mt-1 min-h-[24px]" />}
          </div>
          <div className="pb-2">
            <p className="text-sm font-bold text-[#142334]">{event.description}</p>
            <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
              <MapPin size={10} />
              {event.location} · {new Date(event.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ShipmentLookup() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  const tracking = useGetShipmentTracking(query ?? "");
  const shipment = query ? tracking.data : undefined;
  const isLoading = query ? tracking.isLoading : false;
  const isError = query ? tracking.isError : false;

  const handleSearch = () => {
    if (input.trim()) setQuery(input.trim().toUpperCase());
  };

  const STATUS_STEPS = ["order_placed", "sourcing", "quality_check", "shipped", "customs", "in_transit", "delivered"];
  const currentStep = shipment ? STATUS_STEPS.indexOf(shipment.status) : -1;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#142334] font-serif mb-1">Track Your Shipment</h2>
        <p className="text-sm text-gray-400">Enter your Amrin Global tracking number to see live status</p>
      </div>

      <div className="flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="e.g. AG-2025-001"
          className="flex-1 border border-[#EAE3E0] bg-white px-4 py-3 text-sm text-[#142334] focus:outline-none focus:border-[#C9AD98] font-mono uppercase"
        />
        <button
          onClick={handleSearch}
          className="bg-[#142334] text-white px-6 py-3 font-bold text-sm hover:bg-[#1e3448] transition-colors flex items-center gap-2"
        >
          <Search size={15} /> Track
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {DEMO_IDS.map(id => (
          <button key={id} onClick={() => { setInput(id); setQuery(id); }}
            className="text-xs border border-[#C9AD98]/40 text-[#C9AD98] px-3 py-1 hover:bg-[#C9AD98]/10 transition-colors font-mono">
            Try: {id}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="text-center py-12 text-gray-400 text-sm">Fetching shipment data...</div>
      )}

      {isError && (
        <div className="bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          Tracking number not found. Please check and try again.
        </div>
      )}

      {shipment && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          {/* Header */}
          <div className="bg-[#142334] text-white p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C9AD98] mb-1">Tracking Number</p>
                <h3 className="text-2xl font-serif font-bold">{shipment.trackingNumber}</h3>
                <p className="text-gray-300 text-sm mt-1">{shipment.product}</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Status</p>
                <span className="text-[#C9AD98] font-bold text-lg capitalize">{shipment.status.replace(/_/g, " ")}</span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-2">
              <span>Order Placed</span>
              <span>Delivered</span>
            </div>
            <div className="h-1.5 bg-[#EAE3E0]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / STATUS_STEPS.length) * 100}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-[#C9AD98]"
              />
            </div>
            <div className="flex justify-between mt-2">
              {STATUS_STEPS.map((step, idx) => (
                <div key={step} className={`text-xs text-center ${idx <= currentStep ? "text-[#C9AD98]" : "text-gray-300"}`}>
                  <div className={`w-2 h-2 mx-auto mb-1 ${idx <= currentStep ? "bg-[#C9AD98]" : "bg-[#EAE3E0]"}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Route */}
          <div className="grid grid-cols-3 gap-4 bg-[#F9F6EE] border border-[#EAE3E0] p-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Origin</p>
              <p className="font-bold text-[#142334] text-sm">{shipment.origin}</p>
            </div>
            <div className="text-center">
              <Ship size={20} className="mx-auto text-[#C9AD98]" />
              <p className="text-xs text-gray-400 mt-1">In Transit</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Destination</p>
              <p className="font-bold text-[#142334] text-sm">{shipment.destination}</p>
            </div>
          </div>

          {/* Events Timeline */}
          <div className="bg-white border border-[#EAE3E0] p-6">
            <h4 className="font-bold text-[#142334] text-sm uppercase tracking-widest mb-5">Shipment History</h4>
            {Array.isArray(shipment.events) && shipment.events.length > 0 ? (
              <TrackingTimeline events={shipment.events as { timestamp: string; location: string; description: string; completed: boolean }[]} />
            ) : (
              <p className="text-sm text-gray-400">No events recorded yet.</p>
            )}
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-400">Est. delivery: {new Date(shipment.estimatedDelivery).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function QuoteLookup() {
  const [email, setEmail] = useState("");
  const [searched, setSearched] = useState(false);
  const { data: allQuotes = [], isLoading } = useListQuotes();

  const myQuotes = searched ? allQuotes.filter(q => q.contactEmail.toLowerCase() === email.toLowerCase()) : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#142334] font-serif mb-1">Your Quotes</h2>
        <p className="text-sm text-gray-400">Enter your email to view all quote requests</p>
      </div>
      <div className="flex gap-3">
        <input
          value={email}
          onChange={(e) => { setEmail(e.target.value); setSearched(false); }}
          onKeyDown={(e) => e.key === "Enter" && setSearched(true)}
          placeholder="your@email.com"
          type="email"
          className="flex-1 border border-[#EAE3E0] bg-white px-4 py-3 text-sm text-[#142334] focus:outline-none focus:border-[#C9AD98]"
        />
        <button
          onClick={() => setSearched(true)}
          className="bg-[#142334] text-white px-6 py-3 font-bold text-sm hover:bg-[#1e3448] transition-colors flex items-center gap-2"
        >
          <Search size={15} /> Find
        </button>
      </div>

      {isLoading && <div className="text-sm text-gray-400 text-center py-8">Loading...</div>}

      {searched && !isLoading && myQuotes.length === 0 && (
        <div className="text-center py-10 border border-dashed border-[#EAE3E0]">
          <Tag size={28} className="mx-auto text-gray-300 mb-3" />
          <p className="text-sm text-gray-400">No quotes found for this email.</p>
          <Link href="/quote">
            <span className="text-xs font-bold text-[#C9AD98] uppercase tracking-widest mt-3 inline-block">Request a Quote</span>
          </Link>
        </div>
      )}

      {myQuotes.length > 0 && (
        <div className="space-y-4">
          {myQuotes.map(q => (
            <div key={q.id} className="bg-white border border-[#EAE3E0] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-[#142334] mb-1">{q.product}</h3>
                  <p className="text-xs text-gray-400">{q.originCountry} → {q.destinationCountry} · {q.shippingMethod} · {q.quantity.toLocaleString()} units</p>
                </div>
                <span className={`text-xs font-bold uppercase tracking-wide px-2 py-0.5 ${
                  q.status === "completed" ? "bg-green-100 text-green-800" :
                  q.status === "processing" ? "bg-blue-100 text-blue-800" :
                  q.status === "rejected" ? "bg-red-100 text-red-800" :
                  "bg-yellow-100 text-yellow-800"
                }`}>{q.status}</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#EAE3E0] text-sm">
                <div><span className="text-xs uppercase tracking-widest text-gray-400 block">Est. Freight</span><span className="font-bold text-[#142334]">${q.estimatedCost.toLocaleString()}</span></div>
                <div><span className="text-xs uppercase tracking-widest text-gray-400 block">Import Duty</span><span className="font-bold text-[#142334]">${q.importDutyEstimate.toLocaleString()}</span></div>
                <div><span className="text-xs uppercase tracking-widest text-gray-400 block">Transit</span><span className="font-bold text-[#142334]">{q.estimatedDays} days</span></div>
              </div>
              <p className="text-xs text-gray-400 mt-3">Submitted {new Date(q.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const TABS = [
  { key: "tracking", label: "Track Shipment", icon: Ship },
  { key: "quotes", label: "My Quotes", icon: Tag },
  { key: "docs", label: "Documents", icon: FileText },
];

export default function Portal() {
  const [tab, setTab] = useState("tracking");

  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      {/* Header */}
      <section className="bg-[#142334] py-16 text-white border-b border-[#C9AD98]/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-xs font-bold uppercase tracking-widest text-[#C9AD98] mb-3">
            Client Portal
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif font-bold mb-3">
            Your Trade <span className="text-[#C9AD98]">Dashboard</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-gray-400">
            Track shipments, view quotes, and access your trade documents.
          </motion.p>
        </div>
      </section>

      {/* Tab Bar */}
      <div className="bg-white border-b border-[#EAE3E0] sticky top-[64px] z-20">
        <div className="container mx-auto px-4 max-w-4xl flex">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-bold border-b-2 transition-colors ${
                tab === key
                  ? "border-[#C9AD98] text-[#142334]"
                  : "border-transparent text-gray-400 hover:text-[#142334]"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 max-w-4xl py-10">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {tab === "tracking" && <ShipmentLookup />}
          {tab === "quotes" && <QuoteLookup />}
          {tab === "docs" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-[#142334] font-serif mb-1">Document Center</h2>
                <p className="text-sm text-gray-400">Download invoices, packing lists, and certifications</p>
              </div>
              <div className="text-center py-16 border border-dashed border-[#EAE3E0]">
                <FileText size={36} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-400 text-sm mb-2">Documents are available after your shipment is processed</p>
                <p className="text-xs text-gray-400 mb-6">Contact your account manager for specific document requests</p>
                <a href="https://wa.me/+919876543210" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#142334] text-white px-6 py-3 text-sm font-bold hover:bg-[#1e3448] transition-colors">
                  Request Documents <ArrowRight size={14} />
                </a>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* CTA */}
      <div className="border-t border-[#EAE3E0] py-10 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-sm text-gray-500 mb-4">Need help with your shipment or a new quote?</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/quote">
              <span className="bg-[#142334] text-white px-6 py-3 text-sm font-bold hover:bg-[#1e3448] transition-colors flex items-center gap-2">
                New Quote <ArrowRight size={14} />
              </span>
            </Link>
            <Link href="/contact">
              <span className="border border-[#EAE3E0] text-[#142334] px-6 py-3 text-sm font-bold hover:border-[#C9AD98] transition-colors">
                Contact Us
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
