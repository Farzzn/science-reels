// Cinema PBR 3D stage for IngenuityMarsShort:
// Uses full ThreeCanvas + linear-light HDR Shutter (soft PCF shadows + calibrated subtle bloom) + Finish,
// plus a Martian sky PMREM environment map for metallic gold Kapton foil, titanium rotors & solar reflections.
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useThree } from "@react-three/fiber";
import {
  ACESFilmicToneMapping,
  Color,
  FogExp2,
  Group,
  Mesh,
  MeshBasicMaterial,
  PMREMGenerator,
  PlaneGeometry,
  Scene,
  type PerspectiveCamera,
  type Texture,
  type WebGLRenderer,
} from "three";
import { ThreeCanvas } from "../kit/three-canvas";
import { Finish } from "../kit/finish";
import { Shutter } from "../kit/motion/shutter";

export interface MarsBuiltScene {
  root: Group;
  pose: (t: number, camera: PerspectiveCamera, scene: Scene) => void;
}

export const makeMarsEnvMap = (gl: WebGLRenderer): Texture => {
  const pmrem = new PMREMGenerator(gl);
  pmrem.compileEquirectangularShader();
  const s = new Scene();
  s.background = new Color("#5c3a2a");

  const panel = (
    w: number,
    h: number,
    pos: [number, number, number],
    look: [number, number, number],
    color: string,
    intensity: number,
  ) => {
    const c = new Color(color).multiplyScalar(intensity);
    const m = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: c, side: 2 }),
    );
    m.position.set(pos[0], pos[1], pos[2]);
    m.lookAt(look[0], look[1], look[2]);
    s.add(m);
  };

  // Warm pale-white Martian solar key + butterscotch zenith + iron-oxide ground bounce + cool zenith rim
  panel(18, 12, [10, 14, 12], [0, 0, 0], "#fff1df", 3.6);
  panel(24, 24, [0, 14, 0], [0, 0, 0], "#d6a47e", 1.7);
  panel(24, 24, [0, -10, 0], [0, 0, 0], "#8e3e22", 1.35);
  panel(16, 8, [-14, 5, -10], [0, 0, 0], "#94afd8", 1.85);
  panel(18, 6, [0, 4, 16], [0, 0, 0], "#f0c89c", 1.25);

  const rt = pmrem.fromScene(s, 0.04);
  pmrem.dispose();
  return rt.texture;
};

const MarsRunner: React.FC<{
  bgColor: string;
  fogDensity: number;
  build: (gl: WebGLRenderer, envMap: Texture) => MarsBuiltScene;
  samples?: number;
}> = ({ bgColor, fogDensity, build, samples = 1 }) => {
  const frame = useCurrentFrame();
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;

  const built = useMemo(() => {
    const envMap = makeMarsEnvMap(gl);
    const b = build(gl, envMap);
    return { ...b, envMap };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl]);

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
        pose={(t) => built.pose(t, camera, scene)}
        samples={samples}
        shutter={0.3}
        msaa={0}
        bloom={{
          strength: 0.2,
          radius: 0.36,
          threshold: 1.48,
        }}
      />
    </>
  );
};

export const MarsStage3D: React.FC<{
  bgColor?: string;
  fogDensity?: number;
  exposure?: number;
  samples?: number;
  build: (gl: WebGLRenderer, envMap: Texture) => MarsBuiltScene;
  children?: React.ReactNode;
}> = ({
  bgColor = "#3a2117",
  fogDensity = 0.018,
  exposure = 0.92,
  samples = 1,
  build,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0709" }}>
      <Finish fr={frame} bloom={0}>
        <ThreeCanvas
          width={width}
          height={height}
          dpr={1}
          shadows="percentage"
          gl={{
            antialias: true,
            preserveDrawingBuffer: true,
            powerPreference: "high-performance",
          }}
          camera={{ near: 0.04, far: 350, fov: 36 }}
          onCreated={({ gl }) => {
            gl.toneMapping = ACESFilmicToneMapping;
            gl.toneMappingExposure = exposure;
          }}
        >
          <MarsRunner
            bgColor={bgColor}
            fogDensity={fogDensity}
            build={build}
            samples={samples}
          />
        </ThreeCanvas>
      </Finish>
      {children}
    </AbsoluteFill>
  );
};
