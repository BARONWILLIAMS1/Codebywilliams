"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function makeHeadGeometry() {
  const geometry = new THREE.SphereGeometry(1, 112, 80);
  const position = geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    let z = position.getZ(i);
    const front = Math.max(0, z);
    const jaw = THREE.MathUtils.smoothstep(y, -0.75, 0.25);
    const width = 0.79 + jaw * 0.21;
    const cheek = Math.exp(-(((Math.abs(x) - 0.48) / 0.2) ** 2 + ((y + 0.05) / 0.24) ** 2));
    const muzzle = Math.exp(-((x / 0.34) ** 2 + ((y + 0.38) / 0.2) ** 2));
    const bridge = Math.exp(-((x / 0.105) ** 2 + ((y - 0.02) / 0.42) ** 2));
    z += front * (cheek * 0.035 + muzzle * 0.025 + bridge * 0.105);
    position.setXYZ(i, x * width, y * 1.12, z * 0.83);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function makeNoseGeometry() {
  const vertices: number[] = [];
  const indices: number[] = [];
  const rings = 28;
  const segments = 40;
  for (let j = 0; j <= rings; j++) {
    const t = j / rings;
    const y = 0.24 - t * 0.54;
    const width = 0.055 + Math.sin(Math.PI * t) * 0.105 + Math.exp(-(((t - 0.88) / 0.16) ** 2)) * 0.045;
    const depth = 0.035 + Math.sin(Math.PI * t) * 0.105;
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      vertices.push(Math.cos(a) * width, y, 0.815 + Math.sin(a) * depth + Math.sin(Math.PI * t) * 0.055);
    }
  }
  for (let j = 0; j < rings; j++) for (let i = 0; i < segments; i++) {
    const a = j * (segments + 1) + i;
    const b = a + segments + 1;
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function CurveLine({ points, radius, material }: { points: THREE.Vector3[]; radius: number; material: THREE.Material }) {
  const geometry = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 32, radius, 8, false), [points, radius]);
  return <mesh geometry={geometry} material={material} />;
}

