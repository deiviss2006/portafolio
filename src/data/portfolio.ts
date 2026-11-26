export const profile = {
  name: "Samuel",
  role: "Frontend & Software Developer",
  location: "Medellín, Colombia",

  email: "tu-correo@example.com",

  github: "https://github.com/tu-usuario",

  linkedin: "https://linkedin.com/in/tu-perfil",

  cv: "/cv-samuel.pdf",

  description:
    "Me gusta transformar ideas en productos digitales claros, funcionales y bien construidos. Disfruto aprender, resolver problemas y cuidar los detalles de cada experiencia.",
};

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "PHP", "Java"],
  },
  {
    title: "Bases de datos",
    items: ["SQL Server", "MongoDB"],
  },
  {
    title: "Herramientas",
    items: ["Git", "GitHub", "Vite", "VS Code", "Playwright"],
  },
];

export const experiences = [
  {
    period: "2026 — PRESENTE",
    role: "Desarrollo de software",
    company: "Experiencia en formación",
    description:
      "Participación en actividades de desarrollo de software, fortaleciendo habilidades técnicas, trabajo en equipo y buenas prácticas.",
    tags: ["React", "JavaScript", "Git", "Testing"],
  },
  {
    period: "2025 — 2026",
    role: "Tecnología en Análisis y Desarrollo de Software",
    company: "SENA",
    description:
      "Formación en desarrollo frontend y backend, bases de datos, construcción de aplicaciones y fundamentos de calidad de software.",
    tags: ["Java", "JavaScript", "SQL", "React"],
  },
];

export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  demo?: string;
  repository?: string;
}

export const projects: Project[] = [
  {
    id: "electrosoft",
    number: "01",
    name: "ElectroSoft",
    category: "FULL STACK DEVELOPMENT",
    description:
      "Plataforma web para gestionar ventas, compras, stock, proveedores y clientes de un negocio de suministros eléctricos.",
    image: "/images/electrosoft.webp",
    technologies: [
      "React",
      "Node.js",
      "SQL Server",
      "Tailwind CSS",
    ],
    repository: "https://github.com/Juan17-santa/ElectroSoft",
  },
  {
    id: "project-two",
    number: "02",
    name: "Project Two",
    category: "FRONTEND DEVELOPMENT",
    description:
      "Proyecto de ejemplo. Aquí podrás presentar otro desarrollo personal o académico.",
    image: "/images/project-two.webp",
    technologies: ["React", "TypeScript", "CSS"],
  },
];