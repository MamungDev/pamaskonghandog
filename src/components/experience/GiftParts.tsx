"use client";

import { forwardRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { Shape, type Group } from "three";
import type { ThreeElements } from "@react-three/fiber";

type PartProps = ThreeElements["group"];

export const BoxBase = forwardRef<Group, PartProps>(function BoxBase(props, ref) {
  return (
    <group ref={ref} {...props}>
      <RoundedBox
        args={[1.72, 1.02, 1.5]}
        radius={0.055}
        smoothness={5}
        bevelSegments={3}
        position={[0, 0.36, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#9d2433"
          roughness={0.37}
          metalness={0.025}
          clearcoat={0.28}
          clearcoatRoughness={0.34}
          sheen={0.12}
          sheenColor="#dc8582"
          sheenRoughness={0.52}
        />
      </RoundedBox>
    </group>
  );
});

export const BoxLid = forwardRef<Group, PartProps>(function BoxLid(props, ref) {
  return (
    <group ref={ref} {...props}>
      <RoundedBox
        args={[1.84, 0.26, 1.64]}
        radius={0.055}
        smoothness={5}
        bevelSegments={3}
        position={[0, 0.98, 0.78]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#b72b3a"
          roughness={0.32}
          metalness={0.035}
          clearcoat={0.34}
          clearcoatRoughness={0.3}
          sheen={0.1}
          sheenColor="#e58e87"
          sheenRoughness={0.5}
        />
      </RoundedBox>
      <RoundedBox
        args={[1.77, 0.028, 1.57]}
        radius={0.018}
        smoothness={4}
        position={[0, 1.116, 0.78]}
        castShadow
      >
        <meshPhysicalMaterial color="#cf4d52" roughness={0.36} metalness={0.025} clearcoat={0.3} clearcoatRoughness={0.32} />
      </RoundedBox>
    </group>
  );
});

const ribbonSegments = [
  ["front-body-wrap", [0.24, 1, 0.04], [0, 0.36, 0.77]],
  ["back-body-wrap", [0.24, 1, 0.04], [0, 0.36, -0.77]],
  ["front-lid-wrap", [0.24, 0.26, 0.04], [0, 0.98, 0.84]],
  ["back-lid-wrap", [0.24, 0.26, 0.04], [0, 0.98, -0.84]],
  ["top-wrap", [0.24, 0.04, 1.58], [0, 1.12, 0]],
  ["front-body-band", [1.68, 0.18, 0.04], [0, 0.4, 0.77]],
  ["back-body-band", [1.68, 0.18, 0.04], [0, 0.4, -0.77]],
  ["left-body-band", [0.04, 0.18, 1.44], [-0.87, 0.4, 0]],
  ["right-body-band", [0.04, 0.18, 1.44], [0.87, 0.4, 0]],
  ["front-lid-band", [1.8, 0.16, 0.04], [0, 0.98, 0.84]],
  ["back-lid-band", [1.8, 0.16, 0.04], [0, 0.98, -0.84]],
  ["left-lid-band", [0.04, 0.16, 1.58], [-0.94, 0.98, 0]],
  ["right-lid-band", [0.04, 0.16, 1.58], [0.94, 0.98, 0]],
] as const;

function SatinMaterial() {
  return (
    <meshPhysicalMaterial
      color="#dfc17e"
      metalness={0.32}
      roughness={0.34}
      clearcoat={0.78}
      clearcoatRoughness={0.22}
      sheen={0.55}
      sheenColor="#fff0c5"
      sheenRoughness={0.35}
    />
  );
}

function SatinStrip({ size, position }: { size: [number, number, number]; position: [number, number, number] }) {
  return (
    <RoundedBox args={size} radius={0.012} smoothness={3} position={position} castShadow receiveShadow>
      <SatinMaterial />
    </RoundedBox>
  );
}

export const GiftRibbon = forwardRef<Group, PartProps>(function GiftRibbon(props, ref) {
  return (
    <group ref={ref} {...props}>
      {ribbonSegments.map(([key, size, position]) => (
        <SatinStrip key={key} size={[...size]} position={[...position]} />
      ))}
      <Bow />
    </group>
  );
});

function bowTailShape() {
  const shape = new Shape();
  shape.moveTo(-0.11, 0.16);
  shape.lineTo(0.11, 0.16);
  shape.lineTo(0.105, -0.3);
  shape.lineTo(0, -0.2);
  shape.lineTo(-0.105, -0.3);
  shape.closePath();
  return shape;
}

function Bow() {
  return (
    <group position={[0, 1.32, 0]} rotation={[0, 0, -0.08]}>
      <mesh rotation={[0.2, 0, 0.56]} position={[-0.23, 0.04, 0]} scale={[1, 1, 0.42]} castShadow>
        <torusGeometry args={[0.24, 0.075, 14, 42, Math.PI * 1.72]} />
        <meshPhysicalMaterial color="#e8ce91" metalness={0.3} roughness={0.33} clearcoat={0.82} clearcoatRoughness={0.2} sheen={0.62} sheenColor="#fff3d2" sheenRoughness={0.32} />
      </mesh>
      <mesh rotation={[-0.1, 0, -0.6]} position={[0.23, 0.04, 0]} scale={[1, 1, 0.42]} castShadow>
        <torusGeometry args={[0.24, 0.075, 14, 42, Math.PI * 1.72]} />
        <meshPhysicalMaterial color="#e8ce91" metalness={0.3} roughness={0.33} clearcoat={0.82} clearcoatRoughness={0.2} sheen={0.62} sheenColor="#fff3d2" sheenRoughness={0.32} />
      </mesh>
      <mesh position={[-0.13, -0.12, 0.04]} rotation={[0, 0, -0.16]} castShadow>
        <extrudeGeometry args={[bowTailShape(), { depth: 0.035, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.012, bevelThickness: 0.012 }]} />
        <meshPhysicalMaterial color="#d9bd7c" metalness={0.28} roughness={0.36} clearcoat={0.7} clearcoatRoughness={0.24} sheen={0.5} sheenColor="#fff0c5" sheenRoughness={0.36} />
      </mesh>
      <mesh position={[0.13, -0.12, 0.04]} rotation={[0, 0, 0.16]} castShadow>
        <extrudeGeometry args={[bowTailShape(), { depth: 0.035, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.012, bevelThickness: 0.012 }]} />
        <meshPhysicalMaterial color="#d9bd7c" metalness={0.28} roughness={0.36} clearcoat={0.7} clearcoatRoughness={0.24} sheen={0.5} sheenColor="#fff0c5" sheenRoughness={0.36} />
      </mesh>
      <RoundedBox args={[0.2, 0.16, 0.15]} radius={0.052} smoothness={5} position={[0, 0.035, 0.045]} rotation={[0, 0, -0.08]} castShadow>
        <meshPhysicalMaterial color="#f0d89f" metalness={0.28} roughness={0.3} clearcoat={0.85} clearcoatRoughness={0.18} sheen={0.55} sheenColor="#fff5d9" sheenRoughness={0.3} />
      </RoundedBox>
    </group>
  );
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
