import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Must match the hero's CSS background so the canvas edge is invisible
// and distant parts of the helix fade into it.
export const SCENE_BG = "#e8f8f4";

const PAIRS = 30;
const RADIUS = 1.25;
const LENGTH = 15;
const TWIST = 0.42;

// Image-based lighting gives the glass something to reflect and refract.
function Environment() {
  const gl = useThree((state) => state.gl);
  const envMap = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return texture;
  }, [gl]);
  useEffect(() => () => envMap.dispose(), [envMap]);
  return <primitive object={envMap} attach="environment" />;
}

function useGlass(color, attenuation) {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        transmission: 1,
        thickness: 1.2,
        roughness: 0.12,
        ior: 1.33,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        attenuationColor: new THREE.Color(attenuation),
        attenuationDistance: 2.6,
        envMapIntensity: 1.1,
      }),
    [color, attenuation]
  );
}

function strandPoints(phase) {
  return Array.from({ length: PAIRS }, (_, i) => {
    const y = -LENGTH / 2 + (i * LENGTH) / (PAIRS - 1);
    const a = i * TWIST + phase;
    return new THREE.Vector3(Math.cos(a) * RADIUS, y, Math.sin(a) * RADIUS);
  });
}

function GlassHelix() {
  const ref = useRef();
  const strandGlass = useGlass("#c7f5ea", "#0d9488");
  const beadGlass = useGlass("#effdf9", "#14b8a6");
  const rungGlass = useGlass("#f3fdfb", "#5eead4");

  const { a, b, tubeA, tubeB, rungs } = useMemo(() => {
    const a = strandPoints(0);
    const b = strandPoints(Math.PI);
    const tube = (pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 260, 0.16, 20, false);
    const up = new THREE.Vector3(0, 1, 0);
    const rungs = a.map((p, i) => {
      const q = b[i];
      const dir = new THREE.Vector3().subVectors(q, p);
      return {
        position: new THREE.Vector3().addVectors(p, q).multiplyScalar(0.5),
        quaternion: new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize()),
        length: dir.length(),
      };
    });
    return { a, b, tubeA: tube(a), tubeB: tube(b), rungs };
  }, []);

  useEffect(() => () => {
    tubeA.dispose();
    tubeB.dispose();
  }, [tubeA, tubeB]);

  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.18;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
  });

  return (
    <group rotation={[0.25, 0, -0.62]} position={[1.9, -0.55, 0]}>
      <group ref={ref}>
        <mesh geometry={tubeA} material={strandGlass} />
        <mesh geometry={tubeB} material={strandGlass} />
        {[...a, ...b].map((p, i) => (
          <mesh key={i} position={p} material={beadGlass}>
            <sphereGeometry args={[i % 3 === 0 ? 0.36 : 0.27, 32, 32]} />
          </mesh>
        ))}
        {rungs.map((r, i) => (
          <mesh key={`r${i}`} position={r.position} quaternion={r.quaternion} material={rungGlass}>
            <cylinderGeometry args={[0.07, 0.07, r.length, 12]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Small glass droplets drifting at different depths add parallax.
const DROPLETS = [
  { p: [-1.2, 2.4, -3], r: 0.35, s: 0.5 },
  { p: [4.8, 2.8, -1], r: 0.25, s: 0.7 },
  { p: [3.6, -3, 1.5], r: 0.45, s: 0.4 },
  { p: [-0.4, -2.6, 0.5], r: 0.2, s: 0.9 },
  { p: [6.2, -0.6, -4], r: 0.6, s: 0.3 },
];

function Droplets() {
  const glass = useGlass("#d5f5ee", "#2dd4bf");
  const refs = useRef([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((m, i) => {
      const d = DROPLETS[i];
      m.position.y = d.p[1] + Math.sin(t * d.s + i) * 0.3;
      m.position.x = d.p[0] + Math.cos(t * d.s * 0.7 + i) * 0.15;
    });
  });
  return DROPLETS.map((d, i) => (
    <mesh key={i} ref={(m) => (refs.current[i] = m)} position={d.p} material={glass}>
      <sphereGeometry args={[d.r, 32, 32]} />
    </mesh>
  ));
}

function Parallax({ children }) {
  const ref = useRef();
  useFrame((state) => {
    const { x, y } = state.pointer;
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, x * 0.12, 0.04);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -y * 0.08, 0.04);
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene({ animate = true }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      frameloop={animate ? "always" : "demand"}
      aria-hidden="true"
    >
      <color attach="background" args={[SCENE_BG]} />
      <fog attach="fog" args={[SCENE_BG, 7, 17]} />
      <Environment />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 4]} intensity={1.4} />
      <pointLight position={[-3, -2, 4]} intensity={18} color="#5eead4" />

      <Parallax>
        <GlassHelix />
        <Droplets />
      </Parallax>
    </Canvas>
  );
}
