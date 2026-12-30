import {C,p,r,c,e,line,lay,lline,g,n,pol,sector,chord,rivet,clip,circ,rr,svg} from './lib.mjs';
const {grape,tang,mint,butter,rose,lake,white,ink,steel,deep,brick}=C;
const lug=(x,y,R)=>lay(circ(x,y,R),ink,steel)+c(x,y,R*.78,butter)+c(x,y,R*.52,brick)+c(x+R*.12,y+R*.06,R*.42,ink);
// KETTLE
const kA=g('',lline('M165,330V170A88,88 0 0 1 341,170V330',ink,brick,20)+lay('M165,245A95,60 0 0 1 345,245Z',white,brick)+c(255,170,22,grape)+
 lay('M62,440A193,205 0 0 1 448,440L430,515H80Z',white,brick)+clip('M62,440A193,205 0 0 1 448,440L430,515H80Z',r(50,440,420,14,steel)+p('M62,440A193,205 0 0 1 120,300A230,230 0 0 0 140,520H60Z',steel))+
 lay('M300,480C420,500 440,400 470,350L560,400C520,480 440,540 320,520Z',white,steel)+e(522,360,62,40,ink,28)+e(526,366,40,20,rose,28)+
 lug(165,350,44)+lug(341,350,44)+lay('M112,300L214,280V298L114,320Z',ink,steel,4,6)+lay('M292,280L394,300V320L292,298Z',ink,steel,4,6),'rotate(5 300 300)');
const kB=g('',lline('M180,240C120,40 400,20 385,250',ink,brick,20)+lay('M190,215H370L460,520H100Z',white,brick)+lay('M185,215A95,70 0 0 1 375,215Z',steel,brick)+c(280,140,20,grape)+
 n(4,i=>p(`M${182-i*20},${265+i*65}H${378+i*18}v10H${180-i*20}Z`,steel))+lay('M380,330L560,250L590,330L420,460Z',white,brick)+p('M560,250L596,240L600,345L590,330Z',ink)+lug(265,300,36)+lug(352,296,40));
// BANK
const win=(x,y,w,h,s)=>lay(rr(x-w/2-10,y-10,w+20,h+20,4),butter,deep,5,7)+r(x-w/2,y,w,h,mint)+r(x-w/2,y+h*.55,w,9,ink)+r(x-4,y,9,h,ink)+r(x-14,y+h*.55-9,28,28,ink)+r(x-w/2,y,w,h*s,grape)+n(5,i=>i*14<h*s-6?r(x-w/2,y+i*14+9,w,4,butter):'');
const col=(x,y,w,h)=>lay(`M${x},${y}h${w}v${h}h${-w}Z`,white,deep)+n(4,i=>r(x+6+i*(w-8)/4,y+16,5,h-32,steel))+r(x-7,y,w+14,14,butter)+r(x-7,y+h-14,w+14,14,butter);
const bA=lay('M66,520H534V552H66Z',grape,steel)+r(90,494,420,26,lake)+r(110,215,380,280,lake)+r(110,215,380,14,deep)+win(232,250,104,105,.35)+win(368,250,104,105,.5)+col(102,218,46,276)+col(452,218,46,276)+
 lay('M66,190H534V220H66Z',butter,deep)+n(18,i=>r(80+i*25,204,12,16,grape))+lay('M300,50L548,190H52Z',grape,deep)+p('M300,86L470,182H130Z',lake)+c(300,146,24,butter)+
 lay(rr(180,392,240,70,20),butter,deep)+p('M205,430L395,412V438L205,446Z',ink)+lay(circ(385,440,30),tang,deep,4,6)+c(385,440,20,butter);
const bB=lay('M80,520H520V555H80Z',ink,steel)+r(110,330,380,190,grape)+lay(sector(300,330,200,180,360),lake,steel)+n(5,i=>{const a=pol(300,330,200,200+i*35);return line(`M300,330L${a}`,deep,8)})+r(278,90,44,46,butter)+c(300,84,20,tang)+win(210,220,96,100,.3)+win(390,220,96,100,.3)+lay('M90,330H510V360H90Z',butter,ink)+
 col(120,360,40,160)+col(440,360,40,160)+lay(rr(190,395,220,86,43),butter,ink)+r(212,424,176,28,ink,14);
