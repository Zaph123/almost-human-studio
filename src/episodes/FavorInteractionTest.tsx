import {AbsoluteFill,useCurrentFrame,useVideoConfig} from 'remotion';
import {AlmostHuman} from '../characters/AlmostHuman';
import {SupportingHuman} from '../characters/SupportingHuman';
import {PaperNote} from '../components/PaperNote';
import {getFavorInteraction,LEAD} from '../animations/favor-interaction';

export const FavorInteractionTest = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const {leadPose,support,note}=getFavorInteraction(frame,fps);
  return (
    <AbsoluteFill style={{backgroundColor:'#ffffff'}}>
      <svg width={720} height={1280} viewBox="0 0 720 1280">
        <g transform={`translate(${LEAD.x} ${LEAD.y})`}>
          <AlmostHuman {...leadPose} width={208*LEAD.scale} height={720*LEAD.scale}
            viewBox="24 112 208 720" style={{overflow:'visible'}} />
        </g>
        <SupportingHuman pose={support} />
        <PaperNote position={note.position} rotation={note.rotation} />
      </svg>
    </AbsoluteFill>
  );
};
