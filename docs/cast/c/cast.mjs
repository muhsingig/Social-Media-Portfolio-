import {C,p,r,c,e,line,lay,lline,g,n,pol,sector,chord,rivet,clip,circ,rr,svg} from './lib.mjs';
const {grape,tang,mint,butter,rose,lake,white,ink,steel,deep,brick}=C;
// flat-cut lid: covers the top `k` (0-1) of a disc
const lidD=(R,k)=>{if(k<=.02)return'';const h=R-2*R*k,w=Math.sqrt(Math.max(0,R*R-h*h));return `M${-w},${-h}A${R},${R} 0 ${k>.5?1:0} 1 ${w},${-h}Z`};

/* 1 KETTLE */
function kettle(x){
  const body='M60,424C58,318 118,238 196,226H296C376,238 434,318 432,424L418,508H74Z';
  const handle='M150,336V152A96,96 0 0 1 342,152V336';
  const lug=(s,X,Y,R,l,la,b)=>g('eye-'+s,
      lay(circ(0,0,R),lake,steel,7,9)+n(8,i=>{const a=pol(0,0,R*.9,i*45+22);return c(a[0],a[1],3.6,mint)})+
      c(0,0,R*.79,butter)+c(0,0,R*.56,brick)+
      g('pupil-'+s,c(0,0,R*.42*x.pup,ink),`translate(${x.gaze})`)+
      g('lid-'+s,p(lidD(R*1.02,l),ink)+p(lidD(R*1.02,Math.max(0,l-.16)),grape),`rotate(${la})`),`translate(${X} ${Y})`)+
      g('brow-'+s,lay('M-50,-11L50,-11L44,11H-44Z',butter,steel,5,7)+c(-32,0,4.5,brick)+c(32,0,4.5,brick),`translate(${X} ${Y-R-24+b[0]}) rotate(${b[1]})`);
  const o=x.open,op=`M-60,0A60,${15+o} 0 1 1 60,0A60,${12+o*.5} 0 1 1 -60,0Z`;
  return g('body',
    line(handle,brick,22,'transform="translate(9 8)"')+
    g('lid',c(246,136,23,ink)+c(240,130,6,rose)+r(234,154,24,18,butter)+lay('M150,222A96,58 0 0 1 342,222Z',white,brick)+clip('M150,222A96,58 0 0 1 342,222Z',n(6,i=>p(`M246,150L${150+i*36},224h16Z`,steel)))+lay(rr(136,214,220,20,10),lake,steel,4,8),`translate(0 ${x.lid||0})`)+
    lay(body,white,brick,10,11)+clip(body,
      p('M40,520V200H196C130,260 96,360 110,520Z',steel)+
      r(40,440,420,8,steel)+r(40,455,420,5,steel)+r(40,488,420,26,lake)+n(16,i=>c(74+i*24,499,3.5,mint))+
      p('M84,392L128,368L116,414Z',white)+p('M84,392L116,414L92,430Z',lake)+
      p('M232,392L276,378L262,412Z',steel)+p('M232,392L262,412L240,420Z',lake)+
      p('M318,436C400,432 440,380 470,316L600,400L470,540L352,540Z',steel))+
    clip(body,line(handle,steel,22,'transform="translate(9 8)"'))+g('handle',line(handle,ink,22)+line('M176,92A96,96 0 0 1 316,92',grape,38)+n(9,i=>{const a=228+i*10.5,A=pol(246,152,76,a),B=pol(246,152,116,a);return line(`M${A}L${B}`,butter,5)}))+
    lug('l',150,344,54,x.lidL,x.la,x.browL)+lug('r',342,344,54,x.lidR,-x.la*.4,x.browR))+
  g('mouth',
    lay('M312,424C392,418 436,364 462,292L580,350C548,440 468,520 350,512Z',steel,brick,9,11)+
    p('M322,440C404,430 450,376 477,300L512,317C482,398 424,460 334,466Z',white)+p('M350,512C468,520 548,440 580,350L560,340C526,426 456,494 342,494Z',lake)+
    lay('M306,414C346,436 366,476 352,522L330,520C338,482 324,452 296,434Z',lake,steel,4,4)+c(317,431,3.8,mint)+c(335,456,3.8,mint)+c(343,488,3.8,mint)+
    g('',lay(`M-74,0A74,${26+o} 0 1 1 74,0A74,${22+o*.5} 0 1 1 -74,0Z`,butter,steel,3,8)+p(op,ink)+clip(op,e(6,14+o*.5,36,12+o*.42,rose)),'translate(521 319) rotate(26)'));
}
/* 2 BANK */
function bank(x){
  const roof=(s,b)=>{const m=s=='l'?1:-1;return g('brow-'+s,g('',lay('M-4,-6L-262,136L-262,164L-222,164L-4,44Z',grape,deep,m*5,9)+
     n(8,i=>p(`M${-34-i*25},${30+i*13.8}l-14,7.7v17l14,-7.7Z`,butter)),m==1?'':'scale(-1 1)'),`translate(300 ${46+b[0]}) rotate(${m*b[1]} ${m*-235} 150)`)};
  const win=(s,X,l,la)=>{const w=102,h=122;return g('eye-'+s,lay(rr(-w/2-10,-8,w+20,h+18,3),butter,deep,6,8)+clip(rr(-w/2,0,w,h,0),
      r(-w/2,0,w,h,white)+g('pupil-'+s,r(-90,-5,180,9,ink)+r(-4.5,-90,9,180,ink)+r(-21*x.pup,-21*x.pup,42*x.pup,42*x.pup,ink)+r(-13*x.pup,-13*x.pup,10*x.pup,10*x.pup,white),`translate(${x.gaze[0]} ${h*.58+x.gaze[1]})`)+
      g('lid-'+s,r(-90,h*l-150,180,157,ink)+r(-90,h*l-152,180,150,grape)+n(10,i=>r(-90,h*l-20-i*13,180,4,rose))+r(-90,h*l-10,180,10,tang),`rotate(${la} 0 ${h*l})`))+
      lay(rr(-w/2-14,-22,w+28,22,11),tang,ink,0,6)+c(-w/2-4,-11,5,brick)+c(w/2+4,-11,5,brick)+n(6,i=>r(-w/2+14+i*14,-18,4,14,brick)),`translate(${X} 262)`)};
  const col=X=>lay(`M${X-23},248H${X+23}C${X+29},330 ${X+29},420 ${X+25},484H${X-25}C${X-29},420 ${X-29},330 ${X-23},248Z`,white,deep,8,0)+
      n(4,i=>r(X-19+i*11,262,5,208,steel))+lay(rr(X-34,474,68,18,3),butter,deep,4,6)+r(X-28,462,56,12,tang)+
      r(X-36,226,72,12,butter)+n(2,i=>c(X-26+i*52,246,15,butter)+c(X-26+i*52,246,8,tang)+c(X-26+i*52,246,3.5,ink));
  const o=x.open,t=x.tilt,slot=(q,k)=>`M${198-q},${442+t-k}Q300,${442+x.bow-k} ${402+q},${442-t-k}V${442-t+k}Q300,${442+x.bow+k} ${198-q},${442+t+k}Z`;
  return g('body',
    lay('M42,532H558V566H42Z',ink,steel,9,10)+lay('M66,510H534V534H66Z',grape,ink,0,7)+lay('M88,490H512V512H88Z',lake,deep,0,6)+n(11,i=>r(82+i*42,518,20,6,tang))+
    r(104,226,392,266,lake)+clip(rr(104,226,392,266,0),n(9,j=>r(104,254+j*27,392,3,deep)+n(10,i=>r(118+i*44+(j%2)*22,227+j*27,3,27,deep))))+r(104,226,392,16,deep)+
    p('M300,60L520,196H80Z',deep)+p('M300,104L456,200H144Z',lake)+
    n(12,i=>{const a=pol(300,162,26,i*30);return c(a[0],a[1],8,butter)})+c(300,162,26,butter)+c(300,162,17,tang)+r(296,151,8,22,ink)+
    lay('M58,196H542V226H58Z',butter,deep,4,9)+n(24,i=>r(68+i*19.6,205,11,14,grape))+
    roof('l',x.browL)+roof('r',x.browR)+
    c(300,42,20,tang)+p(chord(300,42,20,20,160),brick)+r(288,58,24,10,butter)+col(116)+col(484))+
   win('l',227,x.lidL,x.la)+win('r',373,x.lidR,-x.la)+
   g('mouth',lay(slot(16,24+o),butter,deep,5,8)+p(slot(0,8+o),ink)+rivet(190,442+t,5,tang,brick)+rivet(410,442-t,5,tang,brick))+
   g('coin',c(4,5,33,deep)+c(0,0,33,tang)+n(20,i=>{const a=pol(0,0,29,i*18);return c(a[0],a[1],2.4,brick)})+c(0,0,22,butter)+r(-4,-12,8,24,tang),`translate(${x.coin}) rotate(24)`);
}
/* 3 SNEAKER */
function sneaker(x){
  const sole='M318,22C432,22 486,112 480,216C475,300 442,350 446,430C450,524 392,576 304,576C216,576 158,524 158,436C158,352 128,300 126,220C122,112 200,22 318,22Z';
  const up='M316,44C412,44 464,122 458,214C453,298 420,350 424,430C427,506 380,552 304,552C228,552 180,506 180,436C180,352 150,298 148,220C145,124 212,44 316,44Z';
  const eye=(s,X,Y,R,q,l)=>g('eye-'+s,lay(circ(0,0,R),butter,lake,6,9)+n(12,i=>{const a=pol(0,0,R-1,i*30+8),b=pol(0,0,R-10,i*30+8);return line(`M${a}L${b}`,tang,5)})+c(0,0,R*.74,brick)+c(0,0,R*.68,tang)+
      g('pupil-'+s,c(0,0,R*.5*q,ink)+c(-R*.17*q,-R*.19*q,R*.1,white),`translate(${x.gaze})`)+g('lid-'+s,p(lidD(R+1,l),lake)+p(lidD(R+1,Math.max(0,l-.06)),mint)),`translate(${X} ${Y})`);
  const o=x.open,cx=303,cy=460-o*.4,ry=84+o,oval=(a,b,d=0)=>`M${cx-a},${cy+d}C${cx-a},${cy+d-b*1.22} ${cx+a},${cy+d-b*1.22} ${cx+a},${cy+d}C${cx+a},${cy+d+b*1.3} ${cx-a},${cy+d+b*1.3} ${cx-a},${cy+d}Z`;
  const lace=(d,w=19)=>lline(d,tang,ink,w,5,8)+line(d,butter,3,'stroke-dasharray="7 7"');
  const tip=(X,Y,a)=>g('',lay('M-11,-4H11L8,32H-8Z',butter,ink,4,5)+r(-10,6,20,5,brick),`translate(${X} ${Y}) rotate(${a})`);
  const hole=(X,Y)=>c(X+3,Y+4,14,ink)+c(X,Y,14,butter)+c(X,Y,7,ink);
  const treads=clip('M0,0H600V236H0ZM0,452H600V600H0Z',line(sole,ink,26,'transform="translate(8 11)" stroke-dasharray="20 9"')+line(sole,steel,26,'stroke-dasharray="20 9"'));
  return g('body',treads+lay(sole,white,ink,8,11)+line(sole,steel,3.5,'transform="translate(303 300) scale(.967) translate(-303 -300)"')+
     p(up,mint)+clip(up,
       // side stripes
       n(3,i=>p(`M120,${318+i*36}L214,${352+i*30}V${368+i*30}L120,${338+i*36}Z`,tang)+p(`M490,${318+i*36}L392,${352+i*30}V${368+i*30}L490,${338+i*36}Z`,tang))+
       // heel counter
       p('M120,500Q303,470 490,500V600H120Z',tang)+line('M120,510Q303,480 490,510',butter,3.5,'stroke-dasharray="9 7"')+
       // toe cap
       p('M100,172Q306,96 500,168V182Q306,110 100,186Z',lake)+p('M100,0H500V166Q306,94 100,170Z',white)+n(15,i=>{const a=pol(308,250,164,206+i*9.2),b=pol(308,250,204,206+i*9.2);return line(`M${a}L${b}`,steel,7)})+
       n(3,j=>n(5-j,i=>c(303+(i-(4-j)/2)*22,150+j*19,5,lake))))+
     // eyestay and collar are one piece
     lay(`M196,196L254,214L300,262L350,214L408,196L396,330L410,400H196L210,330Z`,lake,steel,0,7)+line('M216,220L226,330L214,380M388,220L380,330L394,380',mint,3.5,'stroke-dasharray="9 7"'))+
   g('brow-l',lace(`M206,216C196,${146+x.brow} 124,${164+x.brow} 98,${118+x.brow}S84,${58+x.brow} 58,${72+x.brow}`)+tip(54,74+x.brow,68))+
   g('brow-r',lace(`M394,216C402,${136+x.brow} 468,${172+x.brow} 500,${126+x.brow}S528,${44+x.brow} 562,${64+x.brow}`)+tip(564,66+x.brow,-64))+
   g('nose',hole(244,304)+hole(362,304)+lace('M244,304L352,350')+lace('M362,304L254,350')+lace('M352,248L244,304')+lace('M250,248L362,304'))+
   g('mouth',lay(oval(112,ry+18),lake,brick,0,9)+line(oval(103,ry+9),mint,3.5,'stroke-dasharray="9 7"')+p(oval(94,ry-1),ink)+
      clip(oval(94,ry-1),p(oval(74,ry-22,34),grape)+line(oval(62,ry-34,34),rose,3.5,'stroke-dasharray="9 7"'))+
      g('tongue',lay('M-46,-58H46V74A46,44 0 0 1 -46,74Z',rose,brick,7,8)+p('M-46,-58H46V-46H-46Z',brick)+line('M0,-32V76',brick,6)+n(3,i=>line(`M-30,${-20+i*26}H-14M14,${-20+i*26}H30`,white,5)),`translate(${cx+x.tx} ${cy+x.ty}) rotate(${x.tr})`))+
   eye('l',208,226,53,x.pl,x.lidL)+eye('r',396,222,60,x.pr,x.lidR);
}
/* 4 SUITCASE */
function suitcase(x){
  const box='M52,196Q48,178 68,176Q300,196 532,176Q552,178 548,196Q564,340 552,500Q550,522 530,522H70Q50,522 48,500Q36,340 52,196Z';
  const corner=(X,Y,a)=>g('',p('M-20,-20H92A96,96 0 0 1 -20,92Z',brick)+line('M80,-10A84,84 0 0 1 -10,80',butter,3.5,'stroke-dasharray="8 7"')+rivet(20,20,6.5,butter,ink)+rivet(52,16,6.5,butter,ink)+rivet(16,52,6.5,butter,ink),`translate(${X} ${Y}) rotate(${a})`);
  const latch=(s,X,Y,l,a)=>g('eye-'+s,
     lay('M-54,58H54L40,98Q0,114 -40,98Z',steel,brick,5,7)+line('M-42,74Q0,92 42,74',deep,5)+line('M-34,88Q0,103 34,88',deep,4)+
     lay(rr(-60,-52,120,116,8),steel,brick,7,8)+c(-49,53,4.5,deep)+c(49,53,4.5,deep)+
     c(0,8,46,deep)+c(0,8,41,white)+g('pupil-'+s,c(0,0,27*x.pup,tang)+c(0,-5*x.pup,10*x.pup,ink)+p(`M${-5*x.pup},0H${5*x.pup}L${10*x.pup},${18*x.pup}H${-10*x.pup}Z`,ink),`translate(${x.gaze[0]} ${8+x.gaze[1]})`)+
     g('lid-'+s,lay(`M-68,-62H68V${-52+l*112}H-68Z`,grape,ink,0,8)+(l>.2?n(3,i=>r(-56,-46+i*(l*34)+4,112,4,rose)):'')+r(-68,-70,136,16,butter)+n(5,i=>r(-48+i*22,-70,4,16,brick)),`rotate(${a} 0 -50)`),`translate(${X} ${Y})`);
  const o=x.open,m=(k,u=0)=>`M44,${404-k}L170,${404-k}Q300,${404-k-o*1.1-u} 430,${404-k}L556,${404-k}V${412+k}L430,${412+k}Q300,${412+k+o*2+u} 170,${412+k}L44,${412+k}Z`;
  return g('body',
    g('handle',lline('M212,190L196,132Q194,108 220,104L356,92Q384,92 388,118L394,188',ink,deep,28,9,9)+line('M222,104L354,92',tang,14)+n(7,i=>line(`M${236+i*17},${95-i*1.6}l3,16`,brick,4))+r(194,166,40,20,butter)+r(374,164,40,20,butter))+
    lay(box,butter,deep,12,13)+clip(box,n(16,i=>r(66+i*32,150,4,400,tang))+r(30,176,540,8,tang)+
      p('M30,470H570V530H30Z',tang)+n(18,i=>r(40+i*30,482,16,5,butter))+
      corner(48,176,0)+corner(552,176,90)+corner(552,522,180)+corner(48,522,270))+
    g('',lay(circ(0,0,38),rose,tang,4,5)+clip(circ(0,0,32),r(-40,-40,80,80,mint)+c(0,4,15,tang)+r(-40,8,80,40,lake)+n(3,i=>r(-22+i*4,14+i*7,44-i*8,3,mint))),'translate(300 262) rotate(-10)')+
    g('',lay('M-40,-22H40V22H-22L-40,8Z',white,tang,4,5)+p('M-40,8L-22,22V8Z',steel)+p('M-10,12L6,-14L22,12Z',lake)+p('M-22,12L-8,-4L4,12Z',grape),'translate(208 484) rotate(7)'))+
  g('mouth',lay(m(13,4),steel,brick,0,7)+p(m(0),ink)+n(5,i=>n(2,j=>c(62+i*24,398+j*21,3.6,deep)+c(442+i*24,398+j*21,3.6,deep))))+
  g('sock',lay('M-34,-26L34,-26L34,60Q36,78 52,90L70,106Q84,130 60,142Q40,150 16,130L-22,98Q-34,86 -34,66Z',rose,brick,8,8)+r(-34,-2,68,13,white)+r(-34,24,68,13,white)+p('M34,60Q36,78 52,90L36,104L6,72Z',lake)+p('M70,106Q84,130 60,142Q46,147 32,140L56,96Z',lake),`translate(352 ${422+(o-20)*.2}) rotate(${x.sock})`)+
  latch('l',170,262,x.lidL,-x.la)+latch('r',430,262,x.lidR,x.la);
}
/* 5 PALETTE: white enamel case, gilt shell mirror, a necklace of colour pans, a small lozenge pan for a mouth */
function palette(x){
  const pan=(s,X,Y,R,l,la,b)=>{const q=R-6,h=-q+2*q*l,w=Math.sqrt(Math.max(0,q*q-h*h)),m=s=='l'?-1:1;
    return g('eye-'+s,lay(circ(0,0,R),butter,steel,6,8)+c(0,0,q,lake)+c(0,0,R-9,mint)+n(20,i=>{const a=pol(0,0,R-15,i*18);return c(a[0],a[1],2.8,lake)})+
     g('pupil-'+s,n(9,i=>{const a=pol(0,0,19*x.pup,i*40);return c(a[0],a[1],8*x.pup,ink)})+c(0,0,19*x.pup,ink)+c(0,0,13*x.pup,white)+line(`M${-8*x.pup},${6*x.pup}L${7*x.pup},${-7*x.pup}`,steel,4),`translate(${x.gaze})`)+
     g('lid-'+s,(l>.02?clip(lidD(q,l),c(0,0,R,grape)+n(11,i=>{const a=pol(0,R*.55,R*2,198+i*14.4);return line(`M0,${R*.55}L${a}`,rose,3.5)})):'')+
        p(`M${-w-2},${h-4}H${w+2}V${h+5}H${-w-2}Z`,ink)+n(3,i=>p(`M${m*(w-4-i*8)},${h+4}l${m*(24-i*4)},${8+i*7}l${m*(-17+i)},${-13-i*6}Z`,ink)),`rotate(${la})`),`translate(${X} ${Y})`)+
     g('brow-'+s,p('M-50,10Q-6,-32 52,-4Q0,-17 -50,10Z',grape,s=='r'?'':'transform="scale(-1 1)"'),`translate(${X} ${Y-R-13+b[0]}) rotate(${b[1]})`)};
  const o=x.open,K=15,cy=176,R0=142;
  const flute=(i,R,f,dx=0,dy=0)=>{const A=i*360/K-90,a=pol(300+dx,cy+dy,R,A-180/K),b=pol(300+dx,cy+dy,R,A+180/K),q=R*Math.sin(Math.PI/K);return p(`M${300+dx},${cy+dy}L${a}A${q},${q*.95} ${A+90} 0 1 ${b}Z`,f)};
  return g('brush',g('',lay('M-7,0L-5,190H5L7,0Z',grape,brick,8,8)+lay('M-13,-40H13L8,6H-8Z',butter,brick,8,6)+r(-11,-26,22,5,tang)+r(-10,-14,20,4,tang)+lay('M-13,-40C-34,-80 -16,-104 0,-124C16,-104 34,-80 13,-40Z',tang,brick,8,8)+line('M-6,-44C-14,-74 -6,-90 0,-108M6,-44C12,-70 8,-86 3,-100',butter,3.5),'translate(494 188) rotate(28)'))+
   g('crown',n(K,i=>flute(i,R0,brick,8,11))+n(K,i=>flute(i,R0,butter))+flute(0,R0,butter)+
      n(K,i=>{const a=pol(300,cy,152,i*360/K-90);return c(a[0],a[1],6,tang)})+n(K,i=>{const A=i*360/K-90+180/K,a=pol(300,cy,114,A),b=pol(300,cy,R0,A);return line(`M${a}L${b}`,tang,4)})+n(K*3,i=>{const A=i*360/K/3-90,a=pol(300,cy,114,A),b=pol(300,cy,i%3?150:132,A);return i%3&&line(`M${a}L${b}`,white,4)||''})+
      c(300,cy,116,tang)+c(300,cy,110,butter)+c(300,cy,102,steel)+clip(circ(300,cy,102),p('M150,300L320,40H376L226,300ZM262,300L420,60H440L288,300Z',white)))+
  g('body',lay(circ(300,394,186),butter,brick,10,12)+n(44,i=>{const a=pol(300,394,178,i*360/44);return c(a[0],a[1],3.4,tang)})+c(300,394,169,steel)+c(298,391,167,white)+
      n(5,i=>lay(rr(231+i*28,202,26,30,5),i%2?white:tang,brick,0,5))+
      // the row of other colours, worn like a necklace
      n(7,i=>{const a=pol(300,392,149,150-i*20),f=[grape,mint,tang,brick,rose,lake,butter][i];return lay(circ(a[0],a[1],20),butter,steel,3,5)+c(a[0],a[1],15.5,f)+p(chord(a[0],a[1],15.5,20+i*30,130+i*30),[ink,steel,brick,ink,white,deep,tang][i])}))+
  pan('l',224,352,64,x.lidL,x.la,x.browL)+pan('r',376,352,64,x.lidR,-x.la,x.browR)+
  g('mouth',lay(circ(0,0,45),butter,steel,4,6)+c(0,0,39,steel)+p('M0,33L-30,3A17.5,17.5 0 0 1 0,-19A17.5,17.5 0 0 1 30,3Z',white,'stroke="#fff" stroke-width="7" stroke-linejoin="round"')+p('M0,33L-30,3A17.5,17.5 0 0 1 0,-19A17.5,17.5 0 0 1 30,3Z',brick)+
     p(`M${-20+o*.45},0Q0,${-2-o*1.1} ${20-o*.45},0Q0,${7+o*1.7} ${-20+o*.45},0Z`,ink)+line('M-20,-10L-15,-14M20,-10L15,-14',rose,3),`translate(300 456) rotate(${x.mr}) scale(${x.ms||1})`);
}
/* 6 PEG */
function peg(x){
  const f=v=>+v.toFixed(1),teeth=(a,b,k)=>{let s='';const w=(b-a)/k;for(let i=0;i<k;i++)s+=`L${f(a+w*(i+.5))},-15L${f(a+w*(i+1))},-5`;return s};
  // tails splay when the jaws are shut and meet when they open, as on a real peg
  const half='M-264,-5'+teeth(-264,-196,3)+'A28,28 0 0 1 -140,-5'+teeth(-140,-72,3)+'A70,70 0 0 1 69,-10L264,-62V-104L40,-104H-206L-264,-58Z';
  const grain=k=>p('M-214,-88H30L250,-92L30,-82H-214Z',k)+p('M-236,-66L-90,-70L-70,-66L-90,-63Z',k)+p('M70,-66L256,-80L80,-58Z',k)+p('M-250,-38H-206L-196,-35L-206,-32H-250Z',k)+p('M-128,-46L-92,-50L-84,-47L-92,-43Z',k);
  const end=k=>p('M264,-62L284,-66V-100L264,-104Z',k)+line('M266,-70L282,-73M266,-82H282M266,-94L282,-92',brick,3);
  const a=x.open,cloth='M18,322Q110,346 200,350Q270,354 338,350L324,640H36Z',q=(k,rad,col)=>c(x.gaze[0]*k,x.gaze[1]*k,rad,col);
  return g('cloth',lay(cloth,lake,tang,10,0)+clip(cloth,n(9,i=>r(0,398+i*46,600,16,i%3==2?rose:mint))+n(3,i=>p(`M${90+i*86},330L${78+i*86},640H${92+i*86}Z`,deep))))+
    line('M-10,312Q160,362 320,352Q480,342 610,296',ink,11)+
    g('',
     g('jaw-lower',g('',lay(half,brick,tang,-3,-12)+grain(tang)+end(rose),'scale(1 -1)'),`rotate(${-a})`)+
     g('mouth',lay(half,tang,brick,4,13)+grain(brick)+c(-168,-58,15,brick)+c(-168,-58,10,tang)+c(-167,-57,5,brick)+end(rose),`rotate(${a})`)+
     // the coil: every turn of wire slides a little further, so the spring itself looks at you
     g('eye-l',c(5,10,68,ink)+c(0,0,68,ink)+c(0,0,63,steel)+q(.25,55,ink)+q(.25,51,white)+
        g('pupil-l',q(.6,43,ink)+q(.6,39,white)+q(.85,31,ink)+q(.85,27.5*(x.pup<1?.8:1),steel)+q(1,22*x.pup,ink)+c(x.gaze[0]-7*x.pup,x.gaze[1]-7*x.pup,4.5*x.pup,white))+
        g('lid-l',p(lidD(69,x.lidL),ink)+p(lidD(69,Math.max(0,x.lidL-.07)),tang)+p(lidD(69,Math.max(0,x.lidL-.25)),brick),`rotate(${x.la})`))+
     g('brow-l',lline('M-78,6L-62,-24L52,-24L86,-60V-110L70,-122',steel,ink,14,3,8,'stroke-linejoin="round"')+line('M-58,-27L50,-27',white,4),`translate(0 ${x.browL[0]}) rotate(${x.browL[1]})`),
    'translate(300 286) rotate(-20) scale(.97)');
}
export const N={kettle:{open:8,pup:1,gaze:[11,3],lidL:.42,lidR:.26,la:7,browL:[4,12],browR:[-12,-14]},
 bank:{open:4,tilt:8,bow:6,pup:1,gaze:[20,2],lidL:.36,lidR:.2,la:0,browL:[0,0],browR:[0,0],coin:[386,446]},
 sneaker:{open:0,brow:0,pl:.86,pr:1.12,gaze:[0,3],lidL:0,lidR:0,tx:10,ty:18,tr:-8},
 suitcase:{open:20,pup:1,gaze:[0,14],lidL:.6,lidR:.5,la:7,sock:-4},
 palette:{open:4,pup:1,mr:-5,gaze:[13,12],lidL:.5,lidR:.42,la:-9,browL:[2,0],browR:[-8,-6]},
 peg:{open:6,pup:1,gaze:[-15,9],lidL:.4,la:0,browL:[2,0]}};
