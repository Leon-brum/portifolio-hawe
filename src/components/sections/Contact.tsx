"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/lib/data";
import { fadeUpVariants } from "@/lib/utils";
import { FaInstagram, FaTiktok, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";

const fadeUp = fadeUpVariants;

const socialLinks = [
  { icon: FaInstagram, href: siteConfig.socials.instagram, label: "Instagram", color: "from-pink-400 to-rose-500" },
  { icon: FaTiktok,   href: siteConfig.socials.tiktok,    label: "TikTok",    color: "from-slate-600 to-slate-800" },
  { icon: FaTwitter,  href: siteConfig.socials.twitter,   label: "Twitter",   color: "from-sky-400 to-blue-500" },
  { icon: FaLinkedin, href: siteConfig.socials.linkedin,  label: "LinkedIn",  color: "from-blue-500 to-blue-700" },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 transition-colors duration-500" style={{ background: "var(--bg)" }} />
      <div className="absolute inset-0 bg-hearts opacity-20" />

      {/* Blob canto */}
      <div
        className="absolute right-0 bottom-0 w-72 h-72 opacity-20 pointer-events-none translate-x-1/3 translate-y-1/3"
        style={{
          background: "var(--accent)",
          borderRadius: "50% 50% 30% 70% / 50% 70% 30% 50%",
          animation: "blobMorph 8s ease-in-out infinite",
          filter: "blur(40px)",
        }}
      />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-center mb-16">
          <p className="font-semibold text-sm tracking-widest uppercase mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-nunito)" }}>
            💌 Vamos conversar
          </p>
          <h2 className="text-5xl font-black section-title" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
            Contato 🌸
          </h2>
          <p className="mt-6 max-w-xl mx-auto" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}>
            Tem um projeto, uma ideia ou só quer trocar uma ideia? Me manda uma mensagem!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Formulário */}
          <motion.div custom={1} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}>
            <div className="card-melody p-8">
              <h3 className="text-xl font-black mb-6 flex items-center gap-2" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
                <span>✉️</span> Me manda uma mensagem
              </h3>

              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-8 text-center"
                >
                  <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.5, repeat: 3 }} className="text-5xl">
                    🌸
                  </motion.span>
                  <p className="text-xl font-black text-gradient-melody" style={{ fontFamily: "var(--font-nunito)" }}>
                    Mensagem enviada!
                  </p>
                  <p style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}>
                    Te respondo em breve com muito carinho ♡
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {[
                    { id: "name",    label: "Seu nome 🌸",      type: "text",  placeholder: "Como te chamas?" },
                    { id: "email",   label: "Seu e-mail ✨",     type: "email", placeholder: "seu@email.com" },
                  ].map(({ id, label, type, placeholder }) => (
                    <div key={id} className="flex flex-col gap-1.5">
                      <label htmlFor={id} className="text-sm font-semibold" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg-2)" }}>
                        {label}
                      </label>
                      <input
                        id={id} name={id} type={type} required
                        value={form[id as keyof typeof form]}
                        onChange={handleChange}
                        placeholder={placeholder}
                        className="px-4 py-3 rounded-2xl outline-none font-medium transition-colors duration-200"
                        style={{
                          background: "var(--bg-card-2)",
                          border: "2px solid var(--border)",
                          color: "var(--fg)",
                          fontFamily: "var(--font-quicksand)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>
                  ))}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-sm font-semibold" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg-2)" }}>
                      Sua mensagem 💬
                    </label>
                    <textarea
                      id="message" name="message" required rows={4}
                      value={form.message} onChange={handleChange}
                      placeholder="Me conta sobre o seu projeto ou ideia..."
                      className="px-4 py-3 rounded-2xl outline-none font-medium resize-none transition-colors duration-200"
                      style={{
                        background: "var(--bg-card-2)",
                        border: "2px solid var(--border)",
                        color: "var(--fg)",
                        fontFamily: "var(--font-quicksand)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                    />
                  </div>
                  <button type="submit" className="btn-melody w-full mt-2">
                    Enviar mensagem 🌸
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info + Socials */}
          <div className="flex flex-col gap-6">
            {/* Email */}
            <motion.a
              custom={2} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
              href={`mailto:${siteConfig.email}`}
              className="card-melody p-6 flex items-center gap-4 group"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md" style={{ background: "var(--gradient-btn)" }}>
                <FaEnvelope className="text-white text-xl" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg-muted)" }}>
                  E-mail
                </p>
                <p className="font-bold" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
                  {siteConfig.email}
                </p>
              </div>
            </motion.a>

            {/* Redes */}
            <motion.div custom={3} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="card-melody p-6">
              <h3 className="text-base font-black mb-4" style={{ fontFamily: "var(--font-nunito)", color: "var(--fg)" }}>
                Me siga nas redes 🎀
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map(({ icon: Icon, href, label, color }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.04, y: -2 }}
                    className={`bg-linear-to-br ${color} rounded-2xl p-4 flex items-center gap-3 text-white shadow-sm`}
                  >
                    <Icon size={20} />
                    <span className="text-sm font-bold" style={{ fontFamily: "var(--font-nunito)" }}>{label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Card fofo */}
            <motion.div custom={4} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="card-melody p-6 text-center">
              <div className="flex justify-center gap-3 text-3xl mb-3">
                {["🌸", "🎀", "✨"].map((e, i) => (
                  <motion.span key={i} animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}>
                    {e}
                  </motion.span>
                ))}
              </div>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-quicksand)", color: "var(--fg-2)" }}>
                Respondo todas as mensagens com carinho! Tempo médio:{" "}
                <span className="font-bold" style={{ color: "var(--accent)" }}>24h</span> ♡
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
