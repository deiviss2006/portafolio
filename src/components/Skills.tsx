import { motion } from "motion/react";
import {
  Code2,
  Database,
  Server,
  Wrench,
  Smartphone,
  FlaskConical,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiPython,
  SiNestjs,
  SiDjango,
  SiMongodb,
  SiMysql,
  SiGit,
  SiPostman,
  SiDocker,
  SiFlutter,
  SiDart,
  SiJest,
  SiPandas,
  SiThreedotjs,
} from "react-icons/si";

type Skill = {
  name: string;
  icon?: IconType;
  color?: string;
};

type SkillCategory = {
  number: string;
  title: string;
  description: string;
  icon: typeof Code2;
  skills: Skill[];
};

const categories: SkillCategory[] = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Interfaces, experiencias web y desarrollo visual",
    icon: Code2,
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "Motion", color: "#A78BFA" },
      { name: "Three.js", icon: SiThreedotjs, color: "#FFFFFF" },
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Lógica de negocio, servicios y desarrollo de APIs",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "#FFFFFF" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Django", icon: SiDjango, color: "#44B78B" },
      { name: "Axios", color: "#A78BFA" },
    ],
  },
  {
    number: "03",
    title: "Databases",
    description: "Diseño, consultas y almacenamiento de información",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "SQL Server", color: "#CC2927" },
      { name: "SQL", color: "#60A5FA" },
      { name: "NoSQL", color: "#4ADE80" },
    ],
  },
  {
    number: "04",
    title: "Mobile Development",
    description: "Desarrollo de aplicaciones multiplataforma",
    icon: Smartphone,
    skills: [
      { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
      { name: "Dart", icon: SiDart, color: "#0175C2" },
    ],
  },
  {
    number: "05",
    title: "Testing & Quality",
    description: "Pruebas, automatización y calidad de software",
    icon: FlaskConical,
    skills: [
      { name: "Jest", icon: SiJest, color: "#C21325" },
      { name: "React Testing Library", color: "#E33332" },
      { name: "QA Testing", color: "#A78BFA" },
      { name: "ISO 25000", color: "#60A5FA" },
    ],
  },
  {
    number: "06",
    title: "Tools & Workflow",
    description: "Herramientas, productividad y flujo de desarrollo",
    icon: Wrench,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", color: "#FFFFFF" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "VS Code", color: "#007ACC" },
      { name: "PWA", color: "#5A0FC8" },
      { name: "npm", color: "#CB3837" },
    ],
  },
  {
    number: "07",
    title: "Data & Architecture",
    description: "Análisis de datos, arquitectura y fundamentos",
    icon: Layers3,
    skills: [
      { name: "Pandas", icon: SiPandas, color: "#E5E7EB" },
      { name: "Google Colab", color: "#F9AB00" },
      { name: "Clean Architecture", color: "#A78BFA" },
      { name: "REST API", color: "#34D399" },
      { name: "JWT", color: "#FACC15" },
      { name: "CRUD", color: "#FB923C" },
      { name: "Responsive Design", color: "#38BDF8" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="tecnologias"
      className="section relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="background-orb background-orb-blue -left-40 top-40 h-[400px] w-[400px]" />
      <div className="background-orb background-orb-purple -right-40 bottom-0 h-[400px] w-[400px]" />

      <div className="container-main relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-16"
        >
          <span className="section-label">
            02 — TECNOLOGÍAS
          </span>

          <div className="mt-5 flex items-end justify-between gap-6 lg:gap-10">
            <div>
              <h2 className="section-title max-w-2xl">
                Herramientas para
                <br />
                <span className="text-gradient">
                  construir soluciones.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-[15px] leading-7 text-[var(--muted)] sm:mt-6 sm:text-base sm:leading-8">
                Tecnologías, herramientas y conceptos que forman
                parte de mi camino en el desarrollo de software.
                Siempre explorando nuevas formas de construir
                mejores soluciones.
              </p>
            </div>

            <span className="hidden pb-3 font-mono text-xs tracking-widest text-gray-500 lg:block">
              MY TECH STACK / 2026
            </span>
          </div>
        </motion.div>

        {/* Categories */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {categories.map((category, index) => {
            const CategoryIcon = category.icon;

            return (
              <motion.article
                key={category.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                }}
                className="glass-card card-hover group relative overflow-hidden rounded-2xl p-5 sm:p-7"
              >
                {/* Card glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/[0.07] blur-[70px] transition-all duration-500 group-hover:bg-purple-500/[0.12]" />

                <div className="relative z-10">
                  {/* Category header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/[0.08] text-blue-300">
                        <CategoryIcon size={22} />
                      </div>

                      <div>
                        <span className="font-mono text-[10px] tracking-widest text-blue-300">
                          CATEGORY {category.number}
                        </span>

                        <h3 className="mt-1 text-lg font-semibold text-white">
                          {category.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300"
                    />
                  </div>

                  {/* Description */}
                  <p className="mt-5 text-sm leading-6 text-[var(--muted)]">
                    {category.description}
                  </p>

                  {/* Skills */}
                  <div className="mt-6 grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-3 sm:gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {category.skills.map((skill, skillIndex) => {
                      const SkillIcon = skill.icon;

                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay:
                              index * 0.06 +
                              skillIndex * 0.035,
                          }}
                          whileHover={{ y: -5, scale: 1.04 }}
                          className="tech-badge group/skill flex min-h-[88px] cursor-default flex-col items-center justify-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-4 transition-colors duration-300 hover:border-blue-400/25 hover:bg-blue-500/[0.06]"
                          title={skill.name}
                        >
                          {SkillIcon ? (
                            <SkillIcon
                              size={25}
                              color={skill.color ?? "#A1A1AA"}
                              className="transition-transform duration-300 group-hover/skill:scale-110"
                            />
                          ) : (
                            <span
                              className="flex h-[25px] items-center justify-center font-mono text-sm font-bold"
                              style={{ color: skill.color }}
                            >
                              {skill.name === "GitHub"
                                ? "GH"
                                : skill.name === "SQL Server"
                                  ? "SQL"
                                  : skill.name === "Clean Architecture"
                                    ? "CA"
                                    : skill.name === "React Testing Library"
                                      ? "RTL"
                                      : skill.name === "Google Colab"
                                        ? "COLAB"
                                        : skill.name === "Responsive Design"
                                          ? "RWD"
                                          : skill.name.toUpperCase().slice(0, 4)}
                            </span>
                          )}

                          <span className="text-center text-xs font-medium text-gray-300 transition-colors group-hover/skill:text-white">
                            {skill.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Footer statement */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex flex-col gap-3 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-[var(--muted)]">
            Siempre aprendiendo, explorando y construyendo.
          </p>

          <span className="font-mono text-xs tracking-widest text-gray-500">
            CONTINUOUS LEARNING
          </span>
        </motion.div>
      </div>
    </section>
  );
}