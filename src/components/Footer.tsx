

import { ArrowUpRight, Heart } from "lucide-react";

const currentYear = new Date().getFullYear();

const footerLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Tecnologías", href: "#tecnologias" },
  { name: "Experiencia", href: "#experiencia" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Contacto", href: "#contacto" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#07080d]">
      {/* Glow decorativo */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-blue-600/[0.08] blur-[120px]" />

      {/* Línea superior */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="container-main relative py-12 md:py-16">

        {/* Parte superior */}
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">

          {/* Logo y descripción */}
          <div>
            <a
              href="#inicio"
              className="group inline-flex items-center text-3xl font-bold tracking-tight text-white"
            >
              Samuel
              <span className="text-blue-500 transition-colors group-hover:text-purple-400">
                .
              </span>
            </a>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Construyendo ideas, explorando tecnologías
              y convirtiendo desafíos en soluciones.
            </p>
          </div>

          {/* Navegación */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Bloque inferior */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">

          <span className="text-xs text-zinc-500">
            © {currentYear} Samuel. Todos los derechos reservados.
          </span>

          {/* GitHub */}
          <a
            href="https://github.com/deiviss2006"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-white"
          >
            Explorar GitHub
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          {/* Créditos */}
          <span className="flex items-center gap-1.5 text-xs text-zinc-500">
            Hecho con
            <Heart
              size={12}
              className="fill-purple-500 text-purple-500"
            />
            y mucho código.
          </span>
        </div>
      </div>
    </footer>
  );
}
