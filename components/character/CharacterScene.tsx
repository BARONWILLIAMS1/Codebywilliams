"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const smooth = (a:number,b:number,x:number) => { const t=THREE.MathUtils.clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };
const gauss = (x:number,y:number,cx:number,cy:number,sx:number,sy:number) => Math.exp(-(((x-cx)/sx)**2 + ((y-cy)/sy)**2));

/**
 * High-density parametric head surface. Facial planes are sculpted into the
 * same surface so the nose, brow, cheeks, muzzle and chin do not read as
 * separate primitive pieces.
 */
function createHead() {
  const g = new THREE.SphereGeometry(1, 192, 144);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i=0;i<p.count;i++) {
    const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
    const front=smooth(0.05,0.72,z);
    const jaw= smooth(-0.78,0.08,y);
    const width=0.735 + 0.105*jaw;
    const orbital = gauss(x,y,0.285,0.19,0.205,0.145)+gauss(x,y,-0.285,0.19,0.205,0.145);
    const brow = gauss(x,y,0.285,0.355,0.22,0.075)+gauss(x,y,-0.285,0.355,0.22,0.075);
    const cheek = gauss(x,y,0.47,-0.02,0.22,0.19)+gauss(x,y,-0.47,-0.02,0.22,0.19);
    const noseBridge=gauss(x,y,0,0.02,0.105,0.37);
    const noseTip=gauss(x,y,0,-0.205,0.145,0.115);
    const alar=gauss(x,y,0.12,-0.245,0.075,0.07)+gauss(x,y,-0.12,-0.245,0.075,0.07);
    const muzzle=gauss(x,y,0,-0.39,0.28,0.15);
    const chin=gauss(x,y,0,-0.68,0.23,0.13);
    const zOffset=front*(-0.045*orbital + 0.038*brow + 0.045*cheek + 0.19*noseBridge + 0.24*noseTip + 0.065*alar + 0.035*muzzle + 0.055*chin);
    p.setXYZ(i,x*width,y*1.08,z*0.72+zOffset);
  }
  g.computeVertexNormals();
  return g;
}

function createCurlGeometry() {
  const pts:THREE.Vector3[]=[];
  const turns=2.25, length=1;
  for(let i=0;i<=28;i++){
    const t=i/28, a=t*Math.PI*2*turns;
    const r=0.31*(1-0.28*t);
    pts.push(new THREE.Vector3(Math.cos(a)*r,t*length,Math.sin(a)*r));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),72,0.075,6,false);
}

function HairCap() {
  const mesh=useRef<THREE.InstancedMesh>(null);
  const {geometry,matrices}=useMemo(()=>{
    const dummy=new THREE.Object3D(), mats:THREE.Matrix4[]=[];
    const count=720;
    for(let i=0;i<count;i++){
      // Fibonacci distribution over the upper scalp and temples.
      const v=(i+0.5)/count;
      const y=0.08+0.92*v;
      const ring=Math.sqrt(1-y*y);
      const theta=i*2.399963229728653;
      const nx=Math.cos(theta)*ring, nz=Math.sin(theta)*ring;
      const pos=new THREE.Vector3(nx*0.755,0.28+y*0.79,nz*0.665-0.015);
      const normal=new THREE.Vector3(nx/0.755,y/0.79,nz/0.665).normalize();
      dummy.position.copy(pos);
      dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),normal);
      dummy.rotateY(theta*0.17);
      const size=0.026+(i%9)*0.0015;
      dummy.scale.set(size,size*(0.85+(i%4)*0.07),size);
      dummy.updateMatrix(); mats.push(dummy.matrix.clone());
    }
    return {geometry:createCurlGeometry(),matrices:mats};
  },[]);
  useEffect(()=>{if(!mesh.current)return;matrices.forEach((m,i)=>mesh.current!.setMatrixAt(i,m));mesh.current.instanceMatrix.needsUpdate=true;},[matrices]);
  return <group>
    <mesh position={[0,0.29,-0.025]} scale={[0.755,0.79,0.665]} rotation={[0,0,0]}>
      <sphereGeometry args={[1,96,64,0,Math.PI*2,0,Math.PI*0.61]}/>
      <meshPhysicalMaterial color="#100e0e" roughness={0.9}/>
    </mesh>
    <instancedMesh ref={mesh} args={[geometry,undefined,matrices.length]} castShadow receiveShadow>
      <meshStandardMaterial color="#171313" roughness={0.86}/>
    </instancedMesh>
  </group>;
}

