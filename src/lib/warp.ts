/**
 * Estado compartido del "salto warp": se activa al navegar entre secciones.
 * La escena 3D lee `warp.value` en cada frame (sin re-renders de React) y
 * WarpOverlay escucha el evento para dibujar los rayos de hiperespacio.
 */
const WARP_EVENT = "galaxy:warp";

export const warp = { value: 0 };

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function triggerWarp() {
  if (prefersReducedMotion()) return;
  warp.value = 1;
  window.dispatchEvent(new Event(WARP_EVENT));
}

export function onWarp(callback: () => void) {
  window.addEventListener(WARP_EVENT, callback);
  return () => window.removeEventListener(WARP_EVENT, callback);
}
