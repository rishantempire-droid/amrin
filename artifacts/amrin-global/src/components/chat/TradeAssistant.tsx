import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, RotateCcw, ChevronDown } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

const SUGGESTED = [
  "What documents do I need to import from China?",
  "How is customs duty calculated for electronics?",
  "Sea freight vs air freight — which is better for my cargo?",
  "How do I verify a Chinese supplier?",
  "What are current container rates from Shanghai to Nhava Sheva?",
];

function formatContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return <div key={i} className="font-bold text-[#142334] mt-2 mb-1">{line.slice(2, -2)}</div>;
    }
    if (line.match(/^\*\*(.+)\*\*/)) {
      return <div key={i} className="leading-relaxed">{line.replace(/\*\*(.+?)\*\*/g, (_, m) => m)}</div>;
    }
    if (line.startsWith("- ") || line.startsWith("• ")) {
      return (
        <div key={i} className="flex gap-2 items-start my-0.5">
          <span className="text-[#C9AD98] mt-1 flex-shrink-0">–</span>
          <span>{line.slice(2)}</span>
        </div>
      );
    }
    if (line.trim() === "") return <div key={i} className="h-2" />;
    return <div key={i} className="leading-relaxed">{line}</div>;
  });
}

export function TradeAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setShowSuggestions(true);
    }
  }, [open, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const createConversation = useCallback(async (): Promise<number> => {
    if (conversationId) return conversationId;
    const res = await fetch("/api/openai/conversations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Trade Assistant" }),
    });
    const data = await res.json() as { id: number };
    setConversationId(data.id);
    return data.id;
  }, [conversationId]);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setShowSuggestions(false);
    setMessages(prev => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    const assistantIdx = messages.length + 1;
    setMessages(prev => [...prev, { role: "assistant", content: "", streaming: true }]);

    try {
      const convId = await createConversation();
      const res = await fetch(`/api/openai/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: trimmed }),
      });

      if (!res.ok || !res.body) throw new Error("Request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const parts = buffer.split("\n\n");
        buffer = parts.pop() ?? "";

        for (const part of parts) {
          const line = part.replace(/^data: /, "").trim();
          if (!line) continue;
          try {
            const parsed = JSON.parse(line) as { content?: string; done?: boolean; error?: string };
            if (parsed.content) {
              fullContent += parsed.content;
              setMessages(prev => prev.map((m, i) =>
                i === assistantIdx ? { ...m, content: fullContent } : m
              ));
            }
            if (parsed.done || parsed.error) {
              setMessages(prev => prev.map((m, i) =>
                i === assistantIdx ? { ...m, streaming: false } : m
              ));
            }
          } catch {
            // skip malformed SSE
          }
        }
      }
    } catch {
      setMessages(prev => prev.map((m, i) =>
        i === assistantIdx ? { ...m, content: "Sorry, I was unable to process your request. Please try again.", streaming: false } : m
      ));
    } finally {
      setLoading(false);
    }
  }, [loading, messages.length, createConversation]);

  const reset = () => {
    setMessages([]);
    setConversationId(null);
    setShowSuggestions(true);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] bg-white shadow-2xl border border-[#EAE3E0] flex flex-col overflow-hidden"
            style={{ height: 520 }}
          >
            {/* Header */}
            <div className="bg-[#142334] px-5 py-4 flex items-center justify-between flex-shrink-0">
              <div>
                <div className="text-white font-bold text-sm tracking-wide">AI Trade Assistant</div>
                <div className="text-[#C9AD98] text-xs mt-0.5">Powered by Amrin Global Intelligence</div>
              </div>
              <div className="flex items-center gap-3">
                {messages.length > 0 && (
                  <button onClick={reset} className="text-gray-400 hover:text-white transition-colors">
                    <RotateCcw size={15} />
                  </button>
                )}
                <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                  <ChevronDown size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F9F6EE]">
              {messages.length === 0 && (
                <div className="text-center pt-4">
                  <div className="w-12 h-12 bg-[#142334] mx-auto mb-3 flex items-center justify-center">
                    <MessageCircle size={22} className="text-[#C9AD98]" />
                  </div>
                  <div className="font-bold text-[#142334] text-sm mb-1">Ask anything about trade</div>
                  <div className="text-gray-500 text-xs leading-relaxed">
                    Import costs, customs duties, sourcing, documentation — I have answers.
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "assistant" && (
                    <div className="w-6 h-6 bg-[#142334] flex-shrink-0 mr-2 mt-0.5 flex items-center justify-center">
                      <span className="text-[#C9AD98] text-[10px] font-bold">AG</span>
                    </div>
                  )}
                  <div className={`max-w-[85%] text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#142334] text-white px-3 py-2"
                      : "bg-white text-gray-700 px-3 py-2 border border-[#EAE3E0] shadow-sm"
                  }`}>
                    {msg.role === "assistant" ? (
                      <>
                        {formatContent(msg.content)}
                        {msg.streaming && <span className="inline-block w-1.5 h-3 bg-[#C9AD98] animate-pulse ml-1 align-middle" />}
                      </>
                    ) : msg.content}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            <AnimatePresence>
              {showSuggestions && messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-3 py-2 bg-white border-t border-[#EAE3E0] flex gap-2 overflow-x-auto flex-shrink-0"
                  style={{ scrollbarWidth: "none" }}
                >
                  {SUGGESTED.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(s)}
                      className="flex-shrink-0 text-[10px] text-[#142334] border border-[#C9AD98] px-2 py-1.5 hover:bg-[#142334] hover:text-white transition-colors whitespace-nowrap"
                    >
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="px-3 py-3 bg-white border-t border-[#EAE3E0] flex gap-2 flex-shrink-0">
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
                placeholder="Ask about importing from China..."
                disabled={loading}
                className="flex-1 text-xs border border-[#EAE3E0] px-3 py-2 text-[#142334] placeholder-gray-400 focus:outline-none focus:border-[#142334] disabled:opacity-50 bg-[#F9F6EE]"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={loading || !input.trim()}
                className="bg-[#142334] text-white px-3 py-2 hover:bg-[#C9AD98] hover:text-[#142334] transition-colors disabled:opacity-40 flex items-center"
              >
                <Send size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#142334] text-white shadow-2xl flex items-center justify-center hover:bg-[#C9AD98] hover:text-[#142334] transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open Trade Assistant"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <MessageCircle size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
