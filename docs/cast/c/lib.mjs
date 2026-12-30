// Palette + paper helpers. Every shadow is a solid palette colour, never a blur or an opacity.
export const C={grape:'#5B2A86',tang:'#FF7A1A',mint:'#BFE8D2',butter:'#FFE27A',rose:'#F7A6B8',lake:'#1F6F8B',white:'#FFFFFF',ink:'#1B1420',
 steel:'#8DB7C1',deep:'#12485C',brick:'#C4430F'}; // the three extra tints
export const f2=n=>+n.toFixed(2);
export const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
export const r=(x,y,w,h,f,rx=0,x2='')=>`<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${rx}" fill="${f}" ${x2}/>`;
export const c=(x,y,rr,f,x2='')=>`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(rr)}" fill="${f}" ${x2}/>`;
export const e=(x,y,a,b,f,rot=0)=>`<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="${f2(a)}" ry="${f2(b)}" fill="${f}" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''}/>`;
export const line=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${x}/>`;
export const lay=(d,f,s,dx=7,dy=9)=>p(d,s,`transform="translate(${dx} ${dy})"`)+p(d,f);
export const lline=(d,f,s,w,dx=6,dy=8,x='')=>line(d,s,w,`transform="translate(${dx} ${dy})" ${x}`)+line(d,f,w,x);
export const g=(part,inner,tr='')=>`<g ${part?`data-part="${part}"`:''} ${tr?`transform="${tr}"`:''}>${inner}</g>`;
export const n=(k,fn)=>Array.from({length:k},(_,i)=>fn(i,k)).join('');
export const pol=(x,y,rr,a)=>[f2(x+rr*Math.cos(a*Math.PI/180)),f2(y+rr*Math.sin(a*Math.PI/180))];
export const sector=(x,y,rr,a0,a1)=>{const A=pol(x,y,rr,a0),B=pol(x,y,rr,a1);return `M${x},${y}L${A}A${rr},${rr} 0 ${a1-a0>180?1:0} 1 ${B}Z`};
export const chord=(x,y,rr,a0,a1)=>{const A=pol(x,y,rr,a0),B=pol(x,y,rr,a1);return `M${A}A${rr},${rr} 0 ${a1-a0>180?1:0} 1 ${B}Z`};
export const rivet=(x,y,rr=6,f=C.butter,s=C.brick)=>c(x+2,y+3,rr,s)+c(x,y,rr,f);
let id=0;export const clip=(d,inner)=>{const k='c'+(id++);return `<clipPath id="${k}"><path d="${d}"/></clipPath><g clip-path="url(#${k})">${inner}</g>`};
export const circ=(x,y,rr)=>`M${x-rr},${y}a${rr},${rr} 0 1 1 ${2*rr},0a${rr},${rr} 0 1 1 ${-2*rr},0Z`;
export const rr=(x,y,w,h,q)=>`M${x+q},${y}H${x+w-q}A${q},${q} 0 0 1 ${x+w},${y+q}V${y+h-q}A${q},${q} 0 0 1 ${x+w-q},${y+h}H${x+q}A${q},${q} 0 0 1 ${x},${y+h-q}V${y+q}A${q},${q} 0 0 1 ${x+q},${y}Z`;
export const svg=(inner,label='')=>`<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;
