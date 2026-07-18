// GlassCard — Forge Glass (kind: 3d)
// Real refractive glass card via React Three Fiber + drei.
// Copy-paste ready. Requires: @react-three/fiber @react-three/drei three
//
// The lava tint lives in props (color / attenuationColor / emissive) so the
// card reads as the same "molten substance" material as the 2D forge-glass CSS.

import { Canvas } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";

// Lava-500 (#FF4D00) as the material tint. Keep in sync with --lava-500 token.
const LAVA = "#FF4D00";

function GlassSlab({
  thickness = 0.6,
  roughness = 0.15,
  ior = 1.3,
  chromaticAberration = 0.06,
  transmission = 1,
}) {
  return (
    <group>
      {/* Rounded glass box — the refractive body. */}
      <RoundedBox args={[3, 1.9, 0.5]} radius={0.14} smoothness={6} castShadow>
        <MeshTransmissionMaterial
          transmission={transmission}
          thickness={thickness}
          roughness={roughness}
          ior={ior}
          chromaticAberration={chromaticAberration}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.4}
          temporalDistortion={0.1}
          color={LAVA}
          attenuationColor={LAVA}
          attenuationDistance={1.2}
          background={undefined}
        />
      </RoundedBox>

      {/* Lava emissive glow plane behind the slab — the ember rising from below. */}
      <mesh position={[0, -0.2, -0.6]}>
        <planeGeometry args={[3.4, 2.2]} />
        <meshStandardMaterial
          color={LAVA}
          emissive={LAVA}
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function GlassCard({
  className,
  style,
  thickness,
  roughness,
  ior,
  chromaticAberration,
  transmission,
  ...rest
}) {
  return (
    <div className={className} style={{ width: "100%", height: "100%", ...style }} {...rest}>
      <Canvas
        alpha
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.5], fov: 40 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} />

        {/* City env map gives the transmission material something to refract. */}
        <Environment preset="city" />

        <GlassSlab
          thickness={thickness}
          roughness={roughness}
          ior={ior}
          chromaticAberration={chromaticAberration}
          transmission={transmission}
        />
      </Canvas>
    </div>
  );
}
