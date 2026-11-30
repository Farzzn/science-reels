// Shared realistic 3D stage wrapper combining cstack's draw-synced ThreeCanvas,
// linear-light HDR Shutter (UnrealBloom + ACESFilmic tone mapping), and Finish (vignette + grain).
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useThree } from "@react-three/fiber";
import {
  ACESFilmicToneMapping,
  Color,
  FogExp2,
  Group,
  type PerspectiveCamera,
  type Texture,
  type WebGLRenderer,
} from "three";
import { ThreeCanvas } from "../kit/three-canvas";
import { Finish } from "../kit/finish";
import { Shutter, type Ripple } from "../kit/motion/shutter";
import { makeEnvMap, type EnvMood } from "./pbr";

export interface BuiltScene {
  root: Group;
  pose: (t: number, camera: PerspectiveCamera) => void;
  ripple?: (frame: number) => Ripple | null;
}

const SceneRunner: React.FC<{
  mood: EnvMood;
  bgColor: string;
  fogDensity: number;
  build: (gl: WebGLRenderer, envMap: Texture) => BuiltScene;
  samples?: number;
  bloom?: { strength?: number; radius?: number; threshold?: number } | false;
}> = ({ mood, bgColor, fogDensity, build, samples = 1, bloom }) => {
  const frame = useCurrentFrame();
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;

  const built = useMemo(() => {
    const envMap = makeEnvMap(gl, mood);
    const b = build(gl, envMap);
    return { ...b, envMap };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, mood]);

  scene.background = useMemo(() => new Color(bgColor), [bgColor]);
  scene.fog = useMemo(
    () => (fogDensity > 0 ? new FogExp2(bgColor, fogDensity) : null),
    [bgColor, fogDensity],
  );
  scene.environment = built.envMap;

  return (
    <>
      <primitive object={built.root} />
      <Shutter
        fr={frame}
        pose={(t) => built.pose(t, camera)}
        samples={samples}
        shutter={0.3}
        msaa={0}
        bloom={
          bloom === false
            ? false
            : {
                strength: bloom?.strength ?? 0.28,
                radius: bloom?.radius ?? 0.42,
                threshold: bloom?.threshold ?? 1.42,
              }
        }
        ripple={built.ripple ? built.ripple(frame) : null}
      />
    </>
  );
};

export const Stage3D: React.FC<{
  mood: EnvMood;
  bgColor: string;
  fogDensity?: number;
  exposure?: number;
  samples?: number;
  bloom?: { strength?: number; radius?: number; threshold?: number } | false;
  build: (gl: WebGLRenderer, envMap: Texture) => BuiltScene;
  children?: React.ReactNode;
}> = ({
  mood,
  bgColor,
  fogDensity = 0.022,
  exposure = 0.86,
  samples = 1,
  bloom,
  build,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <Finish fr={frame} bloom={0}>
        <ThreeCanvas
          width={width}
          height={height}
          dpr={1}
          shadows="percentage"
          gl={{ antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" }}
          camera={{ near: 0.05, far: 450, fov: 36 }}
          onCreated={({ gl }) => {
            gl.toneMapping = ACESFilmicToneMapping;
            gl.toneMappingExposure = exposure;
          }}
        >
          <SceneRunner
            mood={mood}
            bgColor={bgColor}
            fogDensity={fogDensity}
            build={build}
            samples={samples}
            bloom={bloom}
          />
        </ThreeCanvas>
      </Finish>
      {children}
    </AbsoluteFill>
  );
};
