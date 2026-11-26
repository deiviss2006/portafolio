import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  MathUtils,
  PerspectiveCamera,
} from "three";
import type { Group, Points, ShaderMaterial } from "three";
import { warp } from "../lib/warp";

/* ========================================
   PARÁMETROS (paleta del portafolio)
======================================== */

const RADIUS = 9;
const ARMS = 4;
const SPIN = 0.95;
const RANDOMNESS = 0.55;

// Núcleo cálido → morado → azul en los bordes.
const CORE = "#c9b4ff";
const MID = "#9666ff";
const EDGE = "#4777ff";

interface SceneProps {
  quality: "low" | "high";
}

/** PRNG determinista (mulberry32): la galaxia es idéntica en cada carga. */
function seededRandom(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ========================================
   GEOMETRÍAS
======================================== */

function buildGalaxyGeometry(count: number) {
  const random = seededRandom(2024);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);

  const core = new Color(CORE);
  const mid = new Color(MID);
  const edge = new Color(EDGE);
  const mixed = new Color();

  const scatter = (r: number) =>
    Math.pow(random(), 3) * (random() < 0.5 ? 1 : -1) * RANDOMNESS * r;

  for (let i = 0; i < count; i++) {
    // Más densidad en el centro (exponente > 1).
    const r = Math.pow(random(), 1.12) * RADIUS;
    const branch = ((i % ARMS) / ARMS) * Math.PI * 2;
    const angle = branch + r * SPIN;

    positions[i * 3] = Math.cos(angle) * r + scatter(r);
    positions[i * 3 + 1] = scatter(r) * 0.45;
    positions[i * 3 + 2] = Math.sin(angle) * r + scatter(r);

    const t = r / RADIUS;
    if (t < 0.32) mixed.copy(core).lerp(mid, t / 0.32);
    else mixed.copy(mid).lerp(edge, (t - 0.32) / 0.68);

    colors[i * 3] = mixed.r;
    colors[i * 3 + 1] = mixed.g;
    colors[i * 3 + 2] = mixed.b;

    // Mayoría de estrellas pequeñas y unas pocas brillantes.
    scales[i] = (0.35 + random() * 1.0) * (random() > 0.985 ? 2.4 : 1);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("aColor", new Float32BufferAttribute(colors, 3));
  geometry.setAttribute("aScale", new Float32BufferAttribute(scales, 1));
  return geometry;
}

/** Estrellas lejanas distribuidas en una cáscara esférica. */
function buildStarfieldGeometry(count: number) {
  const random = seededRandom(77);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [new Color("#ffffff"), new Color("#75a0ff"), new Color("#bd9aff")];

  for (let i = 0; i < count; i++) {
    const radius = 26 + random() * 40;
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    const color = palette[Math.floor(random() * palette.length)];
    const dim = 0.35 + random() * 0.65;
    colors[i * 3] = color.r * dim;
    colors[i * 3 + 1] = color.g * dim;
    colors[i * 3 + 2] = color.b * dim;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return geometry;
}

/* ========================================
   SHADER DE LA GALAXIA
======================================== */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vTwinkle;
  varying float vFade;

  void main() {
    vec3 p = position;

    // Rotación diferencial: el centro gira más rápido que los bordes.
    float dist = length(p.xz);
    float angle = atan(p.x, p.z);
    angle += uTime * (0.16 / (0.6 + dist * 0.35));
    p.x = sin(angle) * dist;
    p.z = cos(angle) * dist;
    p.y += sin(uTime * 0.4 + dist * 2.0 + aScale * 6.0) * 0.03;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float size = uSize * aScale * uPixelRatio * (1.0 / -mv.z);
    gl_PointSize = clamp(size, 1.0, 22.0 * uPixelRatio);

    vColor = aColor;
    vFade = mix(0.28, 1.0, smoothstep(0.0, 3.2, dist));
    vTwinkle = 0.78 + 0.22 * sin(uTime * 1.6 + aScale * 40.0 + dist * 3.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vTwinkle;
  varying float vFade;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float strength = pow(1.0 - d * 2.0, 2.4);
    gl_FragColor = vec4(vColor * vTwinkle, strength * uOpacity * vFade);

    #include <colorspace_fragment>
  }
`;

const glowVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const glowFragment = /* glsl */ `
  varying vec2 vUv;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float glow = pow(max(1.0 - r, 0.0), 2.6);
    vec3 color = mix(vec3(0.28, 0.47, 1.0), vec3(0.59, 0.4, 1.0), smoothstep(0.9, 0.1, r));
    gl_FragColor = vec4(color, glow * 0.22);
    #include <colorspace_fragment>
  }
`;

/* ========================================
   ESCENA
======================================== */

function readScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? MathUtils.clamp(window.scrollY / max, 0, 1) : 0;
}

function Galaxy({ quality }: SceneProps) {
  const isHigh = quality === "high";

  const galaxyRef = useRef<Group>(null);
  const starsRef = useRef<Points>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef({ target: 0, smooth: 0 });
  const clock = useRef({ time: 0, warp: 0 });

  const galaxyGeometry = useMemo(() => buildGalaxyGeometry(isHigh ? 60000 : 20000), [isHigh]);
  const starsGeometry = useMemo(() => buildStarfieldGeometry(isHigh ? 1800 : 700), [isHigh]);

  const materialRef = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 40 },
      uPixelRatio: { value: 1 },
      uOpacity: { value: 1 },
    }),
    [],
  );

  // Liberar memoria de GPU al desmontar (r3f ya libera el material).
  useEffect(
    () => () => {
      galaxyGeometry.dispose();
      starsGeometry.dispose();
    },
    [galaxyGeometry, starsGeometry],
  );

  // Cursor y scroll se leen con listeners pasivos (sin re-renders de React).
  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      scroll.current.target = readScrollProgress();
    };

    onScroll();
    scroll.current.smooth = scroll.current.target;

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05); // evita saltos al volver a la pestaña
    const camera = state.camera as PerspectiveCamera;

    // Salto warp: sube suave y se disipa solo.
    warp.value = Math.max(0, warp.value - delta * 1.1);
    clock.current.warp = MathUtils.damp(clock.current.warp, warp.value, 6, delta);
    const w = clock.current.warp;

    clock.current.time += delta * (1 + w * 9);
    scroll.current.smooth = MathUtils.damp(scroll.current.smooth, scroll.current.target, 3, delta);
    const p = scroll.current.smooth;

    const shader = materialRef.current;
    if (shader) {
      shader.uniforms.uTime.value = clock.current.time;
      shader.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
      // La galaxia se atenúa al avanzar para no competir con el contenido.
      shader.uniforms.uOpacity.value = 1 - p * 0.3;
    }

    // Viaje por la galaxia: se inclina hacia "de frente" y se acerca al hacer scroll.
    const galaxy = galaxyRef.current;
    if (galaxy) {
      galaxy.rotation.x = MathUtils.damp(galaxy.rotation.x, 0.95 + p * 0.55 - pointer.current.y * 0.1, 3, delta);
      galaxy.rotation.y = MathUtils.damp(galaxy.rotation.y, pointer.current.x * 0.18, 3, delta);
      galaxy.rotation.z = -0.32 + p * 0.9;
      galaxy.position.x = (1.0 + Math.cos(p * 4.2) * 2.8) * Math.min(1, state.size.width / state.size.height + 0.2);
      galaxy.position.y = 2.4 - p * 3.2;
    }

    if (starsRef.current) {
      starsRef.current.rotation.y += delta * (0.008 + w * 0.25);
      starsRef.current.rotation.x = p * 0.35;
    }

    camera.position.z = 11 - p * 2.6;
    camera.position.x = MathUtils.damp(camera.position.x, pointer.current.x * 0.45, 2.5, delta);
    camera.position.y = MathUtils.damp(camera.position.y, 0.6 + pointer.current.y * 0.3, 2.5, delta);
    camera.lookAt(0, 0, 0);

    // El campo de visión se estira durante el warp (sensación de velocidad).
    // En pantallas verticales se amplía el FOV vertical para conservar el ancho visible.
    const aspect = state.size.width / state.size.height;
    const baseFov =
      aspect >= 1.2
        ? 50
        : Math.min(85, MathUtils.radToDeg(2 * Math.atan((Math.tan(MathUtils.degToRad(25)) * 1.2) / aspect)));
    const fov = baseFov + w * 32;
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  });

  return (
    <>
      <points ref={starsRef} geometry={starsGeometry}>
        <pointsMaterial
          size={0.11}
          sizeAttenuation
          vertexColors
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>

      <group ref={galaxyRef}>
        {/* Halo del núcleo, en el plano del disco */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[6, 64]} />
          <shaderMaterial
            vertexShader={glowVertex}
            fragmentShader={glowFragment}
            transparent
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </mesh>
        <points geometry={galaxyGeometry} frustumCulled={false}>
          <shaderMaterial
            ref={materialRef}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </points>
      </group>
    </>
  );
}

export default function GalaxyScene({ quality }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 11], fov: 50, near: 0.1, far: 120 }}
      dpr={quality === "high" ? [1, 1.5] : 1}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <Galaxy quality={quality} />
    </Canvas>
  );
}
