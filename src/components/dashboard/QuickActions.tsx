import { motion } from "framer-motion";
import { Send, FileText, Plus, BarChart3 } from "lucide-react";
import { useState } from "react";

const actions = [
  { id: "send", label: "Send Money", icon: Send, color: "#1A6B4A", bg: "#EDF5F1" },
  { id: "pay", label: "Pay Bill", icon: FileText, color: "#7A6E64", bg: "#F5F2EE" },
  { id: "add", label: "Add Transaction", icon: Plus, color: "#E8A838", bg: "#FEF7E9" },
  { id: "reports", label: "View Reports", icon: BarChart3, color: "#7B8FD4", bg: "#EEF0FA" },
];

export default function QuickActions({ delay = 0 }: { delay?: number }) {
  const [pressed, setPressed] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className="card-neobrutalist p-6"
    >
      <h2 className="font-outfit font-semibold text-lg mb-5" style={{ color: "#1C1814" }}>Quick Actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((action, i) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut", delay: delay + i * 0.07 }}
              whileTap={{ scale: 0.96 }}
              onMouseDown={() => setPressed(action.id)}
              onMouseUp={() => setPressed(null)}
              onMouseLeave={() => setPressed(null)}
              className="flex flex-col items-center gap-2.5 px-4 py-4 rounded-2xl font-outfit transition-all duration-200 group"
              style={{
                background: pressed === action.id ? action.bg : "#FAFAFA",
                border: `1.5px solid ${pressed === action.id ? action.color + "33" : "#E8E2D9"}`,
              }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
                style={{ background: action.bg }}
              >
                <Icon size={18} style={{ color: action.color }} />
              </div>
              <span
                className="text-xs font-semibold text-center leading-tight"
                style={{ color: "#4A3F36" }}
              >
                {action.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
