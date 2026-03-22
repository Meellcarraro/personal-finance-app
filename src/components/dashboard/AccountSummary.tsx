import { motion } from "framer-motion";
import { Landmark, PiggyBank, TrendingUp, CreditCard } from "lucide-react";

const accounts = [
  {
    id: 1,
    name: "Checking",
    bank: "Chase Bank",
    balance: "$12,480.50",
    change: "+$320.00",
    positive: true,
    icon: Landmark,
    color: "#1A6B4A",
    bg: "#EDF5F1",
    last4: "4821",
  },
  {
    id: 2,
    name: "Savings",
    bank: "Ally Bank",
    balance: "$48,200.00",
    change: "+$1,200.00",
    positive: true,
    icon: PiggyBank,
    color: "#E8A838",
    bg: "#FEF7E9",
    last4: "3392",
  },
  {
    id: 3,
    name: "Investment",
    bank: "Fidelity",
    balance: "$224,160.00",
    change: "+$8,420.00",
    positive: true,
    icon: TrendingUp,
    color: "#1A6B4A",
    bg: "#EDF5F1",
    last4: "7710",
  },
  {
    id: 4,
    name: "Credit",
    bank: "Amex Gold",
    balance: "-$2,840.00",
    change: "-$340.00",
    positive: false,
    icon: CreditCard,
    color: "#D94F3D",
    bg: "#FEF0EE",
    last4: "9928",
  },
];

export default function AccountSummary({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-outfit font-semibold text-lg" style={{ color: "#1C1814" }}>Accounts</h2>
        <button className="text-sm font-outfit font-semibold" style={{ color: "#1A6B4A" }}>View all</button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {accounts.map((acc, i) => {
          const Icon = acc.icon;
          return (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut", delay: delay + i * 0.07 }}
              className="card-neobrutalist card-neobrutalist-hover p-5 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: acc.bg }}
                >
                  <Icon size={18} style={{ color: acc.color }} />
                </div>
                <span
                  className="text-xs font-mono-jetbrains px-2 py-0.5 rounded-full"
                  style={{ background: "#F5F2EE", color: "#7A6E64", fontSize: "10px" }}
                >
                  ···{acc.last4}
                </span>
              </div>

              <div>
                <p className="text-xs font-outfit font-semibold uppercase tracking-wider mb-0.5" style={{ color: "#9E9188" }}>
                  {acc.name}
                </p>
                <p className="text-xs font-outfit mb-3" style={{ color: "#B0A898" }}>
                  {acc.bank}
                </p>
                <p
                  className="font-outfit font-800 leading-none"
                  style={{ fontWeight: 800, color: "#1C1814", fontSize: "1.25rem", letterSpacing: "-0.03em" }}
                >
                  {acc.balance}
                </p>
                <p
                  className="text-xs font-outfit mt-1.5 font-semibold"
                  style={{ color: acc.positive ? "#1A6B4A" : "#D94F3D" }}
                >
                  {acc.change} this month
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
