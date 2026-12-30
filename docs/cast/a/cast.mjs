import {C,p,g,poly,disc,svg,BG} from './lib.mjs';import fs from 'node:fs';
const f1=n=>n.toFixed(1);
// the top slice of a disc: an eyelid made with one snip. h: -1 nothing .. 1 all
const lid=(f,cx,cy,r,h,tilt=0)=>{if(h<=-.97)return '';const x=r*Math.sqrt(1-h*h),y=h*r;
 return `<g transform="rotate(${tilt} ${cx} ${cy})">`+p(f,`M${f1(cx-x)} ${f1(cy+y)}A${r} ${r} 0 ${h>0?1:0} 1 ${f1(cx+x)} ${f1(cy+y+2)}Z`)+'</g>'};
const rot=(a,x,y,s)=>`<g transform="rotate(${a} ${x} ${y})">${s}</g>`;
const mv=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
const A={};
A.kettle=o=>{const s=o?1:0;
 return `<g transform="translate(44 ${s?52:34}) scale(.91)">`+rot(s?3:-7,330,540,
 g('body',
  (s?p(C.white,'M212 350L112 238L34 262L62 78L152 160L280 262Z'):p(C.white,'M206 350L118 236L18 236L66 100L150 164L280 262Z'))+
  p(C.white,'M152 396Q150 240 330 226Q526 230 536 398Q540 476 494 548L186 542Q152 474 152 396Z')+
  p(C.mint,'M536 398Q540 476 494 548L352 545L404 486L442 500Q486 380 440 256Q532 300 536 398Z'))+
 g('lid-top',mv(s?16:0,s?-62:0,rot(s?12:0,340,220,p(C.mint,'M226 250L250 192L424 196L446 250Q336 216 226 250Z')+poly(C.ink,'312,196 300,142 372,138 360,198'))))+
 g('mouth',s?p(C.ink,'M34 262L62 78Q112 128 98 196Q78 254 34 262Z')+p(C.rose,'M34 262Q36 214 62 200Q86 200 95 206Q76 254 34 262Z')
   :p(C.ink,'M18 236L66 100Q98 134 82 186Q62 234 18 236Z')+p(C.rose,'M18 236Q26 206 46 198Q64 198 76 204Q58 234 18 236Z'))+
 g('brow',p(C.ink,s?'M206 330L212 120Q236 -34 344 -36Q458 -30 478 126L486 330L440 332L432 136Q416 18 342 16Q270 20 258 136L254 330Z'
   :'M206 330L220 168Q246 30 342 26Q444 30 466 174L484 330L438 334L420 188Q402 80 340 78Q280 82 268 184L256 332Z'))+
 g('eye-l',disc(C.ink,234,352,64,64,3)+disc(C.white,234,354,48,48,8))+g('pupil-l',s?disc(C.ink,226,356,13,13,2):disc(C.ink,217,368,20,20,2))+
 g('lid-l',s?'':lid(C.ink,234,352,53,.02,-7))+
 g('eye-r',disc(C.ink,462,350,64,64,5)+disc(C.white,462,352,48,48,9))+g('pupil-r',s?disc(C.ink,454,354,13,13,4):disc(C.ink,445,365,20,20,4))+
 g('lid-r',s?'':lid(C.ink,462,350,53,-.12,-9)))+'</g>'};
