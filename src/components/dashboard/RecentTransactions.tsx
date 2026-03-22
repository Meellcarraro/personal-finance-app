import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

interface Transaction {
  id: number;
  merchant: string;
  category: string;
  date: string;
  amount: string;
  type: "debit" | "credit";
  avatar: string;
  color: string;
  details: string;
  tags: string[];
}

const transactions: Transaction[] = [
  {
    id: 1,
    merchant: "Whole Foods Market",
    category: "Food & Dining",
    date: "Today, 2:34 PM",
    amount: "-$84.32",
    type: "debit",
    avatar: "🛒",
    color: "#EDF5F1",
    details: "Grocery shopping — weekly essentials, produce, bakery",
    tags: ["groceries", "weekly"],
  },
  {
    id: 2,
    merchant: "Salary Deposit",
    category: "Income",
    date: "Today, 9:00 AM",
    amount: "+$4,250.00",
    type: "credit",
    avatar: "💼",
    color: "#EDF5F1",
    details: "Monthly salary — Acme Corp · July 2025",
    tags: ["salary", "income"],
  },
  {
    id: 3,
    merchant: "Uber",
    category: "Transport",
    date: "Yesterday, 8:15 PM",
    amount: "-$18.50",
    type: "debit",
    avatar: "🚗",
    color: "#FEF7E9",
    details: "Trip from Downtown to Airport — 12.4 mi",
    tags: ["transport", "ride"],
  },
  {
    id: 4,
    merchant: "Netflix",
    category: "Subscriptions",
    date: "Jul 18, 2025",
    amount: "-$22.99",
    type: "debit",
    avatar: "🎬",
    color: "#FEF0EE",
    details: "Premium 4K plan — monthly renewal",
    tags: ["subscription", "entertainment"],
  },
  {
    id: 5,
    merchant: "Dividend — AAPL",
    category: "Investment",
    date: "Jul 17, 2025",
    amount: "+$124.00",
    type: "credit",
    avatar: "📈",
    color: "#EDF5F1",
    details: "Apple Inc. Q2 dividend payout · 200 shares",
    tags: ["dividend", "investment"],
  },
  {
    id: 6,
    merchant: "Starbucks",
    category: "Food & Dining",
    date: "Jul 16, 2025",
    amount: "-$7.85",
    type: "debit",
    avatar: "☕",
    color: "#EDF5F1",
    details: "Grande Latte + oat milk · Union Square",
    tags: ["coffee", "food"],
  },
  {
    id: 7,
    merchant: "Spotify",
    category: "Subscriptions",
    date: "Jul 15, 2025",
    amount: "-$11.99",
    type: "debit",
    avatar: "🎵",
    color: "#EEF0FA",
    details: "Individual Premium plan · monthly",
    tags: ["subscription", "music"],
  },
];

export default function RecentTransactions({ delay = 0 }: { delay?: number }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [note, setNote] = useState<Record<number, string>>({});

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className="card-neobrutalist p-6 h-full"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-outfit font-semibold text-lg" style={{ color: "#1C1814" }}>Recent Transactions</h2>
        <button className="text-sm font-outfit font-semibold" style={{ color: "#1A6B4A" }}>View all</button>
      </div>

      <div className="flex flex-col gap-1">
        {transactions.map((tx, i) => (
          <motion.div
            key={tx.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: delay + i * 0.05 }}
          >
            {/* Main row */}
            <button
              className="w-full text-left px-3 py-3 rounded-2xl transition-all duration-200 hover:bg-stone-50 group"
              onClick={() => setExpanded(expanded === tx.id ? null : tx.id)}
            >
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: tx.color }}
                >
                  {tx.avatar}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-outfit font-semibold truncate" style={{ color: "#1C1814" }}>
                      {tx.merchant}
                    </p>
                    <span
                      className="hidden sm:block text-xs font-outfit px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{ background: "#F5F2EE", color: "#7A6E64" }}
                    >
                      {tx.category}
                    </span>
                  </div>
                  <p className="text-xs font-outfit mt-0.5" style={{ color: "#9E9188" }}>{tx.date}</p>
                </div>

                {/* Amount + chevron */}
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono-jetbrains font-semibold text-sm"
                    style={{ color: tx.type === "credit" ? "#1A6B4A" : "#D94F3D" }}
                  >
                    {tx.amount}
                  </span>
                  <div className="text-stone-400 group-hover:text-stone-600 transition-colors">
                    {expanded === tx.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </div>
              </div>
            </button>

            {/* Expanded details */}
            <AnimatePresence>
              {expanded === tx.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div
                    className="mx-3 mb-2 rounded-2xl p-4"
                    style={{ background: "#F5F2EE", border: "1.5px solid #E8E2D9" }}
                  >
                    <p className="text-xs font-outfit mb-3" style={{ color: "#4A3F36" }}>{tx.details}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {tx.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-outfit px-2.5 py-0.5 rounded-full"
                          style={{ background: "#E8E2D9", color: "#7A6E64" }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs font-outfit font-semibold mb-1.5" style={{ color: "#7A6E64" }}>Note</p>
                      <input
                        type="text"
                        placeholder="Add a note..."
                        value={note[tx.id] || ""}
                        onChange={(e) => setNote((prev) => ({ ...prev, [tx.id]: e.target.value }))}
                        className="w-full text-xs font-outfit rounded-xl px-3 py-2 outline-none transition-all"
                        style={{
                          background: "#FFFFFF",
                          border: "1.5px solid #E8E2D9",
                          color: "#1C1814",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
