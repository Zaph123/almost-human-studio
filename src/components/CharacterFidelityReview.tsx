import {AbsoluteFill, Img, staticFile} from 'remotion';
import {AlmostHuman} from '../characters/AlmostHuman';

export const CharacterNeutralReview = () => (
  <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
    <AlmostHuman width={416} height={1440} />
  </AbsoluteFill>
);

// Same raster size as CharacterNeutralReview, used to check exported SVG parity.
export const CharacterSvgReview = () => (
  <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
    <Img src={staticFile('assets/characters/almost-human-neutral.svg')} width={416} height={1440} />
  </AbsoluteFill>
);

export const CharacterFidelityReview = () => (
  <AbsoluteFill style={{backgroundColor: '#ffffff', color: '#111111', fontFamily: 'Arial, sans-serif'}}>
    <div style={{position: 'absolute', top: 42, left: 64, fontSize: 34, fontWeight: 700}}>Almost-Human / Neutral fidelity review</div>
    <div style={{position: 'absolute', top: 90, left: 64, fontSize: 17, color: '#555555'}}>Phase 1 · Static reconstruction · Original reference takes precedence · Creative approval pending</div>
    <div style={{position: 'absolute', top: 146, left: 92, width: 400, textAlign: 'center'}}>
      <div style={{fontSize: 22, fontWeight: 700}}>Original neutral figure</div>
      <div style={{fontSize: 14, marginTop: 9}}>Original sheet crop: x24 y112 · 208 × 720 px</div>
    </div>
    <div style={{position: 'absolute', top: 146, left: 708, width: 400, textAlign: 'center'}}>
      <div style={{fontSize: 22, fontWeight: 700}}>Reconstructed SVG rig</div>
      <div style={{fontSize: 14, marginTop: 9}}>Default React pose · identical coordinate scale</div>
    </div>
    <div style={{position: 'absolute', top: 214, left: 188, width: 208, height: 720}}>
      <Img src={staticFile('assets/characters/original-neutral-crop.png')} width={208} height={720} />
    </div>
    <AlmostHuman width={208} height={720} style={{position: 'absolute', top: 214, left: 804}} />
    <div style={{position: 'absolute', top: 955, left: 64, right: 64, fontSize: 15, color: '#555555', textAlign: 'center'}}>
      Both panels use 1 source pixel = 1 SVG unit. Reference shadow retained only in the crop; no character raster in the rig.
    </div>
  </AbsoluteFill>
);
