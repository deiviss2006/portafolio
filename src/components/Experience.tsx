import { motion } from "motion/react";
import {
  GraduationCap,
  Code2,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  BriefcaseBusiness,
  Laptop,
} from "lucide-react";

const journey = [
  {
    number: "01",
    category: "FORMACIÓN ACADÉMICA",
    title: "Bachillerato",
    organization: "Institución Educativa Gilberto Alzate Avendaño",
    period: "2019 — 2024",
    location: "Medellín, Colombia",
    description:
      "Durante mi etapa escolar descubrí mi interés por la programación y la posibilidad de construir cosas interesantes mediante el código. Esta curiosidad me llevó a querer crear proyectos cada vez mejores y a desarrollar mis primeras habilidades en tecnología.",
    technologies: [],
    icon: GraduationCap,
    accent: "blue",
  },
  {
    number: "02",
    category: "PRIMEROS PROYECTOS",
    title: "Técnico en Programación",
    organization: "Formación técnica de bachillerato",
    period: "2023 — 2024",
    location: "Medellín, Colombia",
    description:
      "Complementé mi bachillerato con formación técnica en programación, donde adquirí fundamentos de desarrollo web y bases de datos. Por iniciativa propia, desarrollé un proyecto escolar utilizando HTML, CSS, PHP y MySQL, dando mis primeros pasos en la construcción de aplicaciones.",
    technologies: ["HTML", "CSS", "PHP", "MySQL"],
    icon: Code2,
    accent: "purple",
  },
  {
    number: "03",
    category: "FORMACIÓN TECNOLÓGICA",
    title: "Análisis y Desarrollo de Software",
    organization: "SENA",
    period: "2025 — Actualidad",
    location: "Medellín, Colombia",
    description:
      "Actualmente curso el tecnólogo en Análisis y Desarrollo de Software, ampliando mis conocimientos en desarrollo frontend y backend, bases de datos, arquitectura de software y herramientas de desarrollo. Durante esta etapa he explorado diferentes tecnologías y participado en proyectos colaborativos que me han permitido fortalecer mis habilidades técnicas.",
    technologies: [
      "JavaScript",
      "Python",
      "React",
      "Node.js",
      "NestJS",
      "Next.js",
      "Django",
      "Flutter",
      "Dart",
      "MongoDB",
      "SQL Server",
      "MySQL",
      "Docker",
      "Git",
    ],
    icon: GraduationCap,
    accent: "blue",
  },
  {
    number: "04",
    category: "ETAPA PRODUCTIVA",
    title: "Aprendiz desarrollador de software",
    organization: "Patrocinio · Chocair Testing",
    period: "10 Nov. 2026 — 10 May. 2027 (aprox.)",
    location: "SENA · Medellín, Colombia",
    description:
      "Actualmente me encuentro en etapa productiva de mi formación tecnológica, con patrocinio de Chocair Testing y desarrollando esta etapa en el SENA. Busco fortalecer mis conocimientos, aplicar lo aprendido en el desarrollo de software, enfrentar nuevos retos y seguir creciendo tanto técnica como profesionalmente.",
    technologies: [
      "React",
      "NestJS",
      "Next.js",
      "Node.js",
      "SQL Server",
      "Desarrollo web",
    ],
    icon: BriefcaseBusiness,
    accent: "blue",
  },
  {
    number: "05",
    category: "CRECIMIENTO CONTINUO",
    title: "Aprendizaje autónomo",
    organization: "Proyectos independientes y nuevos retos",
    period: "En constante evolución",
    location: "Desarrollo personal y profesional",
    description:
      "Complemento mi formación mediante proyectos independientes, exploración de nuevas tecnologías y ejercicios prácticos. Me gusta investigar, experimentar, resolver problemas y construir soluciones que me permitan llevar mis conocimientos más allá de lo aprendido, con el objetivo de convertirme en un desarrollador cada vez más completo.",
    technologies: [
      "Proyectos personales",
      "Investigación",
      "Nuevas tecnologías",
      "Resolución de problemas",
    ],
    icon: Laptop,
    accent: "purple",
  },
];

