import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BiomeCanvas } from "./BiomeCanvas";
import { DepthProfile, MetricBars } from "./DataViz";
import { ExpeditionMap } from "./ExpeditionMap";
import { InstinctVsProtocol } from "./InstinctVsProtocol";
import { MinimalLabel, StoryLikeToast } from "./RetentionUI";
import { StageBeat } from "./StoryPlate";
import { TelemetryHUD } from "./TelemetryHUD";
import { SC, ramp } from "./theme";

export const STORYKIT_PREVIEW_FRAMES = 450;

export const StoryKitPreview: React.FC = () => {
  const frame = useCurrentFrame();

  const beat1Prog = ramp(frame, 10, 190, 0, 1);
  const beat2Prog = ramp(frame, 230, 390, 0, 1);
  const depthM = Math.round(ramp(frame, 10, 190, 14, 1200));

  return (
    <AbsoluteFill>
      <BiomeCanvas biome="deep-ocean" seed={404} rayStrength={0.34} />

      {/* BEAT 1 (0..225): TelemetryHUD + DepthProfile + ExpeditionMap */}
      <StageBeat frame={frame} from={0} to={232} fade={12}>
        <TelemetryHUD
          title="DIVE TELEMETRY"
          items={[
            { label: "DEPTH", value: `${depthM}`, unit: "M", accent: SC.amber },
            { label: "TEMP", value: "4.2", unit: "C", accent: SC.teal },
            { label: "OXYGEN", value: "9", unit: "%", alert: depthM > 600 },
          ]}
        />
        <MinimalLabel
          text="INTO THE MIDNIGHT ZONE"
          sub="STORYKIT PREVIEW · BEAT 1"
          x={1360}
          y={44}
          size={44}
        />

        <div
          style={{
            position: "absolute",
            left: 56,
            top: 175,
            display: "flex",
            gap: 36,
            alignItems: "flex-start",
          }}
        >
          <DepthProfile
            title="VERTICAL DIVE PROFILE"
            maxDepthM={1300}
            currentDepthM={1200}
            landmarkLabel="3x EIFFEL (990M)"
            landmarkMeters={990}
            progress={beat1Prog}
            width={880}
            height={780}
            zones={[
              { label: "SUNLIT ZONE", fromM: 0, toM: 200, color: SC.teal },
              { label: "TWILIGHT ZONE", fromM: 200, toM: 1000, color: SC.amber },
              { label: "MIDNIGHT ZONE", fromM: 1000, toM: 1300, color: SC.crimson },
            ]}
          />
          <ExpeditionMap
            title="SEA OF CORTEZ · TAGGED TRACK"
            center={[-110.5, 25.5]}
            scale={950}
            width={880}
            height={540}
            progress={beat1Prog}
            route={[
              [-112.2, 27.6],
              [-111.1, 26.2],
              [-109.8, 24.4],
            ]}
            pins={[
              { lon: -112.2, lat: 27.6, label: "SANTA ROSALIA", sub: "Tag release", color: SC.teal },
              { lon: -109.8, lat: 24.4, label: "DEEP DROP 1200M", sub: "Daytime shelf", primary: true },
            ]}
          />
        </div>
      </StageBeat>

      {/* BEAT 2 (220..450): InstinctVsProtocol + MetricBars + StoryLikeToast */}
      <StageBeat frame={frame} from={220} to={STORYKIT_PREVIEW_FRAMES + 20} fade={12}>
        <MinimalLabel
          text="SURVIVAL FORK & METRICS"
          sub="STORYKIT PREVIEW · BEAT 2"
          x={960}
          y={46}
          size={46}
        />
        <div style={{ position: "absolute", left: 220, top: 150 }}>
          <InstinctVsProtocol
            title="ENCOUNTER PROTOCOL · NIGHT DIVE"
            revealProgress={beat2Prog}
            width={1480}
            instinct={{
              action: "SHINE HIGH BEAM & BOLT UP",
              detail: "Bright white strobes disorient and trigger fast pursuit reflex while ascending blind.",
              outcome: "TRIGGERS CHASE REFLEX",
            }}
            protocol={{
              action: "KILL WHITE LIGHT & HOLD DEPTH",
              detail: "Switch to dim red filter, stay horizontal with buddy, keep eyes on peripheral silhouette.",
              outcome: "DE-ESCALATES ENCOUNTER",
            }}
          />
        </div>

        <div style={{ position: "absolute", left: 220, top: 615 }}>
          <MetricBars
            title="OXYGEN CONSUMPTION (SAME BODY MASS)"
            width={780}
            progress={beat2Prog}
            items={[
              { label: "Yellowfin Tuna", valueText: "0.72", fraction: 0.72, color: SC.teal },
              { label: "Mako Shark", valueText: "0.55", fraction: 0.55, color: SC.slate },
              { label: "Humboldt Squid", valueText: "0.96", fraction: 0.96, color: SC.crimson },
            ]}
          />
        </div>

        <StoryLikeToast at={260} dur={170} label="Hit Like!" />
      </StageBeat>
    </AbsoluteFill>
  );
};
