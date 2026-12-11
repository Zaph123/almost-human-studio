import {NOTE} from '../animations/favor-interaction';
import type {Point} from '../characters/AlmostHuman';

export const PaperNote = ({position,rotation}: {position: Point;rotation: number}) => (
  <g data-prop="paper-note" transform={`translate(${position.x} ${position.y}) rotate(${rotation})`}>
    <rect width={NOTE.width} height={NOTE.height} rx={1.5} fill="#ffffff" stroke="#000000" strokeWidth={2.6} />
    <path d="M 12 15 H 46 M 12 24 H 40" fill="none" stroke="#000000" strokeWidth={2.2} strokeLinecap="round" />
  </g>
);