A.bank=o=>{const s=o?1:0,d=s?46:0;
 const eye=(n,x,w,k,px)=>{let sl='';for(let i=0;i<k;i++)sl+=poly(C.tang,`${x-8},${246+i*27} ${x+w+7},${244+i*27} ${x+w+6},${268+i*27} ${x-7},${269+i*27}`);
  return g('eye-'+n,poly(C.ink,`${x},248 ${x+w-2},246 ${x+w},392 ${x+2},394`))+g('pupil-'+n,s?poly(C.butter,`${x+w/2-17},310 ${x+w/2+17},309 ${x+w/2+16},346 ${x+w/2-17},347`):poly(C.butter,`${x+px},318 ${x+px+52},317 ${x+px+52},393 ${x+px+1},393`))+g('lid-'+n,sl)};
 const col=(x,h,b)=>poly(C.white,`${x-34},${h} ${x+35},${h-2} ${x+24},${h+28} ${x+20},${b-24} ${x+34},${b} ${x-33},${b+2} ${x-21},${b-24} ${x-23},${h+28}`);
 return g('mouth',s?poly(C.ink,'70,430 530,430 524,560 76,564'):p(C.ink,'M70 430L530 430L526 510L74 510Z'))+
  g('jaw',mv(0,d,p(C.lake,'M50 482Q220 528 400 500Q490 482 548 456L554 530L46 534Z')+poly(C.lake,'10,541 590,537 596,588 6,592')))+
  g('coin',s?rot(20,440,500,disc(C.butter,440,492,56,56,3)+poly(C.tang,'429,462 451,460 453,524 427,526')):rot(-20,430,500,disc(C.butter,430,508,58,58,3)+poly(C.tang,'419,476 441,474 443,542 417,544')))+
  g('body',poly(C.lake,'60,200 300,104 540,198 540,240 58,242')+poly(C.lake,'62,236 540,234 538,436 60,440')+col(98,242,438)+col(503,240,434)+col(300,242,398))+
  eye('l',146,112,s?1:3,56)+eye('r',344,112,s?1:2,56)+
  g('brow-l',s?poly(C.white,'34,196 290,-20 294,44 82,222 34,226'):poly(C.white,'6,186 295,62 297,114 60,214 8,216'))+
  g('brow-r',s?poly(C.white,'310,-20 566,192 566,222 518,220 306,44'):poly(C.white,'305,62 594,182 594,212 540,212 303,114'))};
A.sneaker=o=>{const s=o?1:0,L=a=>poly(C.white,a),r=s?72:58;
 const rung=(y,k)=>L(`${184+k},${y+6} ${432-k},${y-12} ${435-k},${y+13} ${186+k},${y+32}`)+disc(C.ink,176+k,y+19,12,12,k+2)+disc(C.ink,444-k,y,12,12,k+5);
 return '<g transform="translate(18 16) scale(.95)">'+rot(s?-5:7,300,300,
 g('body',p(C.white,'M258 -8Q400 -26 474 60Q528 144 498 262Q464 346 470 430Q478 548 416 592Q306 632 200 592Q144 542 152 430Q154 352 118 272Q84 168 126 78Q170 4 258 -8Z')+
  p(C.tang,'M112 158Q300 58 504 148Q506 206 474 262Q442 350 448 432Q454 532 400 568Q304 602 214 570Q168 526 174 430Q178 344 140 268Q108 208 112 158Z')+
  p(C.mint,'M120 138Q132 34 262 18Q412 6 476 100L490 126Q300 48 120 138Z')+
  p(C.rust,'M226 176L390 170Q428 300 424 396L202 402Q196 300 226 176Z')+poly(C.white,'286,556 332,556 338,622 282,622'))+
 g('mouth',s?p(C.ink,'M190 386Q306 356 432 382Q446 486 392 548Q308 580 232 550Q174 486 190 386Z'):p(C.ink,'M196 396Q306 372 426 392Q438 490 386 544Q308 570 238 546Q184 490 196 396Z'))+
 g('tongue',s?p(C.rose,'M258 190L362 186L388 392Q388 440 410 512Q428 640 314 640Q196 640 214 516Q238 446 230 396Z'):p(C.rose,'M258 190L362 186L386 392Q376 430 388 470Q392 536 314 538Q234 536 238 474Q248 436 232 396Z'))+
 g('nose',rung(266,8)+rung(312,14)+rung(358,16))+
 g('eye-l',disc(C.butter,192,208,r,r,2))+g('pupil-l',disc(C.ink,195,210,s?46:32,s?46:32,5))+
 g('eye-r',disc(C.butter,424,202,r+8,r+8,3))+g('pupil-r',disc(C.ink,418,204,s?30:25,s?30:25,7))+
 g('brow-l',s?L('182,214 210,202 112,-10 136,-50 98,-70 72,-6'):L('180,218 208,200 108,58 28,54 24,84 94,90'))+
 g('brow-r',s?L('404,200 432,208 530,0 506,-60 472,-46 494,-4'):L('404,196 432,214 518,82 576,98 586,66 502,44')))+'</g>'};
