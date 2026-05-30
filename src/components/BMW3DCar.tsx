import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Html, useProgress } from "@react-three/drei";
import * as THREE from "three";

export interface BMW3DCarProps {
  color?: string;
  modelName?: string;
  wheelStyle?: number;
  autoRotate?: boolean;
  modelUrl?: string;
}

// Model fallback URL (high-quality proxy supercar until a custom bmw.glb is added)
const PROXY_MODEL_URL = "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/ferrari.glb";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-primary font-display text-sm tracking-widest whitespace-nowrap">
        LOADING MODEL {Math.round(progress)}%
      </div>
    </Html>
  );
}

const BMW3DCar = ({
  color = "#1C3F6E",
  modelName = "M3",
  wheelStyle = 0,
  autoRotate = true,
  modelUrl,
}: BMW3DCarProps) => {
  const groupRef = useRef<THREE.Group>(null);

  // Use user's model if they uploaded one, otherwise use placeholder
  const activeUrl = modelUrl || PROXY_MODEL_URL;
  const { scene } = useGLTF(activeUrl);

  // Clone scene so we don't mutate the cached version. If no scene yet, use empty group.
  const copiedScene = useMemo(() => scene ? scene.clone() : new THREE.Group(), [scene]);

  // Apply dynamic color to the car body
  useEffect(() => {
    if (!copiedScene) return;

    copiedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshPhysicalMaterial;
        const matName = (mat?.name || "").toLowerCase();

        // Ultra-precise exclusion list (protecting rims, indicators, interior)
        const excludeKeywords = [
          "glass", "window", "windshield", "transparent",
          "wheel", "tire", "rim", "spoke", "hub", "rubber", "disk",
          "light", "lamp", "indicator", "blink", "lens", "reflector", "led", "glow",
          "interior", "seat", "dashboard", "leather", "carpet", "plastic", "steering",
          "emblem", "logo", "badge", "mirror", "handle", "grille", "trim", "chrome",
          "brake", "caliper", "exhaust", "pipe", "silver", "carbon", "black", "gray", "grey"
        ];

        const isExcluded = excludeKeywords.some(kw => matName.includes(kw));
        const isBodyPart = matName.includes("body") || matName.includes("paint") || matName.includes("exterior") || matName.includes("shell") || matName.includes("hood");

        // Force color update only on non-excluded body parts
        if (isBodyPart && !isExcluded) {
          // Re-create material for the cloned scene to ensure clean state
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(color),
            metalness: 0.9,
            roughness: 0.12,
            clearcoat: 1.0,
            clearcoatRoughness: 0.02,
            envMapIntensity: 2.0,
            reflectivity: 0.8,
          });
          mesh.material.needsUpdate = true;
        }
      }
    });
  }, [color, copiedScene]);

  // Handle auto-rotate gracefully if enabled
  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group position={[0, -0.28, 0]}>
      {/* Horizontal Showroom Platform Base — cylinder lies flat along XZ plane */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[5.5, 5.5, 0.18, 64]} />
        <meshPhysicalMaterial
          color="#080808"
          metalness={1.0}
          roughness={0.05}
          clearcoat={1.0}
          reflectivity={1.0}
          envMapIntensity={2.5}
        />
      </mesh>

      {/* Beveled Top Surface */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[5.3, 5.5, 0.04, 64]} />
        <meshPhysicalMaterial color="#111111" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Decorative Glowing Rim */}
      <mesh position={[0, 0.12, 0]}>
        <torusGeometry args={[5.35, 0.04, 16, 128]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.8} />
      </mesh>

      {/* Car Under-glow */}
      <pointLight position={[0, 0.5, 0]} intensity={1.5} color="#3b82f6" distance={6} />

      <group ref={groupRef}>
        <primitive object={copiedScene} scale={1.8} rotation={[0, Math.PI / 2, 0]} position={[0, 0.38, 0]} />
      </group>
    </group>
  );
};

// Preload the model so it caches early
useGLTF.preload(PROXY_MODEL_URL);

export default BMW3DCar;
