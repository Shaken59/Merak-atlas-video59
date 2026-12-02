import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_FAMILY } from "../config";

type Props = {
  lines: string[];
  accentLine?: number;
  startDelay?: number;
};

export const AnimatedTitle: React.FC<Props> = ({
  lines,
  accentLine,
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

  // En uzun satıra göre yazı boyutu: ekrana sığsın
  const maxChars = Math.max(...lines.map((l) => l.length));
  const fontSize = Math.min(150, Math.floor(900 / (maxChars * 0.8)));

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.04,
      }}
    >
      {lines.map((line, i) => {
        const s = spring({
          frame: frame - startDelay - i * 8,
          fps,
          config: { damping: 14, stiffness: 110, mass: 0.8 },
        });
        const y = interpolate(s, [0, 1], [90, 0]);
        const opacity = interpolate(s, [0, 0.6], [0, 1], clamp);
        const blur = interpolate(s, [0, 1], [18, 0], clamp);
        const spacing = interpolate(s, [0, 1], [0.3, 0.02], clamp);
        const isAccent = i === accentLine;

        return (
          <div
            key={i}
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize,
              whiteSpace: "nowrap",
              letterSpacing: `${spacing}em`,
              opacity,
              transform: `translateY(${y}px)`,
              filter: `blur(${blur}px) drop-shadow(0 0 28px ${
                isAccent ? COLORS.pink + "99" : "#00000099"
              })`,
              color: isAccent ? "transparent" : COLORS.text,
              background: isAccent
                ? `linear-gradient(90deg, ${COLORS.pink}, ${COLORS.orange}, ${COLORS.accent})`
                : undefined,
              WebkitBackgroundClip: isAccent ? "text" : undefined,
              backgroundClip: isAccent ? "text" : undefined,
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};
