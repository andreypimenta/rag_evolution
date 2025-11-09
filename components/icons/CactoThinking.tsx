'use client'
import { motion } from "framer-motion";

export default function CactoThinking({ size=48 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size }} className="relative">
      {/* Cacto */}
      <svg viewBox="0 0 64 64" className="absolute inset-0">
        <path d="M30 56h4V24c0-2.2-1.8-4-4-4s-4 1.8-4 4v8h-4c-3.3 0-6-2.7-6-6v-6h4v6c0 1.1.9 2 2 2h4v-4c0-4.4 3.6-8 8-8s8 3.6 8 8v30h4v4H30v-4z" fill="currentColor" />
      </svg>
      {/* Orbitas */}
      {[0,1,2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: i===1 ? "var(--accent)" : i===2 ? "var(--cacto)" : "rgba(99,102,241,.6)" }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2 + i, ease: "linear" }}
        />
      ))}
    </div>
  );
}
