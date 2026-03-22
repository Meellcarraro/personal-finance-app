import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Budget {
  category: string;
  spent: number;
  limit: number;
  icon: string;
}

const budgets: Budget[] = [
  { category: "Food & Dining", spent: 1120, limit: 1200, icon: "🍽️" },
  { category: "Transport", spent: 480, limit: 600, icon: "🚗" },
  { category: "Subscriptions", spent: 260, limit: 300, icon: "📱" },
  { category: "Shopping", spent: 760, limit: 800, icon: "🛍️" },
];

function getBarColor(pct: number): string {
  if (pct < 0.6) return "#1A6B4A";
  if (pct < 0.85) return "#E8A838";
  return "#D94F3D";
}

function getBarBg(pct: number): string {
  if (pct < 0.6) return "#EDF5F1";
  if (pct < 0.85) return "#FEF7E9";
  return "#FEF0EE";
}

function getStatusLabel(pct: number): { label: string; color: string; bg: string } {
  if (pct >= 1) return { label: "Overspent", color: "#D94F3D", bg: "#FEF0EE" };
  if (pct >= 0.85) return { label: "Critical", color: "#D94F3D", bg: "#FEF0EE" };
  if (pct >= 0.6) return { label: "Warning", color: "#E8A838", bg: "#FEF7E9" };
  return { label: "On Track", color: "#1A6B4A", bg: "#EDF5F1" };
}

function BudgetBar({ budget, delay }: { budget: Budget; delay: number }) {
  const pct = Math.min(budget.spent / budget.limit, 1);
  const barColor = getBarColor(pct);
  const barBg = getBarBg(pct);
  const status = getStatusLabel(pct);
  const [animPct, setAnimPct] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setAnimPct(pct);
    }, delay * 1000 + 100);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-lg">{budget.icon}</span>
          <div>
            <p className="text-sm font-outfit font-semibold" style={{ color: "#1C1814" }}>{budget.category}</p>
            <p className="text-xs font-mono-jetbrains" style={{ color: "#9E9188" }}>
              ${budget.spent.toLocaleString()} / ${budget.limit.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-outfit font-semibold px-2.5 py-0.5 rounded-full"
            style={{ background: status.bg, color: status.color }}
          >
            {status.label}
          </span>
          <span className="text-sm font-outfit font-700" style={{ fontWeight: 700, color: barColor }}>
            {Math.round(pct * 100)}%
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative h-2.5 rounded-full overflow-hidden" style={{ background: barBg }}>
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{ background: barColor }}
          initial={{ width: "0%" }}
          animate={{ width: `${animPct * 100}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
        {/* Pulsing edge when critical */}
        {pct >= 0.85 && (
          <motion.div
            className="absolute top-0 h-full w-2 rounded-full"
            style={{ background: barColor, left: `${animPct * 100 - 1}%`, opacity: 0.6 }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </div>
    </div>
  );
}

export default function BudgetProgress({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className="card-neobrutalist p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-outfit font-semibold text-lg" style={{ color: "#1C1814" }}>Budget Tracking</h2>
        <span
          className="text-xs font-outfit font-semibold px-3 py-1 rounded-full"
          style={{ background: "#F5F2EE", color: "#7A6E64", border: "1px solid #E8E2D9" }}
        >
          July 2025
        </span>
      </div>

      <div className="flex flex-col gap-5">
        {budgets.map((budget, i) => (
          <BudgetBar key={budget.category} budget={budget} delay={delay + i * 0.1} />
        ))}
      </div>

      {/* Summary */}
      <div
        className="mt-6 pt-5 flex items-center justify-between"
        style={{ borderTop: "1.5px solid #E8E2D9" }}
      >
        <div>
          <p className="text-xs font-outfit font-semibold uppercase tracking-wider" style={{ color: "#9E9188" }}>Total Spent</p>
          <p className="font-outfit font-800 mt-0.5" style={{ fontWeight: 800, color: "#1C1814", fontSize: "1.2rem", letterSpacing: "-0.03em" }}>
            $2,620
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-outfit font-semibold uppercase tracking-wider" style={{ color: "#9E9188" }}>Total Budget</p>
          <p className="font-outfit font-800 mt-0.5" style={{ fontWeight: 800, color: "#7A6E64", fontSize: "1.2rem", letterSpacing: "-0.03em" }}>
            $2,900
          </p>
        </div>
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center relative"
          style={{ background: "#EDF5F1" }}
        >
          <svg viewBox="0 0 36 36" className="w-12 h-12 -rotate-90">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#E8E2D9" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="14" fill="none"
              stroke="#1A6B4A" strokeWidth="3"
              strokeDasharray={`${(2620 / 2900) * 87.96} 87.96`}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute text-xs font-outfit font-700" style={{ fontWeight: 700, color: "#1A6B4A", fontSize: "9px" }}>
            {Math.round((2620 / 2900) * 100)}%
          </span>
        </div>
      </div>
    </motion.div>
  );
}
