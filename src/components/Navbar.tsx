
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <nav className="mx-auto flex max-w-[1180px] items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0c0d14]/80 px-4 py-3 sm:px-6 sm:py-4 shadow-[0_8px_40px_rgba(0,0,0,0.25)] backdrop-blur-2xl">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 font-['Space_Grotesk'] text-sm font-bold text-white transition-all group-hover:border-blue-400/50">
            S
          </div>

          <div className="flex flex-col">
            <span className="font-['Space_Grotesk'] text-sm font-semibold tracking-wide text-white">
              SAMUEL
            </span>
            <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-zinc-500">
              Software Developer
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-4 py-2 text-[13px] transition-colors duration-300 ${isActive
                  ? "text-white"
                  : "text-zinc-500 hover:text-zinc-200"
                  }`}
              >
                {link.label}

                {isActive && (
                  <span className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
                )}
              </a>
            );
          })}
        </div>

        {/* Download CV button */}
        <a
          href={`${import.meta.env.BASE_URL}CV_Deivis_Samuel_Cedeno_Fuentes.pdf`}
          download="Deivis_Samuel_Cedeno_Fuentes_CV.pdf"
          className="hidden items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-500/[0.08] px-4 py-2.5 text-xs font-semibold text-blue-200 transition-all hover:border-blue-400/50 hover:bg-blue-500/15 lg:inline-flex"
        >
          Descargar CV
          <Download size={14} />
        </a>

        {/* Mobile menu control */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:bg-white/5 lg:hidden"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-h-[calc(100svh-6rem)] max-w-[1180px] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#10121a]/95 p-3 shadow-2xl backdrop-blur-2xl lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`block rounded-xl px-4 py-3 text-sm transition-colors ${activeSection === link.href.slice(1)
                ? "bg-blue-500/10 text-blue-300"
                : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
