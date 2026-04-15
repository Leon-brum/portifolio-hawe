"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/lib/data";
import { fadeUpVariants } from "@/lib/utils";

const facts = [
  { emoji: "🌸", label: "Anos de experiência", value: "3+" },
  { emoji: "✨", label: "Projetos entregues",   value: "50+" },
  { emoji: "💜", label: "Clientes satisfeitos", value: "30+" },
  { emoji: "🎀", label: "Posts criados",        value: "1K+" },
];

const fadeUp = fadeUpVariants;

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 transition-colors duration-500" style={{ background: "var(--bg-2)" }} />
      <div className="absolute inset-0 bg-hearts opacity-20" />

      {/* Blob decorativo */}
      <div
        className="absolute -right-32 top-1/4 w-80 h-80 opacity-30 pointer-events-none transition-colors duration-500"
        style={{
          background: "var(--accent-2)",
          borderRadius: "60% 40% 40% 60% / 60% 60% 40% 40%",
          animation: "blobMorph 10s ease-in-out infinite",
          filter: "blur(40px)",
        }}
      />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-center mb-16">
          <p className="font-semibold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-nunito)" }}>
            ✨ Quem sou eu
          </p>
          <h2 className="text-5xl font-black section-title" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
            Sobre mim 🌸
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Avatar */}
          <motion.div custom={1} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="relative flex justify-center">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div
                className="absolute -inset-4 rounded-3xl border-2 border-dashed opacity-50"
                style={{ borderColor: "var(--border-2)", animation: "ribbonWave 6s ease-in-out infinite" }}
              />
              <div
                className="w-full h-full overflow-hidden relative"
                style={{
                  borderRadius: "60% 40% 50% 50% / 60% 40% 60% 40%",
                  animation: "blobMorph 7s ease-in-out infinite",
                  boxShadow: "0 8px 40px var(--accent-glow)",
                }}
              >
                <Image
                  src="/images/avatar.png"
                  alt="Foto de Hawe"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "center 15%" }}
                  sizes="(max-width: 768px) 288px, 320px"
                  priority
                />
                {/* Overlay de brilho sutil */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(135deg, var(--accent-glow) 0%, transparent 60%)" }}
                />
              </div>

              <span className="absolute text-3xl select-none animate-float" style={{ top: "-5%", left: "-10%" }}>🌸</span>
              <span className="absolute text-3xl select-none animate-float-delayed" style={{ bottom: "-5%", right: "-8%" }}>💜</span>
              <span className="absolute text-3xl select-none animate-float" style={{ top: "50%", right: "-14%", animationDelay: "0.8s" }}>✨</span>
            </div>
          </motion.div>

          {/* Texto */}
          <div className="flex flex-col gap-6">
            <motion.h3 custom={2} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
              className="text-3xl font-black" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}
            >
              Criatividade com <span className="text-gradient-melody">estratégia</span> 💫
            </motion.h3>

            <motion.p custom={3} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
              className="leading-relaxed text-lg" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}
            >
              {siteConfig.bio}
            </motion.p>

            <motion.div custom={4} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="flex flex-wrap gap-2">
              {["My Melody lover 🎀", "Kuromi fan 💜", "Aesthetic vibes ✨", "Conteúdo estratégico 📊", "Feed fofo 🌸", "Engajamento real 💕"].map((tag) => (
                <span
                  key={tag}
                  className="tag-pill text-sm font-semibold px-4 py-1.5 rounded-full shadow-sm cursor-default"
                  style={{
                    fontFamily: "var(--font-nunito)",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    color: "var(--accent)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.a
              custom={5} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-melody w-fit mt-2"
            >
              Vamos trabalhar juntos? 🌸
            </motion.a>
          </div>
        </div>

        {/* Stats */}
        <motion.div custom={6} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
        >
          {facts.map(({ emoji, label, value }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.45 }}
              className="card-melody p-6 text-center flex flex-col items-center gap-2"
            >
              <span className="text-3xl animate-float" style={{ animationDelay: `${i * 0.4}s` }}>{emoji}</span>
              <span className="text-3xl font-black text-gradient-melody" style={{ fontFamily: "var(--font-nunito)" }}>{value}</span>
              <span className="text-sm text-center" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}>{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