// SNEAKER
const sole='M300,24C424,24 474,120 464,232C457,312 432,360 436,440C440,532 384,580 300,580C216,580 162,532 166,440C170,360 142,312 137,226C131,112 184,24 300,24Z';
const eyl=(x,y,R)=>lay(circ(x,y,R),white,brick,5,7)+c(x,y,R*.72,lake)+c(x+3,y+6,R*.5,ink);
const sA=lay(sole,white,ink,9,11)+g('',p(sole,tang),'translate(300 300) scale(.88 .92) translate(-300 -300)')+p('M176,170A128,124 0 0 1 424,170Q300,120 176,170Z',white)+
 n(6,i=>lline(`M${238+i%2*0},${296+i*0}`,mint,brick,1))+lline('M246,250L356,330M354,250L244,330',mint,brick,20)+lline('M236,352H364',mint,brick,20)+
 lay('M300,362C400,362 406,420 402,460C398,520 350,548 300,548C250,548 202,520 198,460C194,420 200,362 300,362Z',lake,brick)+e(300,456,84,76,ink)+lay('M262,420H338V530A38,42 0 0 1 262,530Z',rose,brick)+line('M300,440V530',brick,6)+
 lline('M216,220C190,130 90,190 60,90M384,220C420,130 510,180 545,70',mint,ink,18)+eyl(222,226,42)+eyl(378,226,48);
const sB=lay('M300,40C450,40 520,150 500,290C480,360 490,400 480,460C470,550 390,575 300,575C210,575 130,550 120,460C110,400 120,360 100,290C80,150 150,40 300,40Z',white,ink)+
 p('M300,60C430,60 495,150 478,280C462,360 470,400 460,450C450,530 380,552 300,552C220,552 150,530 140,450C130,400 138,360 122,280C105,150 170,60 300,60Z',lake)+eyl(205,170,58)+eyl(395,170,58)+e(300,420,140,112,ink)+lay('M240,370H360V500A60,60 0 0 1 240,500Z',rose,brick)+
 lay('M300,280L170,230V330ZM300,280L430,230V330Z',butter,deep)+r(275,258,50,44,tang);
// SUITCASE
const latch=(x,y,s=1)=>g('',lay(rr(-46,-46,92,100,10),steel,brick,6,8)+c(0,6,34,butter)+c(0,8,10,ink)+p('M-7,10H7L11,30H-11Z',ink)+lay('M-52,-56H52V2H-52Z',white,deep,3,7)+lay('M-36,60H36L26,96H-26Z',steel,brick,5,7),`translate(${x} ${y}) scale(${s})`);
const corner=(x,y,a)=>g('',p('M0,0H86A86,86 0 0 1 0,86Z',brick)+rivet(20,20,6)+rivet(56,18,6)+rivet(18,56,6),`translate(${x} ${y}) rotate(${a})`);
const uA=lline('M220,170V130A24,24 0 0 1 244,106H356A24,24 0 0 1 380,130V170',ink,deep,24)+lay('M50,170H550V510H50Z',butter,deep,10,12)+n(12,i=>r(50+i*42,170,3,340,tang))+corner(50,170,0)+corner(550,170,90)+corner(550,510,180)+corner(50,510,270)+
 p('M50,398L200,396Q300,372 400,396L550,398V406L400,412Q300,470 200,412L50,406Z',ink)+lay('M330,420L420,406L440,520L400,560L352,530Z',rose,brick)+n(3,i=>p(`M${336+i*5},${442+i*28}l88,-12v12l-86,12Z`,white))+latch(180,270)+latch(420,270);