function Experience() {
  return (
    <section id="experiencia" className="section relative overflow-hidden">
      {/* Background */}
      <div className="background-orb background-orb-purple -right-48 top-1/3 h-[450px] w-[450px] opacity-[0.08]" />

      <div className="container-main relative z-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-5">
          <span className="section-label">03 — Trayectoria</span>

          <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-zinc-600">
            Mi evolución en tecnología
          </span>
        </div>

        {/* Introduction */}
        <div className="flex flex-col gap-6 py-12 sm:py-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-['DM_Mono'] text-xs uppercase tracking-[0.2em] text-purple-400">
              Formación · Proyectos · Evolución
            </span>

            <h2 className="mt-6 font-['Space_Grotesk'] text-[clamp(38px,11vw,60px)] font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:tracking-[-0.06em] md:text-7xl">
              Un camino de
              <br />
              <span className="text-gradient">aprendizaje</span>
            </h2>
          </motion.div>

          <p className="max-w-[460px] text-sm leading-7 text-white/70 lg:mb-2 lg:max-w-[400px]">
            Desde mis primeros acercamientos a la programación hasta la construcción
            de proyectos y mi crecimiento como desarrollador de software.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute bottom-10 left-[21px] top-10 w-px sm:left-[27px] bg-gradient-to-b from-blue-500/60 via-purple-500/40 to-transparent" />

          <div className="space-y-6 sm:space-y-8">
            {journey.map((item, index) => {
              const Icon = item.icon;
              const isBlue = item.accent === "blue";

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: index * 0.12 }}
                  className="relative pl-[58px] sm:pl-[76px]"
                >
                  {/* Timeline marker */}
                  <div
                    className={`absolute left-0 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border bg-[#10121a] sm:top-8 sm:h-14 sm:w-14 sm:rounded-2xl ${
                      isBlue
                        ? "border-blue-400/30 text-blue-300 shadow-[0_0_30px_rgba(71,119,255,0.12)]"
                        : "border-purple-400/30 text-purple-300 shadow-[0_0_30px_rgba(150,102,255,0.12)]"
                    }`}
                  >
                    <Icon size={23} />
                  </div>

                  {/* Card */}
                  <div className="glass-card card-hover relative overflow-hidden p-5 sm:p-8 md:p-10">
                    <div
                      className={`absolute right-0 top-0 h-40 w-40 rounded-full blur-[90px] ${
                        isBlue ? "bg-blue-500/10" : "bg-purple-500/10"
                      }`}
                    />

                    <div className="relative z-10">
                      {/* Metadata */}
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <span
                          className={`font-['DM_Mono'] text-[10px] uppercase tracking-[0.2em] ${
                            isBlue ? "text-blue-300" : "text-purple-300"
                          }`}
                        >
                          {item.category}
                        </span>

                        <span className="font-['DM_Mono'] text-xs text-white/50">
                          / {item.number}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="mt-5 break-words font-['Space_Grotesk'] text-[22px] font-semibold leading-tight tracking-tight text-white min-[420px]:text-2xl sm:mt-6 sm:text-3xl md:text-4xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-base text-white/70">
                        {item.organization}
                      </p>

                      {/* Details */}
                      <div className="mt-5 flex flex-col gap-2.5 min-[520px]:flex-row min-[520px]:flex-wrap min-[520px]:gap-x-7 min-[520px]:gap-y-3 sm:mt-6">
                        <div className="flex items-center gap-2 text-xs text-white/60">
                          <CalendarDays size={14} />
                          {item.period}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-white/60">
                          <MapPin size={14} />
                          {item.location}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-6 max-w-[760px] text-sm leading-7 text-white/70 sm:mt-7 sm:leading-8">
                        {item.description}
                      </p>

                      {/* Technologies */}
                      {item.technologies.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
                          {item.technologies.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 font-['DM_Mono'] text-[10px] text-white/60 transition-colors hover:border-white/20 hover:text-white"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Project link */}
                      {item.number === "04" && (
                        <a
                          href="https://github.com/Juan17-santa/ElectroSoft"
                          target="_blank"
                          rel="noreferrer"
                          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-purple-300 transition-colors hover:text-white"
                        >
                          Explorar repositorio
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 flex items-center gap-3 border-t border-white/[0.08] pt-7">
          <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_#4777ff]" />

          <p className="text-xs text-white/60">
            Construyendo conocimientos, desarrollando ideas y enfrentando nuevos
            retos.
          </p>
        </div>
      </div>
</section>
  );
}

export default Experience;