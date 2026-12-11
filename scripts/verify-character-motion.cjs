// Focused production checks for the 432 authored frames; no test framework.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const ts = require('typescript');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
const root = path.resolve(__dirname, '..');
for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: {jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020},
  }).outputText, filename);
}
const {AlmostHuman, NEUTRAL} = require('../src/characters/AlmostHuman.tsx');
const {getMotionReviewState} = require('../src/animations/character-motion.ts');
const markup = (pose = {}) => renderToStaticMarkup(React.createElement(AlmostHuman, pose));
const neutral = markup();
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'out/review/motion-baseline.json'), 'utf8').replace(/^\uFEFF/, ''));
for (const file of baseline) {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file.Path)).digest('hex').toUpperCase(), file.Hash,
    `Locked source changed: ${file.Path}`);
}
const neutralFrames = [0, 71, 72, 119, 120, 215, 216, 287, 288, 359, 360];
for (const frame of neutralFrames) assert.equal(markup(getMotionReviewState(frame, 24).pose), neutral, `Neutral mismatch at ${frame}`);

const length = (limb) => {
  let total = 0; let previous = NEUTRAL.torso.shoulder;
  for (let i = 1; i <= 64; i++) {
    const t = i / 64, u = 1 - t, start = NEUTRAL.torso.shoulder;
    const point = {x: u**3*start.x+3*u*u*t*limb.control1.x+3*u*t*t*limb.control2.x+t**3*limb.end.x,
      y: u**3*start.y+3*u*u*t*limb.control1.y+3*u*t*t*limb.control2.y+t**3*limb.end.y};
    total += Math.hypot(point.x-previous.x, point.y-previous.y); previous = point;
  }
  return total;
};
const neutralLength = length(NEUTRAL.rightArm);
let maximumArmLengthError = 0;
for (let frame = 0; frame < 432; frame++) {
  const {pose} = getMotionReviewState(frame, 24);
  assert.equal(pose.torso, undefined); assert.equal(pose.leftLeg, undefined); assert.equal(pose.rightLeg, undefined);
  assert.equal(pose.leftFoot, undefined); assert.equal(pose.rightFoot, undefined);
  assert.equal(pose.mouth, undefined);
  const head = {...NEUTRAL.head, ...pose.head};
  const svg = markup(pose);
  const neckData = svg.match(/data-part="neck" d="([^"]+)"/)[1].split(/\s+/);
  assert.equal(Number(neckData.at(-2)), head.x); assert.equal(Number(neckData.at(-1)), head.y);
  const arm = {...NEUTRAL.rightArm, ...pose.rightArm};
  maximumArmLengthError = Math.max(maximumArmLengthError, Math.abs(length(arm)-neutralLength));
  // Conservative head bounds (larger than the measured outline) in review viewBox.
  const angle = head.rotation*Math.PI/180;
  for (const x of [-101, 101]) for (const y of [-69, 69]) {
    const px=head.x+x*Math.cos(angle)-y*Math.sin(angle)+0.5;
    const py=head.y+x*Math.sin(angle)+y*Math.cos(angle)+0.5;
    assert(px > -45 && px < 355 && py > 20 && py < 870, `Head outside review framing at ${frame}`);
  }
  for (const point of [arm.control1, arm.control2, arm.end]) {
    assert(point.x-16 > -45 && point.x+16 < 355 && point.y-17 > 20 && point.y+17 < 870);
  }
}
assert(maximumArmLengthError < 1e-9, 'Arm stretched during gesture');
const heldPose = markup(getMotionReviewState(382, 24).pose);
for (let frame = 383; frame < 432; frame++) assert.equal(markup(getMotionReviewState(frame,24).pose), heldPose, 'Deadpan hold contains idle motion');
const report = {framesChecked:432, neutralFrames, lockedHashesUnchanged:true, neutralMarkupIdentical:true,
  maximumArmLengthError, shoulderHipLegsFeetStable:true, neckHeadEndpointsConnected:true,
  conservativeHeadAndGestureBoundsPassed:true, deadpanHoldFrames:[382,431],
  finalPose:'Intentional -1.6 degree head adjustment, neutral eyes and mouth; held still to cut.'};
fs.writeFileSync(path.join(root, 'out/review/motion-pose-checks.json'), JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
