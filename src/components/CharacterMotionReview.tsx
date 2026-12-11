import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {AlmostHuman} from '../characters/AlmostHuman';
import {getMotionReviewState} from '../animations/character-motion';

export const CharacterMotionReview = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {label, detail, pose} = getMotionReviewState(frame, fps);
  return (
    <AbsoluteFill style={{backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif'}}>
      <div style={{position: 'absolute', left: 40, top: 48, fontSize: 24, color: '#444444'}}>{label}</div>
      <div style={{position: 'absolute', left: 40, top: 83, fontSize: 14, color: '#777777'}}>{detail}</div>
      <AlmostHuman {...pose} viewBox="-45 20 400 850" width={560} height={1190}
        style={{position: 'absolute', left: 80, top: 30}} />
      <div style={{position: 'absolute', left: 40, bottom: 28, fontSize: 13, color: '#777777'}}>
        Character motion review · silent · static camera
      </div>
    </AbsoluteFill>
  );
};
