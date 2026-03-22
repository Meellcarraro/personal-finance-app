import { TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

const sparklineData = [
  { v: 248000 }, { v: 252000 }, { v: 249000 }, { v: 258000 },
  { v: 261000 }, { v: 255000 }, { v: 267000 }, { v: 272000 },
  { v: 268000 }, { v: 275000 }, { v: 281000 }, { v: 285420 },
];

const delta = 3.2;
const isPositive = delta > 0;

export default function NetWorthHero({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className="card-neobrutalist p-8 w-full overflow-hidden relative"
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-5 pointer-events-none"
        style={{ background: "#1A6B4A", transform: "translate(40%, -40%)" }}
      />

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span
              className="font-outfit text-sm font-semibold px-3 py-1 rounded-full"
              style={{ background: "#EDF5F1", color: "#1A6B4A", border: "1px solid #C4DDD5" }}
            >
              Total Net Worth
            </span>
            <span
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-outfit font-semibold`}
              style={{
                background: isPositive ? "#EDF5F1" : "#FEF0EE",
                color: isPositive ? "#1A6B4A" : "#D94F3D",
                border: `1px solid ${isPositive ? "#C4DDD5" : "#F5C4BF"}`,
              }}
            >
              {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              {isPositive ? "+" : ""}{delta}% this month
            </span>
          </div>

          <div>
            <span
              className="font-outfit block"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 900, color: "#1C1814", letterSpacing: "-0.04em", lineHeight: 1 }}
            >
              $285,420
              <span style={{ fontSize: "clamp(1.2rem, 3vw, 1.8rem)", color: "#9E9188", fontWeight: 600 }}>.00</span>
            </span>
          </div>

          <div className="flex gap-6">
            <div>
              <p className="text-xs font-outfit font-semibold uppercase tracking-wider" style={{ color: "#9E9188" }}>Assets</p>
              <p className="font-outfit font-700 mt-0.5" style={{ fontWeight: 700, color: "#1A6B4A", fontSize: "1.1rem" }}>$312,840</p>
            </div>
            <div className="w-px" style={{ background: "#E8E2D9" }} />
            <div>
              <p className="text-xs font-outfit font-semibold uppercase tracking-wider" style={{ color: "#9E9188" }}>Liabilities</p>
              <p className="font-outfit font-700 mt-0.5" style={{ fontWeight: 700, color: "#D94F3D", fontSize: "1.1rem" }}>$27,420</p>
            </div>
            <div className="w-px" style={{ background: "#E8E2D9" }} />
            <div>
              <p className="text-xs font-outfit font-semibold uppercase tracking-wider" style={{ color: "#9E9188" }}>YTD Return</p>
              <p className="font-outfit font-700 mt-0.5" style={{ fontWeight: 700, color: "#1A6B4A", fontSize: "1.1rem" }}>+12.4%</p>
            </div>
          </div>
        </div>

        {/* Sparkline */}
        <div className="w-full lg:w-72 h-24">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <Line
                type="monotone"
                dataKey="v"
                stroke="#1A6B4A"
                strokeWidth={2.5}
                dot={false}
                strokeLinecap="round"
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div
                        className="px-3 py-2 rounded-xl text-xs font-mono-jetbrains"
                        style={{ background: "#1C1814", color: "white", border: "none" }}
                      >
                        ${Number(payload[0].value).toLocaleString()}
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs font-outfit text-center mt-1" style={{ color: "#9E9188" }}>12-month trend</p>
        </div>
      </div>
    </motion.div>
  );
}
