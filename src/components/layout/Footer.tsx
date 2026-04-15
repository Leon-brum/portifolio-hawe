"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/data";
import { FaInstagram, FaTiktok, FaTwitter, FaLinkedin } from "react-icons/fa";

const socials = [
  { icon: FaInstagram, href: siteConfig.socials.instagram, label: "Instagram" },
  { icon: FaTiktok,   href: siteConfig.socials.tiktok,    label: "TikTok" },
  { icon: FaTwitter,  href: siteConfig.socials.twitter,   label: "Twitter" },
  { icon: FaLinkedin, href: siteConfig.socials.linkedin,  label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="relative py-10 overflow-hidden" style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)" }}>
      <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-heartbeat">🎀</span>
            <span className="text-xl font-black text-gradient-melody" style={{ fontFamily: "var(--font-nunito)" }}>
              {siteConfig.name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{ background: "var(--bg-card-2)", border: "1px solid var(--border)", color: "var(--accent)" }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>

          <p className="text-sm text-center" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-muted)" }}>
            © {new Date().getFullYear()} {siteConfig.name} · feito com{" "}
            <span className="animate-heartbeat inline-block">♡</span>
          </p>
        </div>

        <div className="flex justify-center gap-4 mt-6 text-2xl opacity-30 select-none">
          {["🌸", "✨", "🌸", "✨", "🌸"].map((e, i) => (
            <motion.span key={i} animate={{ y: [0, -6, 0] }} transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}>
              {e}
            </motion.span>
          ))}
        </div>
      </div>
    </footer>
  );
}