const uB=g('',lline('M240,110V70H360V110',ink,deep,22)+lay('M140,110H460L480,570H120Z',rose,deep,10,12)+r(180,110,44,460,grape)+r(376,110,44,460,grape)+latch(202,250,.9)+latch(398,250,.9)+p('M126,410Q300,370 474,410Q300,430 126,410Z',ink)+lay('M210,412L290,406L280,560L230,530Z',white,brick),'rotate(-4 300 300)');
// PALETTE
const pan=(x,y,R)=>lay(circ(x,y,R),butter,ink,5,7)+c(x,y,R-7,mint)+c(x+6,y+8,R*.36,ink)+c(x+6,y+8,R*.24,white)+p(chord(x,y,R-7,180,360),lake)+n(7,i=>{const a=pol(x,y,R-7,190+i*27);return line(`M${x},${y}L${a}`,deep,4)});
const well=(x,y)=>g('',lay(circ(0,0,42),butter,steel,4,6)+c(0,0,36,steel)+p('M0,31L-29,2A17,17 0 0 1 0,-19A17,17 0 0 1 29,2Z',brick)+p('M-19,0Q0,-3 19,0Q0,9 -19,0Z',ink),`translate(${x} ${y})`);
const dots=(pts)=>pts.map(([x,y],i)=>c(x+3,y+5,20,steel)+c(x,y,20,butter)+c(x,y,15,[grape,mint,tang,brick,rose,lake,tang][i%7])).join('');
const scal=(x,y,R,k,f)=>n(k,i=>{const a=pol(x,y,R,i*360/k);return c(a[0],a[1],R*Math.PI/k*1.06,f)})+c(x,y,R,f);
const pA=n(9,i=>{const a=pol(300,240,180,180+i*22.5);return c(a[0],a[1],38,butter)})+r(120,220,360,90,butter)+p('M140,300V240A160,160 0 0 1 460,240V300Z',white)+p('M190,300L330,90L380,100L250,300ZM280,300L400,120L420,140L310,300Z',steel)+lay(rr(80,300,440,250,30),grape,brick)+r(80,300,440,18,butter)+pan(195,405,62)+pan(405,405,62)+well(300,440)+dots([0,1,2,3,4,5,6].map(i=>[150+i*50,515]));
const pB=scal(300,170,150,18,butter)+c(300,170,132,white)+p('M200,240L340,50L380,66L240,280ZM300,298L420,120L428,140L330,298Z',steel)+lay(circ(300,400,178),butter,brick)+c(300,400,160,white)+r(240,226,120,26,tang,6)+pan(228,370,58)+pan(372,370,58)+well(300,465)+dots([0,1,2,3,4,5,6].map(i=>pol(300,396,142,150-i*20)));
// PEG
const half='M-250,-6L-230,-60L-60,-86L40,-84L250,-60V-28L60,-6H30A30,30 0 0 0 -30,-6H-150A20,20 0 0 0 -190,-6Z';
const coil=(x,y,R)=>c(x,y,R,ink)+c(x,y,R*.88,white)+c(x,y,R*.72,ink)+c(x,y,R*.62,steel)+c(x,y,R*.42,ink);
const gA=line('M0,470L600,270',ink,10)+g('',g('',lay(half,brick,tang),'rotate(-7) scale(1 -1)')+g('',lay(half,tang,brick)+n(3,i=>line(`M-200,${-50-i*2}L220,${-60+i*12}`,brick,3)),'rotate(9)')+coil(0,0,58)+p(sector(0,0,62,190,350),brick),'translate(320 320) rotate(-10)');
const gB=line('M0,500H600',ink,10)+g('',g('',lay(half,brick,tang),'rotate(-7) scale(1 -1)')+g('',lay(half,tang,brick),'rotate(7)')+coil(0,0,56),'translate(300 270) rotate(-90)');
export const S=[['kettle',tang,kA,kB],['bank',mint,bA,bB],['sneaker',grape,sA,sB],['suitcase',lake,uA,uB],['palette',rose,pA,pB],['peg',butter,gA,gB]];
export const html=`<!doctype html><meta charset=utf-8><title>Style C sketches</title><style>body{margin:0;display:grid;grid-template-columns:repeat(4,400px);width:1600px}div{height:400px;overflow:hidden}svg{width:400px;height:400px;display:block;overflow:visible}</style>`+S.map(([k,b,x,y])=>[x,y].map(z=>`<div style="background:${b}">${svg(z,k)}</div>`).join('')).join('');
