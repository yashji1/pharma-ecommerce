import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const TEAL = "#0d9488";
const MINT = "#5eead4";
const WHITE = "#f8fafc";
// Slightly cool off-white so pale capsule halves still read against the white page.
const CAPSULE_LIGHT = "#dfe7ef";

// One capsule mesh, top half coloured, bottom half white (vertex colours).
function useCapsuleGeometry(topColor) {
  return useMemo(() => {
    const geometry = new THREE.CapsuleGeometry(0.28, 0.7, 8, 24);
    const top = new THREE.Color(topColor);
    const bottom = new THREE.Color(CAPSULE_LIGHT);
    const pos = geometry.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const c = pos.getY(i) >= 0 ? top : bottom;
      colors.set([c.r, c.g, c.b], i * 3);
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, [topColor]);
}

// Gentle bob + spin for anything floating around the helix.
function Floating({ children, position, speed = 1, spin = [0.3, 0.4, 0], offset = 0 }) {
  const ref = useRef();
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.y = position[1] + Math.sin(t) * 0.18;
    ref.current.rotation.x += delta * spin[0];
    ref.current.rotation.y += delta * spin[1];
    ref.current.rotation.z += delta * spin[2];
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

function Capsule({ color, scale = 1, ...props }) {
  const geometry = useCapsuleGeometry(color);
  return (
    <Floating {...props}>
      <mesh geometry={geometry} scale={scale}>
        <meshStandardMaterial vertexColors roughness={0.25} metalness={0.05} />
      </mesh>
    </Floating>
  );
}

function Tablet({ scale = 1, spin = [0.12, 0.2, 0.05], ...props }) {
  return (
    <Floating spin={spin} {...props}>
      <mesh scale={scale} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.13, 40]} />
        <meshStandardMaterial color={WHITE} roughness={0.3} />
      </mesh>
    </Floating>
  );
}

function DnaHelix() {
  const ref = useRef();
  const pairs = 22;
  const radius = 0.95;
  const height = 4.6;

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={ref} rotation={[0, 0, 0.35]}>
      {Array.from({ length: pairs }, (_, i) => {
        const y = -height / 2 + (i * height) / (pairs - 1);
        return (
          <group key={i} position={[0, y, 0]} rotation={[0, i * 0.45, 0]}>
            <mesh position={[radius, 0, 0]}>
              <sphereGeometry args={[0.13, 20, 20]} />
              <meshStandardMaterial color={TEAL} roughness={0.3} />
            </mesh>
            <mesh position={[-radius, 0, 0]}>
              <sphereGeometry args={[0.13, 20, 20]} />
              <meshStandardMaterial color={MINT} roughness={0.3} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.03, 0.03, radius * 2, 8]} />
              <meshStandardMaterial color="#ccfbf1" roughness={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// Tilts the whole scene a little toward the pointer.
function Parallax({ children }) {
  const ref = useRef();
  useFrame((state) => {
    const { x, y } = state.pointer;
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, x * 0.3, 0.05);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -y * 0.2, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene({ animate = true }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9.5], fov: 40 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      frameloop={animate ? "always" : "demand"}
      aria-label="Animated 3D illustration of a DNA helix with floating capsules and tablets"
      role="img"
    >
      <ambientLight intensity={0.7} />
      <hemisphereLight args={["#ffffff", "#99f6e4", 0.6]} />
      <directionalLight position={[4, 5, 5]} intensity={1.6} />
      <directionalLight position={[-5, -2, 2]} intensity={0.5} color={MINT} />

      <Parallax>
        <DnaHelix />
        <Capsule color={TEAL} position={[-1.9, 1.6, 0.4]} speed={0.9} spin={[0.4, 0.2, 0.3]} />
        <Capsule color="#0ea5e9" position={[2.0, 1.3, -0.3]} speed={1.1} offset={1.2} scale={0.85} />
        <Capsule color={TEAL} position={[1.8, -1.7, 0.6]} speed={0.8} offset={2.4} spin={[0.2, 0.5, 0.1]} />
        <Capsule color="#f59e0b" position={[-2.0, -1.4, -0.5]} speed={1.2} offset={3.1} scale={0.75} />
        <Tablet position={[-1.1, 2.4, -0.8]} speed={1} offset={0.6} scale={0.9} />
        <Tablet position={[2.2, 0, 0.8]} speed={0.7} offset={1.9} scale={0.75} />
        <Tablet position={[-2.2, 0.1, 0.9]} speed={1.3} offset={2.7} scale={0.7} />
        <Tablet position={[0.8, -2.5, -0.6]} speed={0.9} offset={4} scale={0.85} />
      </Parallax>
    </Canvas>
  );
}
