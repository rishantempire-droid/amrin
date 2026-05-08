import { motion } from "framer-motion";
import { useListBlogPosts } from "@workspace/api-client-react";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

const FALLBACK_POSTS = [
  {
    id: 0, slug: "china-to-india-import-guide",
    title: "The Complete China-to-India Import Guide 2025",
    excerpt: "Everything Indian importers need to know about sourcing from China — from supplier verification to customs clearance and last-mile delivery.",
    category: "China Import Guides", author: "Amrin Global Editorial",
    readTimeMinutes: "8", published: "true",
    createdAt: new Date("2025-09-15").toISOString(), content: "",
  },
  {
    id: 1, slug: "understanding-gst-on-imports",
    title: "Understanding GST & IGST on Chinese Imports",
    excerpt: "A practical breakdown of India's tax structure for imports — IGST, customs duty, BCD, and how to calculate landed cost accurately.",
    category: "India Customs", author: "Amrin Global Editorial",
    readTimeMinutes: "6", published: "true",
    createdAt: new Date("2025-10-02").toISOString(), content: "",
  },
  {
    id: 2, slug: "sea-vs-air-freight",
    title: "Sea Freight vs Air Freight: Which Is Right for Your Cargo?",
    excerpt: "A detailed cost and timeline comparison for China-to-India shipments across different cargo types, with guidance on when to choose each mode.",
    category: "Logistics Insights", author: "Amrin Global Editorial",
    readTimeMinutes: "5", published: "true",
    createdAt: new Date("2025-10-20").toISOString(), content: "",
  },
  {
    id: 3, slug: "supplier-verification-checklist",
    title: "10-Point Supplier Verification Checklist for Indian Buyers",
    excerpt: "How to protect yourself from fraudulent Chinese suppliers — factory audits, documentation review, sample testing, and escrow strategies.",
    category: "Supplier Verification", author: "Amrin Global Editorial",
    readTimeMinutes: "7", published: "true",
    createdAt: new Date("2025-11-01").toISOString(), content: "",
  },
  {
    id: 4, slug: "cny-inr-trends-2025",
    title: "CNY/INR Exchange Rate Trends & Impact on Import Costs",
    excerpt: "How currency fluctuations between the Chinese Yuan and Indian Rupee directly affect your procurement costs, and hedging strategies to consider.",
    category: "Market Trends", author: "Amrin Global Editorial",
    readTimeMinutes: "6", published: "true",
    createdAt: new Date("2025-11-15").toISOString(), content: "",
  },
  {
    id: 5, slug: "guangzhou-port-guide",
    title: "Guangzhou & Yantian Port: Complete Exporter's Reference",
    excerpt: "Port schedules, container types, documentation requirements, and Amrin Global's consolidated container programs from South China.",
    category: "Logistics Insights", author: "Amrin Global Editorial",
    readTimeMinutes: "9", published: "true",
    createdAt: new Date("2025-12-01").toISOString(), content: "",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  "China Import Guides": "border-[#C9AD98] text-[#C9AD98]",
  "India Customs": "border-blue-400 text-blue-600",
  "Logistics Insights": "border-teal-400 text-teal-600",
  "Supplier Verification": "border-purple-400 text-purple-600",
  "Market Trends": "border-green-400 text-green-600",
};

export default function Blog() {
  const { data: livePosts = [] } = useListBlogPosts();
  const posts = livePosts.length > 0 ? livePosts : FALLBACK_POSTS;
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      {/* Header */}
      <section className="bg-[#142334] py-20 text-white border-b border-[#C9AD98]/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-xs font-bold uppercase tracking-widest text-[#C9AD98] mb-4"
          >
            Trade Intelligence
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Insights & <span className="text-[#C9AD98]">Guides</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            Expert guidance on China-India trade, customs regulations, logistics strategy, and market intelligence.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-16">
        {/* Featured Post */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-[#EAE3E0] mb-12 grid grid-cols-1 lg:grid-cols-2 group cursor-pointer"
          >
            <div className="bg-[#142334] p-10 flex flex-col justify-between min-h-[320px]">
              <div>
                <span className={`text-xs font-bold uppercase tracking-widest border-b-2 pb-0.5 ${CATEGORY_COLORS[featured.category] ?? "border-[#C9AD98] text-[#C9AD98]"}`}>
                  {featured.category}
                </span>
                <h2 className="text-2xl font-serif font-bold text-white mt-4 mb-3 leading-tight group-hover:text-[#C9AD98] transition-colors">
                  {featured.title}
                </h2>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1"><Clock size={12} /> {featured.readTimeMinutes} min read</span>
                <span>{new Date(featured.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
              </div>
            </div>
            <div className="p-10 flex flex-col justify-between bg-[#FDFCFA]">
              <p className="text-gray-600 text-base leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">{featured.author}</span>
                <span className="flex items-center gap-2 text-sm font-bold text-[#142334] group-hover:text-[#C9AD98] transition-colors">
                  Read Article <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              className="bg-white border border-[#EAE3E0] flex flex-col group cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="bg-[#EAE3E0]/30 p-8 flex items-center justify-center border-b border-[#EAE3E0]">
                <BookOpen size={32} className="text-[#C9AD98]" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className={`text-xs font-bold uppercase tracking-widest border-b pb-0.5 mb-3 self-start ${CATEGORY_COLORS[post.category] ?? "border-[#C9AD98] text-[#C9AD98]"}`}>
                  {post.category}
                </span>
                <h3 className="font-serif font-bold text-[#142334] text-lg mb-3 leading-snug group-hover:text-[#C9AD98] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-[#EAE3E0]">
                  <span className="flex items-center gap-1"><Clock size={11} /> {post.readTimeMinutes} min</span>
                  <span>{new Date(post.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Categories */}
        <div className="mt-16 border-t border-[#EAE3E0] pt-12">
          <h3 className="font-serif font-bold text-[#142334] text-xl mb-6">Browse by Category</h3>
          <div className="flex flex-wrap gap-3">
            {Object.keys(CATEGORY_COLORS).map(cat => (
              <span key={cat} className={`border px-4 py-2 text-sm font-medium cursor-pointer hover:bg-[#F9F6EE] transition-colors ${CATEGORY_COLORS[cat] ?? ""}`}>
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
