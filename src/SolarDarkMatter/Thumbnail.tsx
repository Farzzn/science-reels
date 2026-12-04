import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const SolarDarkMatterThumbnail: React.FC = () => (
  <AbsoluteFill style={{ background: "#000000" }}>
    <Img
      src={staticFile("solardarkmatter/thumbnail.png")}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
      }}
    />
  </AbsoluteFill>
);
