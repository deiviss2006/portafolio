
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Phone,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";

const email = "deivissamuel2017@gmail.com";
const formattedPhone = "+57 300 347 8277";
const whatsappPhone = "573003478277";

const socialLinks = [
  {
    name: "GitHub",
    description: "Mis proyectos y código",
    href: "https://github.com/deiviss2006",
  },
  {
    name: "LinkedIn",
    description: "Mi perfil profesional",
    href: "https://www.linkedin.com/in/deivis-cede%C3%B1o-26a9a5353/",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState("");

  const copyToClipboard = async (value: string, field: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);

      setTimeout(() => {
        setCopied("");
      }, 2000);
    } catch (error) {
      console.error("No se pudo copiar:", error);
    }
  };

  return (
    <section id="contacto" className="section relative overflow-hidden">
      {/* Background */}
      <div className="background-orb background-orb-blue -left-40 top-20 opacity-20" />
      <div className="background-orb background-orb-purple -right-40 bottom-0 opacity-20" />

      <div className="container-main relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-16"
        >
          <span className="section-label">05 — CONTACTO</span>

          <h2 className="section-title mt-5 max-w-3xl">
            ¿Tienes una idea?
            <br />
            <span className="text-gradient">Hagámosla realidad.</span>
          </h2>

          <p className="mt-5 max-w-xl text-[15px] leading-7 text-[var(--muted)] sm:mt-6 sm:text-base sm:leading-8">
            Estoy abierto a nuevas oportunidades, proyectos y retos que me
            permitan seguir creciendo. Si tienes una propuesta, quieres trabajar
            conmigo o simplemente conversar sobre tecnología, estaré encantado
            de escucharte.
          </p>
        </motion.div>

        {/* Contact information */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-card rounded-3xl p-4 sm:p-7 md:p-10"
        >
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 md:gap-8">
            {/* Email */}
            <div className="group rounded-2xl border border-white/[0.08] bg-[#0b0e17]/70 p-5 transition-colors hover:border-blue-400/20 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/[0.08] text-blue-300">
                  <Mail size={20} />
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Correo electrónico
                  </span>
                  <p className="mt-1 text-xs text-zinc-500">
                    Contacto profesional
                  </p>
                </div>
              </div>

              <p className="mt-6 break-all text-sm font-medium text-white sm:text-base">
                {email}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => copyToClipboard(email, "email")}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-zinc-300 transition-colors hover:border-blue-400/30 hover:text-white"
                >
                  {copied === "email" ? (
                    <>
                      <Check size={15} className="text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      Copiar correo
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-4 py-2.5 text-xs text-blue-300 transition-colors hover:bg-blue-500/20 hover:text-white"
                >
                  <ArrowUpRight size={15} />
                  Enviar correo
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="group rounded-2xl border border-white/[0.08] bg-[#0b0e17]/70 p-5 transition-colors hover:border-purple-400/20 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.08] text-purple-300">
                  <Phone size={20} />
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Teléfono
                  </span>
                  <p className="mt-1 text-xs text-zinc-500">
                    Contacto directo
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base font-medium tracking-wide text-white sm:text-lg">
                {formattedPhone}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => copyToClipboard(formattedPhone, "phone")}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-zinc-300 transition-colors hover:border-purple-400/30 hover:text-white"
                >
                  {copied === "phone" ? (
                    <>
                      <Check size={15} className="text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      Copiar número
                    </>
                  )}
                </button>

                

                <a
                  href={`https://wa.me/${whatsappPhone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-400 transition-colors hover:bg-emerald-500/20 hover:text-emerald-300"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6 flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-6 sm:mt-8 sm:flex-row sm:items-center sm:pt-8">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-[var(--blue)]">
                ¿EMPEZAMOS?
              </span>

              <h3 className="mt-3 text-2xl font-semibold text-white">
                Cuéntame tu idea.
              </h3>

              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                Siempre hay espacio para construir algo interesante.
              </p>
            </div>

            
          </div>
        </motion.div>

        {/* Social links */}
<div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
  {socialLinks.map((social, index) => (
    <motion.a
      key={social.name}
      href={social.href}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card card-hover group flex items-center justify-between gap-3 rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors group-hover:border-[var(--blue)] group-hover:text-[var(--blue)]">
          <span className="text-sm font-semibold">
            {social.name === "GitHub" ? "GH" : "in"}
          </span>
        </div>

        <div>
          <h4 className="font-medium text-white">
            {social.name}
          </h4>

          <p className="mt-1 text-sm text-[var(--muted)]">
            {social.description}
          </p>
        </div>
      </div>

      <ArrowUpRight
        size={19}
        className="text-[var(--muted)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
      />
    </motion.a>
  ))}
</div>

        {/* Footer */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 md:mt-24">
          <span className="font-mono text-xs tracking-widest text-[var(--muted)]">
            DISPONIBLE PARA NUEVOS RETOS
          </span>

          <a
            href="#inicio"
            className="flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-white"
          >
            Volver arriba
            <ArrowDown size={15} className="rotate-180" />
          </a>
        </div>
      </div>
</section>
  );
}
