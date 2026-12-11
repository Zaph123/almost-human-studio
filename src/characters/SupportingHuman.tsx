import type {Point} from './AlmostHuman';

export const SUPPORT_HIP_Y = 1061-Math.sqrt(267**2-22**2);
export type SupportingPose = {
  x: number; bob: number;
  leftFoot: Point; rightFoot: Point;
  leftPlanted: boolean; rightPlanted: boolean;
  offeringHand: Point; freeHand: Point;
};

// Fixed-length two-segment geometry for this simple supporting character only.
export const bentJoint = (root: Point, end: Point, length: number, sign: number): Point => {
  const dx=end.x-root.x, dy=end.y-root.y, distance=Math.hypot(dx,dy);
  if (distance>2*length+1e-6 || distance<1e-6) throw new Error('Supporting-human limb target outside authored reach');
  const height=Math.sqrt(Math.max(0,length*length-distance*distance/4));
  return {x:(root.x+end.x)/2-sign*dy/distance*height,y:(root.y+end.y)/2+sign*dx/distance*height};
};

const points = (a: Point,b: Point,c: Point) => `${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`;

export const SupportingHuman = ({pose}: {pose: SupportingPose}) => {
  const shoulder = {x:pose.x,y:610+pose.bob}, hip = {x:pose.x,y:SUPPORT_HIP_Y+pose.bob};
  const elbow = bentJoint(shoulder,pose.offeringHand,145,-1);
  const freeElbow = bentJoint(shoulder,pose.freeHand,115,-1);
  const leftKnee = bentJoint(hip,pose.leftFoot,135,1);
  const rightKnee = bentJoint(hip,pose.rightFoot,135,1);
  return (
    <g data-character="supporting-human" stroke="#000000" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <polyline data-part="right-leg" points={points(hip,rightKnee,pose.rightFoot)} />
      <polyline data-part="left-leg" points={points(hip,leftKnee,pose.leftFoot)} />
      <ellipse cx={pose.leftFoot.x-7} cy={pose.leftFoot.y} rx={21} ry={7} fill="#000000" stroke="none" />
      <ellipse cx={pose.rightFoot.x-7} cy={pose.rightFoot.y} rx={21} ry={7} fill="#000000" stroke="none" />
      <path d={`M ${hip.x} ${hip.y} L ${shoulder.x} ${shoulder.y} L ${pose.x} ${558+pose.bob}`} />
      <polyline data-part="free-arm" points={points(shoulder,freeElbow,pose.freeHand)} />
      <polyline data-part="offering-arm" points={points(shoulder,elbow,pose.offeringHand)} />
      <circle cx={pose.freeHand.x} cy={pose.freeHand.y} r={9} fill="#000000" stroke="none" />
      <circle cx={pose.offeringHand.x} cy={pose.offeringHand.y} r={9} fill="#000000" stroke="none" />
      <g transform={`translate(${pose.x} ${510+pose.bob})`}>
        <circle r={48} fill="#ffffff" strokeWidth={9} />
        <ellipse cx={-18} cy={-7} rx={4.5} ry={7} fill="#000000" stroke="none" />
        <ellipse cx={7} cy={-7} rx={4.5} ry={7} fill="#000000" stroke="none" />
        <path d="M -20 14 Q -6 25 8 14" strokeWidth={4} />
      </g>
    </g>
  );
};
