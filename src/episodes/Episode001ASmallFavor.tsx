import {AbsoluteFill,Audio,staticFile,useCurrentFrame,useVideoConfig,interpolate,Easing} from 'remotion';
import {AlmostHuman,NEUTRAL,type AlmostHumanProps,type Point} from '../characters/AlmostHuman';
import {SupportingHuman,type SupportingPose} from '../characters/SupportingHuman';
import {PaperNote} from '../components/PaperNote';
import {getFavorInteraction,cubicPoint,turn,LEAD,NOTE} from '../animations/favor-interaction';
import audio from './ep001-audio.json';
export const EPISODE_FRAMES=624;
export const ATTACHMENTS=[4.15,9.2,13];
const params=[.18,.39,.59];
const ease=(s:number,a:number,b:number)=>interpolate(s,[a,b],[0,1],{easing:Easing.bezier(.42,0,.25,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const mix=(a:Point,b:Point,p:number):Point=>({x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p});
export const episodeAnchor=(pose:AlmostHumanProps,t:number)=>{
 const h={...NEUTRAL.head,...pose.head},n={...NEUTRAL.neck,...pose.neck},a=NEUTRAL.torso.shoulder,u=1-t;
 const p=cubicPoint(a,n.control1,n.control2,h,t);
 const dx=3*u*u*(n.control1.x-a.x)+6*u*t*(n.control2.x-n.control1.x)+3*t*t*(h.x-n.control2.x);
 const dy=3*u*u*(n.control1.y-a.y)+6*u*t*(n.control2.y-n.control1.y)+3*t*t*(h.y-n.control2.y),l=Math.hypot(dx,dy);
 return {position:{x:LEAD.x+(p.x+.5-24)*LEAD.scale-dy/l*7.15,y:LEAD.y+(p.y+.5-112)*LEAD.scale+dx/l*7.15},rotation:Math.atan2(dy,dx)*180/Math.PI+90};
};
export const getEpisodeState=(frame:number,fps=24)=>{
 const s=frame/fps;
 const load=ease(s,4.3,5.3)+ease(s,9.35,9.95);
 const collapse=ease(s,13.12,15.8);
 const settle=Math.sin(Math.max(0,s-15.8)*8)*Math.exp(-Math.max(0,s-15.8)*5)*(s>15.8&&s<16.7?1:0);
 let nod=0;
 for(const start of [2.95,7.95,11.95,25]) nod+=Math.sin(Math.PI*Math.max(0,Math.min(1,(s-start)/.55)))*4;
 const reaction=ease(s,20.6,21.1);
 const pose:AlmostHumanProps={head:{x:NEUTRAL.head.x+load*22+collapse*59,y:NEUTRAL.head.y+load*23+collapse*95+nod+settle,rotation:NEUTRAL.head.rotation+load*2+collapse*8-reaction*2+nod*.4},neck:{control1:{x:125,y:350+load*10+collapse*20},control2:{x:125+load*22+collapse*151,y:290+load*25+collapse*160}}};
 const notes=ATTACHMENTS.flatMap((a,i)=>s>=a?[{...episodeAnchor(pose,params[i]),id:i}]:[]);
 const shot=s<6?0:s<10?1:s<13.35?2:s<17.3?-1:3;
 let visitor:SupportingPose|null=null;let carried:{position:Point;rotation:number}|null=null;
 if(shot>=0&&shot<3){
  const end=ATTACHMENTS[shot];
  const local=shot===0?Math.min(1.85,s*.7):1.85;
  const base=getFavorInteraction(local*24,24).support;
  const offered=getFavorInteraction(1.85*24,24).note; const offer={position:offered.position,rotation:offered.rotation};
  if(shot===0&&s<2.65){const f=getFavorInteraction(local*24,24);offer.position=f.note.position;offer.rotation=f.note.rotation;}
  const p=ease(s,end-.65,end),target=episodeAnchor(pose,params[shot]);
  const card={position:mix(offer.position,target.position,p),rotation:offer.rotation+(target.rotation-offer.rotation)*p};
  const grip=turn(NOTE.grip,card.rotation),hand={x:card.position.x+grip.x,y:card.position.y+grip.y};
  const withdraw=ease(s,end+.25,end+.85);
  visitor={...base,offeringHand:mix(hand,{x:359,y:815},withdraw)};
  if(s<end)carried=card;
 } else if(shot===3){
  const local=Math.min(1.85,s-17.3),base=getFavorInteraction(local*24,24).support;
  const shift=(p:Point)=>({x:p.x+91,y:p.y});
  const carry={position:{x:base.offeringHand.x+91-60,y:base.offeringHand.y-23},rotation:0};
  const p=ease(s,18.75,19.2);carried={position:mix(carry.position,{x:500,y:400},p),rotation:0};
  visitor={...base,x:base.x+91,leftFoot:shift(base.leftFoot),rightFoot:shift(base.rightFoot),freeHand:shift(base.freeHand),offeringHand:{x:carried.position.x+60,y:carried.position.y+23}};
 }
 return {s,pose,notes,visitor,carried,shot,close:s>=20.6};
};
export const Episode001ASmallFavor=({captions=true}:{captions?:boolean})=>{
 const frame=useCurrentFrame(),{fps,width,height}=useVideoConfig(),state=getEpisodeState(frame,fps);
 const caption=audio.dialogue.find(c=>state.s>=c.start&&state.s<c.start+c.duration);
 return <AbsoluteFill style={{backgroundColor:'#fff'}}>
  <Audio src={staticFile('audio/production/ep001/mix.wav')}/>
  <svg width="100%" height="100%" viewBox="0 0 720 1280">
   <g transform="translate(36 20) scale(.9)"><g transform={state.close?'translate(-43.2 -66) scale(1.12)':undefined}>
    <g transform={`translate(${LEAD.x} ${LEAD.y})`}><AlmostHuman {...state.pose} width={208*LEAD.scale} height={720*LEAD.scale} style={{overflow:'visible'}}/></g>
    {state.visitor&&<SupportingHuman pose={state.visitor}/>}
    {state.notes.map(n=><PaperNote key={n.id} position={n.position} rotation={n.rotation}/>)}
    {state.carried&&<PaperNote position={state.carried.position} rotation={state.carried.rotation}/>}
   </g></g>
  </svg>
  {captions&&caption&&<div style={{position:'absolute',left:60*width/720,right:60*width/720,top:1090*height/1280,textAlign:'center',fontFamily:'Arial, sans-serif',fontWeight:700,fontSize:34*width/720,lineHeight:1.22,color:'#fff'}}><span style={{background:'#111',padding:'8px 15px',boxDecorationBreak:'clone',borderRadius:5}}>{caption.text}</span></div>}
 </AbsoluteFill>;
};