A.suitcase=o=>{const s=o?1:0;
 const latch=(n,x,y,a)=>rot(a,x,y,
  g('eye-'+n,poly(C.butter,`${x-80},${y-64} ${x+78},${y-68} ${x+82},${y+74} ${x-78},${y+78}`))+
  g('pupil-'+n,disc(C.ink,x-2,y-(s?14:-6),s?26:32,s?26:32,n=='l'?2:5)+poly(C.ink,s?`${x-12},${y} ${x+8},${y} ${x+22},${y+48} ${x-24},${y+50}`:`${x-14},${y+20} ${x+12},${y+20} ${x+22},${y+62} ${x-26},${y+63}`))+
  g('lid-'+n,s?poly(C.rust,`${x-88},${y-62} ${x+88},${y-66} ${x+76},${y-122} ${x-74},${y-118}`):poly(C.rust,`${x-94},${y-86} ${x+92},${y-90} ${x+98},${y+(n=='l'?22:30)} ${x-96},${y+(n=='l'?28:20)}`)));
 return `<g transform="translate(18 ${s?44:4}) scale(.93)">`+g('mouth',s?poly(C.ink,'60,320 540,300 556,520 50,520'):p(C.ink,'M50 370L548 360L560 480L38 484Z'))+
 g('lid-top',(s?rot(-7,60,400,mv(0,-46,top())):top()))+
 g('jaw',mv(0,s?26:0,p(C.tang,'M34 470Q200 434 330 436Q470 440 566 474L584 566L20 578Z')+poly(C.rust,'33,476 96,462 88,574 20,578')+poly(C.rust,'506,454 567,474 584,566 516,569')))+
 g('sock',s?poly(C.white,'320,380 420,386 414,560 480,590 470,640 316,628')+poly(C.grape,'320,470 418,474 416,508 319,504')+poly(C.rose,'120,400 230,408 250,560 206,530 176,590 146,534 104,556')
  :poly(C.white,'344,420 434,424 428,556 488,582 476,632 342,616')+poly(C.grape,'343,484 432,488 431,520 343,516'))+'</g>';
 function top(){return g('handle',p(C.rust,s?'M196 170L200 34L404 26L416 168L370 170L360 74L246 78L240 172Z':'M192 170L208 84L392 74L416 168L370 170L352 120L250 124L240 172Z'))+
  g('body',p(C.tang,'M66 156L532 138L556 440Q440 402 320 402Q170 404 38 442Z'))+latch('l',182,270,2)+latch('r',408,262,-2)}};
A.palette=o=>{const s=o?1:0;
 const eye=(n,x,y)=>{const m=n=='l'?1:-1;return g('eye-'+n,disc(C.grape,x,y,s?74:70,s?70:58,n=='l'?2:5))+g('pupil-'+n,s?disc(C.white,x,y+4,20,20,3):disc(C.white,x+14,y+18,27,23,3))+
  g('lid-'+n,`<g transform="translate(${x} ${y}) scale(${m} 1)">`+(s?p(C.ink,'M-90 -50Q-50 -112 4 -112Q58 -108 82 -54Q0 -88 -90 -50Z'):p(C.ink,'M-116 -42Q-60 -80 6 -74Q66 -62 84 14Q0 -20 -76 4Z'))+'</g>')};
 const pan=(f,a)=>poly(f,a);
 return '<g transform="translate(24 26) scale(.92)">'+rot(s?3:-8,300,560,
 g('mirror',p(C.butter,'M154 324L142 276L139 256Q76 223 122 170Q86 111 153 89Q143 14 215 26Q245 -35 301 8Q357 -35 387 27Q459 14 448 89Q516 111 480 170Q526 223 463 256L460 276L450 324Z')+
  p(C.lake,'M182 300L172 170Q184 48 300 44Q418 48 428 170L418 300Z')+(s?poly(C.white,'314,44 288,116 334,156 292,208 326,301 304,301 268,208 308,160 264,120 290,44')+poly(C.white,'326,150 416,108 332,168'):poly(C.mint,'184,300 354,52 396,86 264,300')))+
 g('body',poly(C.ink,'184,308 236,306 236,346 184,346')+poly(C.ink,'366,306 418,308 418,346 366,346')+p(C.white,'M44 330L560 326L580 470Q572 584 480 592L124 596Q34 588 26 474Z'))+
 eye('l',170,414)+eye('r',436,411)+
 g('pans',pan(C.lake,'70,498 138,496 140,560 82,562')+pan(C.rose,'152,496 220,497 219,561 153,560')+pan(C.butter,'388,496 456,494 456,559 389,560')+pan(C.mint,'470,494 536,494 524,556 470,558'))+
 g('mouth',disc(C.ink,304,526,s?64:60,s?62:52,4)+(s?p(C.tang,'M250 520L278 472L304 486L330 472L358 520L304 582Z')+disc(C.ink,304,528,24,27,6)
  :p(C.tang,'M252 516L280 488L304 499L328 487L356 514L304 568Z')+poly(C.ink,'270,519 304,511 338,516 304,539'))))+'</g>'};
