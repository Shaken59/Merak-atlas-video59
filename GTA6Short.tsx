import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
} from "remotion";
import {
  CAPTIONS,
  COLORS,
  DURATION_IN_FRAMES,
  MUSIC,
  SCENES,
  TRANSITION_FRAMES,
} from "./config";
import { Background } from "./components/Background";
import { Overlay } from "./components/Overlay";
import { Scene } from "./components/Scene";
import { SceneWrapper } from "./components/SceneWrapper";
import { Subtitles } from "./components/Subtitles";

export const GTA6Short: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Background />

      {SCENES.map((scene, i) => {
        // Son sahne hariç, her sahne bir sonrakinin içine biraz uzanır (çapraz geçiş).
        const extra = i < SCENES.length - 1 ? TRANSITION_FRAMES : 0;
        const duration = scene.duration + extra;
        return (
          <Sequence
            key={scene.id}
            name={scene.id}
            from={scene.from}
            durationInFrames={duration}
          >
            <SceneWrapper durationInFrames={duration}>
              <Scene scene={scene} />
            </SceneWrapper>
          </Sequence>
        );
      })}

      <Subtitles captions={CAPTIONS} />
      <Overlay />

      {MUSIC.src ? (
        <Audio
          src={staticFile(MUSIC.src)}
          volume={(f) =>
            interpolate(
              f,
              [
                0,
                MUSIC.fadeInFrames,
                DURATION_IN_FRAMES - MUSIC.fadeOutFrames,
                DURATION_IN_FRAMES,
              ],
              [0, MUSIC.volume, MUSIC.volume, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
