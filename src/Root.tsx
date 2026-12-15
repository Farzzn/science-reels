import { Composition, staticFile, Still } from "remotion";
import { EmailThumbnail } from "./FiveHundredMileEmail/Thumbnail";
import {
  CaptionedVideo,
  calculateCaptionedVideoMetadata,
  captionedVideoSchema,
} from "./CaptionedVideo";
import {
  CLOUDFLARE_REEL_DURATION_FRAMES,
  CloudflareLavaLamps,
} from "./CloudflareLavaLamps";
import {
  LOW_BG_STEEL_DURATION_FRAMES,
  LowBackgroundSteel,
} from "./LowBackgroundSteel";
import {
  MEMS_GYRO_DURATION_FRAMES,
  MemsGyroscope,
} from "./MemsGyroscope";
import {
  calculateFeynmanMetadata,
  FEYNMAN_LIGHT_PATH_DURATION_FRAMES,
  FeynmanLightPath,
} from "./FeynmanLightPath";
import {
  PLANCK_MIDPOINT_DURATION_FRAMES,
  PlanckLogMidpoint,
} from "./PlanckLogMidpoint";
import {
  QUANTUM_FLASH_DURATION_FRAMES,
  QuantumFlashMemory,
} from "./QuantumFlashMemory";
import {
  HOW_NUMBERS_THINK_DURATION_FRAMES,
  HowNumbersThink3D,
} from "./HowNumbersThink3D";
import {
  HOW_RGB_TRICKS_DURATION_FRAMES,
  HowRGBTricksYourBrain3D,
} from "./HowRGBTricksYourBrain3D";
import {
  HOW_QUARTZ_SLICES_TIME_DURATION_FRAMES,
  HowQuartzSlicesTime3D,
} from "./HowQuartzSlicesTime3D";
import {
  SILICON_CHIP_3D_DURATION_FRAMES,
  SiliconChip3D,
} from "./SiliconChip3D";
import {
  FIVE_HUNDRED_MILE_FRAMES,
  FiveHundredMileEmail,
} from "./FiveHundredMileEmail";
import {
  FIVE_HUNDRED_MILE_SHORT_FRAMES,
  FiveHundredMileShort,
} from "./FiveHundredMileEmail/Short";
import {
  COSMIC_MARIO_FRAMES,
  CosmicMarioBitFlip,
} from "./CosmicMario";
import {
  COSMIC_MARIO_SHORT_FRAMES,
  CosmicMarioShort,
} from "./CosmicMario/Short";
import { CosmicThumbnail } from "./CosmicMario/Thumbnail";
import { GRAVITY_ENERGY_FRAMES, GravityEnergy } from "./GravityEnergy";
import { GRAVITY_SHORT_FRAMES, GravityEnergyShort } from "./GravityEnergy/Short";
import { GravityThumbnail } from "./GravityEnergy/Thumbnail";
import { CASIMIR_EFFECT_FRAMES, CasimirEffect } from "./CasimirEffect";
import { CASIMIR_SHORT_FRAMES, CasimirEffectShort } from "./CasimirEffect/Short";
import { CasimirThumbnail } from "./CasimirEffect/Thumbnail";
import { MACRO_TUNNEL_FRAMES, MacroscopicTunneling } from "./MacroscopicTunneling";
import { MACRO_TUNNEL_SHORT_FRAMES, MacroscopicTunnelingShort } from "./MacroscopicTunneling/Short";
import { MacroscopicThumbnail } from "./MacroscopicTunneling/Thumbnail";
import { REL_BONDS_FRAMES, RelativityChemicalBonds } from "./RelativityBonds";
import { REL_BONDS_SHORT_FRAMES, RelativityBondsShort } from "./RelativityBonds/Short";
import { RelativityBondsThumbnail } from "./RelativityBonds/Thumbnail";
import { COSMIC_LIMIT_FRAMES, CosmicSpeedLimit } from "./CosmicSpeedLimit";
import { COSMIC_LIMIT_SHORT_FRAMES, CosmicSpeedLimitShort } from "./CosmicSpeedLimit/Short";
import { COSMIC_LIMIT_SHORT2_FRAMES, CosmicSpeedLimitShort2 } from "./CosmicSpeedLimit/Short2";
import { CosmicSpeedLimitThumbnail } from "./CosmicSpeedLimit/Thumbnail";
import { ONE_WAY_LIGHT_FRAMES, OneWayLight } from "./OneWayLight";
import { ONE_WAY_LIGHT_SHORT_FRAMES, OneWayLightShort } from "./OneWayLight/Short";
import { ONE_WAY_LIGHT_SHORT2_FRAMES, OneWayLightShort2 } from "./OneWayLight/Short2";
import { OneWayLightThumbnail } from "./OneWayLight/Thumbnail";
import { SAND_TO_THINK_FRAMES, SandToThink } from "./SandToThink";
import { SAND_TO_THINK_SHORT_FRAMES, SandToThinkShort } from "./SandToThink/Short";
import { SandToThinkThumbnail } from "./SandToThink/Thumbnail";
import {
  ANTIMATTER_FRAMES,
  AntimatterExplained,
  AntimatterExplainedSFX,
} from "./AntimatterExplained";
import { ANTIMATTER_SHORT_FRAMES, AntimatterShort } from "./AntimatterExplained/Short";
import { AntimatterThumbnail } from "./AntimatterExplained/Thumbnail";
import {
  ORIGIN_OF_MASS_FRAMES,
  OriginOfMassSFX,
} from "./OriginOfMass";
import { BEC_FRAMES, BoseEinsteinSFX } from "./BoseEinstein";
import { HippoAtNightSFX } from "./HippoAtNight/HippoAtNightVideo";
import { EPISODE_FRAMES as HIPPO_AT_NIGHT_FRAMES } from "./HippoAtNight/data";
import { SaltwaterCrocSFX } from "./SaltwaterCroc/SaltwaterCrocVideo";
import { EPISODE_FRAMES as SALTWATER_CROC_FRAMES } from "./SaltwaterCroc/data";
import {
  PLASMA_FRAMES,
  PlasmaSFX,
} from "./Plasma";
import {
  SOLAR_DARK_MATTER_FRAMES,
  SolarDarkMatter,
  SolarDarkMatterSFX,
} from "./SolarDarkMatter";
import { SolarDarkMatterThumbnail } from "./SolarDarkMatter/Thumbnail";
import { EARTH_TUNNEL_SHORT_FRAMES, EarthTunnelShort } from "./EarthTunnel/Short";
import {
  INGENUITY_MARS_SHORT_FRAMES,
  IngenuityMarsShort,
} from "./IngenuityMars/Short";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BoseEinsteinSFX"
        component={BoseEinsteinSFX}
        durationInFrames={BEC_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HippoAtNightSFX"
        component={HippoAtNightSFX}
        durationInFrames={HIPPO_AT_NIGHT_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SaltwaterCrocSFX"
        component={SaltwaterCrocSFX}
        durationInFrames={SALTWATER_CROC_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PlasmaSFX"
        component={PlasmaSFX}
        durationInFrames={PLASMA_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="OriginOfMassSFX"
        component={OriginOfMassSFX}
        durationInFrames={ORIGIN_OF_MASS_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="IngenuityMarsShort"
        component={IngenuityMarsShort}
        durationInFrames={INGENUITY_MARS_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SolarDarkMatter"
        component={SolarDarkMatter}
        durationInFrames={SOLAR_DARK_MATTER_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SolarDarkMatterSFX"
        component={SolarDarkMatterSFX}
        durationInFrames={SOLAR_DARK_MATTER_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still
        id="SolarDarkMatterThumbnail"
        component={SolarDarkMatterThumbnail}
        width={1920}
        height={1080}
      />
      <Composition
        id="EarthTunnelShort"
        component={EarthTunnelShort}
        durationInFrames={EARTH_TUNNEL_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AntimatterShort"
        component={AntimatterShort}
        durationInFrames={ANTIMATTER_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AntimatterExplained"
        component={AntimatterExplained}
        durationInFrames={ANTIMATTER_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AntimatterExplainedSFX"
        component={AntimatterExplainedSFX}
        durationInFrames={ANTIMATTER_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still
        id="AntimatterThumbnail"
        component={AntimatterThumbnail}
        width={1920}
        height={1080}
      />
      <Composition
        id="SandToThinkShort"
        component={SandToThinkShort}
        durationInFrames={SAND_TO_THINK_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OneWayLightShort2"
        component={OneWayLightShort2}
        durationInFrames={ONE_WAY_LIGHT_SHORT2_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SandToThink"
        component={SandToThink}
        durationInFrames={SAND_TO_THINK_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="SandToThinkThumbnail" component={SandToThinkThumbnail} width={1920} height={1080} />
      <Composition
        id="CosmicSpeedLimitShort2"
        component={CosmicSpeedLimitShort2}
        durationInFrames={COSMIC_LIMIT_SHORT2_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OneWayLightShort"
        component={OneWayLightShort}
        durationInFrames={ONE_WAY_LIGHT_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OneWayLight"
        component={OneWayLight}
        durationInFrames={ONE_WAY_LIGHT_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="OneWayLightThumbnail" component={OneWayLightThumbnail} width={1920} height={1080} />
      <Composition
        id="CosmicSpeedLimitShort"
        component={CosmicSpeedLimitShort}
        durationInFrames={COSMIC_LIMIT_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CosmicSpeedLimit"
        component={CosmicSpeedLimit}
        durationInFrames={COSMIC_LIMIT_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="CosmicSpeedLimitThumbnail" component={CosmicSpeedLimitThumbnail} width={1920} height={1080} />
      <Composition
        id="RelativityBondsShort"
        component={RelativityBondsShort}
        durationInFrames={REL_BONDS_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RelativityChemicalBonds"
        component={RelativityChemicalBonds}
        durationInFrames={REL_BONDS_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="RelativityBondsThumbnail" component={RelativityBondsThumbnail} width={1920} height={1080} />
      <Composition
        id="MacroscopicTunnelingShort"
        component={MacroscopicTunnelingShort}
        durationInFrames={MACRO_TUNNEL_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MacroscopicTunneling"
        component={MacroscopicTunneling}
        durationInFrames={MACRO_TUNNEL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="MacroscopicThumbnail" component={MacroscopicThumbnail} width={1920} height={1080} />
      <Composition
        id="CasimirEffectShort"
        component={CasimirEffectShort}
        durationInFrames={CASIMIR_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CasimirEffect"
        component={CasimirEffect}
        durationInFrames={CASIMIR_EFFECT_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="CasimirThumbnail" component={CasimirThumbnail} width={1920} height={1080} />
      <Composition
        id="GravityEnergyShort"
        component={GravityEnergyShort}
        durationInFrames={GRAVITY_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GravityEnergy"
        component={GravityEnergy}
        durationInFrames={GRAVITY_ENERGY_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="GravityThumbnail" component={GravityThumbnail} width={1920} height={1080} />
      <Composition
        id="CosmicMarioShort"
        component={CosmicMarioShort}
        durationInFrames={COSMIC_MARIO_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CosmicMarioBitFlip"
        component={CosmicMarioBitFlip}
        durationInFrames={COSMIC_MARIO_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="CosmicThumbnail" component={CosmicThumbnail} width={1920} height={1080} />
      <Composition
        id="FiveHundredMileShort"
        component={FiveHundredMileShort}
        durationInFrames={FIVE_HUNDRED_MILE_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FiveHundredMileEmail"
        component={FiveHundredMileEmail}
        durationInFrames={FIVE_HUNDRED_MILE_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="EmailThumbnail" component={EmailThumbnail} width={1920} height={1080} />
      <Composition
        id="HowQuartzSlicesTime3D"
        component={HowQuartzSlicesTime3D}
        durationInFrames={HOW_QUARTZ_SLICES_TIME_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HowRGBTricksYourBrain3D"
        component={HowRGBTricksYourBrain3D}
        durationInFrames={HOW_RGB_TRICKS_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HowNumbersThink3D"
        component={HowNumbersThink3D}
        durationInFrames={HOW_NUMBERS_THINK_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SiliconChip3D"
        component={SiliconChip3D}
        durationInFrames={SILICON_CHIP_3D_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FeynmanLightPath"
        component={FeynmanLightPath}
        calculateMetadata={calculateFeynmanMetadata}
        durationInFrames={FEYNMAN_LIGHT_PATH_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="PlanckLogMidpoint"
        component={PlanckLogMidpoint}
        durationInFrames={PLANCK_MIDPOINT_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MemsGyroscope"
        component={MemsGyroscope}
        durationInFrames={MEMS_GYRO_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LowBackgroundSteel"
        component={LowBackgroundSteel}
        durationInFrames={LOW_BG_STEEL_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="QuantumFlashMemory"
        component={QuantumFlashMemory}
        durationInFrames={QUANTUM_FLASH_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CloudflareLavaLamps"
        component={CloudflareLavaLamps}
        durationInFrames={CLOUDFLARE_REEL_DURATION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CaptionedVideo"
        component={CaptionedVideo}
        calculateMetadata={calculateCaptionedVideoMetadata}
        schema={captionedVideoSchema}
        width={1080}
        height={1920}
        defaultProps={{
          src: staticFile("sample-video.mp4"),
        }}
      />
    </>
  );
};