A.peg=o=>{const s=o?1:0,a=s?18:5,T=x=>`<g transform="translate(${s?'330 262':'336 286'}) scale(.84)">`+x+'</g>';
 const L='M-150 -300L-76 -318L-4 -76L-4 96Q-46 104 -46 144Q-42 176 -6 178L-16 262L-74 252L-108 70L-106 -40Z';
 const R='M146 -314L74 -326L4 -76L4 96Q42 104 42 142Q38 172 6 178L12 266L76 254L110 70L106 -44Z';
 const rr=s?22:27;
 return g('line',s?p(C.ink,'M-10 566Q200 610 610 546L610 566Q200 632 -10 588Z'):p(C.ink,'M-10 384Q130 446 250 432Q420 414 610 446L610 468Q420 438 252 456Q124 470 -10 408Z'))+
 g('washing',s?rot(11,240,560,mv(20,-14,p(C.rose,'M10 548L330 536L356 700L-10 700Z')+poly(C.white,'8,548 332,536 336,562 6,576'))):p(C.rose,'M66 424L408 412L430 640L330 640L300 560L238 520L176 562L150 640L36 640Z')+poly(C.white,'64,424 408,412 412,440 62,452'))+
 T(rot(rr,0,0,g('mouth',g('jaw-l',rot(a,0,0,p(C.rust,L)))+g('jaw-r',rot(-a,0,0,p(C.tang,R)))))+
  g('eye-l',disc(C.ink,0,0,106,106,3,8)+disc(C.white,0,0,88,88,4,8)+disc(C.ink,0,0,73,73,6,8)+disc(C.white,0,0,58,58,8))+
  g('pupil-l',s?disc(C.ink,-6,4,17,17,2):disc(C.ink,-16,14,33,33,2))+
  g('brow-l',s?rot(16,0,0,poly(C.ink,'-134,-126 118,-132 122,-98 -132,-90')):rot(-9,0,0,poly(C.ink,'-142,-44 132,-52 138,-12 -140,0'))))};
const names={kettle:'chai kettle',bank:'money box bank',sneaker:'sneaker from above',suitcase:'battered suitcase',palette:'make-up palette',peg:'clothes peg'};
const ks=Object.keys(names),row=(o,c)=>`<section class="${c}">`+ks.map(k=>`<figure style="background:${BG[k]}">${svg(A[k](o),names[k])}</figure>`).join('')+'</section>';
fs.writeFileSync('docs/cast/a/cast.html',`<!doctype html><html lang="en"><meta charset="utf-8"><title>Style A: one pair of scissors</title><style>body{margin:0;background:#fff;width:1800px}section{display:grid;grid-template-columns:repeat(3,600px)}.s{grid-template-columns:repeat(6,90px);gap:30px;padding:40px}figure{margin:0;overflow:hidden;aspect-ratio:1}svg{width:100%;height:100%;display:block}</style>`+row(0,'big')+row(0,'s')+row(1,'shock')+'</html>');
