import type {CSSProperties} from 'react';

export type Point = Readonly<{x: number; y: number}>;
export type CubicLimb = Readonly<{control1: Point; control2: Point; end: Point}>;
export type HeadPose = Readonly<{x: number; y: number; rotation: number}>;
export type Eye = Readonly<{x: number; y: number; rx: number; ry: number; rotation: number}>;
export type Mouth = Readonly<{start: Point; end: Point; width: number}>;
export type PartTransform = Readonly<{x: number; y: number; rotation: number; scaleX: number; scaleY: number}>;
export type Torso = Readonly<{shoulder: Point; hip: Point; control1: Point; control2: Point}>;

// Units match original-character.webp pixels. Left/right mean screen-left/right.
export const CHARACTER_VIEW_BOX = '24 112 208 720';
export const NEUTRAL = {
  head: {x: 127.12, y: 208.49, rotation: -35.84},
  leftEye: {x: -43.38, y: -9.39, rx: 7.94, ry: 14.81, rotation: 8.71},
  rightEye: {x: 50.88, y: 5.71, rx: 7.90, ry: 15.63, rotation: 8.48},
  mouth: {start: {x: -18.0, y: 33.17}, end: {x: 9.68, y: 36.23}, width: 5.2},
  neck: {control1: {x: 125, y: 350}, control2: {x: 125, y: 290}},
  torso: {shoulder: {x: 125, y: 420}, hip: {x: 125, y: 585}, control1: {x: 125, y: 475}, control2: {x: 125, y: 530}},
  leftArm: {control1: {x: 78.30, y: 477.67}, control2: {x: 81.33, y: 535.33}, end: {x: 75.5, y: 593}},
  rightArm: {control1: {x: 171.39, y: 477.67}, control2: {x: 167.72, y: 535.33}, end: {x: 173.5, y: 593}},
  leftLeg: {control1: {x: 108.35, y: 657.33}, control2: {x: 105.56, y: 729.67}, end: {x: 94, y: 802}},
  rightLeg: {control1: {x: 140.18, y: 657.33}, control2: {x: 145.51, y: 729.67}, end: {x: 154, y: 802}},
  part: {x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1},
} as const;

// Smooth cubic contour fitted from 16 measured radial samples of the original.
// It is deliberately not replaced by a mathematically perfect ellipse.
const HEAD_OUTLINE = 'M 96.75 0 C 96.75 11.32 89.36 25.21 81.99 33.96 C 74.61 42.71 61.91 47.88 52.5 52.5 C 43.09 57.12 34.29 59.71 25.54 61.67 C 16.79 63.63 8.51 64.25 0 64.25 C -8.51 64.25 -16.73 63.57 -25.54 61.67 C -34.35 59.77 -43.45 57.48 -52.86 52.86 C -62.27 48.24 -74.76 42.77 -81.99 33.96 C -89.22 25.15 -96.25 11.32 -96.25 0 C -96.25 -11.32 -89.22 -25.15 -81.99 -33.96 C -74.76 -42.77 -62.33 -48.39 -52.86 -52.86 C -43.39 -57.33 -33.97 -59.02 -25.16 -60.75 C -16.35 -62.48 -8.39 -63.25 0 -63.25 C 8.39 -63.25 16.35 -62.48 25.16 -60.75 C 33.97 -59.02 43.39 -57.33 52.86 -52.86 C 62.33 -48.39 74.67 -42.77 81.99 -33.96 C 89.3 -25.15 96.75 -11.32 96.75 0 Z';
const LEFT_FOOT = 'M 1 -8 C -10 -10 -23 -8 -31 -3 C -40 3 -36 12 -25 12 C -15 12 -3 9 4 5 C 8 2 6 -6 1 -8 Z';
const RIGHT_FOOT = 'M 0 -8 C 11 -10 25 -5 33 0 C 41 7 36 12 26 12 C 16 12 4 9 -2 6 C -6 4 -5 -5 0 -8 Z';

export type AlmostHumanProps = {
  width?: number | string;
  height?: number | string;
  viewBox?: string;
  style?: CSSProperties;
  head?: Partial<HeadPose>;
  leftEye?: Partial<Eye>;
  rightEye?: Partial<Eye>;
  mouth?: Partial<Mouth>;
  neck?: Partial<Pick<CubicLimb, 'control1' | 'control2'>>;
  torso?: Partial<Torso>;
  leftArm?: Partial<CubicLimb>;
  rightArm?: Partial<CubicLimb>;
  leftLeg?: Partial<CubicLimb>;
  rightLeg?: Partial<CubicLimb>;
  leftHand?: Partial<PartTransform>;
  rightHand?: Partial<PartTransform>;
  leftFoot?: Partial<PartTransform>;
  rightFoot?: Partial<PartTransform>;
};