function Eye({side}:{side:-1|1}) {
  const group=useRef<THREE.Group>(null);
  useFrame((state)=>{if(!group.current)return;const cycle=state.clock.elapsedTime%5.1;const blink=cycle>4.78?Math.sin(((cycle-4.78)/0.32)*Math.PI):0;group.current.scale.y=1-0.86*Math.max(0,blink);});
  const sclera=useMemo(()=>new THREE.MeshPhysicalMaterial({color:"#d9d0c5",roughness:0.28,clearcoat:0.7}),[]);
  const iris=useMemo(()=>new THREE.MeshPhysicalMaterial({color:"#3b2117",roughness:0.22,clearcoat:1}),[]);
  const pupil=useMemo(()=>new THREE.MeshBasicMaterial({color:"#090605"}),[]);
  const skin=useMemo(()=>new THREE.MeshStandardMaterial({color:"#8a4d38",roughness:0.72}),[]);
  const upper=useMemo(()=>new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.145,0,0.025),new THREE.Vector3(-0.09,0.075,0.055),new THREE.Vector3(0,0.09,0.065),new THREE.Vector3(0.09,0.065,0.05),new THREE.Vector3(0.145,0,0.02)
  ]),[]);
  const lower=useMemo(()=>new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.14,0,0.02),new THREE.Vector3(-0.075,-0.052,0.045),new THREE.Vector3(0.025,-0.06,0.05),new THREE.Vector3(0.14,0,0.02)
  ]),[]);
  return <group ref={group} position={[side*0.285,0.185,0.695]} scale={[side,1,1]}>
    <mesh scale={[0.145,0.078,0.058]} material={sclera}><sphereGeometry args={[1,48,32]}/></mesh>
    <mesh position={[0.012,-0.002,0.052]} scale={[0.048,0.054,0.014]} material={iris}><sphereGeometry args={[1,40,28]}/></mesh>
    <mesh position={[0.014,-0.002,0.064]} scale={[0.023,0.033,0.008]} material={pupil}><sphereGeometry args={[1,32,20]}/></mesh>
    <mesh position={[-0.002,0.021,0.072]} scale={[0.009,0.009,0.004]}><sphereGeometry args={[1,16,12]}/><meshBasicMaterial color="#fff8ef"/></mesh>
    <mesh><tubeGeometry args={[upper,36,0.014,8,false]}/><meshStandardMaterial color="#6e3c2e" roughness={0.75}/></mesh>
    <mesh><tubeGeometry args={[lower,32,0.009,8,false]}/><meshStandardMaterial color="#9b624b" roughness={0.8}/></mesh>
    <mesh position={[0,0.112,-0.01]} rotation={[0,0,-side*0.035]} scale={[0.16,0.032,0.035]} material={skin}><sphereGeometry args={[1,32,20]}/></mesh>
  </group>;
}

function Brow({side}:{side:-1|1}) {
  const points=useMemo(()=>new THREE.CatmullRomCurve3([
    new THREE.Vector3(side*0.14,0.345,0.685),
    new THREE.Vector3(side*0.22,0.385,0.69),
    new THREE.Vector3(side*0.32,0.39,0.675),
    new THREE.Vector3(side*0.42,0.35,0.64)
  ]),[side]);
  return <mesh><tubeGeometry args={[points,32,0.022,8,false]}/><meshStandardMaterial color="#211513" roughness={0.92}/></mesh>;
}

