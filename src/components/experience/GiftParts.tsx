"use client";

import { forwardRef, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { DoubleSide, Mesh, MeshPhysicalMaterial, Shape, type Group } from "three";
import type { ThreeElements } from "@react-three/fiber";

type PartProps = ThreeElements["group"];

export function GiftModel() {
  const { scene } = useGLTF("/Models/Gift.glb");
  const model = useMemo(() => {
    const clonedScene = scene.clone(true);
    clonedScene.traverse((object) => {
      if (!(object instanceof Mesh)) return;

      object.castShadow = true;
      object.receiveShadow = true;
      const sourceMaterials = Array.isArray(object.material) ? object.material : [object.material];
      object.material = sourceMaterials.map((source) => {
        const isGold = source.name.toLowerCase().includes("dark");
        const material = new MeshPhysicalMaterial({
          color: isGold ? "#dfc17e" : "#9d2433",
          metalness: isGold ? 0.32 : 0.025,
          roughness: isGold ? 0.34 : 0.37,
          clearcoat: isGold ? 0.78 : 0.28,
          clearcoatRoughness: isGold ? 0.22 : 0.34,
          sheen: isGold ? 0.55 : 0.12,
          sheenColor: isGold ? "#fff0c5" : "#dc8582",
          sheenRoughness: isGold ? 0.35 : 0.52,
          side: DoubleSide,
        });
        material.name = source.name;
        return material;
      });
    });
    return clonedScene;
  }, [scene]);

  return <primitive object={model} />;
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
