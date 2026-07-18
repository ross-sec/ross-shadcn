import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * GlassToggle — a switch cast from the Forge Glass material.
 *
 * The track is a rounded glass slab (MeshTransmissionMaterial → real
 * refraction). The thumb is a small puck that lerps between the OFF (left)
 * and ON (right) positions each frame, and glows lava when checked.
 *
 * WebGL only — the static preview card ships a CSS representation of this;
 * this file is the real, copy-paste-ready component.
 *
 * Colors are the Forge Glass tokens hard-mapped for the GPU:
 *   lava-500 #FF4D00 (emissive core), fg-on-lava #1A0A02 (idle puck).
 *
 * @param {{ checked?: boolean, onChange?: (next: boolean) => void, scale?: number }} props
 */
export default function GlassToggle({ checked = false, onChange, scale = 1 }) {
  const thumb = useRef();

  // Track geometry (local units). Thumb travels between these X extents.
  const TRAVEL = 0.62;
  const offX = -TRAVEL;
  const onX = TRAVEL;

  useFrame((_, delta) => {
    if (!thumb.current) return;
    const targetX = checked ? onX : offX;
    // Frame-rate-independent lerp toward the target slot.
    const k = 1 - Math.pow(0.001, delta); // ~critically snappy
    thumb.current.position.x = THREE.MathUtils.lerp(thumb.current.position.x, targetX, k);

    // Ease emissive with the same motion so light tracks the slide.
    const mat = thumb.current.material;
    const targetGlow = checked ? 2.4 : 0.0;
    mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetGlow, k);
  });

  return (
    <group
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        onChange?.(!checked);
      }}
      // Pointer affordance for the whole control.
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "auto")}
    >
      {/* ── Track: the cast-glass slab ─────────────────────────────────── */}
      <mesh>
        {/* rounded pill via a fat, low-height rounded box */}
        <boxGeometry args={[2.1, 1.0, 0.5]} />
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.6}
          roughness={0.12}
          ior={1.5}
          chromaticAberration={0.06}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.4}
          temporalDistortion={0.1}
          backside
          // Warm tint so the glass reads as volcanic, not clear.
          color={"#160E0A"}
          attenuationColor={"#FF7A00"}
          attenuationDistance={2.5}
        />
      </mesh>

      {/* ── Thumb: the puck that slides + ignites ──────────────────────── */}
      <mesh ref={thumb} position={[checked ? onX : offX, 0, 0.28]}>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial
          color={checked ? "#FF4D00" : "#1A0A02"}
          emissive={"#FF4D00"}
          emissiveIntensity={checked ? 2.4 : 0.0}
          roughness={0.25}
          metalness={0.1}
        />
      </mesh>

      {/* Lava point light that rides the thumb, lit only when ON. */}
      <pointLight
        position={[checked ? onX : offX, 0, 0.9]}
        color={"#FF4D00"}
        intensity={checked ? 6 : 0}
        distance={4}
      />
    </group>
  );
}
