import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from "recharts";

type Period = "Weekly" | "Monthly" | "Yearly";

const data: Record<Period, { name: string; value: number; color: string; icon: string }[]> = {
  Weekly: [
    { name: "Food & Dining", value: 280, color: "#1A6B4A", icon: "🍽️" },
    { name: "Transport", value: 120, color: "#E8A838", icon: "🚗" },
    { name: "Subscriptions", value: 65, color: "#7B8FD4", icon: "📱" },
    { name: "Shopping", value: 190, color: "#D94F3D", icon: "🛍️" },
    { name: "Health", value: 85, color: "#5CBFA3", icon: "💊" },
    { name: "Other", value: 60, color: "#C9A87C", icon: "✨" },
  ],
  Monthly: [
    { name: "Food & Dining", value: 1120, color: "#1A6B4A", icon: "🍽️" },
    { name: "Transport", value: 480, color: "#E8A838", icon: "🚗" },
    { name: "Subscriptions", value: 260, color: "#7B8FD4", icon: "📱" },
    { name: "Shopping", value: 760, color: "#D94F3D", icon: "🛍️" },
    { name: "Health", value: 340, color: "#5CBFA3", icon: "💊" },
    { name: "Other", value: 240, color: "#C9A87C", icon: "✨" },
  ],
  Yearly: [
    { name: "Food & Dining", value: 13440, color: "#1A6B4A", icon: "🍽️" },
    { name: "Transport", value: 5760, color: "#E8A838", icon: "🚗" },
    { name: "Subscriptions", value: 3120, color: "#7B8FD4", icon: "📱" },
    { name: "Shopping", value: 9120, color: "#D94F3D", icon: "🛍️" },
    { name: "Health", value: 4080, color: "#5CBFA3", icon: "💊" },
    { name: "Other", value: 2880, color: "#C9A87C", icon: "✨" },
  ],
};

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: any[] }) => {
  if (active && payload && payload.length) {
    const entry = payload[0];
    const total = entry.payload.total;
    const pct = ((entry.value / total) * 100).toFixed(1);
    return (
      <div
        className="px-4 py-3 rounded-2xl font-outfit shadow-lg"
        style={{ background: "#1C1814", color: "white", border: "none", minWidth: 160 }}
      >
        <p className="text-sm font-semibold">{entry.name}</p>
        <p className="text-lg font-800 mt-0.5" style={{ fontWeight: 800 }}>
          ${entry.value.toLocaleString()}
        </p>
        <p className="text-xs opacity-60 mt-0.5">{pct}% of total spend</p>
      </div>
    );
  }
  return null;
};

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector
        cx={cx} cy={cy}
        innerRadius={innerRadius - 4}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        opacity={1}
      />
    </g>
  );
};

export default function SpendingChart({ delay = 0 }: { delay?: number }) {
  const [period, setPeriod] = useState<Period>("Monthly");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [prevPeriod, setPrevPeriod] = useState<Period>("Monthly");
  const [transitioning, setTransitioning] = useState(false);

  const currentData = data[period];
  const total = currentData.reduce((s, d) => s + d.value, 0);
  const withTotal = currentData.map((d) => ({ ...d, total }));

  const handlePeriodChange = (p: Period) => {
    if (p === period) return;
    setTransitioning(true);
    setPrevPeriod(period);
    setTimeout(() => {
      setPeriod(p);
      setTransitioning(false);
    }, 200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className="card-neobrutalist p-6 h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-outfit font-semibold text-lg" style={{ color: "#1C1814" }}>Spending Breakdown</h2>
        {/* Period toggle */}
        <div
          className="flex rounded-full p-1"
          style={{ background: "#F0EDE8", border: "1.5px solid #E8E2D9" }}
        >
          {(["Weekly", "Monthly", "Yearly"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => handlePeriodChange(p)}
              className="px-3 py-1 rounded-full text-xs font-outfit font-semibold transition-all duration-250"
              style={{
                background: period === p ? "#1A6B4A" : "transparent",
                color: period === p ? "white" : "#7A6E64",
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={period}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="flex flex-col gap-6"
        >
          {/* Donut chart */}
          <div className="relative h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={withTotal}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={88}
                  paddingAngle={3}
                  dataKey="value"
                  activeIndex={activeIndex ?? -1}
                  activeShape={renderActiveShape}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  strokeWidth={0}
                >
                  {withTotal.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      opacity={activeIndex === null || activeIndex === index ? 1 : 0.45}
                      style={{ cursor: "pointer" }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="font-outfit text-xs font-semibold uppercase tracking-wider" style={{ color: "#9E9188" }}>Total Spent</p>
              <p className="font-outfit font-900 mt-1" style={{ fontWeight: 900, color: "#1C1814", fontSize: "1.5rem", letterSpacing: "-0.04em" }}>
                ${total.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2">
            {currentData.map((item, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                <div className="min-w-0">
                  <p className="text-xs font-outfit font-semibold truncate" style={{ color: "#1C1814" }}>{item.name}</p>
                  <p className="text-xs font-mono-jetbrains" style={{ color: "#9E9188" }}>
                    {((item.value / total) * 100).toFixed(0)}% · ${item.value.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
