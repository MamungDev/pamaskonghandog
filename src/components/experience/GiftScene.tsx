"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, Sparkles, Stars } from "@react-three/drei";
import { gsap } from "gsap";
import type { Group } from "three";
import type { ExperiencePhase } from "./useExperienceState";
import { BoxBase, BoxLid, Envelope, EnvelopeFlap, GiftRibbon, Letter } from "./GiftParts";

function FirTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, 0.48, 0]} castShadow><cylinderGeometry args={[0.045, 0.07, 0.95, 9]} /><meshStandardMaterial color="#553d2d" /></mesh>
    {[0.45, 0.72, 0.99, 1.24].map((y, i) => <mesh key={y} position={[0, y, 0]} castShadow><coneGeometry args={[0.38 - i * 0.055, 0.53, 9]} /><meshStandardMaterial color={i % 2 ? "#21473b" : "#285340"} roughness={0.82} /></mesh>)}
    <mesh position={[0, 1.55, 0]}><octahedronGeometry args={[0.13]} /><meshStandardMaterial color="#e8cb86" emissive="#9c6d26" emissiveIntensity={0.5} metalness={0.6} /></mesh>
    <mesh position={[0.19, 0.76, 0.2]}><sphereGeometry args={[0.055, 12, 12]} /><meshStandardMaterial color="#a8343d" metalness={0.2} roughness={0.25} /></mesh>
  </group>;
}

function WinterStage() {
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} receiveShadow><circleGeometry args={[10, 72]} /><meshStandardMaterial color="#163a32" roughness={0.9} /></mesh>
    <FirTree position={[-2.15, 0, -0.3]} scale={0.92} /><FirTree position={[2.05, 0, -0.62]} scale={1.12} />
    <mesh position={[-2.1, 0.24, 0.1]} castShadow><sphereGeometry args={[0.12, 20, 16]} /><meshStandardMaterial color="#a9343b" metalness={0.45} roughness={0.25} /></mesh>
    <mesh position={[2.1, 0.28, 0]} castShadow><sphereGeometry args={[0.1, 20, 16]} /><meshStandardMaterial color="#e4c780" metalness={0.65} roughness={0.22} /></mesh>
  </>;
}

function CameraController({ phase }: { phase: ExperiencePhase }) {
  const { camera } = useThree();
  useLayoutEffect(() => {
    if (phase === "envelope") gsap.to(camera.position, { x: 0, y: 3.1, z: 6.1, duration: 1.25, ease: "power2.inOut" });
    if (phase === "letter") gsap.to(camera.position, { x: 0, y: 3.8, z: 5.3, duration: 1.1, ease: "power2.inOut" });
  }, [camera, phase]);
  return null;
}

function GoldenBurst({ phase }: { phase: ExperiencePhase }) {
  const group = useRef<Group>(null);
  const points = useMemo(() => Array.from({ length: 34 }, (_, index) => {
    const angle = index * 2.39996;
    const radius = 0.35 + (index % 5) * 0.1;
    return { start: [Math.cos(angle) * 0.12, 1.28 + (index % 3) * 0.08, Math.sin(angle) * 0.12] as [number, number, number], end: [Math.cos(angle) * radius, 1 + (index % 7) * 0.17, Math.sin(angle) * radius] as [number, number, number] };
  }), []);
  useLayoutEffect(() => {
    if (!group.current || phase !== "opening") return;
    const children = group.current.children;
    children.forEach((particle, index) => {
      gsap.set(particle.position, { x: points[index].start[0], y: points[index].start[1], z: points[index].start[2] });
      gsap.fromTo(particle.scale, { x: 0, y: 0, z: 0 }, { x: 1, y: 1, z: 1, duration: 0.18, delay: index * 0.008, ease: "back.out(2)" });
      gsap.to(particle.position, { x: points[index].end[0], y: points[index].end[1], z: points[index].end[2], duration: 1.2 + (index % 4) * 0.12, delay: index * 0.008, ease: "power2.out" });
      gsap.to(particle.scale, { x: 0, y: 0, z: 0, duration: 0.4, delay: 1.1 + (index % 4) * 0.12, ease: "power2.in" });
    });
  }, [phase, points]);
  return <group ref={group} visible={phase === "opening"}>
    {points.map((_, index) => <mesh key={index} position={[0, 1.3, 0]} scale={0}>
      <sphereGeometry args={[index % 4 === 0 ? 0.035 : 0.021, 8, 8]} />
      <meshBasicMaterial color={index % 4 === 0 ? "#fff0b5" : "#e7c98b"} />
    </mesh>)}
  </group>;
}

