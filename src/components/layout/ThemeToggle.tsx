"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div style={{ width: "3.5rem", height: "1.875rem" }} />;

  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Alternar tema"
      title={isDark ? "Modo My Melody 🌸" : "Modo Kuromi 💜"}
      whileTap={{ scale: 0.92 }}
      className="relative flex items-center rounded-full p-1 transition-colors duration-400"
      style={{
        width: "3.5rem",
        height: "1.875rem",
        background: isDark
          ? "linear-gradient(135deg, #3a1d6e, #7c3aed)"   /* roxo escuro → roxo */
          : "linear-gradient(135deg, #ffb7d0, #c084fc)",   /* rosa → lilás */
        boxShadow: isDark
          ? "0 0 14px rgba(168,85,247,0.5), inset 0 1px 0 rgba(255,255,255,0.08)"
          : "0 0 12px rgba(255,133,168,0.4), inset 0 1px 0 rgba(255,255,255,0.4)",
      }}
    >
      {/* Thumb deslizante */}
      <motion.div
        animate={{ x: isDark ? "1.625rem" : "0rem" }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="absolute w-6 h-6 rounded-full flex items-center justify-center shadow-md"
        style={{
          left: "0.125rem",
          background: isDark ? "#221040" : "#ffffff",  /* fundo escuro/roxo no dark */
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={isDark ? "kuromi" : "melody"}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ duration: 0.2 }}
            className="text-sm leading-none select-none"
          >
            {isDark ? "💜" : "🌸"}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {/* Ícone de fundo */}
      <span
        className="ml-auto mr-1 leading-none select-none"
        style={{ color: "#ffffff", opacity: 0.65, fontSize: "0.6rem" }}
      >
        {isDark ? "🌙" : "☀️"}
      </span>
    </motion.button>
  );
}
