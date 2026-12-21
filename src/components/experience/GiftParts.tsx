"use client";

import { forwardRef } from "react";
import { Shape, type Group } from "three";
import type { ThreeElements } from "@react-three/fiber";

type PartProps = ThreeElements["group"];

export const BoxBase = forwardRef<Group, PartProps>(function BoxBase(props, ref) {
  return <group ref={ref} {...props}>
    <mesh castShadow receiveShadow position={[0, 0.34, 0]}>
      <boxGeometry args={[1.75, 0.95, 1.55]} /><meshStandardMaterial color="#9d2433" roughness={0.32} metalness={0.04} />
    </mesh>
    <mesh position={[0, 0.35, 0.786]}><boxGeometry args={[1.78, 0.98, 0.025]} /><meshStandardMaterial color="#ad3540" roughness={0.5} /></mesh>
  </group>;
});

export const BoxLid = forwardRef<Group, PartProps>(function BoxLid(props, ref) {
  return <group ref={ref} {...props}>
    <mesh castShadow receiveShadow position={[0, 0.96, 0]}><boxGeometry args={[1.88, 0.24, 1.68]} /><meshStandardMaterial color="#b72b3a" roughness={0.28} metalness={0.05} /></mesh>
    <mesh position={[0, 1.09, 0]}><boxGeometry args={[1.9, 0.035, 1.7]} /><meshStandardMaterial color="#d65a59" roughness={0.3} /></mesh>
  </group>;
});

export const GiftRibbon = forwardRef<Group, PartProps>(function GiftRibbon(props, ref) {
  return <group ref={ref} {...props}>
    <mesh position={[0, 0.82, 0]} castShadow><boxGeometry args={[0.24, 1.65, 1.72]} /><meshStandardMaterial color="#dfc17e" metalness={0.55} roughness={0.27} /></mesh>
    <mesh position={[0, 0.45, 0]} castShadow><boxGeometry args={[1.8, 0.19, 0.24]} /><meshStandardMaterial color="#dfc17e" metalness={0.55} roughness={0.27} /></mesh>
    <Bow />
  </group>;
});

function Bow() {
  return <group position={[0, 1.27, 0]} rotation={[0, 0, -0.08]}>
    <mesh rotation={[0.2, 0, 0.56]} position={[-0.23, 0.04, 0]} castShadow><torusGeometry args={[0.24, 0.075, 10, 28, Math.PI * 1.7]} /><meshStandardMaterial color="#e8ce91" metalness={0.52} roughness={0.25} /></mesh>
    <mesh rotation={[-0.1, 0, -0.6]} position={[0.23, 0.04, 0]} castShadow><torusGeometry args={[0.24, 0.075, 10, 28, Math.PI * 1.7]} /><meshStandardMaterial color="#e8ce91" metalness={0.52} roughness={0.25} /></mesh>
    <mesh castShadow><sphereGeometry args={[0.11, 20, 16]} /><meshStandardMaterial color="#f2dca7" metalness={0.5} roughness={0.24} /></mesh>
    <mesh position={[-0.14, -0.29, 0]} rotation={[0, 0, -0.12]} castShadow><coneGeometry args={[0.12, 0.43, 4]} /><meshStandardMaterial color="#d4b56d" metalness={0.35} roughness={0.34} /></mesh>
    <mesh position={[0.14, -0.29, 0]} rotation={[0, 0, 0.12]} castShadow><coneGeometry args={[0.12, 0.43, 4]} /><meshStandardMaterial color="#d4b56d" metalness={0.35} roughness={0.34} /></mesh>
  </group>;
}

export const Envelope = forwardRef<Group, PartProps>(function Envelope(props, ref) {
  return <group ref={ref} {...props}>
    <mesh castShadow><boxGeometry args={[1.18, 0.08, 0.82]} /><meshStandardMaterial color="#f2e5ca" roughness={0.6} /></mesh>
    <mesh position={[0, 0.047, 0]}><boxGeometry args={[1.12, 0.014, 0.76]} /><meshStandardMaterial color="#fff8e9" roughness={0.7} /></mesh>
    <mesh position={[0, 0.071, -0.05]}><circleGeometry args={[0.07, 24]} /><meshStandardMaterial color="#a9343b" roughness={0.4} /></mesh>
  </group>;
});

function envelopeFlapShape() {
  const shape = new Shape();
  shape.moveTo(-0.56, 0.35); shape.lineTo(0, -0.04); shape.lineTo(0.56, 0.35); shape.lineTo(-0.56, 0.35);
  return shape;
}

export const EnvelopeFlap = forwardRef<Group, PartProps>(function EnvelopeFlap(props, ref) {
  return <group ref={ref} {...props}><mesh position={[0, 0, 0.005]}><shapeGeometry args={[envelopeFlapShape()]} /><meshStandardMaterial color="#e7d7b8" side={2} roughness={0.65} /></mesh></group>;
});

export const Letter = forwardRef<Group, PartProps>(function Letter(props, ref) {
  return <group ref={ref} {...props}>
    <mesh castShadow><boxGeometry args={[1.02, 0.035, 0.64]} /><meshStandardMaterial color="#fffaf0" roughness={0.82} /></mesh>
    <mesh position={[0, 0.021, 0.12]}><boxGeometry args={[0.63, 0.006, 0.018]} /><meshStandardMaterial color="#bba77e" /></mesh>
    <mesh position={[0, 0.021, 0.04]}><boxGeometry args={[0.77, 0.006, 0.014]} /><meshStandardMaterial color="#c8b997" /></mesh>
    <mesh position={[0, 0.021, -0.05]}><boxGeometry args={[0.71, 0.006, 0.014]} /><meshStandardMaterial color="#c8b997" /></mesh>
  </group>;
});
