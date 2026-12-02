import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY, SceneConfig } from "../config";
import { AnimatedTitle } from "./AnimatedTitle";

export const Scene: React.FC<{ scene: SceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kicker = spring({ frame, fps, config: { damping: 200 } });
  const barWidth = interpolate(kicker, [0, 1], [0, 200]);
  const footer = spring({ frame: frame - 45, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 80px",
        paddingBottom: 220, // altyazılara yer bırak
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 34,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 38,
            letterSpacing: "0.45em",
            paddingLeft: "0.45em",
            color: COLORS.cyan,
            opacity: kicker,
            transform: `translateY(${interpolate(kicker, [0, 1], [-24, 0])}px)`,
            textShadow: `0 0 20px ${COLORS.cyan}88`,
          }}
        >
          {scene.kicker}
        </div>
        <div
          style={{
            height: 4,
            width: barWidth,
            background: `linear-gradient(90deg, ${COLORS.pink}, ${COLORS.cyan})`,
          }}
        />
        <AnimatedTitle
          lines={scene.lines}
          accentLine={scene.accentLine}
          startDelay={6}
        />
        {scene.footer ? (
          <div
            style={{
              marginTop: 24,
              padding: "16px 36px",
              border: `3px solid ${COLORS.accent}`,
              borderRadius: 999,
              fontFamily: FONT_FAMILY,
              fontSize: 40,
              letterSpacing: "0.15em",
              color: COLORS.accent,
              opacity: Math.min(1, Math.max(0, footer)),
              transform: `scale(${interpolate(footer, [0, 1], [0.7, 1])})`,
            }}
          >
            {scene.footer}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
