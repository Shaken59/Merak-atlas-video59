import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();

  const drift = Math.sin(frame / 70);
  const drift2 = Math.cos(frame / 90);
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.14]);
  const sunY = 1150 + drift * 18;

  const stripes = Array.from({ length: 7 }).map((_, i) => (
    <rect
      key={i}
      x={0}
      y={sunY + 30 + i * 46}
      width={width}
      height={6 + i * 5}
      fill="black"
    />
  ));

  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, #05020d 0%, #1a0838 45%, #4a0f4f 72%, #ff5a5f22 100%)`,
        }}
      />

      {/* hareketli neon ışık hüzmeleri */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(700px 700px at ${30 + drift * 12}% ${28 + drift2 * 6}%, ${COLORS.purple}66, transparent 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(800px 800px at ${72 + drift2 * 10}% ${62 + drift * 5}%, ${COLORS.pink}55, transparent 70%)`,
        }}
      />

      {/* synthwave güneşi */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="sunGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={COLORS.accent} />
            <stop offset="0.5" stopColor={COLORS.orange} />
            <stop offset="1" stopColor={COLORS.pink} />
          </linearGradient>
          <mask id="sunMask">
            <rect width={width} height={height} fill="white" />
            {stripes}
          </mask>
        </defs>
        <circle
          cx={width / 2}
          cy={sunY}
          r={330}
          fill="url(#sunGrad)"
          mask="url(#sunMask)"
          opacity={0.5}
        />
        <rect
          x={0}
          y={sunY + 330}
          width={width}
          height={height}
          fill="#05020d"
          opacity={0.9}
        />
        <line
          x1={0}
          x2={width}
          y1={sunY + 330}
          y2={sunY + 330}
          stroke={COLORS.cyan}
          strokeWidth={3}
          opacity={0.7}
        />
      </svg>
    </AbsoluteFill>
  );
};
