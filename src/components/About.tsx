
import { motion } from "motion/react";
import { Code2, Lightbulb, Layers3 } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Exploración",
    description:
      "Investigar, experimentar y aprender más allá de lo que ya conozco.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Creación",
    description:
      "Convertir ideas en proyectos reales, funcionales y cada vez mejores.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Resolución",
    description:
      "Enfrentar problemas, comprenderlos y encontrar soluciones efectivas.",
    icon: Layers3,
  },
];

function About() {
  return (
    <section id="sobre-mi" className="section relative overflow-hidden">
      {/* Ambient background */}
      <div className="background-orb background-orb-purple -right-48 top-20 h-[350px] w-[350px] opacity-[0.08]" />

      <div className="container-main relative z-10">
        {/* Section header */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-5">
          <span className="section-label">01 — Sobre mí</span>

          <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-zinc-500">
            Beyond the code
          </span>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24 xl:gap-24">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-['DM_Mono'] text-xs text-blue-400">
              WHO I AM
            </span>

            <h2 className="mt-6 font-['Space_Grotesk'] text-[clamp(40px,11vw,56px)] font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:text-[clamp(52px,8vw,68px)] sm:leading-[1.02] sm:tracking-[-0.065em] lg:text-[clamp(48px,5.4vw,68px)]">
              Construir.
              <br />
              <span className="text-gradient">
                Aprender.
                <br />
                Evolucionar.
              </span>
            </h2>

            <p className="mt-6 max-w-[420px] text-sm leading-7 text-zinc-300 sm:mt-8">
              Desarrollador de software en formación, motivado por crear,
              resolver problemas y llevar cada idea un paso más allá.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <div className="h-px w-10 bg-gradient-to-r from-blue-500 to-purple-500" />

              <span className="font-['DM_Mono'] text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                Driven by curiosity
              </span>
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:pt-4"
          >
            <p className="max-w-[680px] font-['Space_Grotesk'] text-[19px] font-medium leading-[1.6] tracking-[-0.02em] text-white sm:text-[22px] lg:text-[25px] lg:leading-[1.55] lg:tracking-[-0.025em]">
              Me motiva la posibilidad de construir cosas que antes solo existían
              como una idea. Disfruto programar, descubrir cómo funcionan las
              tecnologías y encontrar maneras de hacer que cada proyecto sea
              mejor que el anterior.
            </p>

            <p className="mt-7 max-w-[590px] text-sm leading-8 text-zinc-400">
              Mi camino se basa en la práctica, la curiosidad y el aprendizaje
              autónomo. Me interesa tanto el frontend como el backend, y busco
              constantemente nuevos retos que me permitan desarrollar mis
              habilidades, aprender de otros profesionales y construir soluciones
              cada vez más completas.
            </p>

            {/* Principles */}
            <div className="mt-10 grid grid-cols-1 border-t border-white/10 sm:mt-16 sm:grid-cols-3">
              {principles.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className={`group py-7 ${
                      index !== 0
                        ? "border-t border-white/10 sm:border-l sm:border-t-0 sm:pl-6"
                        : "sm:pr-6"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-['DM_Mono'] text-[11px] text-blue-400">
                        {item.number}
                      </span>

                      <Icon
                        size={17}
                        className="text-zinc-500 transition-colors group-hover:text-purple-400"
                      />
                    </div>

                    <h3 className="mt-5 font-['Space_Grotesk'] text-lg font-medium text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom decoration */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      </div>
    </section>
  );
}

export default About;
