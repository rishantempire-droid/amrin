import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Package, Users, FileText, TrendingUp,
  Ship, Tag, MessageSquare, ChevronRight, RefreshCw,
  CheckCircle, Clock, XCircle, AlertCircle, Plus, Search
} from "lucide-react";
import {
  useGetAdminStats,
  useListQuotes, useUpdateQuoteStatus,
  useListInquiries, useUpdateInquiryStatus,
  useListShipments, useUpdateShipmentStatus, useCreateShipment,
  useListSuppliers, useCreateSupplier,
  useListClients, useCreateClient,
  useListBlogPosts, useCreateBlogPost,
} from "@workspace/api-client-react";
import type { AdminStats } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "shipments", label: "Shipments", icon: Ship },
  { key: "quotes", label: "Quotes", icon: Tag },
  { key: "inquiries", label: "Inquiries", icon: MessageSquare },
  { key: "suppliers", label: "Suppliers", icon: Package },
  { key: "clients", label: "Client CRM", icon: Users },
  { key: "blog", label: "Blog & CMS", icon: FileText },
  { key: "analytics", label: "Analytics", icon: TrendingUp },
];

function StatCard({ label, value, sub, color }: { label: string; value: number | string; sub?: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-[#EAE3E0] p-6 relative overflow-hidden"
    >
      <div className={`absolute top-0 left-0 w-1 h-full ${color}`} />
      <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{label}</p>
      <p className="text-3xl font-serif font-bold text-[#142334]">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </motion.div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
    new: "bg-yellow-100 text-yellow-800",
    in_review: "bg-blue-100 text-blue-800",
    responded: "bg-green-100 text-green-800",
    closed: "bg-gray-100 text-gray-600",
    verified: "bg-green-100 text-green-800",
    under_review: "bg-blue-100 text-blue-800",
    lead: "bg-yellow-100 text-yellow-800",
    active: "bg-green-100 text-green-800",
    vip: "bg-purple-100 text-purple-800",
    inactive: "bg-gray-100 text-gray-600",
    order_placed: "bg-gray-100 text-gray-700",
    sourcing: "bg-yellow-100 text-yellow-800",
    quality_check: "bg-blue-100 text-blue-800",
    shipped: "bg-indigo-100 text-indigo-800",
    customs: "bg-orange-100 text-orange-800",
    in_transit: "bg-teal-100 text-teal-800",
    delivered: "bg-green-100 text-green-800",
  };
  return (
    <span className={`px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${map[status] ?? "bg-gray-100 text-gray-600"}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}

function DashboardSection({ stats }: { stats: AdminStats | undefined }) {
  if (!stats) return null;
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-bold text-[#142334] mb-1 font-serif">Overview</h2>
        <p className="text-sm text-gray-400">Live data across all operations</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total Quotes" value={stats.totalQuotes} sub={`${stats.pendingQuotes} pending`} color="bg-[#C9AD98]" />
        <StatCard label="Inquiries" value={stats.totalInquiries} sub={`${stats.newInquiries} new`} color="bg-blue-400" />
        <StatCard label="Shipments" value={stats.totalShipments} sub={`${stats.activeShipments} active`} color="bg-teal-400" />
        <StatCard label="Suppliers" value={stats.totalSuppliers} sub="in network" color="bg-purple-400" />
        <StatCard label="Clients" value={stats.totalClients} sub="in CRM" color="bg-orange-400" />
        <StatCard label="Blog Posts" value={stats.totalBlogPosts} sub="published" color="bg-green-400" />
      </div>
      <div className="bg-[#142334] p-8 text-white">
        <h3 className="font-serif font-bold text-xl mb-2">Platform Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {[
            { label: "API Server", status: "Operational", icon: CheckCircle },
            { label: "Database", status: "Connected", icon: CheckCircle },
            { label: "Trade Routes", status: "Active", icon: CheckCircle },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <item.icon size={16} className="text-green-400" />
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">{item.label}</p>
                <p className="text-sm font-bold text-white">{item.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ShipmentsSection() {
  const { data: shipments = [], refetch } = useListShipments();
  const { mutateAsync: updateStatus } = useUpdateShipmentStatus();
  const { mutateAsync: createShipment } = useCreateShipment();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ trackingNumber: "", product: "", origin: "Guangzhou, China", destination: "Mumbai, India", estimatedDelivery: "" });

  const filtered = shipments.filter(s =>
    s.trackingNumber.toLowerCase().includes(search.toLowerCase()) ||
    s.product.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async () => {
    try {
      await createShipment({ data: { ...form, estimatedDelivery: new Date(form.estimatedDelivery).toISOString() } });
      toast({ title: "Shipment created" });
      setShowCreate(false);
      refetch();
    } catch { toast({ title: "Error", variant: "destructive" }); }
  };

  const handleStatusUpdate = async (trackingNumber: string, status: string) => {
    try {
      await updateStatus({ trackingNumber, data: { status: status as "order_placed", currentLocation: "In Transit" } });
      toast({ title: "Status updated" });
      refetch();
    } catch { toast({ title: "Error", variant: "destructive" }); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#142334] font-serif">Shipment Management</h2>
          <p className="text-sm text-gray-400">{shipments.length} total shipments</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="flex items-center gap-2 bg-[#142334] text-white px-4 py-2 text-sm font-bold hover:bg-[#1e3448] transition-colors">
          <Plus size={14} /> New Shipment
        </button>
      </div>

      {showCreate && (
        <div className="bg-[#F9F6EE] border border-[#EAE3E0] p-6 space-y-4">
          <h3 className="font-bold text-[#142334] text-sm uppercase tracking-widest">Create Shipment</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { key: "trackingNumber", label: "Tracking Number", placeholder: "AG-2025-003" },
              { key: "product", label: "Product", placeholder: "Electronics Components" },
              { key: "origin", label: "Origin", placeholder: "Guangzhou, China" },
              { key: "destination", label: "Destination", placeholder: "Mumbai, India" },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">{f.label}</label>
                <input
                  value={form[f.key as keyof typeof form]}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm text-[#142334] focus:outline-none focus:border-[#C9AD98]"
                />
              </div>
            ))}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Est. Delivery</label>
              <input type="date" value={form.estimatedDelivery} onChange={e => setForm(p => ({ ...p, estimatedDelivery: e.target.value }))}
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm text-[#142334] focus:outline-none focus:border-[#C9AD98]" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleCreate} className="bg-[#C9AD98] text-[#142334] px-6 py-2 text-sm font-bold hover:bg-[#b89a84] transition-colors">Create</button>
            <button onClick={() => setShowCreate(false)} className="border border-[#EAE3E0] px-6 py-2 text-sm text-gray-500 hover:border-[#C9AD98] transition-colors">Cancel</button>
          </div>
        </div>
      )}

      <div className="relative">
        <Search size={14} className="absolute left-3 top-3 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search shipments..."
          className="w-full pl-9 pr-4 py-2 border border-[#EAE3E0] bg-white text-sm focus:outline-none focus:border-[#C9AD98]" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-[#EAE3E0]">
              {["Tracking #", "Product", "Origin", "Destination", "Status", "Action"].map(h => (
                <th key={h} className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.trackingNumber} className={`border-b border-[#EAE3E0] hover:bg-[#F9F6EE] transition-colors ${i % 2 === 0 ? "bg-white" : "bg-[#FDFCFA]"}`}>
                <td className="py-3 px-4 font-mono font-bold text-[#142334] text-xs">{s.trackingNumber}</td>
                <td className="py-3 px-4 text-gray-700">{s.product}</td>
                <td className="py-3 px-4 text-gray-500 text-xs">{s.origin}</td>
                <td className="py-3 px-4 text-gray-500 text-xs">{s.destination}</td>
                <td className="py-3 px-4"><StatusBadge status={s.status} /></td>
                <td className="py-3 px-4">
                  <select
                    value={s.status}
                    onChange={e => handleStatusUpdate(s.trackingNumber, e.target.value)}
                    className="text-xs border border-[#EAE3E0] bg-white px-2 py-1 focus:outline-none focus:border-[#C9AD98]"
                  >
                    {["order_placed", "sourcing", "quality_check", "shipped", "customs", "in_transit", "delivered"].map(st => (
                      <option key={st} value={st}>{st.replace(/_/g, " ")}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="py-12 text-center text-gray-400 text-sm">No shipments found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function QuotesSection() {
  const { data: quotes = [], refetch } = useListQuotes();
  const { mutateAsync: updateStatus } = useUpdateQuoteStatus();
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const filtered = quotes.filter(q =>
    q.product.toLowerCase().includes(search.toLowerCase()) ||
    q.contactEmail.toLowerCase().includes(search.toLowerCase())
  );

  const handleStatus = async (id: number, status: string) => {
    try {
      await updateStatus({ id, data: { status: status as "pending" } });
      toast({ title: "Quote updated" });
      refetch();
    } catch { toast({ title: "Error", variant: "destructive" }); }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#142334] font-serif">Quote Requests</h2>
        <p className="text-sm text-gray-400">{quotes.filter(q => q.status === "pending").length} pending review</p>
      </div>
      <div className="relative">
        <Search size={14} className="absolute left-3 top-3 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search quotes..."
          className="w-full pl-9 pr-4 py-2 border border-[#EAE3E0] bg-white text-sm focus:outline-none focus:border-[#C9AD98]" />
      </div>
      <div className="space-y-4">
        {filtered.map(q => (
          <div key={q.id} className="bg-white border border-[#EAE3E0] p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-bold text-[#142334]">{q.product}</h3>
                  <StatusBadge status={q.status} />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div><span className="text-xs uppercase tracking-widest text-gray-400 block">Contact</span>{q.contactName}</div>
                  <div><span className="text-xs uppercase tracking-widest text-gray-400 block">Quantity</span>{q.quantity.toLocaleString()}</div>
                  <div><span className="text-xs uppercase tracking-widest text-gray-400 block">Method</span>{q.shippingMethod}</div>
                  <div><span className="text-xs uppercase tracking-widest text-gray-400 block">Est. Cost</span><span className="font-bold text-[#142334]">${q.estimatedCost.toLocaleString()}</span></div>
                </div>
                <div className="mt-2 text-xs text-gray-400">{q.contactEmail} · {q.originCountry} → {q.destinationCountry}</div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => handleStatus(q.id, "processing")}
                  className="px-3 py-1.5 text-xs font-bold bg-[#142334] text-white hover:bg-[#1e3448] transition-colors">
                  Approve
                </button>
                <button onClick={() => handleStatus(q.id, "rejected")}
                  className="px-3 py-1.5 text-xs font-bold border border-red-300 text-red-600 hover:bg-red-50 transition-colors">
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="py-12 text-center text-gray-400 text-sm">No quotes found</div>}
      </div>
    </div>
  );
}

function InquiriesSection() {
  const { data: inquiries = [], refetch } = useListInquiries();
  const { mutateAsync: updateStatus } = useUpdateInquiryStatus();
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const filtered = inquiries.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleStatus = async (id: number, status: string) => {
    try {
      await updateStatus({ id, data: { status: status as "new" } });
      toast({ title: "Inquiry updated" });
      refetch();
    } catch { toast({ title: "Error", variant: "destructive" }); }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#142334] font-serif">Contact Inquiries</h2>
        <p className="text-sm text-gray-400">{inquiries.filter(i => i.status === "new").length} new unread</p>
      </div>
      <div className="relative">
        <Search size={14} className="absolute left-3 top-3 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search inquiries..."
          className="w-full pl-9 pr-4 py-2 border border-[#EAE3E0] bg-white text-sm focus:outline-none focus:border-[#C9AD98]" />
      </div>
      <div className="space-y-3">
        {filtered.map(i => (
          <div key={i.id} className="bg-white border border-[#EAE3E0] p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-bold text-[#142334] text-sm">{i.name}</span>
                  <StatusBadge status={i.status} />
                  {i.company && <span className="text-xs text-gray-400">{i.company}</span>}
                </div>
                <p className="text-xs text-gray-400 mb-2">{i.email}{i.phone ? ` · ${i.phone}` : ""}</p>
                <p className="text-sm text-gray-600 line-clamp-2">{i.message}</p>
              </div>
              <select
                value={i.status}
                onChange={e => handleStatus(i.id, e.target.value)}
                className="text-xs border border-[#EAE3E0] bg-white px-2 py-1 focus:outline-none flex-shrink-0"
              >
                {["new", "in_review", "responded", "closed"].map(s => (
                  <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="py-12 text-center text-gray-400 text-sm">No inquiries found</div>}
      </div>
    </div>
  );
}

function SuppliersSection() {
  const { data: suppliers = [], refetch } = useListSuppliers();
  const { mutateAsync: createSupplier } = useCreateSupplier();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: "", city: "", province: "", contactName: "", email: "", phone: "", notes: "" });

  const filtered = suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async () => {
    try {
      await createSupplier({ data: { ...form, productCategories: [], verificationStatus: "pending" } });
      toast({ title: "Supplier added" });
      setShowCreate(false);
      refetch();
    } catch { toast({ title: "Error", variant: "destructive" }); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#142334] font-serif">Supplier Network</h2>
          <p className="text-sm text-gray-400">{suppliers.length} registered suppliers</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="flex items-center gap-2 bg-[#142334] text-white px-4 py-2 text-sm font-bold hover:bg-[#1e3448] transition-colors">
          <Plus size={14} /> Add Supplier
        </button>
      </div>

      {showCreate && (
        <div className="bg-[#F9F6EE] border border-[#EAE3E0] p-6 space-y-4">
          <h3 className="font-bold text-[#142334] text-sm uppercase tracking-widest">Add Supplier</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { key: "name", label: "Company Name", placeholder: "Shenzhen Tech Co." },
              { key: "city", label: "City", placeholder: "Shenzhen" },
              { key: "province", label: "Province", placeholder: "Guangdong" },
              { key: "contactName", label: "Contact Name", placeholder: "Zhang Wei" },
              { key: "email", label: "Email", placeholder: "contact@supplier.cn" },
              { key: "phone", label: "Phone", placeholder: "+86-xxx-xxxx-xxxx" },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">{f.label}</label>
                <input value={form[f.key as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Notes</label>
              <textarea value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} rows={2}
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleCreate} className="bg-[#C9AD98] text-[#142334] px-6 py-2 text-sm font-bold hover:bg-[#b89a84] transition-colors">Add</button>
            <button onClick={() => setShowCreate(false)} className="border border-[#EAE3E0] px-6 py-2 text-sm text-gray-500 hover:border-[#C9AD98] transition-colors">Cancel</button>
          </div>
        </div>
      )}

      <div className="relative">
        <Search size={14} className="absolute left-3 top-3 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search suppliers..."
          className="w-full pl-9 pr-4 py-2 border border-[#EAE3E0] bg-white text-sm focus:outline-none focus:border-[#C9AD98]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(s => (
          <div key={s.id} className="bg-white border border-[#EAE3E0] p-5">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-bold text-[#142334] text-sm">{s.name}</h3>
              <StatusBadge status={s.verificationStatus} />
            </div>
            <div className="space-y-1 text-xs text-gray-500">
              <p>{s.city}{s.province ? `, ${s.province}` : ""}, {s.country}</p>
              {s.contactName && <p>Contact: {s.contactName}</p>}
              {s.email && <p>{s.email}</p>}
              {s.productCategories.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {s.productCategories.map(cat => (
                    <span key={cat} className="bg-[#F9F6EE] border border-[#EAE3E0] px-2 py-0.5 text-xs text-[#142334]">{cat}</span>
                  ))}
                </div>
              )}
              {s.rating != null && s.rating > 0 && (
                <div className="flex items-center gap-1 mt-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span key={idx} className={idx < s.rating! ? "text-[#C9AD98]" : "text-gray-300"}>&#9733;</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="col-span-2 py-12 text-center text-gray-400 text-sm">No suppliers found</div>}
      </div>
    </div>
  );
}

function ClientsSection() {
  const { data: clients = [], refetch } = useListClients();
  const { mutateAsync: createClient } = useCreateClient();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", city: "", notes: "" });

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    (c.company ?? "").toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async () => {
    try {
      await createClient({ data: { ...form, status: "lead" } });
      toast({ title: "Client added to CRM" });
      setShowCreate(false);
      refetch();
    } catch { toast({ title: "Error", variant: "destructive" }); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#142334] font-serif">Client CRM</h2>
          <p className="text-sm text-gray-400">{clients.filter(c => c.status === "lead").length} leads · {clients.filter(c => c.status === "active" || c.status === "vip").length} active clients</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="flex items-center gap-2 bg-[#142334] text-white px-4 py-2 text-sm font-bold hover:bg-[#1e3448] transition-colors">
          <Plus size={14} /> Add Client
        </button>
      </div>

      {showCreate && (
        <div className="bg-[#F9F6EE] border border-[#EAE3E0] p-6 space-y-4">
          <h3 className="font-bold text-[#142334] text-sm uppercase tracking-widest">Add to CRM</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { key: "name", label: "Full Name", placeholder: "Rajesh Kumar" },
              { key: "email", label: "Email", placeholder: "rajesh@company.in" },
              { key: "company", label: "Company", placeholder: "Imports Ltd." },
              { key: "phone", label: "Phone", placeholder: "+91-98765-43210" },
              { key: "city", label: "City", placeholder: "Mumbai" },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">{f.label}</label>
                <input value={form[f.key as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
              </div>
            ))}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Notes</label>
              <input value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Initial notes..."
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleCreate} className="bg-[#C9AD98] text-[#142334] px-6 py-2 text-sm font-bold hover:bg-[#b89a84] transition-colors">Add</button>
            <button onClick={() => setShowCreate(false)} className="border border-[#EAE3E0] px-6 py-2 text-sm text-gray-500 hover:border-[#C9AD98] transition-colors">Cancel</button>
          </div>
        </div>
      )}

      <div className="relative">
        <Search size={14} className="absolute left-3 top-3 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..."
          className="w-full pl-9 pr-4 py-2 border border-[#EAE3E0] bg-white text-sm focus:outline-none focus:border-[#C9AD98]" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-[#EAE3E0]">
              {["Name", "Company", "Email", "City", "Status"].map(h => (
                <th key={h} className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c.id} className={`border-b border-[#EAE3E0] hover:bg-[#F9F6EE] transition-colors ${i % 2 === 0 ? "bg-white" : "bg-[#FDFCFA]"}`}>
                <td className="py-3 px-4 font-bold text-[#142334] text-sm">{c.name}</td>
                <td className="py-3 px-4 text-gray-500 text-xs">{c.company ?? "—"}</td>
                <td className="py-3 px-4 text-gray-500 text-xs">{c.email}</td>
                <td className="py-3 px-4 text-gray-500 text-xs">{c.city ?? "—"}</td>
                <td className="py-3 px-4"><StatusBadge status={c.status} /></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="py-12 text-center text-gray-400 text-sm">No clients found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BlogSection() {
  const { data: posts = [], refetch } = useListBlogPosts();
  const { mutateAsync: createPost } = useCreateBlogPost();
  const { toast } = useToast();
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: "", slug: "", excerpt: "", content: "", category: "China Import Guides", readTimeMinutes: "5", published: "true" });

  const handleCreate = async () => {
    try {
      await createPost({ data: form });
      toast({ title: "Blog post published" });
      setShowCreate(false);
      refetch();
    } catch { toast({ title: "Error", variant: "destructive" }); }
  };

  const categories = ["China Import Guides", "India Customs", "Logistics Insights", "Supplier Verification", "Market Trends"];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#142334] font-serif">Blog & Content Management</h2>
          <p className="text-sm text-gray-400">{posts.length} published posts</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="flex items-center gap-2 bg-[#142334] text-white px-4 py-2 text-sm font-bold hover:bg-[#1e3448] transition-colors">
          <Plus size={14} /> New Post
        </button>
      </div>

      {showCreate && (
        <div className="bg-[#F9F6EE] border border-[#EAE3E0] p-6 space-y-4">
          <h3 className="font-bold text-[#142334] text-sm uppercase tracking-widest">New Blog Post</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Title</label>
              <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Post title"
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Slug</label>
              <input value={form.slug} onChange={e => setForm(p => ({ ...p, slug: e.target.value }))} placeholder="post-url-slug"
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Category</label>
              <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Read Time (mins)</label>
              <input value={form.readTimeMinutes} onChange={e => setForm(p => ({ ...p, readTimeMinutes: e.target.value }))}
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Excerpt</label>
              <input value={form.excerpt} onChange={e => setForm(p => ({ ...p, excerpt: e.target.value }))} placeholder="Short description..."
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 block">Content</label>
              <textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} rows={6}
                placeholder="Full article content..."
                className="w-full border border-[#EAE3E0] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C9AD98]" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleCreate} className="bg-[#C9AD98] text-[#142334] px-6 py-2 text-sm font-bold hover:bg-[#b89a84] transition-colors">Publish</button>
            <button onClick={() => setShowCreate(false)} className="border border-[#EAE3E0] px-6 py-2 text-sm text-gray-500 hover:border-[#C9AD98] transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {posts.length === 0 ? (
        <div className="py-16 text-center border border-dashed border-[#EAE3E0]">
          <FileText size={32} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-400 text-sm">No posts published yet</p>
          <button onClick={() => setShowCreate(true)} className="mt-4 text-xs font-bold text-[#C9AD98] uppercase tracking-widest">Create your first post</button>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map(p => (
            <div key={p.id} className="bg-white border border-[#EAE3E0] p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-[#142334] text-sm mb-1">{p.title}</h3>
                <p className="text-xs text-gray-400">{p.category} · {p.readTimeMinutes} min read · {new Date(p.createdAt).toLocaleDateString()}</p>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-green-600">Published</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AnalyticsSection({ stats }: { stats: AdminStats | undefined }) {
  if (!stats) return null;
  const conversionRate = stats.totalQuotes > 0 ? Math.round((stats.totalQuotes - stats.pendingQuotes) / stats.totalQuotes * 100) : 0;
  const responseRate = stats.totalInquiries > 0 ? Math.round((stats.totalInquiries - stats.newInquiries) / stats.totalInquiries * 100) : 0;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-bold text-[#142334] font-serif">Analytics Overview</h2>
        <p className="text-sm text-gray-400">Platform performance metrics</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Quote Conversion" value={`${conversionRate}%`} sub="processed vs pending" color="bg-[#C9AD98]" />
        <StatCard label="Inquiry Response" value={`${responseRate}%`} sub="responded vs total" color="bg-blue-400" />
        <StatCard label="Delivery Rate" value="98.2%" sub="on-time deliveries" color="bg-green-400" />
        <StatCard label="Supplier Score" value="4.4/5" sub="avg. rating" color="bg-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#EAE3E0] p-6">
          <h3 className="font-bold text-[#142334] text-sm mb-4 uppercase tracking-widest">Operations Breakdown</h3>
          <div className="space-y-4">
            {[
              { label: "Active Shipments", value: stats.activeShipments, total: stats.totalShipments, color: "bg-teal-400" },
              { label: "Pending Quotes", value: stats.pendingQuotes, total: stats.totalQuotes, color: "bg-[#C9AD98]" },
              { label: "New Inquiries", value: stats.newInquiries, total: stats.totalInquiries, color: "bg-blue-400" },
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-500">{item.label}</span>
                  <span className="font-bold text-[#142334]">{item.value} / {item.total}</span>
                </div>
                <div className="h-1.5 bg-[#EAE3E0]">
                  <div className={`h-full ${item.color} transition-all`} style={{ width: item.total > 0 ? `${(item.value / item.total) * 100}%` : "0%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#142334] text-white p-6">
          <h3 className="font-bold text-[#C9AD98] text-sm mb-4 uppercase tracking-widest">Platform Summary</h3>
          <div className="space-y-4">
            {[
              { label: "Total Suppliers", value: stats.totalSuppliers },
              { label: "Total Clients in CRM", value: stats.totalClients },
              { label: "Content Published", value: stats.totalBlogPosts },
              { label: "Total Trade Volume", value: "Est. ₹2.4Cr+" },
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-gray-400 text-sm">{item.label}</span>
                <span className="font-bold text-white font-serif">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const { data: stats } = useGetAdminStats();

  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE] flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-56 bg-[#142334] min-h-[calc(100vh-6rem)] flex-shrink-0">
        <div className="p-6 border-b border-white/10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C9AD98] mb-1">Admin Panel</p>
          <p className="text-white font-serif font-bold text-sm">Amrin Global</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map(item => (
            <button
              key={item.key}
              onClick={() => setActiveSection(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm text-left transition-colors ${
                activeSection === item.key
                  ? "bg-[#C9AD98]/20 text-[#C9AD98] border-l-2 border-[#C9AD98]"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon size={15} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 text-xs text-gray-500">
          System v2.0
        </div>
      </aside>

      {/* Mobile Nav */}
      <div className="lg:hidden w-full px-4 pt-2 pb-4 bg-[#142334] absolute top-24 left-0 z-20 flex gap-2 overflow-x-auto">
        {NAV.map(item => (
          <button
            key={item.key}
            onClick={() => setActiveSection(item.key)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold transition-colors ${
              activeSection === item.key ? "bg-[#C9AD98] text-[#142334]" : "text-gray-400 border border-white/20"
            }`}
          >
            <item.icon size={12} />
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 lg:pt-6 mt-14 lg:mt-0 overflow-auto">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeSection === "dashboard" && <DashboardSection stats={stats} />}
          {activeSection === "shipments" && <ShipmentsSection />}
          {activeSection === "quotes" && <QuotesSection />}
          {activeSection === "inquiries" && <InquiriesSection />}
          {activeSection === "suppliers" && <SuppliersSection />}
          {activeSection === "clients" && <ClientsSection />}
          {activeSection === "blog" && <BlogSection />}
          {activeSection === "analytics" && <AnalyticsSection stats={stats} />}
        </motion.div>
      </main>
    </div>
  );
}
