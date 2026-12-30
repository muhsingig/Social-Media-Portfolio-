export const C={grape:'#5B2A86',tang:'#FF7A1A',mint:'#BFE8D2',butter:'#FFE27A',rose:'#F7A6B8',lake:'#1F6F8B',white:'#FFFFFF',ink:'#1B1420',rust:'#B8431A'};
export const p=(f,d,x='')=>`<path fill="${f}" d="${d}" ${x}/>`;
export const g=(n,s,x='')=>`<g data-part="${n}" ${x}>${s}</g>`;
export const poly=(f,s)=>p(f,'M'+s.trim().split(/\s+/).join('L')+'Z');
// a circle cut by hand: few long snips, a corner where the scissors stopped, one flat chord
export function disc(f,cx,cy,rx,ry=rx,seed=1,n=7){
  let s=seed*9301+49297;const r=()=>(s=(s*9301+49297)%233280)/233280;
  const a0=r()*6.28,A=[];for(let i=0;i<n;i++)A.push(a0+(i+(r()-.5)*.35)*6.283/n);
  const R=A.map(()=>1+(r()-.5)*.045),flat=Math.floor(r()*n);
  const P=(a,k)=>`${(cx+Math.cos(a)*rx*k).toFixed(1)} ${(cy+Math.sin(a)*ry*k).toFixed(1)}`;
  let d='M'+P(A[0],R[0]);
  for(let i=0;i<n;i++){const j=(i+1)%n,b=j?A[j]:A[0]+6.283,h=(b-A[i])/2,k=1+(1/Math.cos(h)-1)*(i==flat?.72:1.03);d+='Q'+P(A[i]+h,k)+' '+P(b,R[j])}
  return p(f,d+'Z');
}
export const svg=(s,l='')=>`<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${l}">${s}</svg>`;
export const BG={kettle:C.tang,bank:C.mint,sneaker:C.grape,suitcase:C.lake,palette:C.rose,peg:C.butter};
