// GlassBadge — the REAL 3D component for the Forge Glass system.
//
// A small pill rendered with react-three-fiber: a rounded capsule mesh using
// drei's MeshTransmissionMaterial (lava-tinted refraction), a drei <Text>
// label, and a subtle float. The flat CSS badge (forge-badge--glass) is the
// same substance drawn without WebGL; this is the substance with real optics.
//
// Deps: three @react-three/fiber @react-three/drei
//   npm i three @react-three/fiber @react-three/drei
//
// Copy-paste ready. Tokens mirrored from ../../../styles.css so the 3D tint
// matches the 2D material exactly.

import { Canvas } from "@react-three/fiber";
import {
  MeshTransmissionMaterial,
  RoundedBox,
  Text,
  Float,
  Environment,
} from "@react-three/drei";

// Forge lava ramp — kept in sync with styles.css :root tokens.
const LAVA_500 = "#FF4D00";
const LAVA_300 = "#FFA040";
const FG_ON_LAVA = "#1A0A02";

/**
 * The glass capsule + label. Rendered inside the Canvas.
 */
function Pill({ label, tint }) {
  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.4}>
      {/* Capsule = a very rounded box. Wide + short = a pill. */}
      <RoundedBox args={[3.4, 1.1, 0.5]} radius={0.5} smoothness={6}>
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.8}
          roughness={0.12}
          ior={1.5}
          chromaticAberration={0.4}   // the refraction fringe, in real light
          anisotropy={0.3}
          distortion={0.3}
          distortionScale={0.4}
          temporalDistortion={0.1}
          attenuationColor={tint}     // lava tint through the glass
          attenuationDistance={0.6}
          background={undefined}
        />
      </RoundedBox>

      <Text
        position={[0, 0, 0.32]}
        fontSize={0.42}
        letterSpacing={0.02}
        color={FG_ON_LAVA}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.004}
        outlineColor={LAVA_300}
      >
        {label}
      </Text>
    </Float>
  );
}

/**
 * <GlassBadge label="Live" /> — a self-contained WebGL glass pill.
 * Drop it anywhere; it sizes to its container.
 */
export default function GlassBadge({
  label = "Glass",
  tint = LAVA_500,
  height = 44,
  className,
}) {
  return (
    <div
      className={className}
      style={{ width: height * 3, height, display: "inline-block" }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 30 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        {/* Environment gives the transmission material something to refract. */}
        <Environment preset="sunset" />
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} intensity={40} color={LAVA_300} />
        <Pill label={label} tint={tint} />
      </Canvas>
    </div>
  );
}
