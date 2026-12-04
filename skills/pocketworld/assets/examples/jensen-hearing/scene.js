import {PixelPen} from '../../engine/pixels.js';
const N=144,L=6;
const colors={
 void:'16171d',dark:'202127',black:'282933',char:'333541',edge:'464550',gray:'65636c',
 blue:'26394e',navy:'263149',navyl:'35455e',navyd:'1c263c',carpet:'34445e',
 wd0:'332620',wd1:'4b342b',wd2:'634635',wd3:'885d42',wd4:'ad7e53',gold:'c39f69',
 skin0:'825847',skin1:'b18066',skin2:'d4a48a',skin3:'e9bba1',
 hair0:'646167',hair1:'939396',hair2:'c0beba',hair3:'e3dfd3',hair4:'f6efdc',
 inkblue:'151f2e',lens:'384c59',glass:'65868b',paper:'e2dfd6',white:'f4ebd8',
 teal:'3c5658',olive:'6c6353',purple:'6a5264',plum:'4c414f',stone:'777a7c',
 ice:'8bb4bd',rust:'ac6550',light:'ffe6b3'
};
const P=Object.fromEntries(Object.entries(colors).map(([k,v])=>[k,v.match(/../g).map(b=>parseInt(b,16))]));
export const config={id:'jensen-hearing-heavy-bench',title:'镜头围住的那一秒 · 弧桌',grid:N,loop:L,fps:60,palette:Object.values(colors).map(v=>'#'+v)};
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const env=(t,a,b,c,d)=>ease((t-a)/(b-a))*(1-ease((t-c)/(d-c)));
const shots=[[.38,1,'L'],[.94,6,'L'],[1.50,4,'R'],[2.07,8,'R'],[2.62,2,'L'],[3.19,3,'C'],[3.75,9,'L'],[4.31,7,'R'],[4.88,0,'L'],[5.45,5,'R']];
export function state(t){
 t=((t%L)+L)%L;
 if(t>=5.92)t=0;
 const shot=shots.find(([at])=>t>=at&&t<at+.095);
 // Asymmetric cycle: broad lower ribs expand first, the upper back follows,
 // then the fabric settles more slowly than it rose. Chair and hips stay pinned.
 const ph=((t+.12)%3.0);
 const rib=env(ph,.26,1.16,1.36,2.72);
 const top=env(ph,.50,1.47,1.55,2.85);
 return {t,breath:{rib,top},shot};
}
const aims=[
 [0.04,.30,.47,.80, 4.44,4.83,5.01,5.52],
 [0,.35,.50,.82, 2.1,2.43,2.83,3.26],
 [.61,1.04,1.19,1.55, 2.18,2.56,2.68,3.08],
 [.50,.88,1.15,1.44, 2.82,3.14,3.27,3.74, 4.50,4.83,5.04,5.49],
 [1.03,1.45,1.58,1.99, 4.0,4.42,4.57,4.97],
 [1.76,2.17,2.32,2.75, 4.98,5.37,5.52,5.90],
 [.50,.90,1.02,1.35, 3.0,3.38,3.63,4.01],
 [1.04,1.38,1.67,2.01, 3.94,4.25,4.4,4.91],
 [1.62,2.01,2.18,2.50, 3.31,3.70,3.83,4.24],
 [2.08,2.41,2.64,2.99, 3.35,3.70,3.85,4.33]
];
function cue(t,i){const a=aims[i];let u=0;for(let j=0;j<a.length;j+=4)u=Math.max(u,env(t,...a.slice(j,j+4)));return u}
function drawTools(p,x=0,y=0,s=1,flip=1,space){
 const pt=([a,b])=>{let xx=x+a*s*flip, yy=y+b*s;if(space)[xx,yy]=space(xx,yy);return [Math.round(9.5+.87*xx),Math.round(5+.84*yy)];};
 return {
 g:(v,c)=>p.polygon(v.map(pt),P[c]),
 r:(a,b,w,h,c)=>p.polygon([[a,b],[a+w,b],[a+w,b+h],[a,b+h]].map(pt),P[c]),
 l:(a,b,c,w=1)=>p.line(pt(a),pt(b),P[c],w)
 };
}
const far=(x,y)=>[72+(x-72)*1.075,54+(y-54)*1.25-5];
const witness=(x,y)=>[72+(x-72)*.78,145+(y-145)*.86];
const tabletop=(x,y)=>[72+(x-72)*.88,112+(y-112)*.76+1];
function chamber(p,s){
 const {g,r,l}=drawTools(p);

 // One raised platform, with visible front and diagonal sides. No background rectangle.
 g([[0,104],[12,75],[34,60],[110,60],[132,75],[144,104],[144,126],[130,143],[14,143],[0,126]],'navyd');
 g([[0,109],[14,127],[130,127],[144,109],[144,136],[130,158],[14,158],[0,136]],'void');
 g([[14,149],[130,149],[130,158],[14,158]],'wd1');
 g([[0,119],[14,149],[14,158],[0,136]],'wd0');
 g([[144,119],[130,149],[130,158],[144,136]],'wd0');
 g([[0,111],[14,81],[37,64],[107,64],[130,81],[144,111],[130,152],[14,152]],'blue');
 g([[4,110],[20,82],[43,68],[101,68],[124,82],[140,110],[128,149],[16,149]],'carpet');
 l([14,153],[130,153],'wd4');
 const bench=(x=0,y=0,k=1,d=1)=>drawTools(p,x,y,k,d,far);
 const {g:wood,l:railLine}=bench();
 // Both ends turn inward and are capped with solid wood.
 const rail=[[7,48],[15,43],[28,38],[49,34],[71,32],[95,34],[117,38],[130,43],[137,48]];
 // Put the whole bench on the same raised platform; its end panels have feet.
 g([[4,64],[18,56],[43,52],[101,52],[126,56],[140,64],[133,84],[11,84]],'blue');
 for(const dir of [1,-1]){
  const {g,l}=drawTools(p,dir===1?5:139,65,1,dir);
  g([[0,-1],[9,-3],[10,17],[7,21],[3,20],[1,11]],'wd0');
  g([[1,0],[6,-2],[7,17],[5,19],[3,17]],'wd2');
  l([2,2],[3,16],'wd3');
 }
 wood([[7,48],[15,43],[28,38],[49,34],[71,32],[95,34],[117,38],[130,43],[137,48],
 [136,65],[124,66],[106,61],[84,58],[61,58],[39,61],[20,66],[8,65]],'wd2');
 const schedule=[
 [15,31,.90,'navyd','hair1','listen',.45],
 [30,27,.85,'plum','hair0','talk',.95],
 [45,24,.80,'purple','hair2','reply',1.63],
 [59,23,.77,'navyd','hair0','write',2.15],
 [73,22,.83,'navy','hair2','speak',3.03],
 [87,23,.77,'plum','hair0','pages',.28],
 [101,25,.83,'navyd','hair1','check',3.78],
 [116,27,.88,'navy','hair2','turn',2.58],
 [130,32,.91,'plum','hair0','glasses',4.45]
 ];
 const hands=[];
 for(let i=0;i<schedule.length;i++){
  const [x,y,k,coat,hair,pose,at]=schedule[i], t=s.t-at;
  const u=env(t,0,.31,.85,1.38), dx=(pose==='reply'||pose==='turn'?-1:1)*2.1*u;
  const hy=pose==='read'||pose==='write'||pose==='check'?2*u:pose==='speak'?-1.5*u:0;
  const {g,r,l}=bench(x,y,k);
  g([[-8,16],[-8,1],[-5,-1],[5,-1],[8,1],[8,16]],'black');
  l([-7,2],[-7,13],'edge');
  g([[-8,17],[-8,11],[-5+dx*.45,7],[4+dx*.45,7],[8,10],[9,17]],coat);
  g([[-2+dx*.45,8],[2+dx*.45,8],[0,13]],'hair2');
  const h=bench(x+dx*k,y+hy*k,k*1.13);
  h.g([[-4,4],[-4,0],[-3,-3],[2,-4],[4,-1],[4,4],[2,7],[-1,7]],'skin1');
  h.g([[-2,-1],[2,-1],[3,3],[2,5],[0,6],[-2,3]],'skin2');
  h.g([[-4,2],[-5,0],[-3,-4],[2,-4],[4,-2],[4,0],[1,-1],[-2,0]],hair);
  if(['talk','reply','speak'].includes(pose)&&u>.4&&Math.floor(t*9)%2===0)h.l([0,4],[2,4],'skin0');
  hands.push({x,y,k,pose,u,t,coat});
 }
 for(let j=1;j<rail.length;j++){
  const a=rail[j-1],b=rail[j];railLine(a,b,'wd4',4);
  railLine([a[0],a[1]+3],[b[0],b[1]+3],'wd0');railLine([a[0],a[1]+8],[b[0],b[1]+8],'wd3');
  if(j<rail.length-1)railLine([b[0],b[1]+9],[b[0],b[1]+23],'wd1',2);
 }
 for(const dir of [1,-1]){
  const {g,r,l}=bench(dir===1?7:137,48,1,dir);
  g([[0,0],[5,1],[6,4],[6,17],[1,19],[-1,17],[-1,3]],'wd0');
  g([[0,2],[4,3],[4,17],[1,18],[0,16]],'wd3');
  l([1,3],[1,16],'wd4');
 }
 for(const {x,y,k,pose,u,t,coat} of hands){
  const {g,r,l}=bench(x,y,k);
  l([-4,14],[3,14],'gold');
  if(pose==='speak'||pose==='talk')l([4,13],[4,8],'dark');
  if(u<.05)continue;
  if(pose==='pages'){g([[-4,14],[-4,13-u*4],[2,12-u*4],[3,14]],'paper');r(2,13,2,2,'skin2')}
  else if(pose==='write'){const f=2*Math.sin(t*15)*u;l([6,12],[2+f,13],coat,2);r(1+f,12,2,2,'skin2');l([1+f,13],[3+f,11],'dark')}
  else if(pose==='check'){r(-3,12,5,2,'dark');r(-1,12,2,1,'glass');l([5,12],[2,13],'skin2',2)}
  else if(pose==='glasses'){l([5,12],[5,8-5*u],coat,2);l([5,8-5*u],[3,5-3*u],'skin2')}
  else if(pose==='listen'){l([-5,13],[-4,9-3*u],coat,2);r(-4,8-3*u,2,2,'skin2')}
  else{const dir=pose==='reply'||pose==='turn'?-1:1;l([dir*6,12],[dir*(3+4*u),11-u],coat,2);r(dir*(4+4*u),10-u,2,2,'skin2')}
 }
}
function camera(p,x,y,sz,dir,tele,flash){
 const {g,r,l}=drawTools(p,x,y,sz,dir);
 g([[-2,-3],[2,-4],[5,-2],[6,3],[3,5],[-4,4],[-5,1],[-5,-2]],'void');
 r(-3,-4,4,2,'gray');r(-4,-2,6,4,'edge');
 if(tele){
  g([[0,-2],[8,-3],[10,-1],[10,4],[8,6],[1,4]],'hair2');
  r(2,-2,1,6,'dark');r(6,-3,1,8,'gray');
 }
 const d=tele?9:4;
 g([[d-2,-3],[d+1,-3],[d+3,-1],[d+3,4],[d+1,6],[d-2,6],[d-4,3],[d-4,0]],'void');
 g([[d-2,-2],[d+1,-2],[d+2,0],[d+2,3],[d+1,5],[d-2,5],[d-3,3],[d-3,0]],'lens');
 g([[d-1,-1],[d+1,0],[d+1,3],[d-1,4],[d-2,2],[d-2,0]],'inkblue');
 l([d-2,0],[d-1,-1],'glass');l([d+1,4],[d,4],'gray');
 if(flash){r(-3,-6,4,2,'light');l([-6,-7],[-8,-9],'white');l([3,-7],[5,-9],'light');}
}
function press(p,o){
 const {x,y,k=1,dir=1,hair='hair0',coat='black',mode=0,lift=0,tele=false,flash=false}=o;
 const {g,r,l}=drawTools(p,x,y,k,dir);
 // Lean each ribcage toward the witness; hips/knee positions are fixed.
 // Point the elbow to a different place from the camera, so the pose has joint angles.
 const crouch=mode===1, overhead=mode===2;
 const lean=crouch?4:2, hx=lean+Math.round(2*lift), cy=overhead?0-16*lift:crouch?8-9*lift:6-8*lift;
 const cx=(overhead?7:6)+2*lift, elbow=-7-3*lift, ey=(overhead?19-22*lift:18-5*lift);
 if(crouch){
  g([[-15,30],[-12,23],[-8,22],[-3,26],[4,23],[9,22],[12,25],[9,31],[5,33],[-11,33]],'navyd');
  g([[0,28],[5,23],[10,22],[11,25],[8,29],[5,30]],'edge');l([-12,33],[-6,33],'void',2);
 }else{
  g([[-11,19],[-4,22],[-1,29],[-3,34],[-8,34],[-10,27]],'inkblue');
  g([[-5,21],[3,21],[4,27],[6,34],[1,35],[-3,29]],'navyd');
 }
 g([[-12,26],[-11,17],[-8,10],[-4+lean,6],[3+lean,7],[6+lean,12],[3,17],[-1,23],[-4,28]],'void');
 g([[-10,24],[-9,17],[-6,11],[-3+lean,7],[3+lean,8],[5+lean,12],[1,17],[-2,23],[-5,26]],coat);
 l([-8,21],[-3+lean,10],'edge');
 const h=drawTools(p,x+hx*k*dir,y,k,dir);
 h.g([[-7,-6],[-4,-10],[1,-11],[5,-8],[6,-4],[7,-2],[5,0],[4,4],[-2,5],[-6,1]],'skin1');
 h.g([[-3,-7],[2,-8],[4,-5],[5,-2],[3,1],[1,3],[-2,2]],'skin2');
 h.g([[-8,-4],[-7,-8],[-4,-11],[1,-12],[5,-9],[6,-7],[2,-7],[-2,-6],[-5,-2]],hair);
 l([-3+lean,10],[elbow,ey],coat,Math.max(3,Math.round(5*k)));
 l([elbow,ey],[cx-4,cy+2],'skin1',Math.max(2,Math.round(3*k)));
 l([4+lean,11],[8,ey+1],coat,Math.max(3,Math.round(4*k)));
 l([8,ey+1],[cx+3,cy+4],'skin2',Math.max(2,Math.round(3*k)));
 camera(p,x+cx*dir*k,y+cy*k,k,dir,tele,flash);
 l([cx-5,cy+2],[cx-3,cy+4],'skin2',2);
 l([cx+2,cy+4],[cx+(tele?6:4),cy+4],'skin2',2);
}
function centerPress(p,s){
 const {g,r,l}=drawTools(p,72,61);
 const u=cue(s.t,3),y=1-Math.round(7*u);
 g([[-13,24],[-12,14],[-8,8],[-4,6],[4,6],[9,9],[12,15],[13,23]],'void');
 g([[-11,22],[-10,13],[-5,8],[4,8],[8,11],[10,19],[9,23]],'teal');
 g([[-6,-1],[-7,-5],[-3,-9],[3,-9],[6,-7],[7,-3],[6,4],[-5,4]],'skin1');
 g([[-7,-4],[-7,-7],[-4,-10],[3,-10],[6,-8],[7,-5],[3,-6],[-1,-5],[-5,-3]],'wd0');
 l([-9,15],[-6,y+3],'skin2',3);l([9,15],[6,y+3],'skin1',3);
 g([[-7,y-3],[5,y-3],[7,y],[6,y+5],[-6,y+5],[-8,y+1]],'dark');
 r(-4,y-5,6,2,'gray');
 g([[-4,y-2],[3,y-2],[5,y],[5,y+4],[3,y+6],[-3,y+6],[-5,y+3],[-5,y]],'lens');
 g([[-3,y-1],[2,y-1],[4,y+1],[3,y+4],[-2,y+4],[-4,y+2]],'inkblue');
 r(-3,y-1,2,1,'glass');
 l([-7,y+2],[-5,y+4],'skin2',2);l([6,y+2],[5,y+4],'skin2',2);
 if(s.shot?.[1]===3){r(-4,y-6,6,2,'light');l([-7,y-6],[-9,y-9],'white');l([5,y-6],[8,y-8],'light');}
}
function desk(p){
 const {g,r,l}=drawTools(p,0,0,1,1,tabletop);
 // A freestanding shallow table with all four tabletop corners visible.
 g([[43,97],[101,97],[109,114],[106,129],[38,129],[35,114]],'void');
 g([[43,98],[101,98],[108,113],[36,113]],'char');
 g([[43,98],[101,98],[102,100],[42,100]],'black');
 g([[36,114],[108,114],[105,128],[39,128]],'dark');
 g([[40,115],[44,115],[45,126],[41,125]],'black');
 g([[100,115],[105,115],[103,125],[99,126]],'black');
 l([36,113],[108,113],'gray');l([43,98],[101,98],'edge');
 g([[49,104],[61,104],[63,109],[48,110]],'paper');l([51,106],[59,106],'hair1');l([50,108],[58,108],'hair1');
 l([62,109],[65,107],'glass');
 g([[76,99],[84,99],[86,102],[75,102]],'wd4');r(75,102,11,2,'wd3');
 for(const [x,y] of [[86,100],[94,101]]){
  g([[x,y],[x+2,y],[x+3,y+1],[x+3,y+7],[x-1,y+7],[x-1,y+2]],'ice');
  r(x,y-2,2,2,'paper');r(x-1,y+3,4,2,'glass');l([x,y+1],[x,y+2],'white');
 }
}
function jensen(p,{rib,top},shot){
 const b=0,w=0;
 const {g,r,l}=drawTools(p,0,0,1,1,witness);
 // Seat, lower body and feet share a cast/contact shadow on the same floor.
 g([[47,143],[55,139],[87,138],[101,143],[100,147],[91,150],[51,150],[43,147]],'blue');
 g([[54,140],[58,140],[56,148],[50,148],[50,146]],'wd0');
 g([[88,140],[93,140],[96,146],[95,148],[90,148]],'wd0');
 l([54,146],[56,142],'wd3');l([91,143],[94,147],'wd3');
 // The symmetric body and asymmetric silver sweep form one connected rear silhouette.
 g([[45,140],[46-w,121],[48-w,114-b],[53,110-b],[63,108-b],[68,105],[77,105],[82,108-b],[92,110-b],[96+w,114-b*.77],[99+w,121],[99,140]],'void');
 g([[46,141],[47-w,121],[49-w,115-b],[55,111-b],[64,109-b],[72,107],[81,109-b],[91,111-b],[95+w,115-b*.77],[98+w,122],[98,141]],'navy');
 g([[47,135],[48-w,121],[51-w,115-b],[57,112-b],[65,110-b],[67,111],[59,115],[55,122],[54,136]],'navyl');
 g([[81,111],[89,113-b],[94+w,116-b*.77],[97+w,124],[98,137],[87,138],[86,123]],'navyd');
 l([55,116-b],[52,128],'navy');l([91,115-b],[93,128],'blue');
 l([72,114],[72,132],'navyd');
 // Breathing only changes the highlight on loaded cloth, not the head, collar or chair.
 const clothLevel=rib>.70?'edge':rib>.35?'navyl':'navy';
 l([56,119-1.3*rib],[55,125],'navyl');l([57,118-1.5*top],[56,122],clothLevel);
 l([88,119-.9*top],[90,122],'blue');l([89,122],[91,125+.85*rib],'blue');
 g([[65,103],[79,103],[82,108],[77,110],[67,109],[63,108]],'paper');
 g([[65,94],[78,94],[79,104],[77,106],[67,106],[65,104]],'skin1');
 g([[61,89],[62,86],[66,82],[71,80],[76,80],[81,82],[84,85],[85,90],[83,95],[83,100],[78,103],[75,105],[69,104],[65,102],[62,98]],'hair0');
 g([[61,94],[63,93],[65,95],[65,100],[63,101],[61,98]],'skin2');
 g([[82,95],[84,93],[86,94],[85,99],[82,101]],'skin1');
 l([61,94],[63,93],'dark');l([84,94],[86,94],'dark');
 g([[62,90],[63,85],[67,82],[74,81],[80,83],[83,86],[84,92],[81,98],[77,103],[71,103],[67,101],[64,98]],'hair2');
 g([[63,90],[64,86],[67,84],[72,83],[76,83],[79,85],[76,86],[70,87],[67,90],[66,94],[64,95]],'hair3');
 g([[63,88],[65,85],[70,82],[74,81],[78,82],[75,83],[70,84],[66,87]],'hair4');
 g([[82,87],[84,91],[83,96],[80,101],[76,104],[71,104],[67,102],[68,100],[73,100],[78,97],[80,94]],'hair1');
 g([[68,95],[71,91],[77,88],[81,87],[81,89],[78,90],[74,93],[72,97],[69,99]],'hair3');
 l([73,102],[77,99],'hair0');l([65,97],[67,99],'hair1');
 l([64,91],[67,87],'hair4');l([67,87],[73,84],'hair4');l([70,91],[74,87],'hair3');l([74,87],[80,85],'hair3');l([72,98],[77,92],'hair1');l([77,92],[82,89],'hair1');
 if(shot){
  const side=shot[2];
  if(side==='C'){l([68,84],[75,82],'white');l([69,108],[77,109],'paper');}
  if(side!=='R'){
   g([[62,91],[63,86],[67,83],[72,82],[71,84],[67,86],[65,90],[64,94]],'white');
   l([51,115],[58,111],'hair2');g([[53,116],[58,112],[62,111],[59,114],[55,118]],'navyl');
  }
  if(side!=='L'){
   g([[79,83],[83,86],[84,90],[83,94],[81,95],[82,90],[80,86]],'hair3');
   l([87,112],[95,117],'ice');g([[88,114],[93,116],[95,119],[91,118]],'navyl');
  }
 }
 g([[48,143],[49,135],[52,132],[58,131],[85,131],[91,132],[95,135],[96,143],[91,145],[53,145]],'void');
 l([52,134],[59,132],'wd4');l([59,132],[86,132],'wd4');l([86,132],[92,134],'wd4');
 for(let i=55;i<91;i+=4)r(i,132,1,1,'gold');
 g([[52,137],[57,135],[89,135],[93,137],[94,143],[51,143]],'black');
}
function world(p,s){
 chamber(p,s);
 const actors=[
 {id:0,x:20,y:61,k:.76,dir:1,hair:'hair2',coat:'olive'},
 {id:1,x:39,y:56,k:.90,dir:1,hair:'hair0',coat:'teal',mode:2},
 {id:2,x:53,y:75,k:.87,dir:1,hair:'wd1',coat:'navyd',mode:1},
 {id:4,x:98,y:58,k:.91,dir:-1,hair:'hair1',coat:'plum',mode:2},
 {id:5,x:124,y:63,k:.79,dir:-1,hair:'hair2',coat:'navy'},
 {id:6,x:32,y:81,k:.88,dir:1,hair:'wd2',coat:'plum',mode:1},
 {id:7,x:93,y:75,k:.82,dir:-1,hair:'wd1',coat:'navy',mode:1},
 {id:8,x:113,y:81,k:.88,dir:-1,hair:'void',coat:'teal',mode:1}
 ];
 const add=o=>press(p,{...o,lift:cue(s.t,o.id),flash:s.shot?.[1]===o.id});
 [actors[0],actors[1],actors[3],actors[4]].forEach(add);
 centerPress(p,s);
 [actors[2],actors[5],actors[6],actors[7]].forEach(add);
 desk(p);
 add({id:9,x:20,y:94,k:.88,dir:1,hair:'wd2',coat:'gray',mode:1});
 // Right front long lens has an independent refocus motion, separate from the press cadence.
 press(p,{x:129,y:93,k:.91,dir:-1,hair:'void',coat:'navyd',mode:1,lift:cue(s.t,8)*.68,tele:true});
 const {r,l}=drawTools(p);
 l([82,104],[78,90],'void',2);l([78,90],[72,81],'inkblue',2);l([72,81],[72,76],'stone');l([72,76],[71,73],'dark',2);
 r(70,72,3,2,'gray');r(72,74,1,1,'rust');r(70,72,2,1,'paper');
 if(s.shot){if(s.shot[2]!=='R')l([43,112],[52,112],'hair1');if(s.shot[2]!=='L')l([93,112],[100,112],'hair1');}
 jensen(p,s.breath,s.shot);
}
export function createRenderer(canvas){
 canvas.width=canvas.height=N; const ctx=canvas.getContext('2d'); let dead=false;
 return {canvas,ctx,draw(t){if(dead)throw Error('Renderer destroyed');ctx.clearRect(0,0,N,N);const p=new PixelPen(ctx),s=state(t);world(p,s);

 p.finish();return s;},capture(scale=3){if(!Number.isInteger(scale)||scale<1)throw Error('Integer scale required');const out=document.createElement('canvas');out.width=out.height=N*scale;const c=out.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(canvas,0,0,out.width,out.height);return out.toDataURL('image/png').split(',')[1]},destroy(){if(!dead){dead=true;ctx.clearRect(0,0,N,N)}}};
}
export default {config,state,createRenderer};
