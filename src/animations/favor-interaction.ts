import {Easing, interpolate} from 'remotion';
import {NEUTRAL, type AlmostHumanProps, type Point} from '../characters/AlmostHuman';
import {SUPPORT_HIP_Y,type SupportingPose} from '../characters/SupportingHuman';

export const LEAD = {x: 80, y: 155, scale: 1.3} as const;
export const NOTE = {width: 60, height: 46, grip: {x: 60, y: 23}, neckT: 0.28} as const;
export const ATTACH_SECOND = 2.875;
export const RELEASE_SECOND = 3.125;

const eased = (seconds: number, times: number[], values: number[]) =>
  interpolate(seconds, times, values, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.42, 0, 0.25, 1)});
const mix = (a: Point, b: Point, amount: number): Point => ({x: a.x + (b.x-a.x)*amount, y: a.y + (b.y-a.y)*amount});
export const turn = (p: Point, degrees: number): Point => {
  const angle = degrees*Math.PI/180;
  return {x: p.x*Math.cos(angle)-p.y*Math.sin(angle), y: p.x*Math.sin(angle)+p.y*Math.cos(angle)};
};
const add = (a: Point, b: Point): Point => ({x: a.x+b.x, y: a.y+b.y});

export const cubicPoint = (a: Point, b: Point, c: Point, d: Point, t: number): Point => {
  const u = 1-t;
  return {x: u**3*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t**3*d.x,
    y: u**3*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t**3*d.y};
};

const swingFoot = (seconds: number, start: number, end: number, from: number, to: number): Point => {
  const u = Math.max(0,Math.min(1,(seconds-start)/(end-start)));
  const phase = u*u*(3-2*u);
  return {x: from+(to-from)*phase, y: 1061-28*Math.sin(Math.PI*u)};
};

export const neckAttachment = (pose: AlmostHumanProps): {position: Point; rotation: number} => {
  const head = {...NEUTRAL.head, ...pose.head};
  const neck = {...NEUTRAL.neck, ...pose.neck};
  const a = NEUTRAL.torso.shoulder, b = neck.control1, c = neck.control2, t = NOTE.neckT, u = 1-t;
  const p = cubicPoint(a,b,c,head,t);
  const tangent = {x: 3*u*u*(b.x-a.x)+6*u*t*(c.x-b.x)+3*t*t*(head.x-c.x),
    y: 3*u*u*(b.y-a.y)+6*u*t*(c.y-b.y)+3*t*t*(head.y-c.y)};
  const length = Math.hypot(tangent.x,tangent.y);
  // Place the paper on the right edge of the stroke, not floating beside its centerline.
  return {position: {x: LEAD.x+(p.x+0.5-24)*LEAD.scale-tangent.y/length*5.5*LEAD.scale,
    y: LEAD.y+(p.y+0.5-112)*LEAD.scale+tangent.x/length*5.5*LEAD.scale},
    rotation: Math.atan2(tangent.y,tangent.x)*180/Math.PI+90};
};

export const getFavorInteraction = (frame: number, fps: number) => {
  const seconds = frame/fps;
  const rootX = interpolate(seconds,[0,1.1,1.45],[750,525,509],{
    easing:[Easing.linear,Easing.bezier(0.2,0.7,0.3,1)],extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  let leftFoot: Point = {x:712,y:1061}, rightFoot: Point = {x:788,y:1061};
  let leftPlanted = true, rightPlanted = false;
  if (seconds < 0.55) {
    rightFoot=swingFoot(seconds,0,0.55,788,563);
  } else if (seconds < 1.1) {
    rightFoot={x:563,y:1061};leftFoot=swingFoot(seconds,0.55,1.1,712,487);
    leftPlanted=false;rightPlanted=true;
  } else if (seconds < 1.45) {
    leftFoot={x:487,y:1061};rightFoot=swingFoot(seconds,1.1,1.45,563,531);
  } else {
    leftFoot={x:487,y:1061};rightFoot={x:531,y:1061};rightPlanted=true;
  }
  const stance = leftPlanted ? leftFoot : rightFoot;
  const bob = 1061-Math.sqrt(267**2-(rootX-stance.x)**2)-SUPPORT_HIP_Y;
  const acknowledgement = eased(seconds,[0,1.55,1.78,1.98],[0,0,1,0]);
  const nod = eased(seconds,[0,2.02,2.18,2.38,2.55],[0,0,1,-0.15,0]);
  const burden = eased(seconds,[0,3.1,3.23,3.7,3.93,4.08],[0,0,-0.025,1.04,1,1]);
  const stare = eased(seconds,[0,4.08,4.32,5],[0,0,1,1]);
  const leadPose: AlmostHumanProps = {
    head:{x:NEUTRAL.head.x+26*burden,y:NEUTRAL.head.y+24*burden+5*nod,
      rotation:NEUTRAL.head.rotation+acknowledgement+3*nod+3*burden-1.6*stare},
    neck:{control1:{x:NEUTRAL.neck.control1.x+1.5*burden,y:NEUTRAL.neck.control1.y+8*burden},
      control2:{x:NEUTRAL.neck.control2.x+20*burden,y:NEUTRAL.neck.control2.y+19*burden+3*nod}},
  };
  const anchor = neckAttachment(leadPose);
  const carryHand = {x:rootX-160,y:710+bob};
  const request = eased(seconds,[1,1.85],[0,1]);
  const offerHand = mix(carryHand,{x:365,y:555},request);
  const offerAngle = -7+4*request;
  const gripOffset = turn(NOTE.grip,offerAngle);
  const offerOrigin = {x:offerHand.x-gripOffset.x,y:offerHand.y-gripOffset.y};
  const transfer = eased(seconds,[2.22,ATTACH_SECOND],[0,1]);
  const attached = seconds >= ATTACH_SECOND;
  const note = {position: attached ? anchor.position : mix(offerOrigin,anchor.position,transfer),
    rotation: attached ? anchor.rotation : offerAngle+(anchor.rotation-offerAngle)*transfer, attached};
  const noteGrip = add(note.position,turn(NOTE.grip,note.rotation));
  const withdrawal = eased(seconds,[RELEASE_SECOND,3.72],[0,1]);
  // Withdraw to the left of the body so this fixed elbow branch never crosses the torso.
  const offeringHand = mix(noteGrip,{x:359,y:815},withdrawal);
  const support: SupportingPose = {x:rootX,bob,leftFoot,rightFoot,leftPlanted,rightPlanted,
    offeringHand,freeHand:{x:rootX+55,y:815+bob}};
  return {seconds,leadPose,support,note,noteGrip,neckAnchor:anchor,holding:seconds<=RELEASE_SECOND};
};