function SceneContents({ phase, onEnvelopeReady, recipientName }: { phase: ExperiencePhase; onEnvelopeReady: () => void; recipientName: string }) {
  const base = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const ribbon = useRef<Group>(null);
  const envelope = useRef<Group>(null);
  const flap = useRef<Group>(null);
  const letter = useRef<Group>(null);

  useLayoutEffect(() => {
    if (!base.current || !lid.current || !ribbon.current || !envelope.current) return;
    if (phase === "sealed") {
      gsap.set(base.current.position, { y: 0 }); gsap.set(lid.current.rotation, { x: 0 });
      gsap.set(ribbon.current.scale, { x: 1, y: 1, z: 1 }); gsap.set(ribbon.current.rotation, { y: 0, x: 0 });
      gsap.set(envelope.current.position, { x: 0, y: 0.55, z: -0.1 }); gsap.set(envelope.current.scale, { x: 0.62, y: 0.62, z: 0.62 });
      if (flap.current) gsap.set(flap.current.rotation, { x: 0 });
      if (letter.current) gsap.set(letter.current.position, { y: 0.12, z: 0 });
    }
  }, [phase]);

  useLayoutEffect(() => {
    if (phase !== "opening" || !lid.current || !ribbon.current || !envelope.current) return;
    const timeline = gsap.timeline({ onComplete: onEnvelopeReady });
    timeline.to(ribbon.current.rotation, { y: 0.36, x: 0.28, duration: 0.42, ease: "power2.in" }, 0)
      .to(ribbon.current.scale, { x: 1.18, y: 0.12, z: 1.13, duration: 0.48, ease: "power2.in" }, 0.14)
      .to(ribbon.current.position, { y: 0.08, duration: 0.48, ease: "power2.in" }, 0.14)
      .to(lid.current.rotation, { x: -1.62, duration: 1.05, ease: "power3.inOut" }, 0.47)
      .to(lid.current.position, { y: 0.42, z: -0.12, duration: 1.05, ease: "power3.inOut" }, 0.47)
      .to(base.current?.position ?? {}, { y: 0.12, duration: 0.55, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.18)
      .to(envelope.current.position, { y: 1.75, z: 0.35, duration: 1.12, ease: "back.out(1.5)" }, 1.08)
      .to(envelope.current.scale, { x: 1, y: 1, z: 1, duration: 0.9, ease: "power2.out" }, 1.1)
      .to(envelope.current.rotation, { y: 0.18, x: -0.08, duration: 0.8, ease: "power2.out" }, 1.14);
    return () => { timeline.kill(); };
  }, [phase, onEnvelopeReady]);

  useLayoutEffect(() => {
    if (phase !== "letter" || !flap.current || !letter.current) return;
    gsap.timeline().to(flap.current.rotation, { x: Math.PI * 0.88, duration: 0.55, ease: "power2.inOut" })
      .to(letter.current.position, { y: 0.78, z: 0.48, duration: 1.05, ease: "back.out(1.35)" }, 0.42)
      .to(letter.current.rotation, { x: -0.38, duration: 0.7, ease: "power2.out" }, 0.42);
  }, [phase]);

  return <>
    <CameraController phase={phase} />
    <ambientLight intensity={0.7} color="#d9e7dd" />
    <hemisphereLight args={["#d7e5ef", "#314135", 1.05]} />
    <spotLight castShadow position={[3.2, 6, 4]} intensity={105} angle={0.46} penumbra={0.85} shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <pointLight position={[-3, 2.2, -2]} color="#d7ad5c" intensity={34} distance={8} />
    <Environment resolution={128} environmentIntensity={0.65}>
      <Lightformer form="rect" color="#fff3d3" intensity={3.5} position={[-3.5, 4.5, 4]} scale={[3.5, 2.5, 1]} />
      <Lightformer form="rect" color="#fffaf0" intensity={2} position={[4, 2.5, 0]} scale={[1.1, 3, 1]} />
      <Lightformer form="rect" color="#e8c983" intensity={1.8} position={[0, 5, -3]} scale={[3.5, 1.3, 1]} />
    </Environment>
    <WinterStage />
    <group ref={base}>
      <BoxBase />
      <BoxLid ref={lid} position={[0, 0, -0.78]} />
      <GiftRibbon ref={ribbon} />
    </group>
    <group ref={envelope} position={[0, 0.55, -0.1]} scale={0.62} visible={phase !== "sealed" && phase !== "opening"}>
      <Envelope />
      <Html position={[0, 0.09, 0.14]} rotation={[-Math.PI / 2, 0, 0]} center transform distanceFactor={5} style={{ pointerEvents: "none", whiteSpace: "nowrap" }}>
        <span style={{ color: "#a9343d", fontFamily: "Georgia, serif", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase" }}>For {recipientName}</span>
      </Html>
      <EnvelopeFlap ref={flap} position={[0, 0.095, 0.38]} />
      <Letter ref={letter} position={[0, 0.12, 0]} visible={phase === "letter"} />
    </group>
    <GoldenBurst phase={phase} />
    <Float speed={1.05} rotationIntensity={0.16} floatIntensity={0.2}>
      <Sparkles count={86} scale={[7, 4.7, 5]} size={2.1} speed={0.28} color="#e7c98b" opacity={0.7} />
    </Float>
    <Stars radius={36} depth={18} count={330} factor={1.7} saturation={0.12} fade speed={0.3} />
  </>;
}

export function GiftScene({ phase, onEnvelopeReady, recipientName }: { phase: ExperiencePhase; onEnvelopeReady: () => void; recipientName: string }) {
  return <Canvas className="scene-canvas" shadows dpr={[1, 1.6]} camera={{ position: [0, 3.4, 7.5], fov: 38 }} gl={{ antialias: true, alpha: true }}>
    <SceneContents phase={phase} onEnvelopeReady={onEnvelopeReady} recipientName={recipientName} />
  </Canvas>;
}
