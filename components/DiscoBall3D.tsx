"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const RANGS = 22;

function Boule({ calme }: { calme: boolean }) {
  const groupe = useRef<THREE.Group>(null);
  const facettes = useRef<THREE.InstancedMesh>(null);

  // Position de chaque petit miroir sur la sphère
  const matrices = useMemo(() => {
    const liste: THREE.Matrix4[] = [];
    const o = new THREE.Object3D();
    for (let i = 1; i < RANGS; i++) {
      const phi = (i / RANGS) * Math.PI;
      const n = Math.max(6, Math.round(RANGS * 2 * Math.sin(phi)));
      for (let j = 0; j < n; j++) {
        const theta = (j / n) * Math.PI * 2;
        o.position.setFromSphericalCoords(1, phi, theta);
        o.lookAt(0, 0, 0);
        o.updateMatrix();
        liste.push(o.matrix.clone());
      }
    }
    return liste;
  }, []);

  const argent = useMemo(() => new THREE.Color("#c9ccd3"), []);
  const blanc = useMemo(() => new THREE.Color("#ffffff"), []);
  const or = useMemo(() => new THREE.Color("#f5d97a"), []);

  useFrame((state, delta) => {
    const g = groupe.current, f = facettes.current;
    if (!g || !f) return;
    if (!f.userData.pret) {
      matrices.forEach((m, i) => { f.setMatrixAt(i, m); f.setColorAt(i, argent); });
      f.instanceMatrix.needsUpdate = true;
      f.userData.pret = true;
    }
    if (calme) return;
    g.rotation.y += delta * 0.35;
    // Suit doucement la souris
    g.rotation.x += (state.pointer.y * 0.4 - g.rotation.x) * 0.05;
    g.position.x += (state.pointer.x * 0.25 - g.position.x) * 0.05;
    // Scintillement : quelques facettes s'allument au hasard
    for (let k = 0; k < 6; k++) {
      const i = Math.floor(Math.random() * matrices.length);
      f.setColorAt(i, Math.random() < 0.3 ? or : Math.random() < 0.5 ? blanc : argent);
    }
    if (f.instanceColor) f.instanceColor.needsUpdate = true;
  });

  const taille = (Math.PI * 2) / (RANGS * 2) * 0.92;

  return (
    <group ref={groupe}>
      <mesh>
        <sphereGeometry args={[0.97, 32, 32]} />
        <meshStandardMaterial color="#1a1a1f" />
      </mesh>
      <instancedMesh ref={facettes} args={[undefined, undefined, matrices.length]}>
        <boxGeometry args={[taille, taille, 0.02]} />
        <meshStandardMaterial metalness={0.85} roughness={0.18} />
      </instancedMesh>
    </group>
  );
}

export default function DiscoBall3D() {
  const calme = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 2, 3]} intensity={40} color="#ff2a1f" />
      <pointLight position={[-3, 1, 2]} intensity={30} color="#d4af37" />
      <pointLight position={[0, -2, 3]} intensity={20} color="#ffffff" />
      <directionalLight position={[0, 3, 5]} intensity={1.5} />
      <Boule calme={calme} />
    </Canvas>
  );
}
