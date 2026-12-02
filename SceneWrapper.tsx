import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, TRANSITION_FRAMES } from "../config";

// Her sahneye giriş/çıkış geçişi: fade + blur + hafif zoom + ışık parlaması
export const SceneWrapper: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
}> = ({ children, durationInFrames }) => {
  const frame = useCurrentFrame();
  const t = TRANSITION_FRAMES;
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

  const input = [0, t, durationInFrames - t, durationInFrames];
  const opacity = interpolate(frame, input, [0, 1, 1, 0], clamp);
  const blur = interpolate(frame, input, [14, 0, 0, 14], clamp);
  const scale = interpolate(frame, [0, durationInFrames], [1.05, 0.98], clamp);
  const flash = interpolate(frame, [0, 4, t + 6], [0, 0.35, 0], clamp);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity,
          filter: `blur(${blur}px)`,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: flash,
          background: `linear-gradient(135deg, ${COLORS.pink}, ${COLORS.orange})`,
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};
