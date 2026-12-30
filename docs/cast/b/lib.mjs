export const C={G:'#5B2A86',T:'#FF7A1A',M:'#BFE8D2',B:'#FFE27A',R:'#F7A6B8',L:'#1F6F8B',W:'#FFFFFF',K:'#1B1420',
 A:'#C4DAE2', /* pale lake: metal, mirror */ D:'#C8420C', /* deep tangerine: wood, leather */ V:'#C42F5B' /* deep rose: lips */};
let s=7; export const seed=n=>{s=n}; export const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
const f=n=>+n.toFixed(1); const j=a=>(rnd()-.5)*2*a;
export const p=(d,fill,x='')=>`<path d="${d}" fill="${fill}" ${x}/>`;
export const g=(name,inner,tr='')=>`<g data-part="${name}"${tr?` transform="${tr}"`:''}>${inner}</g>`;
export const t=(tr,inner)=>`<g transform="${tr}">${inner}</g>`;
export const o=(cx,cy,rx,ry,fill,rot=0)=>`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${rot?` transform="rotate(${rot} ${f(cx)} ${f(cy)})"`:''}/>`;
// curves as functions of t
export const ln=(x1,y1,x2,y2)=>t=>[x1+(x2-x1)*t,y1+(y2-y1)*t];
export const ar=(cx,cy,rx,ry,a0,a1)=>t=>{const a=(a0+(a1-a0)*t)*Math.PI/180;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]};
export const bz=(x0,y0,x1,y1,x2,y2,x3,y3)=>t=>{const u=1-t;return[u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,u*u*u*y0+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3]};
// one gouge cut: enters fat, leaves in a point
export const wd=(x1,y1,x2,y2,w,b=0)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,q=(k,o)=>`${f(x1+dx*k+nx*o)} ${f(y1+dy*k+ny*o)}`;
 return `M${q(0,0)}L${q(.12,w*.42+b*.35)}Q${q(.4,w*.62+b)} ${q(1,0)}Q${q(.4,-w*.5+b)} ${q(.1,-w*.4+b*.3)}Z`};
// a comb of cuts from curve P to curve Q
export const comb=(P,Q,n,w,fill,b=0,jit=.12)=>{let d='';for(let i=0;i<n;i++){const k=(i+.5)/n,a=P(k),c=Q(k),m=1+j(jit),e=[a[0]+(c[0]-a[0])*m,a[1]+(c[1]-a[1])*m];d+=wd(a[0],a[1],e[0],e[1],w*(1+j(.18)),b)}return p(d,fill)};
// shadow teeth: triangles standing on curve P, points on curve Q
export const teeth=(P,Q,n,fill,back=5,jit=.22)=>{let d='';for(let i=0;i<n;i++){const a=P(Math.max(0,(i-.04)/n)),c=P(Math.min(1,(i+1.04)/n)),h=P((i+.5)/n),q=Q((i+.5)/n),m=1+j(jit),T=[h[0]+(q[0]-h[0])*m,h[1]+(q[1]-h[1])*m];const l=Math.hypot(h[0]-q[0],h[1]-q[1])||1,bx=(h[0]-q[0])/l*back,by=(h[1]-q[1])/l*back;
 d+=`M${f(a[0]+bx)} ${f(a[1]+by)}L${f(a[0])} ${f(a[1])}Q${f((h[0]*1.6+T[0])/2.6)} ${f((h[1]*1.6+T[1])/2.6)} ${f(T[0])} ${f(T[1])}Q${f((h[0]*1.6+T[0])/2.6)} ${f((h[1]*1.6+T[1])/2.6)} ${f(c[0])} ${f(c[1])}L${f(c[0]+bx)} ${f(c[1]+by)}Z`}return p(d,fill)};
// swelling tube along a curve; ws = widths at even stations
export const tubeD=(F,ws,n=44)=>{const L=[],R=[];for(let i=0;i<=n;i++){const k=i/n,a=F(Math.max(0,k-.01)),b=F(Math.min(1,k+.01)),c=F(k),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,z=k*(ws.length-1),m=Math.min(ws.length-2,Math.floor(z)),w=(ws[m]+(ws[m+1]-ws[m])*(z-m))/2;L.push([c[0]+nx*w,c[1]+ny*w]);R.unshift([c[0]-nx*w,c[1]-ny*w])}return'M'+[...L,...R].map(q=>f(q[0])+' '+f(q[1])).join('L')+'Z'};
export const tube=(F,ws,fill)=>p(tubeD(F,ws),fill);
// slice of a disc above a chord at height h (-1..1), tilted
export const slice=(cx,cy,r,h,rot=0,sag=0)=>{const x=r*Math.sqrt(Math.max(0,1-h*h)),y=r*h;return{d:`M${f(cx-x)} ${f(cy+y)}A${r} ${r} 0 ${h>0?1:0} 1 ${f(cx+x)} ${f(cy+y)}Q${cx} ${f(cy+y+sag)} ${f(cx-x)} ${f(cy+y)}Z`,x:`transform="rotate(${rot} ${cx} ${cy})"`}};
export const sl=(cx,cy,r,h,rot,sag,fill)=>{const q=slice(cx,cy,r,h,rot,sag);return p(q.d,fill,q.x)};
export const svg=(id,inner,sz)=>`<svg viewBox="0 0 600 600" data-char="${id}"${sz?` width="${sz}" height="${sz}"`:''} xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
export const rivet=(x,y,r,a=C.K,b=C.W)=>o(x,y,r,r,a)+p(wd(x-r*.6,y+r*.1,x+r*.3,y-r*.6,r*.7,-r*.1),b);
export const BG={kettle:C.T,bank:C.M,sneaker:C.G,suitcase:C.L,palette:C.R,peg:C.B};
export const page=(body,cols=3)=>`<!doctype html><meta charset="utf-8"><title>Style B: matchbox label</title><style>*{margin:0}body{width:${cols*600}px;background:#fff}.g{display:grid;grid-template-columns:repeat(${cols},600px)}.b{width:600px;height:600px;overflow:hidden}.b svg{display:block;width:600px;height:600px}.s{display:flex}.s .b,.s svg{width:90px!important;height:90px!important}</style>${body}`;
// straight printmaker's hatching: a solid edge breaking into long thin points
export const spk=(P,Q,n,fill,jit=.2,back=6)=>{let d='';for(let i=0;i<n;i++){const a=P((i-.02)/n),c=P((i+1.02)/n),h=P((i+.5)/n),q=Q((i+.5)/n),m=1+j(jit),l=Math.hypot(h[0]-q[0],h[1]-q[1])||1,bx=(h[0]-q[0])/l*back,by=(h[1]-q[1])/l*back;
 d+=`M${f(a[0]+bx)} ${f(a[1]+by)}L${f(a[0])} ${f(a[1])}L${f(h[0]+(q[0]-h[0])*m)} ${f(h[1]+(q[1]-h[1])*m)}L${f(c[0])} ${f(c[1])}L${f(c[0]+bx)} ${f(c[1]+by)}Z`}return p(d,fill)};
export const cres=(F,w,fill)=>tube(F,[0,w*.7,w,w*.8,w*.4,0],fill);
export const burst=(cx,cy,r0,r1,a0,a1,n,w,fill)=>comb(ar(cx,cy,r0,r0,a0,a1),ar(cx,cy,r1,r1,a0,a1),n,w,fill);
