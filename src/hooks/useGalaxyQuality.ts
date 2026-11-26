import { useMemo } from "react";

export type GalaxyQuality = "none" | "low" | "high";

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Decide cuánta galaxia dibujar según el dispositivo:
 * - none: sin WebGL o con prefers-reduced-motion → fondo estático en CSS
 * - low:  móvil / equipo modesto → menos partículas y resolución reducida
 * - high: equipo capaz → galaxia completa
 */
export function useGalaxyQuality(): GalaxyQuality {
  return useMemo(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "none";
    if (!hasWebGL()) return "none";

    const nav = navigator as NavigatorWithMemory;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const smallScreen = window.innerWidth < 768;
    const fewCores = (nav.hardwareConcurrency ?? 8) <= 4;
    const lowMemory = (nav.deviceMemory ?? 8) <= 4;

    return coarsePointer || smallScreen || fewCores || lowMemory ? "low" : "high";
  }, []);
}
