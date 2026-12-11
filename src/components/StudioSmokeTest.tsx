import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

// Pipeline-only geometry. This deliberately makes no character design decisions.
export const StudioSmokeTest = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
      <svg width="720" height="1280" viewBox="0 0 720 1280">
        <circle
          cx={interpolate(frame, [0, (durationInFrames - 1) / 2, durationInFrames - 1], [160, 560, 160], {
            easing: Easing.inOut(Easing.quad),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}
          cy="640"
          r="56"
          fill="#000000"
        />
      </svg>
    </AbsoluteFill>
  );
};
