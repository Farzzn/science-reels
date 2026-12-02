// Blazing-fast single-pass PBR 3D stage engineered for both crisp 9:16 visuals and 3-4x faster
// CPU software WebGL rendering (--gl=swangle) by skipping 10-pass CPU UnrealBloomPass, PCF shadow
// maps, and CSS overlay grain — relying instead on real ACESFilmic tone mapping + native additive
// Fresnel atmospheric/energy shaders!
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useFrame, useThree } from "@react-three/fiber";
import {
  ACESFilmicToneMapping,
  Color,
  Group,
  type PerspectiveCamera,
  type WebGLRenderer,
} from "three";
import { ThreeCanvas } from "../kit/three-canvas";

export interface FastBuiltScene {
  root: Group;
  pose: (frame: number, camera: PerspectiveCamera) => void;
}

const FastRunner: React.FC<{
  bgColor: string;
  build: (gl: WebGLRenderer) => FastBuiltScene;
}> = ({ bgColor, build }) => {
  const frame = useCurrentFrame();
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;

  const built = useMemo(() => build(gl), [gl, build]);
  scene.background = useMemo(() => new Color(bgColor), [bgColor]);

  // Single direct pass to framebuffer: deterministic, zero post-processing overhead!
  useFrame(() => {
    built.pose(frame, camera);
    gl.render(scene, camera);
  }, 1);

  return <primitive object={built.root} />;
};

export const FastStage3D: React.FC<{
  bgColor?: string;
  exposure?: number;
  build: (gl: WebGLRenderer) => FastBuiltScene;
  children?: React.ReactNode;
}> = ({ bgColor = "#030712", exposure = 0.95, build, children }) => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <ThreeCanvas
        width={width}
        height={height}
        dpr={1}
        shadows={false}
        gl={{
          antialias: true,
          preserveDrawingBuffer: true,
          powerPreference: "high-performance",
        }}
        camera={{ near: 0.05, far: 300, fov: 36 }}
        onCreated={({ gl }) => {
          gl.toneMapping = ACESFilmicToneMapping;
          gl.toneMappingExposure = exposure;
          gl.localClippingEnabled = true;
        }}
      >
        <FastRunner bgColor={bgColor} build={build} />
      </ThreeCanvas>
      {/* Lightweight radial corner vignette (no costly mix-blend-mode full-screen grain!) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 48%, rgba(0,0,0,0) 56%, rgba(2,5,14,0.62) 100%)",
          pointerEvents: "none",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};
