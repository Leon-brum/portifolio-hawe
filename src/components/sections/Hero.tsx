"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/data";
import { fadeUpVariants } from "@/lib/utils";
import { FaInstagram, FaTiktok, FaTwitter } from "react-icons/fa";

const PARTICLES = [
  { emoji: "🌸", x: "8%",  y: "15%", delay: 0,   dur: 4 },
  { emoji: "✨", x: "85%", y: "12%", delay: 0.6, dur: 5 },
  { emoji: "🎀", x: "90%", y: "58%", delay: 1.2, dur: 4.5 },
  { emoji: "💫", x: "5%",  y: "72%", delay: 1.8, dur: 5.5 },
  { emoji: "🌸", x: "50%", y: "6%",  delay: 0.4, dur: 4.2 },
];

const fadeUp = fadeUpVariants;

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fundo */}
      <div className="absolute inset-0 transition-colors duration-500" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 bg-dots opacity-40" />

      {/* Blob central */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(ellipse at center, var(--accent) 0%, var(--accent-2) 50%, transparent 70%)",
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
          animation: "float 8s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      {/* Partículas */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute text-2xl select-none pointer-events-none animate-float"
          style={{ left: p.x, top: p.y, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }}
        >
          {p.emoji}
        </span>
      ))}

      {/* Conteúdo */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
        {/* Texto */}
        <div className="flex flex-col gap-6">
          {/* Badge */}
          <motion.div
            custom={0} variants={fadeUp} initial="hidden" animate="visible"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 w-fit"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              boxShadow: "0 4px 16px var(--accent-shadow)",
            }}
          >
            <span className="text-lg">✨</span>
            <span className="text-sm font-semibold" style={{ fontFamily: "var(--font-nunito)", color: "var(--accent)" }}>
              Social Media Creator
            </span>
          </motion.div>

          {/* Título */}
          <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible">
            <h1 className="text-6xl md:text-7xl font-black leading-tight" style={{ fontFamily: "var(--font-nunito)" }}>
              <span className="text-gradient-melody">Oi, eu</span>
              <br />
              <span style={{ color: "var(--fg)" }}>sou </span>
              <span className="text-gradient-melody inline-block animate-ribbon" style={{ fontFamily: "var(--font-pacifico)" }}>
                Hawe
              </span>
              <span className="ml-2 animate-heartbeat inline-block">🎀</span>
            </h1>
          </motion.div>

          {/* Subtítulo */}
          <motion.p
            custom={2} variants={fadeUp} initial="hidden" animate="visible"
            className="text-lg max-w-lg leading-relaxed"
            style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}
          >
            {siteConfig.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible" className="flex flex-wrap gap-4 mt-2">
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-melody"
            >
              Ver projetos 🌸
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-outline-melody"
            >
              Contato ✉️
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="visible" className="flex items-center gap-3 mt-2">
            <span className="text-sm" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-muted)" }}>
              Me encontre em:
            </span>
            {[
              { Icon: FaInstagram, href: siteConfig.socials.instagram, label: "Instagram" },
              { Icon: FaTiktok,    href: siteConfig.socials.tiktok,    label: "TikTok" },
              { Icon: FaTwitter,   href: siteConfig.socials.twitter,   label: "Twitter" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="social-icon w-9 h-9 rounded-full flex items-center justify-center shadow-sm"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  color: "var(--accent)",
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Card visual direito */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="relative hidden md:flex items-center justify-center"
        >
          <div className="relative w-80 h-80">
            {/* Anel giratório */}
            <div
              className="absolute -inset-6 rounded-full opacity-50"
              style={{
                border: "2px dashed var(--border-2)",
                animation: "spin 20s linear infinite",
                willChange: "transform",
              }}
            />

            {/* Blob principal */}
            <div
              className="w-full h-80 flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
                borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
                animation: "blobMorph 7s ease-in-out infinite",
                boxShadow: "0 0 60px var(--accent-glow)",
                opacity: 0.85,
                willChange: "border-radius",
              }}
            >
              <span className="text-8xl select-none">🎀</span>
            </div>

            {/* Mini cards */}
            {[
              { emoji: "✨", label: "120K Reach",  top: "-12%", right: "-8%",  delay: 1.0 },
              { emoji: "💜", label: "8.4% Eng.",   bottom: "-8%", left: "-8%", delay: 1.3 },
              { emoji: "🌸", label: "+40% Growth", top: "40%",  right: "-22%", delay: 1.6 },
            ].map(({ emoji, label, top, right, bottom, left, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay, type: "spring", stiffness: 180, damping: 14 }}
                style={{ top, right, bottom, left, background: "var(--bg-card)", border: "1px solid var(--border)" }}
                className="absolute rounded-2xl px-3 py-2 shadow-md flex items-center gap-2"
              >
                <span className="text-lg">{emoji}</span>
                <span className="text-xs font-bold whitespace-nowrap" style={{ fontFamily: "var(--font-nunito)", color: "var(--accent)" }}>
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fadeIn"
        style={{ color: "var(--accent)", animationDelay: "1.8s", animationFillMode: "forwards" }}
      >
        <span className="text-xs font-medium" style={{ fontFamily: "var(--font-quicksand)" }}>scroll</span>
        <div className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5" style={{ border: "2px solid var(--border-2)" }}>
          <div className="w-1 h-2 rounded-full" style={{ background: "var(--accent)", animation: "scrollDot 1.5s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
}
