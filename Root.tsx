import React from "react";
import { Composition } from "remotion";
import { GTA6Short } from "./GTA6Short";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./config";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="GTA6Short"
      component={GTA6Short}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
