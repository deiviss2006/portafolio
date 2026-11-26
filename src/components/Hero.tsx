
import { lazy, Suspense } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  MapPin,
} from "lucide-react";
import { HERO_INTRO_DELAY } from "../lib/intro";

const HeroScene = lazy(() => import("./HeroScene"));

const sceneLoader = (
  <div className="flex h-full items-center justify-center">
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-400/20 border-t-blue-400" />
  </div>
);

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 25 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.8,
      delay: shouldReduceMotion ? 0 : delay + HERO_INTRO_DELAY,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="inicio"
      className="relative flex min-h-svh items-center overflow-hidden pt-24 sm:pt-28 lg:pt-24"
    >
      {/* Fondo */}
      <div className="background-grid absolute inset-0 -z-10 opacity-30" />

      <div className="background-orb background-orb-blue -left-40 top-20 h-[450px] w-[450px]" />
      <div className="background-orb background-orb-purple right-0 top-1/4 h-[400px] w-[400px]" />

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 items-center gap-2 lg:grid-cols-2 lg:gap-8">

          {/* Objeto 3D */}
          <motion.div
            {...reveal(0.15)}
            className="relative flex h-[280px] items-center justify-center sm:h-[400px] lg:h-[530px]"
          >
            <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[80px] sm:h-[340px] sm:w-[340px] lg:h-[420px] lg:w-[420px] lg:blur-[100px]" />

            <div className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-400/10 sm:h-[270px] sm:w-[270px] lg:h-[330px] lg:w-[330px]" />

            <div className="absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-400/[0.08] sm:h-[370px] sm:w-[370px] lg:h-[460px] lg:w-[460px]" />

            <div className="relative z-10 h-full w-full">
              <Suspense fallback={sceneLoader}>
                <HeroScene />
              </Suspense>
            </div>
          </motion.div>

          {/* Presentación */}
          <div className="relative z-20 pb-14 pt-4 sm:py-8 lg:py-16">
            <motion.div
              {...reveal(0.25)}
              className="mb-5 flex items-center gap-3 sm:mb-7"
            >
              <span className="h-px w-8 bg-gradient-to-r from-blue-400 to-purple-500" />

              <span className="font-mono text-xs tracking-[0.2em] text-blue-300">
                HOLA, SOY
              </span>
            </motion.div>

            <motion.h1
              {...reveal(0.35)}
              className="font-[var(--font-heading)] text-[clamp(46px,13vw,80px)] font-bold leading-[0.95] tracking-[-0.06em] sm:leading-[0.9] sm:tracking-[-0.075em] lg:text-[clamp(64px,7vw,80px)] text-white"
            >
              Deivis Samuel
              <span className="text-gradient"> Cedeño Fuentes</span>
            </motion.h1>

            <motion.div
              {...reveal(0.45)}
              className="mt-6 flex items-center gap-3 sm:mt-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                <Code2 size={20} />
              </div>

              <p className="text-lg font-medium text-gray-200">
                Desarrollador de software
              </p>
            </motion.div>

            <motion.p
              {...reveal(0.55)}
              className="mt-5 max-w-lg text-[15px] leading-7 text-[var(--muted)] sm:mt-6 sm:text-base sm:leading-8"
            >
              Transformo ideas en soluciones digitales. Me gusta construir
              aplicaciones web, explorar nuevas tecnologías y desarrollar
              experiencias funcionales con código.
            </motion.p>

            <motion.div
              {...reveal(0.65)}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
            >
              <a
                href="#proyectos"
                className="button-primary group"
              >
                Explorar proyectos
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#contacto"
                className="button-secondary"
              >
                Contactarme
              </a>
            </motion.div>

            <motion.div
              {...reveal(0.75)}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-12"
            >
              <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                <MapPin size={15} className="text-blue-400" />
                Medellín, Colombia
              </div>

              <span className="hidden h-1 w-1 rounded-full bg-gray-600 sm:block" />

              <span className="font-mono text-xs tracking-wider text-gray-500">
                SOFTWARE DEVELOPMENT
              </span>
            </motion.div>
          </div>
        </div>

        
      </div>
    </section>
  );
}