function Ear({side}:{side:-1|1}) {
  const skin=useMemo(()=>new THREE.MeshPhysicalMaterial({color:"#8a4d38",roughness:0.72}),[]);
  const shadow=useMemo(()=>new THREE.MeshStandardMaterial({color:"#603528",roughness:0.85}),[]);
  return <group position={[side*0.735,-0.015,-0.005]} rotation={[0,side*0.12,side*-0.08]} scale={[side,1,1]}>
    <mesh scale={[0.145,0.225,0.095]} material={skin}><sphereGeometry args={[1,48,36]}/></mesh>
    <mesh position={[0.018,0.005,0.077]} scale={[0.078,0.145,0.018]} material={shadow}><sphereGeometry args={[1,36,28]}/></mesh>
    <mesh position={[0.018,-0.09,0.085]} scale={[0.065,0.075,0.025]} material={skin}><sphereGeometry args={[1,32,24]}/></mesh>
    <mesh position={[-0.035,0.09,0.07]} scale={[0.035,0.105,0.025]} material={skin}><sphereGeometry args={[1,28,20]}/></mesh>
  </group>;
}

function Mouth() {
  const upper=useMemo(()=>{
    const s=new THREE.Shape();s.moveTo(-0.16,0.005);s.bezierCurveTo(-0.11,0.052,-0.065,0.055,0,0.027);s.bezierCurveTo(0.065,0.055,0.11,0.052,0.16,0.005);s.bezierCurveTo(0.11,-0.025,0.045,-0.04,0,-0.025);s.bezierCurveTo(-0.045,-0.04,-0.11,-0.025,-0.16,0.005);
    return new THREE.ShapeGeometry(s,24);
  },[]);
  const lower=useMemo(()=>{
    const s=new THREE.Shape();s.moveTo(-0.145,0);s.bezierCurveTo(-0.08,-0.065,0.08,-0.065,0.145,0);s.bezierCurveTo(0.08,-0.085,-0.08,-0.085,-0.145,0);
    return new THREE.ShapeGeometry(s,24);
  },[]);
  const lip=useMemo(()=>new THREE.MeshPhysicalMaterial({color:"#713d34",roughness:0.48,clearcoat:0.16,side:THREE.DoubleSide}),[]);
  return <group position={[0,-0.465,0.735]}>
    <mesh geometry={upper} material={lip} position={[0,0,0.01]}/>
    <mesh geometry={lower} material={lip} position={[0,-0.045,0.012]}/>
    <mesh position={[0,-0.025,0.008]} scale={[0.11,0.008,0.006]}><planeGeometry args={[1,1]}/><meshBasicMaterial color="#2a1715"/></mesh>
  </group>;
}

function CharacterModel() {
  const root=useRef<THREE.Group>(null);
  const head=useMemo(createHead,[]);
  const skin=useMemo(()=>new THREE.MeshPhysicalMaterial({color:"#8a4d38",roughness:0.68,metalness:0,clearcoat:0.06,clearcoatRoughness:0.8}),[]);
  useFrame((state,delta)=>{
    if(!root.current)return;
    const targetY=state.pointer.x*0.24;
    const targetX=-state.pointer.y*0.075;
    root.current.rotation.y=THREE.MathUtils.damp(root.current.rotation.y,targetY,3.2,delta);
    root.current.rotation.x=THREE.MathUtils.damp(root.current.rotation.x,targetX,3.2,delta);
    root.current.position.y=-0.035+Math.sin(state.clock.elapsedTime*0.72)*0.012;
  });
  return <group ref={root} position={[0,-0.035,0]}>
    <mesh geometry={head} material={skin} castShadow receiveShadow/>
    <HairCap/>
    <Eye side={-1}/><Eye side={1}/>
    <Brow side={-1}/><Brow side={1}/>
    <Ear side={-1}/><Ear side={1}/>
    <Mouth/>
  </group>;
}

function Studio() {
  return <>
    <color attach="background" args={["#070b12"]}/>
    <ambientLight intensity={1.05}/>
    <hemisphereLight args={["#dceaff","#321b18",0.75]}/>
    <directionalLight position={[2.5,4.5,5]} intensity={2.35} color="#fff0e3"/>
    <pointLight position={[-3,0.8,2.5]} intensity={18} color="#168cff"/>
    <pointLight position={[2.2,2.5,-2.5]} intensity={13} color="#76bfff"/>
    <CharacterModel/>
  </>;
}

export default function CharacterScene() {
  return <Canvas camera={{position:[0,0.03,3.25],fov:35}} dpr={[1,1.6]} gl={{alpha:true,antialias:true,powerPreference:"high-performance"}} onCreated={({gl})=>{gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.15;}}>
    <Studio/>
  </Canvas>;
}
