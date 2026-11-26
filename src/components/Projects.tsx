
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Boxes,
  Search,
  Bell,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

const technologies = [
  "React",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Axios",
  "JWT",
];

const features = [
  {
    icon: Package,
    title: "Gestión de stock",
    description:
      "Control de productos, existencias y movimientos.",
  },
  {
    icon: ShoppingCart,
    title: "Ventas y compras",
    description:
      "Registro y seguimiento de operaciones comerciales.",
  },
  {
    icon: Users,
    title: "Usuarios y permisos",
    description:
      "Accesos y roles según responsabilidades.",
  },
  {
    icon: BarChart3,
    title: "Reportes",
    description:
      "Información para visualizar y analizar el negocio.",
  },
];

function DashboardPreview() {
  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080B13] sm:min-h-[430px]">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-violet-600/15 blur-[100px]" />

      {/* Dashboard */}
      <div className="relative flex h-full min-h-[320px] sm:min-h-[430px]">
        {/* Sidebar */}
        <aside className="hidden w-[62px] shrink-0 flex-col items-center border-r border-white/[0.06] bg-white/[0.015] py-5 sm:flex md:w-[76px]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20">
            <Boxes size={17} className="text-white" />
          </div>

          <div className="mt-9 flex flex-col gap-5">
            {[BarChart3, Package, ShoppingCart, Users].map(
              (Icon, index) => (
                <div
                  key={index}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    index === 0
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-gray-600"
                  }`}
                >
                  <Icon size={16} />
                </div>
              )
            )}
          </div>
        </aside>

        {/* Main panel */}
        <div className="min-w-0 flex-1 p-4 sm:p-6">
          {/* Topbar */}
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
            <div className="flex items-center gap-2 text-[10px] text-gray-500 sm:text-xs">
              <span className="text-white/80">Dashboard</span>
              <ChevronRight size={12} />
              Overview
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03]">
                <Search size={12} className="text-gray-400" />
              </div>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03]">
                <Bell size={12} className="text-gray-400" />
              </div>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/40 to-violet-500/40 text-[9px] font-semibold text-white">
                ES
              </div>
            </div>
          </div>

          {/* Dashboard heading */}
          <div className="mt-5 flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-white sm:text-lg">
                Resumen general
              </h3>
              <p className="mt-1 text-[9px] text-gray-500 sm:text-xs">
                Bienvenido al panel de administración
              </p>
            </div>

            <div className="rounded-lg border border-blue-400/10 bg-blue-500/[0.08] px-2 py-1 text-[8px] text-blue-300 sm:px-3 sm:text-[10px]">
              ● En línea
            </div>
          </div>

          {/* Metrics */}
          <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
            {[
              {
                label: "Productos",
                value: "1,284",
                icon: Package,
                change: "+12.5%",
              },
              {
                label: "Ventas",
                value: "$8.42M",
                icon: ShoppingCart,
                change: "+8.2%",
              },
              {
                label: "Clientes",
                value: "356",
                icon: Users,
                change: "+5.4%",
              },
              {
                label: "Compras",
                value: "142",
                icon: Boxes,
                change: "+3.8%",
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 sm:p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-gray-500 sm:text-[11px]">
                    {metric.label}
                  </span>
                  <metric.icon
                    size={13}
                    className="text-blue-400/70"
                  />
                </div>

                <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-sm font-semibold tracking-tight text-white sm:text-lg">
                    {metric.value}
                  </span>
                  <span className="text-[8px] text-emerald-400 sm:text-[10px]">
                    {metric.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] text-gray-500 sm:text-[11px]">
                  Rendimiento de ventas
                </p>
                <p className="mt-1 text-xs font-semibold text-white sm:text-base">
                  $24.850.000
                </p>
              </div>

              <span className="flex items-center gap-1 text-[9px] text-emerald-400 sm:text-[10px]">
                <TrendingUp size={11} />
                18.6%
              </span>
            </div>

            {/* Decorative chart */}
            <div className="relative mt-4 h-[75px] overflow-hidden sm:h-[105px]">
              <div className="absolute inset-0 flex flex-col justify-between">
                {[0, 1, 2].map((line) => (
                  <div
                    key={line}
                    className="border-t border-dashed border-white/[0.05]"
                  />
                ))}
              </div>

              <svg
                viewBox="0 0 500 115"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="salesGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#3B82F6"
                      stopOpacity="0.3"
                    />
                    <stop
                      offset="100%"
                      stopColor="#3B82F6"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>

                <path
                  d="M0 92 C35 80 48 86 78 65 S125 76 155 51 S190 67 225 42 S265 56 298 30 S337 52 370 22 S420 36 455 13 S480 20 500 4 V115 H0 Z"
                  fill="url(#salesGradient)"
                />

                <path
                  d="M0 92 C35 80 48 86 78 65 S125 76 155 51 S190 67 225 42 S265 56 298 30 S337 52 370 22 S420 36 455 13 S480 20 500 4"
                  stroke="#60A5FA"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="mt-2 flex justify-between text-[8px] text-gray-600 sm:text-[10px]">
              <span>ENE</span>
              <span>FEB</span>
              <span>MAR</span>
              <span>ABR</span>
              <span>MAY</span>
              <span>JUN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="proyectos"
      className="section relative overflow-hidden"
    >
      <div className="background-orb background-orb-blue -left-40 top-20 h-[450px] w-[450px]" />
      <div className="background-orb background-orb-purple -right-40 bottom-0 h-[400px] w-[400px]" />

      <div className="container-main relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-14"
        >
          <span className="section-label">
            03 — PROYECTOS
          </span>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <h2 className="section-title max-w-3xl">
              Ideas que toman
              <br />
              <span className="text-gradient">
                forma en código.
              </span>
            </h2>

            <span className="hidden font-mono text-xs tracking-widest text-gray-500 sm:block">
              SELECTED WORK / 2026
            </span>
          </div>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
            Proyectos donde transformo ideas y necesidades en
            soluciones digitales, explorando diferentes
            tecnologías y construyendo a través de la práctica.
          </p>
        </motion.div>

        {/* Featured project */}
        <motion.article
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="glass-card group relative overflow-hidden rounded-3xl p-4 sm:p-6 lg:p-8"
        >
          {/* Border glow */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/[0.07] via-transparent to-violet-500/[0.08] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
            {/* Preview */}
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <DashboardPreview />

              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/[0.04] transition-all duration-500 group-hover:ring-blue-400/20" />
            </motion.div>

            {/* Project information */}
            <div className="flex flex-col justify-center py-1 sm:py-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] text-blue-400">
                  FEATURED PROJECT
                </span>

                <span className="h-px flex-1 bg-gradient-to-r from-blue-400/30 to-transparent" />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-blue-400/20 bg-blue-400/[0.08] px-2 py-1 text-[10px] font-medium text-blue-300">
                  FULL STACK
                </span>
                <span className="text-xs text-gray-500">
                  Team project
                </span>
              </div>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Electro
                <span className="text-gradient">Soft.</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                Sistema web de gestión comercial desarrollado
                para Suministros Electricar. Centraliza
                productos, stock, compras, ventas, usuarios
                y proveedores en una plataforma diseñada
                para simplificar las operaciones del negocio.
              </p>

              {/* Highlights */}
              <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="flex gap-3 rounded-xl border border-white/[0.05] bg-white/[0.015] p-3 transition-colors hover:border-blue-400/15 hover:bg-blue-500/[0.03]"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/[0.08] text-blue-400">
                        <Icon size={15} />
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-xs font-medium text-gray-200">
                          {feature.title}
                        </h4>
                        <p className="mt-1 text-[10px] leading-4 text-gray-500">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Stack */}
              <div className="mt-6">
                <p className="mb-3 font-mono text-[10px] tracking-[0.15em] text-gray-500">
                  TECHNOLOGIES
                </p>

                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5 text-[10px] text-gray-400 transition-colors hover:border-blue-400/20 hover:text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap gap-3 [&>a]:flex-1 min-[420px]:[&>a]:flex-none [&>a]:justify-center">
                <a
                  href="https://github.com/Juan17-santa/ElectroSoft"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-blue-400"
                >
                  Ver repositorio
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>

                <a
                  href="https://electrosoft.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-5 py-3 text-sm text-gray-300 transition-colors hover:border-blue-400/20 hover:text-white"
                >
                  Ver web
                </a>
              </div>
            </div>
          </div>

          {/* Bottom project footer */}
          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/[0.06] pt-5">
            <span className="font-mono text-[10px] tracking-widest text-gray-600">
              PROJECT_001
            </span>

            <span className="flex items-center gap-2 text-[10px] text-gray-500">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              DEVELOPMENT PROJECT
            </span>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
