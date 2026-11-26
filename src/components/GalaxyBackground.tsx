import { lazy, Suspense } from "react";
import { useGalaxyQuality } from "../hooks/useGalaxyQuality";

// three + r3f se descargan aparte y solo si el dispositivo puede mostrarlos.
const GalaxyScene = lazy(() => import("./GalaxyScene"));

/**
 * Fondo fijo detrás de todo el sitio.
 * Capas (de atrás hacia adelante): nebulosa CSS → estrellas CSS (fallback)
 * → galaxia WebGL → viñeta.
 */
export default function GalaxyBackground() {
  const quality = useGalaxyQuality();

  return (
    <div aria-hidden="true" className="galaxy-bg">
      <div className="galaxy-nebula" />

      {/* Estrellas CSS: fallback permanente y relleno mientras carga WebGL. */}
      <div className={`galaxy-stars ${quality === "none" ? "galaxy-stars-static" : ""}`} />

      {quality !== "none" && (
        <div className="galaxy-canvas">
          <Suspense fallback={null}>
            <GalaxyScene quality={quality} />
          </Suspense>
        </div>
      )}

      <span className="shooting-star" style={{ top: "12%", left: "62%", animationDelay: "3s" }} />
      <span className="shooting-star" style={{ top: "34%", left: "88%", animationDelay: "11s" }} />
      <span className="shooting-star" style={{ top: "6%", left: "30%", animationDelay: "19s" }} />

      <div className="galaxy-vignette" />
    </div>
  );
}