const curve = (start: Point, limb: CubicLimb) =>
  `M ${start.x} ${start.y} C ${limb.control1.x} ${limb.control1.y} ${limb.control2.x} ${limb.control2.y} ${limb.end.x} ${limb.end.y}`;

const partTransform = (anchor: Point, part: PartTransform) =>
  `translate(${anchor.x + part.x} ${anchor.y + part.y}) rotate(${part.rotation}) scale(${part.scaleX} ${part.scaleY})`;

const EyeShape = ({eye}: {eye: Eye}) => (
  <ellipse cx={eye.x} cy={eye.y} rx={eye.rx} ry={eye.ry}
    transform={`rotate(${eye.rotation} ${eye.x} ${eye.y})`} fill="#000000" />
);

export const AlmostHuman = (props: AlmostHumanProps) => {
  const head = {...NEUTRAL.head, ...props.head};
  const torso = {...NEUTRAL.torso, ...props.torso};
  const neck = {...NEUTRAL.neck, ...props.neck};
  const mouth = {...NEUTRAL.mouth, ...props.mouth};
  const leftArm = {...NEUTRAL.leftArm, ...props.leftArm};
  const rightArm = {...NEUTRAL.rightArm, ...props.rightArm};
  const leftLeg = {...NEUTRAL.leftLeg, ...props.leftLeg};
  const rightLeg = {...NEUTRAL.rightLeg, ...props.rightLeg};

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={props.viewBox ?? CHARACTER_VIEW_BOX}
      width={props.width ?? 208} height={props.height ?? 720}
      preserveAspectRatio="xMidYMid meet" style={props.style} role="img" aria-label="Almost-Human, neutral character">
      {/* Raster measurements name pixel centers; SVG coordinates name pixel edges. */}
      <g transform="translate(0.5 0.5)">
      <g fill="none" stroke="#000000" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round">
        <path data-part="neck" d={curve(torso.shoulder, {...neck, end: head})} />
        <path data-part="torso" d={curve(torso.shoulder, {...torso, end: torso.hip})} />
        <path data-part="left-arm" d={curve(torso.shoulder, leftArm)} />
        <path data-part="right-arm" d={curve(torso.shoulder, rightArm)} />
        <path data-part="left-leg" d={curve(torso.hip, leftLeg)} />
        <path data-part="right-leg" d={curve(torso.hip, rightLeg)} />
      </g>
      <g data-part="left-hand" transform={partTransform(leftArm.end, {...NEUTRAL.part, ...props.leftHand})}>
        <ellipse rx={11.5} ry={15.5} fill="#000000" />
      </g>
      <g data-part="right-hand" transform={partTransform(rightArm.end, {...NEUTRAL.part, ...props.rightHand})}>
        <ellipse rx={11.3} ry={15.5} fill="#000000" />
      </g>
      <g data-part="left-foot" transform={partTransform(leftLeg.end, {...NEUTRAL.part, ...props.leftFoot})}>
        <path d={LEFT_FOOT} fill="#000000" />
      </g>
      <g data-part="right-foot" transform={partTransform(rightLeg.end, {...NEUTRAL.part, ...props.rightFoot})}>
        <path d={RIGHT_FOOT} fill="#000000" />
      </g>
      <g data-part="head" transform={`translate(${head.x} ${head.y}) rotate(${head.rotation})`}>
        <path d={HEAD_OUTLINE} fill="#ffffff" stroke="#000000" strokeWidth={8.5} strokeLinejoin="round" />
        <g data-part="left-eye"><EyeShape eye={{...NEUTRAL.leftEye, ...props.leftEye}} /></g>
        <g data-part="right-eye"><EyeShape eye={{...NEUTRAL.rightEye, ...props.rightEye}} /></g>
        <path data-part="mouth" d={`M ${mouth.start.x} ${mouth.start.y} L ${mouth.end.x} ${mouth.end.y}`}
          fill="none" stroke="#000000" strokeWidth={mouth.width} strokeLinecap="round" />
      </g>
      </g>
    </svg>
  );
};
