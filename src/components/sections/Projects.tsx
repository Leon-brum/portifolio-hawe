"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "@/lib/data";
import { fadeUpVariants } from "@/lib/utils";

const fadeUp = fadeUpVariants;

function ProjectCard({ project, index, inView }: { project: (typeof projects)[0]; index: number; inView: boolean }) {
  return (
    <motion.div
      custom={index + 1}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="card-project overflow-hidden cursor-default"
      style={{ willChange: "transform" }}
    >
      {/* Header colorido */}
      <div className={`relative h-36 bg-linear-to-br ${project.color} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-dots opacity-20" />
        <span className="card-project-emoji text-6xl select-none relative z-10 transition-transform duration-300">
          {project.emoji}
        </span>
        <div
          className="absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold border border-white/30"
          style={{ background: "var(--bg-card)", color: "var(--accent)", fontFamily: "var(--font-nunito)" }}
        >
          {project.client}
        </div>
        <div className="card-project-shine absolute inset-0 transition-colors duration-300" />
      </div>

      {/* Corpo */}
      <div className="p-6 flex flex-col gap-4">
        <h3 className="text-xl font-black" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}>
          {project.description}
        </p>

        {/* Métricas */}
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(project.metrics).map(([key, val]) => (
            <div key={key} className="rounded-2xl p-3 text-center" style={{ background: "var(--bg-card-2)", border: "1px solid var(--border)" }}>
              <p className="text-base font-black text-gradient-melody" style={{ fontFamily: "var(--font-nunito)" }}>{val}</p>
              <p className="text-xs capitalize" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-muted)" }}>{key}</p>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{
                fontFamily: "var(--font-nunito)",
                background: "var(--bg-card-2)",
                color: "var(--accent-2)",
                border: "1px solid var(--border)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 transition-colors duration-500" style={{ background: "var(--bg-2)" }} />

      <span className="absolute text-3xl select-none pointer-events-none opacity-15 animate-float" style={{ top: "15%", left: "2%" }}>🌸</span>
      <span className="absolute text-3xl select-none pointer-events-none opacity-15 animate-float-delayed" style={{ top: "37%", right: "2%" }}>✨</span>
      <span className="absolute text-3xl select-none pointer-events-none opacity-15 animate-float" style={{ top: "59%", left: "2%", animationDelay: "1s" }}>💜</span>
      <span className="absolute text-3xl select-none pointer-events-none opacity-15 animate-float-delayed" style={{ top: "81%", right: "2%" }}>🌸</span>

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-center mb-16">
          <p className="font-semibold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-nunito)" }}>
            🎀 Meu trabalho
          </p>
          <h2 className="text-5xl font-black section-title" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
            Projetos 💫
          </h2>
          <p className="mt-6 max-w-xl mx-auto" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}>
            Alguns dos trabalhos que entregaram resultados reais para marcas e criadores.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} inView={inView} />
          ))}
        </div>

        <motion.div custom={5} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-center mt-14">
          <p className="mb-5" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-muted)" }}>
            Quer ver mais ou tem um projeto em mente?
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="btn-melody inline-flex"
          >
            Vamos conversar! 🌸
          </a>
        </motion.div>
      </div>
    </section>
  );
}
