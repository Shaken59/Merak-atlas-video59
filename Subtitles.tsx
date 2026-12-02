import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, Caption, FONT_FAMILY } from "../config";

const normalize = (w: string) => w.replace(/[.,!?…:;]/g, "").toLocaleLowerCase("tr");

const CaptionLine: React.FC<{ caption: Caption }> = ({ caption }) => {
  const frame = useCurrentFrame(); // Sequence içinde yerel kare
  const { fps } = useVideoConfig();
  const total = caption.to - caption.from;
  const words = caption.text.split(" ");
  const step = Math.max(2, Math.min(6, Math.floor((total * 0.5) / words.length)));
  const highlights = (caption.highlight ?? []).map(normalize);

  const fadeOut = interpolate(frame, [total - 8, total], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 380, // Shorts arayüzünün (alt butonlar) üstünde kalsın
        paddingLeft: 90,
        paddingRight: 90,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px 18px",
        }}
      >
        {words.map((w, i) => {
          const s = spring({
            frame: frame - i * step,
            fps,
            config: { damping: 12, stiffness: 200 },
          });
          const isHl = highlights.includes(normalize(w));
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 62,
                color: isHl ? COLORS.accent : COLORS.text,
                opacity: Math.min(1, Math.max(0, s)),
                transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px) scale(${interpolate(
                  s,
                  [0, 1],
                  [0.6, isHl ? 1.08 : 1]
                )})`,
                textShadow:
                  "0 4px 0 rgba(0,0,0,0.55), 0 0 30px rgba(0,0,0,0.85)",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Subtitles: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  return (
    <>
      {captions.map((c) => (
        <Sequence
          key={c.from}
          from={c.from}
          durationInFrames={c.to - c.from}
          layout="none"
        >
          <CaptionLine caption={c} />
        </Sequence>
      ))}
    </>
  );
};
