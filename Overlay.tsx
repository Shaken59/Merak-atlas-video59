import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// Sinematik katman: vinyet + film greni + açılışta yukarı/aşağı kayan siyah bantlar
export const Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const barHeight = interpolate(frame, [0, 28], [560, 90], {
    extrapolateRight: "clamp",
  });

  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      <AbsoluteFill style={{ opacity: 0.1, mixBlendMode: "overlay" }}>
        <svg width="100%" height="100%">
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves={2}
              seed={frame % 10}
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: barHeight,
          background: "#000",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: barHeight,
          background: "#000",
        }}
      />
    </>
  );
};