function Eye({ x }: { x: number }) {
  const white = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#eee9df", roughness: 0.24, clearcoat: 0.65 }), []);
  const iris = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#382016", roughness: 0.2, clearcoat: 1 }), []);
  const pupil = useMemo(() => new THREE.MeshBasicMaterial({ color: "#090706" }), []);
  const lid = useMemo(() => new THREE.MeshStandardMaterial({ color: "#713f30", roughness: 0.68 }), []);
  return <group position={[x, 0.19, 0.805]} scale={[x < 0 ? 1 : -1, 1, 1]}>
    <mesh scale={[0.175, 0.102, 0.075]} material={white}><sphereGeometry args={[1, 40, 28]} /></mesh>
    <mesh position={[0, 0, 0.064]} scale={[0.058, 0.066, 0.018]} material={iris}><sphereGeometry args={[1, 32, 24]} /></mesh>
    <mesh position={[0, 0, 0.079]} scale={[0.027, 0.038, 0.01]} material={pupil}><sphereGeometry args={[1, 24, 16]} /></mesh>
    <mesh position={[-0.018, 0.027, 0.09]} scale={[0.014, 0.014, 0.006]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color="white" /></mesh>
    <CurveLine radius={0.018} material={lid} points={[new THREE.Vector3(-0.18, 0.015, 0.025), new THREE.Vector3(-0.1, 0.105, 0.04), new THREE.Vector3(0, 0.12, 0.045), new THREE.Vector3(0.11, 0.085, 0.04), new THREE.Vector3(0.18, 0.005, 0.025)]} />
    <CurveLine radius={0.012} material={lid} points={[new THREE.Vector3(-0.17, -0.01, 0.025), new THREE.Vector3(-0.08, -0.075, 0.035), new THREE.Vector3(0.04, -0.085, 0.035), new THREE.Vector3(0.17, -0.005, 0.025)]} />
    <mesh position={[0, 0.155, -0.005]} rotation={[0, 0, x < 0 ? 0.08 : -0.08]} scale={[0.19, 0.045, 0.055]} material={lid}><sphereGeometry args={[1, 32, 20]} /></mesh>
  </group>;
}

function Hair() {
  const curls = useMemo(() => {
    const count = 1150;
    const dummy = new THREE.Object3D();
    const matrices: THREE.Matrix4[] = [];
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      const phi = Math.acos(1 - 2 * u) * 0.72;
      const theta = i * 2.399963229728653;
      const x = Math.sin(phi) * Math.cos(theta) * 0.735;
      const z = Math.sin(phi) * Math.sin(theta) * 0.68;
      const y = Math.cos(phi) * 0.78 + 0.28;
      if (y < 0.02) continue;
      dummy.position.set(x, y, z);
      dummy.rotation.set(Math.sin(theta) * 0.35, theta, Math.cos(theta) * 0.35);
      const s = 0.018 + (i % 7) * 0.0014;
      dummy.scale.set(s, s * 0.85, s);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
    }
    return matrices;
  }, []);
  const ref = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    if (!ref.current) return;
    curls.forEach((m, i) => ref.current!.setMatrixAt(i, m));
    ref.current.instanceMatrix.needsUpdate = true;
  }, [curls]);
  return <group>
    <mesh position={[0, 0.28, -0.015]} scale={[0.76, 0.79, 0.69]}>
      <sphereGeometry args={[1, 64, 48, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
      <meshPhysicalMaterial color="#100d0d" roughness={0.76} />
    </mesh>
    <instancedMesh ref={ref} args={[undefined, undefined, curls.length]} castShadow receiveShadow>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color="#171313" roughness={0.84} />
    </instancedMesh>
  </group>;
}

function CharacterModel() {
  const root = useRef<THREE.Group>(null);
  const skin = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#8d513b", roughness: 0.64, metalness: 0, clearcoat: 0.08, clearcoatRoughness: 0.72 }), []);
  const darkSkin = useMemo(() => new THREE.MeshStandardMaterial({ color: "#633629", roughness: 0.72 }), []);
  const lips = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#63352e", roughness: 0.46, clearcoat: 0.12 }), []);
  const headGeometry = useMemo(makeHeadGeometry, []);
  const noseGeometry = useMemo(makeNoseGeometry, []);
  useFrame((state, delta) => {
    if (!root.current) return;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, state.pointer.x * 0.22, 3, delta);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -state.pointer.y * 0.09, 3, delta);
    root.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.012;
  });
  return <group ref={root} position={[0, -0.03, 0]}>
    <mesh geometry={headGeometry} material={skin} castShadow receiveShadow />
    <Hair />
    <Eye x={-0.29} /><Eye x={0.29} />
    <mesh geometry={noseGeometry} material={skin} castShadow />
    <mesh position={[-0.095, -0.245, 0.855]} scale={[0.045, 0.022, 0.035]} material={darkSkin}><sphereGeometry args={[1, 24, 16]} /></mesh>
    <mesh position={[0.095, -0.245, 0.855]} scale={[0.045, 0.022, 0.035]} material={darkSkin}><sphereGeometry args={[1, 24, 16]} /></mesh>
    <mesh position={[0, -0.47, 0.815]} scale={[0.17, 0.035, 0.045]} material={lips}><sphereGeometry args={[1, 40, 24]} /></mesh>
    <mesh position={[0, -0.515, 0.81]} scale={[0.145, 0.026, 0.04]} material={lips}><sphereGeometry args={[1, 40, 24]} /></mesh>
    {[-1, 1].map((side) => <group key={side} position={[side * 0.72, -0.01, -0.015]} rotation={[0, side * 0.12, side * -0.08]}>
      <mesh scale={[0.17, 0.25, 0.105]} material={skin}><sphereGeometry args={[1, 40, 28]} /></mesh>
      <mesh position={[0, 0, 0.085]} scale={[0.085, 0.15, 0.025]} material={darkSkin}><sphereGeometry args={[1, 32, 24]} /></mesh>
    </group>)}
    <mesh position={[0, -0.67, 0.25]} scale={[0.21, 0.07, 0.11]} material={skin}><sphereGeometry args={[1, 32, 20]} /></mesh>
  </group>;
}

function Scene() {
  return <>
    <color attach="background" args={["#070b12"]} />
    <ambientLight intensity={1.15} />
    <directionalLight position={[3, 5, 5]} intensity={2.7} color="#fff0e3" castShadow />
    <pointLight position={[-3, 1, 3]} intensity={24} color="#167dff" />
    <pointLight position={[2, 2, -3]} intensity={18} color="#7abfff" />
    <CharacterModel />
  </>;
}

export default function CharacterScene() {
  return <Canvas camera={{ position: [0, 0.05, 3.25], fov: 36 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}>
    <Scene />
  </Canvas>;
}