export const X={kettle:{open:34,pup:.6,gaze:[0,0],lidL:0,lidR:0,la:0,lid:-20,browL:[-20,-16],browR:[-26,16]},
 bank:{open:23,tilt:0,bow:-5,pup:.62,gaze:[0,-4],lidL:.03,lidR:.03,la:0,browL:[-8,9],browR:[-8,9],coin:[330,526]},
 sneaker:{open:12,brow:-20,pl:.45,pr:.5,gaze:[0,0],lidL:0,lidR:0,tx:0,ty:16,tr:3},
 suitcase:{open:40,pup:.72,gaze:[0,0],lidL:.05,lidR:.05,la:-5,sock:12},
 palette:{open:14,pup:.72,mr:0,ms:1.1,gaze:[0,0],lidL:.09,lidR:.09,la:0,browL:[-8,0],browR:[-8,0]},
 peg:{open:14,pup:.5,gaze:[-3,0],lidL:0,la:0,browL:[-36,3]}};
export const cast=[['kettle',tang,kettle,'translate(4 14) rotate(5 280 520) scale(.95)'],['bank',mint,bank,''],['sneaker',grape,sneaker,'rotate(-4 300 300)'],['suitcase',lake,suitcase,'rotate(-2 300 520)'],['palette',rose,palette,''],['peg',butter,peg,'']];
const cell=(E,s)=>cast.map(([k,b,fn,t])=>`<div class="${s}" style="background:${b}">${svg(g('',fn(E[k]),t),k)}</div>`).join('');
export const html=`<!doctype html><html lang="en"><meta charset="utf-8"><title>Style C: precise layered paper</title><style>body{margin:0;width:1800px;background:#fff}.g{display:grid;grid-template-columns:repeat(3,600px)}.l{height:600px;overflow:hidden}.l svg{width:600px;height:600px;display:block;overflow:visible}.r{display:flex;gap:24px;padding:36px}.s{width:90px;height:90px;overflow:hidden}.s svg{width:90px;height:90px;display:block}</style><div class="g">${cell(N,'l')}</div><div class="r">${cell(N,'s')}</div><div class="g">${cell(X,'l')}</div></html>`;
