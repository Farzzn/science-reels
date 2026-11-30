// Chapter 0: "A Grain of Sand That Thinks"
// Grounded realistic 3D optical lab bench: quartz sand grain -> molten bead -> spinning mirror silicon
// ingot -> sliced iridescent rainbow wafers -> violet EUV carve -> glowing RGB pixel micro-city ->
// dead quartz vs frozen gears -> "HOW?" kinetic punch -> plunge into 2,000 C furnace electrodes.
import React, { useMemo } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  Color,
  ConeGeometry,
  CylinderGeometry,
  Group,
  InstancedMesh,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PointLight,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { C } from "../FiveHundredMileEmail/theme";
import { aim, orbit, rig, shake } from "../kit/motion/camera";
import { Stage3D } from "./Stage3D";
import { CinemaLabel, ChapterFade, KineticPunch } from "./hud";
import {
  PAL,
  buildGroundedStage,
  buildQuartzGrain,
  clamp01,
  easeInOut,
  easeOut,
  makeBrushedMetalTextures,
  makeCopperMaterial,
  makeMoltenTexture,
  makeSiliconMirrorMaterial,
  makeWaferDieGridTextures,
  mix,
  mulberry32,
  seg,
} from "./pbr";
import { makeSandCue } from "./timing";

export const Ch0Hook: React.FC = () => {
  const cue = useMemo(() => makeSandCue("ch0"), []);

  // Exact Whisper phrase-anchored beats
  const fMelt = cue("Melt it");
  const fGrow = cue("grow it into a flawless crystal");
  const fSlice = cue("slice it paper-thin");
  const fCarve = cue("carve it with invisible light");
  const fThink = cue("ability to think");
  const fQuartz = cue("mostly quartz");
  const fNoGears = cue("no moving gears");
  const fDecode = cue("decoding this video");
  const fPixels = cue("painting millions of pixels");
  const fHow = cue("How does dead stone");
  const fFurnace = cue("two-thousand-degree furnace");
  const len = cue.len;

  const howEnd = Math.min(fFurnace - 4, fHow + 72);

  const build = useMemo(() => {
    return (_gl: unknown, envMap: import("three").Texture) => {
      const root = new Group();
      const stage = buildGroundedStage(envMap, "lab", 0);
      root.add(stage.group);

      const metalTex = makeBrushedMetalTextures(10);
      const moltenTex = makeMoltenTexture(12);
      const waferTex = makeWaferDieGridTextures(14);
      const rand = mulberry32(77);

      // Sleek beveled dark basalt specimen pedestal sitting on the optical lab bench
      const plinth = new Mesh(
        new RoundedBoxGeometry(5.6, 0.24, 5.6, 3, 0.04),
        new MeshPhysicalMaterial({
          color: new Color("#111726"),
          roughness: 0.36,
          metalness: 0.35,
          roughnessMap: metalTex.roughMap,
          clearcoat: 0.35,
          clearcoatRoughness: 0.3,
          envMap,
          envMapIntensity: 0.9,
        }),
      );
      plinth.position.set(0, 0.12, 0);
      plinth.receiveShadow = true;
      plinth.castShadow = true;
      root.add(plinth);

      // Precision recessed metallic trim ring around specimen stage
      const stageRing = new Mesh(
        new TorusGeometry(2.05, 0.032, 12, 72).rotateX(Math.PI / 2),
        makeCopperMaterial(envMap, metalTex.roughMap, false),
      );
      stageRing.position.set(0, 0.245, 0);
      root.add(stageRing);

      // ---- 1. Hero Quartz Sand Grain ----
      const grain = buildQuartzGrain(envMap, 19, 1.08);
      grain.group.position.set(0, 0.68, 0);
      root.add(grain.group);

      // Subtle neighboring fine sand specks scattered around pedestal rim (for real scale!)
      const speckGeo = new SphereGeometry(0.035, 8, 6);
      const speckMat = new MeshPhysicalMaterial({
        color: new Color("#d9b47e"),
        roughness: 0.35,
        metalness: 0.05,
        envMap,
      });
      const specks = new InstancedMesh(speckGeo, speckMat, 65);
      const m4 = new Matrix4();
      for (let i = 0; i < 65; i++) {
        const ang = rand() * Math.PI * 2;
        const rad = 0.72 + rand() * 1.45;
        const sc = 0.4 + rand() * 1.1;
        m4.makeScale(sc * 1.2, sc * 0.65, sc);
        m4.setPosition(Math.cos(ang) * rad, 0.255, Math.sin(ang) * rad);
        specks.setMatrixAt(i, m4);
      }
      specks.instanceMatrix.needsUpdate = true;
      root.add(specks);

      // ---- 2. Molten Silicon Puddle + Incandescent Heat Light ----
      const moltenMat = new MeshStandardMaterial({
        color: new Color("#ff5b0f"),
        emissive: new Color("#ff7b1c"),
        emissiveMap: moltenTex,
        emissiveIntensity: 3.2,
        roughness: 0.14,
        metalness: 0.25,
      });
      const moltenPool = new Mesh(
        new CylinderGeometry(1.18, 1.32, 0.16, 48),
        moltenMat,
      );
      moltenPool.position.set(0, 0.26, 0);
      moltenPool.visible = false;
      root.add(moltenPool);

      const heroLight = new PointLight("#ff7b24", 0, 14, 1.8);
      heroLight.position.set(0, 1.4, 0.3);
      root.add(heroLight);

      // ---- 3. Monocrystalline Silicon Ingot (LatheGeometry boule) ----
      const ingotProfile: Vector2[] = [
        new Vector2(0.01, 0),
        new Vector2(0.62, 0.08),
        new Vector2(0.68, 0.28),
        new Vector2(0.68, 2.25),
        new Vector2(0.56, 2.52),
        new Vector2(0.18, 2.78),
        new Vector2(0.04, 2.95),
        new Vector2(0.04, 3.35),
      ];
      const ingotMat = makeSiliconMirrorMaterial(envMap, metalTex.roughMap);
      const ingot = new Mesh(new LatheGeometry(ingotProfile, 64), ingotMat);
      ingot.position.set(0, 0.28, 0);
      ingot.castShadow = true;
      ingot.receiveShadow = true;
      ingot.visible = false;
      root.add(ingot);

      // ---- 4. Sliced Iridescent Wafers (7 discs fanning out) ----
      const waferGroup = new Group();
      const waferMat = new MeshPhysicalMaterial({
        color: new Color("#7f96b8"),
        map: waferTex.map,
        bumpMap: waferTex.bumpMap,
        bumpScale: 0.012,
        metalness: 0.88,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        iridescence: 0.95,
        iridescenceIOR: 1.85,
        iridescenceThicknessMinimum: 180,
        iridescenceThicknessMaximum: 560,
        envMap,
        envMapIntensity: 1.85,
      });
      const wafers: Mesh[] = [];
      for (let i = 0; i < 7; i++) {
        const w = new Mesh(new CylinderGeometry(1.18, 1.18, 0.04, 64), waferMat);
        w.castShadow = true;
        w.receiveShadow = true;
        waferGroup.add(w);
        wafers.push(w);
      }
      waferGroup.visible = false;
      root.add(waferGroup);

      // ---- 5. Violet 13.5nm EUV Laser Beam Cone + Glowing Etched Circuit Overlay ----
      const euvMat = MeshBasicMaterialColor("#a673ff");
      const euvCone = new Mesh(
        new ConeGeometry(1.22, 4.6, 40, 1, true),
        euvMat,
      );
      euvCone.position.set(0, 2.7, 0);
      euvCone.visible = false;
      root.add(euvCone);

      // Glowing carved micro-city / RGB pixel matrix embedded on top of the carved silicon slab
      const cityGroup = new Group();
      cityGroup.position.set(0, 0.32, 0);
      const dieSlab = new Mesh(
        new RoundedBoxGeometry(3.8, 0.16, 3.8, 3, 0.03),
        new MeshPhysicalMaterial({
          color: new Color("#111b30"),
          roughness: 0.22,
          metalness: 0.72,
          clearcoat: 0.85,
          envMap,
          envMapIntensity: 1.4,
        }),
      );
      dieSlab.receiveShadow = true;
      cityGroup.add(dieSlab);

      const gridN = 14;
      const totalCells = gridN * gridN;
      const cellGeo = new RoundedBoxGeometry(0.18, 0.12, 0.18, 2, 0.02);
      // Note: InstancedMesh.setColorAt multiplies diffuse color, NOT emissive! Keep emissive 0 so dark cells stay dark!
      const cellMat = new MeshStandardMaterial({
        color: new Color("#ffffff"),
        emissive: new Color("#000000"),
        roughness: 0.22,
        metalness: 0.18,
      });
      const cityCells = new InstancedMesh(cellGeo, cellMat, totalCells);
      const cellCols = [
        new Color("#34ecff"),
        new Color("#ffc442"),
        new Color("#ff3b5c"),
        new Color("#36ff98"),
        new Color("#4c8dff"),
      ];
      cityGroup.add(cityCells);
      cityGroup.visible = false;
      root.add(cityGroup);

      // ---- 6. Frozen Mechanical Gears (No brain, no muscles, no moving gears) ----
      const gearsGroup = new Group();
      const gearMat = new MeshPhysicalMaterial({
        color: new Color("#8a7452"),
        metalness: 0.85,
        roughness: 0.34,
        roughnessMap: metalTex.roughMap,
        envMap,
      });
      const gearSpecs = [
        { x: -1.85, z: -0.45, r: 0.52 },
        { x: -1.12, z: -0.88, r: 0.36 },
        { x: 1.78, z: -0.42, r: 0.46 },
      ];
      const gearMeshes: Group[] = [];
      for (const gs of gearSpecs) {
        const gg = new Group();
        const disc = new Mesh(new CylinderGeometry(gs.r, gs.r, 0.12, 24), gearMat);
        gg.add(disc);
        for (let t = 0; t < 12; t++) {
          const a = (t / 12) * Math.PI * 2;
          const tooth = new Mesh(
            new RoundedBoxGeometry(0.12, 0.12, 0.14, 1, 0.015),
            gearMat,
          );
          tooth.position.set(
            Math.cos(a) * (gs.r + 0.05),
            0,
            Math.sin(a) * (gs.r + 0.05),
          );
          tooth.rotation.y = -a;
          gg.add(tooth);
        }
        gg.position.set(gs.x, 0.34, gs.z);
        gearsGroup.add(gg);
        gearMeshes.push(gg);
      }
      gearsGroup.visible = false;
      root.add(gearsGroup);

      // ---- 7. Closing 3 Massive Graphite Furnace Electrodes descending at fFurnace ----
      const furnaceGroup = new Group();
      const elecMat = new MeshPhysicalMaterial({
        color: new Color("#1c1d22"),
        roughness: 0.62,
        metalness: 0.25,
        roughnessMap: metalTex.roughMap,
        envMap,
      });
      const electrodes: Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.4;
        const el = new Mesh(new CylinderGeometry(0.24, 0.24, 5.2, 24), elecMat);
        el.position.set(Math.cos(a) * 0.72, 4.2, Math.sin(a) * 0.72);
        el.castShadow = true;
        furnaceGroup.add(el);
        electrodes.push(el);
      }
      const arcCore = new Mesh(
        new SphereGeometry(0.42, 20, 16),
        new MeshStandardMaterial({
          color: new Color("#fff8e0"),
          emissive: new Color("#ffae38"),
          emissiveIntensity: 5.0,
          transparent: true,
          opacity: 0.9,
        }),
      );
      arcCore.position.set(0, 0.65, 0);
      furnaceGroup.add(arcCore);
      furnaceGroup.visible = false;
      root.add(furnaceGroup);

      // ---- Smooth Cinema Camera Rig ----
      const center = new Vector3(0, 0.78, 0);
      const camRig = rig([
        { at: 0, pos: orbit(new Vector3(0, 0.78, 0), 3.9, 1.35, -24), look: new Vector3(0, 0.66, 0), mm: 44 },
        { at: fMelt, pos: orbit(new Vector3(0, 0.78, 0), 3.4, 1.15, 6), look: new Vector3(0, 0.62, 0), mm: 46 },
        { at: fGrow + 10, pos: orbit(new Vector3(0, 1.65, 0), 6.2, 2.15, 32), look: new Vector3(0, 1.75, 0), mm: 36 },
        { at: fSlice + 15, pos: orbit(center, 4.6, 1.95, 58), look: new Vector3(0, 1.15, 0), mm: 40 },
        { at: fCarve + 15, pos: orbit(center, 4.2, 2.35, 22), look: new Vector3(0, 0.75, 0), mm: 38 },
        { at: fThink + 20, pos: orbit(center, 3.8, 2.1, -18), look: new Vector3(0, 0.55, 0), mm: 42 },
        { at: fQuartz, pos: orbit(center, 3.7, 1.45, -36), look: new Vector3(0, 0.62, 0), mm: 48 },
        { at: fDecode, pos: orbit(center, 4.3, 2.65, 16), look: new Vector3(0, 0.55, 0), mm: 38 },
        { at: fHow, pos: orbit(center, 5.2, 3.1, 40), look: new Vector3(0, 0.6, 0), mm: 34 },
        { at: fFurnace, pos: orbit(center, 4.2, 1.5, 12), look: new Vector3(0, 0.9, 0), mm: 36 },
        { at: len, pos: orbit(center, 2.4, 0.85, -8), look: new Vector3(0, 0.72, 0), mm: 30 },
      ]);

      const tmpM = new Matrix4();
      const tmpC = new Color();

      const pose = (t: number, camera: import("three").PerspectiveCamera) => {
        const sh = shake(t, [
          { at: fCarve + 8, amp: 0.45, len: 10 },
          { at: fFurnace + 18, amp: 0.8, len: 18 },
        ]);
        aim(camera, camRig(t), sh);

        const pMelt = easeInOut(seg(t, fMelt, fGrow));
        const pGrow = easeOut(seg(t, fGrow, fSlice));
        const pCarve = easeInOut(seg(t, fCarve, fThink));
        const pThink = easeOut(seg(t, fThink, fQuartz));
        const pQuartz = easeInOut(seg(t, fQuartz, fDecode));
        const pDecode = easeOut(seg(t, fDecode, fHow));
        const pFurnace = easeInOut(seg(t, fFurnace - 10, len));

        // Phase visibility & morph choreography (strictly monotonic per beat)
        const inOpeningGrain = t < fGrow + 10;
        const inQuartzReturn = t >= fQuartz - 12 && t < fDecode + 8;

        // 1. Quartz Grain (hero at start & returns during "mostly quartz / no moving gears")
        grain.group.visible = inOpeningGrain || inQuartzReturn;
        if (inOpeningGrain) {
          const slump = easeInOut(seg(t, fMelt + 4, fMelt + 32));
          grain.group.scale.set(
            1 + slump * 0.42,
            Math.max(0.08, 1 - slump * 0.88),
            1 + slump * 0.42,
          );
          grain.group.position.y = mix(0.68, 0.28, slump);
          grain.group.rotation.y = t * 0.008;
          (grain.core.material as MeshStandardMaterial).emissiveIntensity =
            0.35 + slump * 4.2;
          (grain.core.material as MeshStandardMaterial).emissive.set(
            slump > 0.2 ? "#ff6e1a" : "#55300e",
          );
        } else if (inQuartzReturn) {
          const qIn = easeOut(seg(t, fQuartz - 12, fQuartz + 12));
          const qOut = 1 - easeInOut(seg(t, fDecode - 14, fDecode + 6));
          const qVis = Math.min(qIn, qOut);
          grain.group.scale.setScalar(0.1 + 0.95 * qVis);
          grain.group.position.y = 0.68;
          grain.group.rotation.y = (t - fQuartz) * 0.006;
          (grain.core.material as MeshStandardMaterial).emissiveIntensity = 0.22;
          (grain.core.material as MeshStandardMaterial).emissive.set("#55300e");
        }

        // 2. Molten Silicon Puddle (during Melt + early Grow + Furnace finale)
        const moltenOpening =
          easeOut(seg(t, fMelt + 8, fMelt + 30)) *
          (1 - easeInOut(seg(t, fGrow + 18, fSlice - 8)));
        const moltenIntensity = Math.max(moltenOpening, pFurnace);
        moltenPool.visible = moltenIntensity > 0.02;
        moltenPool.scale.set(
          0.35 + 0.78 * moltenIntensity,
          0.4 + 0.6 * moltenIntensity,
          0.35 + 0.78 * moltenIntensity,
        );
        moltenTex.offset.set(t * 0.0025, t * 0.0018);
        moltenMat.emissiveIntensity = 1.6 + moltenIntensity * 2.8;

        // 3. Monocrystalline Silicon Ingot (rises spinning from molten pool)
        const ingotVisible = t >= fGrow - 4 && t < fSlice + 20;
        ingot.visible = ingotVisible;
        if (ingotVisible) {
          const shrinkOut = 1 - easeInOut(seg(t, fSlice + 4, fSlice + 20));
          ingot.scale.set(
            mix(0.45, 1.0, pGrow) * shrinkOut,
            Math.max(0.05, pGrow * 0.96 * shrinkOut),
            mix(0.45, 1.0, pGrow) * shrinkOut,
          );
          ingot.rotation.y = (t - fGrow) * 0.045;
        }

        // 4. Sliced Iridescent Wafers (fan out cleanly during Slice -> Carve)
        const wafersVisible = t >= fSlice + 4 && t < fThink + 10;
        waferGroup.visible = wafersVisible;
        if (wafersVisible) {
          const fan = easeOut(seg(t, fSlice + 6, fCarve - 6));
          const focusTop = easeInOut(seg(t, fCarve - 8, fCarve + 18));
          const fadeW = 1 - easeInOut(seg(t, fThink - 12, fThink + 8));
          for (let i = 0; i < wafers.length; i++) {
            const w = wafers[i];
            if (i === 0) {
              // Hero wafer glides horizontally flat into the EUV beam
              w.position.set(0, mix(1.45, 0.32, focusTop), mix(0, 0, focusTop));
              w.rotation.x = mix(0.28 * fan, 0, focusTop);
              w.rotation.y = t * 0.014;
              w.scale.setScalar(mix(1, 1.25, focusTop) * fadeW);
            } else {
              // Companion sliced wafers fan backward and recede cleanly
              const k = i / (wafers.length - 1);
              w.position.set(
                (i % 2 === 0 ? 1 : -1) * fan * 0.22 * k,
                mix(1.45 - i * 0.16, 0.36 + i * 0.22, fan) - focusTop * 1.4,
                -fan * (0.4 + k * 2.1) - focusTop * 2.2,
              );
              w.rotation.x = fan * (0.35 + k * 0.55);
              w.scale.setScalar(Math.max(0.001, (1 - focusTop * 0.85) * fadeW));
            }
          }
        }

        // 5. Violet EUV Laser Cone (carves the hero wafer)
        const euvOn =
          easeOut(seg(t, fCarve + 4, fCarve + 22)) *
          (1 - easeInOut(seg(t, fThink - 10, fThink + 10)));
        euvCone.visible = euvOn > 0.02;
        euvCone.scale.set(0.35 + 0.65 * euvOn, 1, 0.35 + 0.65 * euvOn);
        euvCone.rotation.y = t * 0.05;
        euvMat.opacity = euvOn * 0.44;

        // 6. Carved Silicon Micro-City & RGB Subpixel Matrix
        const inCityA = t >= fCarve + 12 && t < fQuartz + 4;
        const inCityB = t >= fDecode - 12 && t < fFurnace + 8;
        cityGroup.visible = inCityA || inCityB;
        if (cityGroup.visible) {
          const visA =
            easeOut(seg(t, fCarve + 16, fThink + 8)) *
            (1 - easeInOut(seg(t, fQuartz - 14, fQuartz + 2)));
          const visB =
            easeOut(seg(t, fDecode - 12, fDecode + 12)) *
            (1 - easeInOut(seg(t, fFurnace - 10, fFurnace + 6)));
          const cVis = Math.max(visA, visB);
          cityGroup.scale.setScalar(0.15 + 0.85 * cVis);
          const rgbMode = easeInOut(seg(t, fPixels - 8, fPixels + 24));

          let idx = 0;
          for (let gx = 0; gx < gridN; gx++) {
            for (let gz = 0; gz < gridN; gz++) {
              const wx = (gx - (gridN - 1) / 2) * 0.245;
              const wz = (gz - (gridN - 1) / 2) * 0.245;
              const diag = (gx + gz) / (2 * gridN);
              // Monotonic sweeping signal front across the die
              const wave = clamp01(1 - Math.abs(((t * 0.012) % 1.4) - diag) * 3.4);
              const h = (0.28 + wave * 1.45) * cVis;
              tmpM.makeScale(1, Math.max(0.05, h), 1);
              tmpM.setPosition(wx, 0.08 + h * 0.06, wz);
              cityCells.setMatrixAt(idx, tmpM);

              if (rgbMode > 0.2) {
                const isGold = (gx + gz) % 3 === 0;
                tmpC.set(isGold ? PAL.signalGate : PAL.signalHigh);
              } else {
                tmpC.copy(cellCols[(gx * 3 + gz) % 2]);
              }
              tmpC.multiplyScalar(0.28 + wave * 1.35);
              cityCells.setColorAt(idx, tmpC);
              idx++;
            }
          }
          cityCells.instanceMatrix.needsUpdate = true;
          if (cityCells.instanceColor) cityCells.instanceColor.needsUpdate = true;
        }

        // 7. Frozen Gears (briefly turn then seize dead still during "no moving gears")
        gearsGroup.visible = inQuartzReturn;
        if (inQuartzReturn) {
          const gIn = easeOut(seg(t, fQuartz + 4, fNoGears));
          const gFreeze = easeOut(seg(t, fNoGears - 18, fNoGears + 6));
          const gOut = 1 - easeInOut(seg(t, fDecode - 14, fDecode + 4));
          gearsGroup.scale.setScalar(Math.max(0.001, Math.min(gIn, gOut)));
          // Monotonic rotation that decelerates to a dead stop at fNoGears
          const angle = gFreeze * 1.15;
          gearMeshes[0].rotation.y = angle;
          gearMeshes[1].rotation.y = -angle * 1.45;
          gearMeshes[2].rotation.y = angle * 0.9;
        }

        // 8. Three Graphite Furnace Electrodes slamming down on "two-thousand-degree furnace"
        furnaceGroup.visible = pFurnace > 0.02;
        if (furnaceGroup.visible) {
          for (let i = 0; i < electrodes.length; i++) {
            electrodes[i].position.y = mix(5.2, 2.75, easeOut(pFurnace));
          }
          const arcOn = easeOut(seg(t, fFurnace + 8, fFurnace + 34));
          arcCore.scale.setScalar(0.15 + arcOn * 1.65);
          (arcCore.material as MeshStandardMaterial).emissiveIntensity =
            2.0 + arcOn * 6.5;
        }

        // Dynamic hero interactive point light follows the active physical event!
        if (pFurnace > 0.1) {
          heroLight.color.set("#ff8b2b");
          heroLight.intensity = 2.5 + pFurnace * 10.5;
        } else if (euvOn > 0.05) {
          heroLight.color.set(PAL.euvViolet);
          heroLight.intensity = euvOn * 8.0;
        } else if (moltenOpening > 0.05) {
          heroLight.color.set("#ff6e1c");
          heroLight.intensity = moltenOpening * 9.5;
        } else if (cityGroup.visible) {
          heroLight.color.set(PAL.signalHigh);
          heroLight.intensity = 2.6 + pDecode * 2.2;
        } else {
          heroLight.color.set("#ffd9a8");
          heroLight.intensity = 1.4 + pMelt * 2.0 + pCarve * 1.0 + pThink * 1.0 + pQuartz * 0.4;
        }
      };

      return { root, pose };
    };
  }, [fMelt, fGrow, fSlice, fCarve, fThink, fQuartz, fNoGears, fDecode, fPixels, fHow, fFurnace, len]);

  return (
    <AbsoluteFill>
      <Stage3D
        mood="lab"
        bgColor={PAL.bgLab}
        fogDensity={0.028}
        exposure={0.86}
        build={build}
      >
        <CinemaLabel
          text="QUARTZ SAND (SiO₂)"
          sub="SILICON + OXYGEN"
          color={C.gold}
          from={8}
          to={fMelt - 6}
          position="top-left"
        />
        <CinemaLabel
          text="1,425 °C CRYSTAL PULL"
          sub="MONOCRYSTALLINE SILICON"
          color={C.cyan}
          from={fGrow + 6}
          to={fSlice - 4}
          position="top-left"
        />
        <CinemaLabel
          text="13.5 nm EUV LIGHT"
          sub="NANOSCALE LITHOGRAPHY"
          color="#b98aff"
          from={fCarve + 4}
          to={fThink + 24}
          position="top-left"
        />
        <CinemaLabel
          text="NO BRAIN · NO GEARS"
          sub="SOLID CRYSTALLINE STONE"
          color={C.gold}
          from={fQuartz + 4}
          to={fDecode - 8}
          position="top-left"
        />
        <CinemaLabel
          text="DECODING THIS FRAME"
          sub="BILLIONS OF CARVED SWITCHES"
          color={C.cyan}
          from={fDecode + 4}
          to={fHow - 6}
          position="top-left"
        />
        <CinemaLabel
          text="2,000 °C ARC FURNACE"
          sub="WHERE THOUGHT BEGINS"
          color="#ff8c38"
          from={fFurnace + 4}
          to={len - 8}
          position="top-left"
        />

        <Sequence from={fHow} durationInFrames={Math.max(30, howEnd - fHow)} hidden>
          <KineticPunch
            word="HOW?"
            sub="DEAD STONE → REASONING & MEMORY"
            color={C.cyan}
            accent="question"
          />
        </Sequence>
        <ChapterFade durationInFrames={len} fadeIn={14} fadeOut={14} />
      </Stage3D>
    </AbsoluteFill>
  );
};

// Local clean translucent material helper for additive EUV cone
function MeshBasicMaterialColor(hex: string) {
  return new MeshStandardMaterial({
    color: new Color(hex),
    emissive: new Color(hex),
    emissiveIntensity: 1.15,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: 2,
  });
}
