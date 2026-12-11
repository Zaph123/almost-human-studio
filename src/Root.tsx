import {Episode001ASmallFavor} from './episodes/Episode001ASmallFavor';
import {Composition, Still} from 'remotion';
import {StudioSmokeTest} from './components/StudioSmokeTest';
import {CharacterFidelityReview, CharacterNeutralReview, CharacterSvgReview} from './components/CharacterFidelityReview';
import {CharacterMotionReview} from './components/CharacterMotionReview';
import {FavorInteractionTest} from './episodes/FavorInteractionTest';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Episode001ASmallFavor" component={Episode001ASmallFavor} durationInFrames={624} fps={24} width={720} height={1280} defaultProps={{captions:true}} />
      <Composition id="FavorInteractionTest" component={FavorInteractionTest}
        durationInFrames={120} fps={24} width={720} height={1280} />
      <Composition id="CharacterMotionReview" component={CharacterMotionReview}
        durationInFrames={432} fps={24} width={720} height={1280} />
      <Composition id="CharacterFidelityReview" component={CharacterFidelityReview}
        durationInFrames={1} fps={24} width={1200} height={1000} />
      <Still id="CharacterNeutralReview" component={CharacterNeutralReview} width={416} height={1440} />
      <Still id="CharacterSvgReview" component={CharacterSvgReview} width={416} height={1440} />
      <Composition
        id="StudioSmokeTest"
        component={StudioSmokeTest}
        durationInFrames={120}
        fps={24}
        width={720}
        height={1280}
      />
    </>
  );
};

