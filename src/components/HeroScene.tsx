
import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import type { Group, Mesh } from "three";

function OrbitalCore() {
  const coreRef = useRef<Mesh>(null);
  const groupRef = useRef<Group>(null);
  const innerRef = useRef<Mesh>(null);

  const blueOrbitRef = useRef<Group>(null);
  const purpleOrbitRef = useRef<Group>(null);
  const outerOrbitRef = useRef<Group>(null);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    // Rotación general del núcleo
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
      groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.08;
    }

    // Rotación de la geometría principal
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.045;
      coreRef.current.rotation.z += delta * 0.065;
    }

    // Rotación del núcleo luminoso
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.22;
      innerRef.current.rotation.x += delta * 0.08;
    }

    // Órbitas independientes
    if (blueOrbitRef.current) {
      blueOrbitRef.current.rotation.z += delta * 0.16;
    }

    if (purpleOrbitRef.current) {
      purpleOrbitRef.current.rotation.z -= delta * 0.11;
    }

    if (outerOrbitRef.current) {
      outerOrbitRef.current.rotation.y += delta * 0.07;
    }
  });

  return (
    <group ref={groupRef}>
      {/* NÚCLEO PRINCIPAL */}
      <Float
        speed={1.1}
        rotationIntensity={0.12}
        floatIntensity={0.2}
      >
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.35, 2]} />

          <meshPhysicalMaterial
            color="#111b43"
            metalness={0.8}
            roughness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.08}
            emissive="#142b75"
            emissiveIntensity={0.42}
            flatShading
          />
        </mesh>

        {/* NÚCLEO INTERIOR */}
        <mesh ref={innerRef} scale={0.63}>
          <icosahedronGeometry args={[1, 1]} />

          <meshPhysicalMaterial
            color="#315bff"
            metalness={0.35}
            roughness={0.14}
            clearcoat={1}
            emissive="#245bff"
            emissiveIntensity={1.5}
            transparent
            opacity={0.82}
          />
        </mesh>

        {/* REFLEJO INTERIOR MORADO */}
        <mesh scale={0.82} rotation={[0.5, 0.8, 0]}>
          <icosahedronGeometry args={[1, 1]} />

          <meshBasicMaterial
            color="#804dff"
            wireframe
            transparent
            opacity={0.16}
          />
        </mesh>

        {/* ESTRUCTURA GEOMÉTRICA EXTERIOR */}
        <mesh scale={1.1}>
          <icosahedronGeometry args={[1.35, 1]} />

          <meshBasicMaterial
            color="#a28aff"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      </Float>

      {/* ÓRBITA AZUL */}
      <group
        ref={blueOrbitRef}
        rotation={[1.1, 0.2, 0.25]}
      >
        <mesh>
          <torusGeometry args={[2.05, 0.012, 12, 180]} />

          <meshBasicMaterial
            color="#4777ff"
            toneMapped={false}
            transparent
            opacity={0.95}
          />
        </mesh>

        <mesh position={[2.05, 0, 0]}>
          <sphereGeometry args={[0.055, 24, 24]} />

          <meshBasicMaterial
            color="#ffffff"
            toneMapped={false}
          />
        </mesh>

        <mesh position={[-2.05, 0, 0]}>
          <sphereGeometry args={[0.025, 16, 16]} />

          <meshBasicMaterial
            color="#75a0ff"
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* ÓRBITA MORADA */}
      <group
        ref={purpleOrbitRef}
        rotation={[0.4, 1.1, -0.5]}
      >
        <mesh>
          <torusGeometry args={[2.35, 0.009, 12, 180]} />

          <meshBasicMaterial
            color="#a16cff"
            toneMapped={false}
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh position={[2.35, 0, 0]}>
          <sphereGeometry args={[0.045, 20, 20]} />

          <meshBasicMaterial
            color="#c7aaff"
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* ÓRBITA EXTERIOR */}
      <group
        ref={outerOrbitRef}
        rotation={[1.7, 0.4, 0.8]}
      >
        <mesh>
          <torusGeometry args={[2.7, 0.005, 8, 180]} />

          <meshBasicMaterial
            color="#7392ff"
            transparent
            opacity={0.38}
          />
        </mesh>
      </group>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      {/* ILUMINACIÓN AMBIENTAL */}
      <ambientLight intensity={0.45} />

      <hemisphereLight
        args={["#a9bdff", "#08091b", 0.8]}
      />

      {/* LUZ PRINCIPAL */}
      <directionalLight
        position={[4, 5, 4]}
        intensity={2.5}
        color="#c3d2ff"
      />

      {/* ILUMINACIÓN AZUL */}
      <pointLight
        position={[3, 1, 3]}
        intensity={32}
        color="#326bff"
        distance={8}
      />

      {/* ILUMINACIÓN MORADA */}
      <pointLight
        position={[-3, -2, 2]}
        intensity={30}
        color="#934cff"
        distance={8}
      />

      {/* REFLEJO SUPERIOR */}
      <pointLight
        position={[0, 3, -3]}
        intensity={18}
        color="#ffffff"
        distance={7}
      />

      <OrbitalCore />

      {/* PARTÍCULAS AMBIENTALES */}
      <Sparkles
        count={75}
        scale={6}
        size={1.8}
        speed={0.2}
        opacity={0.5}
        color="#829dff"
      />

      <Sparkles
        count={30}
        scale={5}
        size={1.2}
        speed={0.12}
        opacity={0.3}
        color="#b38aff"
      />
    </>
  );
}

/** Aleja la cámara en contenedores estrechos para que el objeto no se recorte. */
function ResponsiveCamera() {
  const size = useThree((state) => state.size);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    const aspect = size.width / size.height;
    camera.position.z = aspect >= 1 ? 7.5 : Math.min(12, 7.5 / Math.max(aspect, 0.62));
    camera.updateProjectionMatrix();
  }, [size.width, size.height, camera]);

  return null;
}

function HeroScene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 7.5],
        fov: 40,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      <ResponsiveCamera />
      <SceneContent />
    </Canvas>
  );
}

export default HeroScene;
