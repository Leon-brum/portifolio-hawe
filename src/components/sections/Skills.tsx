"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";
import { fadeUpVariants } from "@/lib/utils";

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
          {name}
        </span>
        <span className="text-xs font-bold" style={{ fontFamily: "var(--font-nunito)", color: "var(--accent)" }}>
          {level}%
        </span>
      </div>
      <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "var(--bg-card-2)" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay: index * 0.08, ease: "easeOut" }}
          className="h-full rounded-full relative overflow-hidden"
          style={{ background: "var(--gradient-btn)" }}
        >
          <div className="absolute inset-0 animate-shimmer opacity-30" />
        </motion.div>
      </div>
    </div>
  );
}

const fadeUp = fadeUpVariants;

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 transition-colors duration-500" style={{ background: "var(--bg)" }} />
      <div className="absolute inset-0 bg-dots opacity-30" />

      {/* Blob esquerdo */}
      <div
        className="absolute -left-24 bottom-1/4 w-64 h-64 opacity-30 pointer-events-none"
        style={{
          background: "var(--accent)",
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
          animation: "blobMorph 12s ease-in-out infinite",
          filter: "blur(40px)",
        }}
      />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-center mb-16">
          <p className="font-semibold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-nunito)" }}>
            💫 O que eu sei fazer
          </p>
          <h2 className="text-5xl font-black section-title" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
            Habilidades ✨
          </h2>
          <p className="mt-6 max-w-xl mx-auto" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}>
            Ferramentas, plataformas e competências que uso para criar conteúdo incrível.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((category, catIndex) => (
            <motion.div
              key={category.category}
              custom={catIndex + 1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="card-melody p-7 flex flex-col gap-5"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl animate-float" style={{ animationDelay: `${catIndex * 0.4}s` }}>
                  {category.emoji}
                </span>
                <h3 className="text-lg font-black" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
                  {category.category}
                </h3>
              </div>
              <div className="flex flex-col gap-4">
                {category.items.map((skill, skillIndex) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} index={catIndex * 4 + skillIndex} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badges */}
        <motion.div custom={5} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="mt-12 text-center">
          <p className="text-sm mb-6" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-muted)" }}>
            E muito mais...
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["🎨 Aesthetic", "📊 Analytics", "🔍 SEO", "🤝 Influencer Mkt", "📅 Planejamento", "💬 Community Mgmt", "🎬 Video Editing", "📧 Email Mkt"].map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + i * 0.06, type: "spring", stiffness: 200 }}
                className="tag-pill text-sm font-semibold px-4 py-2 rounded-full shadow-sm cursor-default"
                style={{
                  fontFamily: "var(--font-nunito)",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  color: "var(--fg-2)",
                }}
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
