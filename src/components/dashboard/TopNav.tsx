import { Bell, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TopNav() {
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    { id: 1, text: "Salary deposited: +$4,250.00", time: "2h ago", type: "credit" },
    { id: 2, text: "Budget alert: Food is at 89%", time: "5h ago", type: "warning" },
    { id: 3, text: "New statement available", time: "1d ago", type: "info" },
  ];

  return (
    <nav
      className="sticky top-0 z-50 px-8 py-4 flex items-center justify-between"
      style={{ background: "rgba(250,248,245,0.92)", backdropFilter: "blur(12px)", borderBottom: "1.5px solid #E8E2D9" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "#1A6B4A" }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 10C4 7.79 5.79 6 8 6h4c2.21 0 4 1.79 4 4s-1.79 4-4 4H8c-2.21 0-4-1.79-4-4z" fill="white" opacity="0.4"/>
            <path d="M7 10a3 3 0 106 0 3 3 0 00-6 0z" fill="white"/>
          </svg>
        </div>
        <span className="font-outfit text-xl font-800" style={{ fontWeight: 800, color: "#1C1814", letterSpacing: "-0.02em" }}>
          Verdant
        </span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Period label */}
        <span className="text-sm font-outfit" style={{ color: "#7A6E64", fontWeight: 500 }}>
          {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </span>

        {/* Notification bell */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{ background: "#F0EDE8", border: "1.5px solid #E8E2D9" }}
          >
            <Bell size={16} style={{ color: "#4A3F36" }} />
            <span
              className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-white flex items-center justify-center"
              style={{ background: "#D94F3D", fontSize: "9px", fontWeight: 700 }}
            >
              3
            </span>
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute right-0 mt-2 w-80 rounded-2xl overflow-hidden z-50"
                style={{ background: "#FFFFFF", border: "1.5px solid #E8E2D9", boxShadow: "4px 8px 0px #D4CCBF" }}
              >
                <div className="px-5 py-4 border-b" style={{ borderColor: "#E8E2D9" }}>
                  <span className="font-outfit font-semibold text-sm" style={{ color: "#1C1814" }}>Notifications</span>
                </div>
                {notifications.map((n) => (
                  <div key={n.id} className="px-5 py-3 flex gap-3 items-start hover:bg-stone-50 cursor-pointer transition-colors">
                    <div
                      className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                      style={{ background: n.type === "credit" ? "#1A6B4A" : n.type === "warning" ? "#E8A838" : "#7A6E64" }}
                    />
                    <div>
                      <p className="text-sm font-outfit" style={{ color: "#1C1814", fontWeight: 500 }}>{n.text}</p>
                      <p className="text-xs font-outfit mt-0.5" style={{ color: "#9E9188" }}>{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80"
            alt="User"
            className="w-9 h-9 rounded-xl object-cover"
            style={{ border: "1.5px solid #E8E2D9" }}
          />
          <div className="hidden sm:block">
            <p className="text-sm font-outfit" style={{ color: "#1C1814", fontWeight: 600, lineHeight: 1.2 }}>Alex Morgan</p>
            <p className="text-xs font-outfit" style={{ color: "#9E9188" }}>Premium</p>
          </div>
          <ChevronDown size={14} style={{ color: "#9E9188" }} className="group-hover:translate-y-0.5 transition-transform" />
        </div>
      </div>
    </nav>
  );
}
