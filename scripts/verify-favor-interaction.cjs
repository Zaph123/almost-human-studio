const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const ts=require('typescript');
const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
for(const extension of ['.ts','.tsx']) require.extensions[extension]=(module,filename)=>module._compile(
  ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,filename);
const {getFavorInteraction,NOTE,ATTACH_SECOND,RELEASE_SECOND,LEAD,turn}=require('../src/animations/favor-interaction.ts');
const {SupportingHuman,SUPPORT_HIP_Y,bentJoint}=require('../src/characters/SupportingHuman.tsx');
const {AlmostHuman,NEUTRAL}=require('../src/characters/AlmostHuman.tsx');
const {PaperNote}=require('../src/components/PaperNote.tsx');
const base=path.join(__dirname,'../out/review');
const baseline=JSON.parse(fs.readFileSync(path.join(base,'favor-baseline.json'),'utf8').replace(/^\uFEFF/,''));
for(const file of baseline) assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file.Path)).digest('hex').toUpperCase(),file.Hash,`Locked file changed: ${file.Path}`);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const close=(actual,expected,message)=>assert(distance(actual,expected)<1e-8,message);
let previous=null,maxPlantedSlide=0,maxLimbError=0,maxHandNoteGap=0,maxNeckNoteGap=0;
for(let frame=0;frame<120;frame++) {
  const state=getFavorInteraction(frame,24), p=state.support;
  const shoulder={x:p.x,y:610+p.bob},hip={x:p.x,y:SUPPORT_HIP_Y+p.bob};
  for(const [root,end,length,sign] of [[shoulder,p.offeringHand,145,-1],[shoulder,p.freeHand,115,-1],[hip,p.leftFoot,135,1],[hip,p.rightFoot,135,1]]) {
    const joint=bentJoint(root,end,length,sign);
    maxLimbError=Math.max(maxLimbError,Math.abs(distance(root,joint)-length),Math.abs(distance(joint,end)-length));
  }
  if(state.seconds>=3.72) assert(bentJoint(shoulder,p.offeringHand,145,-1).x<shoulder.x-10,'Withdrawn elbow crosses torso');
  if(previous) for(const side of ['left','right']) if(p[side+'Planted']&&previous.support[side+'Planted']) {
    maxPlantedSlide=Math.max(maxPlantedSlide,distance(p[side+'Foot'],previous.support[side+'Foot']));
  }
  if(state.holding) maxHandNoteGap=Math.max(maxHandNoteGap,distance(p.offeringHand,state.noteGrip));
  if(state.note.attached) {
    // Independent de Casteljau evaluation of the same defined neck parameter.
    const h={...NEUTRAL.head,...state.leadPose.head},n={...NEUTRAL.neck,...state.leadPose.neck},t=NOTE.neckT;
    const lerp=(a,b)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
    const q0=lerp(NEUTRAL.torso.shoulder,n.control1),q1=lerp(n.control1,n.control2),q2=lerp(n.control2,h);
    const r0=lerp(q0,q1),r1=lerp(q1,q2),point=lerp(r0,r1),tangent={x:r1.x-r0.x,y:r1.y-r0.y},len=Math.hypot(tangent.x,tangent.y);
    const expected={x:LEAD.x+(point.x+0.5-24)*LEAD.scale-tangent.y/len*5.5*LEAD.scale,
      y:LEAD.y+(point.y+0.5-112)*LEAD.scale+tangent.x/len*5.5*LEAD.scale};
    maxNeckNoteGap=Math.max(maxNeckNoteGap,distance(state.note.position,expected));
  }
  assert.equal(state.leadPose.mouth,undefined);assert.equal(state.leadPose.leftEye,undefined);assert.equal(state.leadPose.rightEye,undefined);
  assert.equal(state.leadPose.torso,undefined);assert.equal(state.leadPose.leftLeg,undefined);assert.equal(state.leadPose.rightLeg,undefined);
  const markup=renderToStaticMarkup(React.createElement(SupportingHuman,{pose:p}));
  assert(!markup.includes('NaN')&&!markup.includes('Infinity'));
  const noteMarkup=renderToStaticMarkup(React.createElement(PaperNote,state.note));
  assert(noteMarkup.includes('width="60" height="46"'));
  // Entering from the right is intentional; fully staged characters must fit.
  if(state.seconds>=1.45) {
    for(const point of [p.offeringHand,p.freeHand,p.leftFoot,p.rightFoot]) assert(point.x>30&&point.x<690&&point.y>30&&point.y<1220);
  }
  previous=state;
}
assert(maxPlantedSlide<1e-8,'Planted foot slides');assert(maxLimbError<1e-8);
assert(maxHandNoteGap<1e-8);assert(maxNeckNoteGap<1e-8);
const before=getFavorInteraction(ATTACH_SECOND*24-1e-5,24),at=getFavorInteraction(ATTACH_SECOND*24,24);
assert(distance(before.note.position,at.note.position)<1e-4,'Prop jumps at ownership transfer');
const released=getFavorInteraction(RELEASE_SECOND*24,24);
close(released.support.offeringHand,released.noteGrip,'Hand releases before contact is complete');
const headAtStart=getFavorInteraction(0,24).leadPose;
assert.equal(renderToStaticMarkup(React.createElement(AlmostHuman,headAtStart)),renderToStaticMarkup(React.createElement(AlmostHuman)));
// Compare only geometry, because the state's explicit seconds field continues changing.
for(let frame=106;frame<120;frame++) for(const part of ['leadPose','support','note'])
  assert.deepEqual(getFavorInteraction(frame,24)[part],getFavorInteraction(105,24)[part],'Reaction hold drifts');
const report={framesChecked:120,lockedFilesUnchanged:true,neutralStartExact:true,maxPlantedSlide,maxLimbError,maxHandNoteGap,maxNeckNoteGap,
  attachmentFrame:69,releaseFrame:75,ownershipBoundaryPositionDifference:distance(before.note.position,at.note.position),
  noteDimensions:[NOTE.width,NOTE.height],finalStillFrames:[105,119],entryEdgeClipping:'Intentional right-edge entrance only; fully staged anatomy checked.'};
fs.writeFileSync(path.join(base,'favor-pose-checks.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
