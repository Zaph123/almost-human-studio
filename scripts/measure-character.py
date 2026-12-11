import subprocess, json, math
from collections import deque
raw = subprocess.check_output(['ffmpeg','-v','error','-i','references/original-character.webp','-f','rawvideo','-pix_fmt','gray','-frames:v','1','-'])
w,h=1536,1024
is_dark=lambda x,y: raw[y*w+x]<100
seen=set(); components=[]
for y in range(112,832):
 for x in range(24,232):
  if (x,y) in seen or not is_dark(x,y): continue
  q=[(x,y)];seen.add((x,y));pts=[]
  while q:
   p=q.pop();pts.append(p)
   for a,b in ((p[0]-1,p[1]),(p[0]+1,p[1]),(p[0],p[1]-1),(p[0],p[1]+1)):
    if 24<=a<232 and 112<=b<832 and (a,b) not in seen and is_dark(a,b):seen.add((a,b));q.append((a,b))
  if len(pts)>15:
   cx=sum(p[0] for p in pts)/len(pts);cy=sum(p[1] for p in pts)/len(pts)
   vx=sum((p[0]-cx)**2 for p in pts)/len(pts);vy=sum((p[1]-cy)**2 for p in pts)/len(pts);vxy=sum((p[0]-cx)*(p[1]-cy) for p in pts)/len(pts)
   delta=math.sqrt((vx-vy)**2+4*vxy*vxy)
   components.append({'pixels':len(pts),'bbox':[min(p[0] for p in pts),min(p[1] for p in pts),max(p[0] for p in pts),max(p[1] for p in pts)],'center':[round(cx,2),round(cy,2)],'moment_radii':[math.sqrt(2*(vx+vy+delta)),math.sqrt(2*(vx+vy-delta))],'moment_angle':math.degrees(0.5*math.atan2(2*vxy,vx-vy))})
# Interior white head cavity; eyes/mouth holes filled per scanline for ellipse moments.
q=[(127,200)]; interior={(127,200)}
while q:
 x,y=q.pop()
 for a,b in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):
  if 24<=a<232 and 112<=b<300 and (a,b) not in interior and not is_dark(a,b):interior.add((a,b));q.append((a,b))
filled=[]
for y in range(112,300):
 xs=[x for x in range(24,232) if (x,y) in interior]
 if xs: filled.extend((x,y) for x in range(min(xs),max(xs)+1))
n=len(filled);mx=sum(x for x,y in filled)/n;my=sum(y for x,y in filled)/n
xx=sum((x-mx)**2 for x,y in filled)/n;yy=sum((y-my)**2 for x,y in filled)/n;xy=sum((x-mx)*(y-my) for x,y in filled)/n
theta=0.5*math.atan2(2*xy,xx-yy);d=math.sqrt((xx-yy)**2+4*xy*xy)
filled_set=set(filled);head_points=[]
for i in range(16):
 angle=theta+i*2*math.pi/16
 radius=0
 for step in range(1,241):
  rr=step/2
  if (round(mx+rr*math.cos(angle)),round(my+rr*math.sin(angle))) in filled_set: radius=rr
 # Half of the approximately 8.5px outline lies outside the interior boundary.
 radius+=4.25
 head_points.append([round(radius*math.cos(angle-theta),2),round(radius*math.sin(angle-theta),2)])
rows={}
for y in [130,150,180,208,240,270,284,300,350,420,450,500,580,600,650,750,800]:
 runs=[];start=None
 for x in range(24,233):
  hit=x<232 and is_dark(x,y)
  if hit and start is None:start=x
  if not hit and start is not None:runs.append([start,x-1]);start=None
 rows[y]=runs
limb_fits={}
for name,y0,y1,x0,x1,lo,hi,side in [('leftArm',420,593,125,75.5,440,575,0),('rightArm',420,593,125,173.5,440,575,-1),('leftLeg',585,802,125,94,615,785,0),('rightLeg',585,802,125,154,615,785,-1)]:
 aa=ab=bb=ar=br=0
 for y in range(lo,hi+1):
  rr=[];start=None
  for x in range(24,233):
   hit=x<232 and is_dark(x,y)
   if hit and start is None:start=x
   if not hit and start is not None:rr.append((start,x-1));start=None
  run=rr[side];xx=(run[0]+run[1])/2;t=(y-y0)/(y1-y0)
  a=3*(1-t)**2*t;b=3*(1-t)*t*t;target=xx-((1-t)**3*x0+t**3*x1)
  aa+=a*a;ab+=a*b;bb+=b*b;ar+=a*target;br+=b*target
 determinant=aa*bb-ab*ab
 limb_fits[name]={'control1':[round((ar*bb-br*ab)/determinant,2),round(y0+(y1-y0)/3,2)],'control2':[round((br*aa-ar*ab)/determinant,2),round(y0+2*(y1-y0)/3,2)],'end':[x1,y1]}
print(json.dumps({'threshold':100,'components':components,'head_inner_moment_ellipse':{'center':[mx,my],'radii':[math.sqrt(2*(xx+yy+d)),math.sqrt(2*(xx+yy-d))],'angle_degrees':math.degrees(theta)},'head_centerline_local_samples':head_points,'limb_fits':limb_fits,'row_runs':rows},indent=2))
