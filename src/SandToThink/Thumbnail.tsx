import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const SandToThinkThumbnail: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000000" }}>
    <Img
      src={staticFile("sandtothink/thumbnail.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
