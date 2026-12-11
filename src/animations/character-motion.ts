import {Easing, interpolate} from 'remotion';
import {NEUTRAL, type AlmostHumanProps, type Point} from '../characters/AlmostHuman';

// These two helpers serve only the six authored validation performances.
const keyed = (frame: number, fps: number, seconds: number[], values: number[]) =>
  interpolate(frame, seconds.map((second) => second * fps), values, {
    easing: Easing.bezier(0.42, 0, 0.25, 1),
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

const blink = (frame: number, fps: number, start: number) =>
  keyed(frame, fps, [start, start + 1 / 12, start + 1 / 8, start + 1 / 4], [1, 0.04, 0.04, 1]);

export const rotateAbout = (point: Point, pivot: Point, degrees: number): Point => {
  if (degrees === 0) return point;
  const angle = degrees * Math.PI / 180;
  const x = point.x - pivot.x;
  const y = point.y - pivot.y;
  return {x: pivot.x + x * Math.cos(angle) - y * Math.sin(angle),
    y: pivot.y + x * Math.sin(angle) + y * Math.cos(angle)};
};

export const getMotionReviewState = (frame: number, fps: number): {
  label: string; detail: string; pose: AlmostHumanProps;
} => {
  const pose: AlmostHumanProps = {};
  if (frame < 3 * fps) {
    const tilt = keyed(frame, fps, [0, 0.5, 0.7, 1.25, 1.9, 2.7, 2.95], [0, 0, 1, -7, -7, 0, 0]);
    pose.head = {rotation: NEUTRAL.head.rotation + tilt};
    return {label: 'A · Signature head tilt', detail: '0–3 s · question, hold, return', pose};
  }
  if (frame < 5 * fps) {
    const amount = blink(frame - 3 * fps, fps, 0.5);
    pose.leftEye = {ry: NEUTRAL.leftEye.ry * amount};
    pose.rightEye = {ry: NEUTRAL.rightEye.ry * amount};
    return {label: 'B · Natural blink', detail: '3–5 s · oval compression only', pose};
  }
  if (frame < 9 * fps) {
    const burden = keyed(frame - 5 * fps, fps, [0, 0.25, 0.45, 1.6, 2.2, 3.6, 3.85], [0, 0, -0.035, 1, 1, 0, 0]);
    pose.head = {x: NEUTRAL.head.x + 64 * burden, y: NEUTRAL.head.y + 72 * burden,
      rotation: NEUTRAL.head.rotation + 6 * burden};
    // Follow the displaced head with the upper tangent; keep the shoulder fixed.
    pose.neck = {control1: {x: NEUTRAL.neck.control1.x + 3 * burden, y: NEUTRAL.neck.control1.y + 20 * burden},
      control2: {x: NEUTRAL.neck.control2.x + 50 * burden, y: NEUTRAL.neck.control2.y + 58 * burden}};
    return {label: 'C · Neck under a burden', detail: '5–9 s · bend, hold, recover', pose};
  }
  if (frame < 12 * fps) {
    const curiosity = keyed(frame - 9 * fps, fps, [0, 0.2, 0.4, 1.15, 1.75, 2.75, 2.95], [0, 0, -0.05, 1, 1, 0, 0]);
    pose.head = {x: NEUTRAL.head.x + 28 * curiosity, y: NEUTRAL.head.y - 30 * curiosity,
      rotation: NEUTRAL.head.rotation + 4 * curiosity};
    pose.neck = {control1: {x: NEUTRAL.neck.control1.x + 2 * curiosity, y: NEUTRAL.neck.control1.y - 8 * curiosity},
      control2: {x: NEUTRAL.neck.control2.x + 22 * curiosity, y: NEUTRAL.neck.control2.y - 25 * curiosity}};
    return {label: 'D · Curious neck extension', detail: '9–12 s · forward and upward, return', pose};
  }
  if (frame < 15 * fps) {
    const rotation = keyed(frame - 12 * fps, fps, [0, 0.25, 0.45, 1.1, 1.75, 2.7, 2.95], [0, 0, 3, -65, -65, 0, 0]);
    pose.rightArm = {control1: rotateAbout(NEUTRAL.rightArm.control1, NEUTRAL.torso.shoulder, rotation),
      control2: rotateAbout(NEUTRAL.rightArm.control2, NEUTRAL.torso.shoulder, rotation),
      end: rotateAbout(NEUTRAL.rightArm.end, NEUTRAL.torso.shoulder, rotation)};
    pose.rightHand = {rotation};
    return {label: 'E · One-handed explanation', detail: '12–15 s · fixed arm length, attached hand', pose};
  }
  const local = frame - 15 * fps;
  const tilt = keyed(local, fps, [0, 0.2, 0.9, 3], [0, 0, -1.6, -1.6]);
  const amount = blink(local, fps, 0.35);
  pose.head = {rotation: NEUTRAL.head.rotation + tilt};
  pose.leftEye = {ry: NEUTRAL.leftEye.ry * amount};
  pose.rightEye = {ry: NEUTRAL.rightEye.ry * amount};
  return {label: 'F · Deadpan reaction', detail: '15–18 s · small adjustment, blink, uncomfortable stillness', pose};
};
