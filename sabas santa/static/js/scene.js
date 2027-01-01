// santa
let pose='wave',until=25,busy=false,finale=false,done=false,typing=false;
const act=(p,d=20)=>{pose=p;until=T+d};
function santa(){c=$('santa').getContext('2d');c.clearRect(0,0,96,80);
const party=pose=='party'||pose=='excited',b=party?(T%4<2?-4:0):(T%10<5?0:1),X=30;
// sack
const s=done?8:18;if(finale)D(T%4<2?yel:'#fff3b0',70,56,23);D(red,70,76-s,s);R(red,70-s,76-s,s*2,s);R('#8c1020',63,74-s*2,14,4);R(yel,63,77-s*2,14,2);
if(!done){R(grn,57,32,10,9);R(yel,61,32,2,9);R(blu,73,34,9,8);R(wht,77,34,2,8)}
// body
R(blk,X-12,70,10,6);R(blk,X+3,70,10,6);R(red,X-13,40+b,26,31-b);R(wht,X-2,40+b,5,31-b);R(blk,X-13,57+b,26,5);R(yel,X-3,56+b,7,7);
D('#f2b98f',X,27+b,9);D(wht,X,37+b,10);R(wht,X-10,29+b,21,7);R(wht,X-6,32+b,13,1);R('#8c1020',X-3,34+b,7,pose=='idle'?1:3);D('#e8786a',X,30+b,2);
const blink=T%30<2||pose=='happy'||pose=='party';R(blk,X-5,25+b,3,blink?1:3);R(blk,X+3,25+b,3,blink?1:3);
R(red,X-9,13+b,19,8);R(red,X-4,8+b,13,6);R(red,X+7,10+b,9,4);R(wht,X-11,19+b,23,4);D(wht,X+17,14+b,3);
// arms
const up=(x,dx)=>{R(red,x,30+b,6,16);R(wht,x+dx,24+b,7,7)},down=x=>{R(red,x,42+b,6,15);R(wht,x,56+b,6,6)};
if(party){up(X-19,T%4<2?-2:1);up(X+14,T%4<2?1:-2)}else if(pose=='wave'){up(X-19,T%6<3?-4:2);down(X+13)}
else if(pose=='reach'){down(X-19);R(red,X+10,44+b,26,7);R(wht,X+35+(T%4<2?0:3),45+b,7,7)}else{down(X-19);down(X+13)}}

// scene
const bg=$('bg');let W,H,flakes=[];
function size(){W=bg.width=Math.ceil(innerWidth/5);H=bg.height=Math.ceil(innerHeight/5);flakes=Array.from({length:90},()=>[Math.random()*W,Math.random()*H,.3+Math.random()])}
addEventListener('resize',size);size();
function scene(){c=bg.getContext('2d');R('#0d1440',0,0,W,H);
for(let i=0;i<50;i++)if((i+T/5|0)%9)R(wht,i*53%W,i*31%(H*.6|0),1,1);
D('#fff3b0',W-14,H*.2,6);const y=H-22;
const hx=W/2+14;R(brn,hx,y-18,26,20);for(let i=0;i<11;i++)R(wht,hx+11-i*1.6,y-29+i,4+i*3.2,1);R(T%20<10?yel:'#ffb22e',hx+4,y-12,7,6);R(red,hx+16,y-10,6,12);
for(const x of[12,W-13,30]){for(let i=0;i<30;i++){const w=(i%10)+2+(i/10|0)*3;R('#146b3a',x-w,y-30+i,w*2,1)}R(brn,x-2,y,4,5);for(let i=0;i<7;i++)R([red,yel,sky][(i+T/5|0)%3],x-6+i*5%13,y-24+i*4,2,2)}
R(wht,0,y+4,W,H);R('#c9dcff',0,y+10,W,2);
for(let x=0;x<W;x+=8){const d=Math.abs(Math.sin(x/16))*4;R('#333',x,d,8,1);R([red,yel,grn,sky][(x/8+T/(finale?1:6)|0)%4],x+3,d+1,2,3)}
for(const f of flakes){f[1]=(f[1]+f[2])%H;R(wht,(f[0]+Math.sin((T+f[1])/12)*2+W)%W,f[1],1,1)}}

function burst(k){for(let i=0;i<k;i++){const e=document.createElement('div');e.className='fx';e.style.cssText=`left:50%;top:45%;background:${[red,yel,grn,sky,wht][i%5]};--x:${(Math.random()-.5)*100}vw;--yy:${(Math.random()-.5)*90}vh`;document.body.appendChild(e);setTimeout(()=>e.remove(),1400)}}

// outlines + sunburst on every gift
const mk=()=>{const e=document.createElement('canvas');e.width=e.height=32;return e},A=mk(),B=mk();
G.forEach(g=>{const f=g[5];g[5]=()=>{const m=c,a=A.getContext('2d'),b=B.getContext('2d');a.clearRect(0,0,32,32);c=a;f();c=m;
b.globalCompositeOperation='source-over';b.clearRect(0,0,32,32);b.drawImage(A,0,0);b.globalCompositeOperation='source-in';b.fillStyle='#000';b.fillRect(0,0,32,32);
if(m.canvas.id=='art'||m.canvas.id=='view'){for(let y=0;y<32;y++)for(let x=0;x<32;x++){const d=Math.hypot(x-16,y-16);if(d<16&&((Math.atan2(y-16,x-16)*4+T/6+99)|0)%2)R('#ffd23f22',x,y,1,1)}R('#0007',6,30,20,2)}
for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])m.drawImage(B,x,y);m.drawImage(A,0,0)}});
// richer scenery
const scene0=scene;scene=()=>{scene0();const y=H-22;
for(let x=0;x<W;x+=2){const a=H*.3+Math.sin(x/17+T/30)*7;R('#3df5a018',x,a,2,14);R('#8e6bff18',x,a+9,2,12);
const m=Math.abs((x%70)-35);R('#26336f',x,y-42+m*.7,2,6);R('#dbe6ff',x,y-42+m*.7,2,m<12?4-m/4:0)}
D('#e8d98a',W-16,H*.2-1,1);D('#e8d98a',W-11,H*.2+3,1);
const sx=(T*1.2)%(W+120)-60,sy=H*.24+Math.sin(T/6)*3;R(red,sx,sy,13,5);R(yel,sx-1,sy+6,15,1);D(red,sx+4,sy-2,2);R(wht,sx+3,sy-5,3,2);
for(let i=1;i<4;i++){const x=sx+8+i*13,d=sy+(T+i*2)%4/2;R(brn,x,d,7,3);R(brn,x+6,d-3,3,3);R(brn,x+1,d+3,1,3);R(brn,x+5,d+3,1,3);R(yel,x-6,d+1,6,.9)}R(red,sx+56,sy-2,2,2);
const hx=W/2+14;R('#7a2b20',hx+19,y-30,5,9);for(let i=0;i<4;i++)D('#c9d2ee55',hx+22+i*3+Math.sin(T/8+i)*2,y-34-((T/2+i*7)%28),2);
R('#4a2a12',hx+7,y-12,1,6);R('#4a2a12',hx+4,y-9,7,1);R(grn,hx+17,y-9,4,4);
const q=W/2-32;D(wht,q,y+2,6);D(wht,q,y-6,4);R(blk,q-3,y-12,7,2);R(blk,q-2,y-16,5,4);R(blk,q-2,y-8,1,1);R(blk,q+2,y-8,1,1);R('#ff8c1a',q,y-6,4,1);R(red,q-4,y-3,9,2);
for(let x=0;x<W;x+=12){R('#6b4020',x,y+8,2,9);R(wht,x,y+7,2,2);R('#6b4020',x,y+11,12,1)}
for(let i=0;i<70;i++)R('#a9c4ff',i*37%W,y+19+i%4,1,1)};
// detailed santa
const santa0=santa;santa=()=>{santa0();const b=pose=='party'||pose=='excited'?(T%4<2?-4:0):(T%10<5?0:1),X=30,s=done?8:18,dk='#8c1020';
for(let j=-s+4;j<s-3;j+=3)R(dk,70+s-4-Math.abs(j)/3,76-s+j,2,2);
if(!done){R('#b5642f',60,58,9,9);for(let i=0;i<9;i+=2){R(yel,60+i,57,1,1);R(yel,60+i,67,1,1)}R('#ffb3bd',60,70-s,3,7);R(wht,58,33,2,3)}
R(dk,X+9,40+b,4,17);R(dk,X+9,62+b,4,9);R('#cdd8f0',X-13,68+b,26,3);R(wht,X-13,67+b,26,3);R(blk,X-1,58+b,3,3);R('#fff3b0',X-2,57+b,2,1);
for(const j of[45,50,65])R(yel,X-1,j+b,3,2);
R(wht,X-7,22+b,5,2);R(wht,X+2,22+b,5,2);R(wht,X-8,32+b,7,3);R(wht,X+2,32+b,7,3);
for(let i=0;i<9;i++)R('#c5d0ea',X-7+i*2,40+b+(i%2)*4,1,2);
for(let i=-10;i<12;i+=3)R('#c5d0ea',X+i,21+b,2,2);
if(typing&&T%4<2)R('#5a0812',X-3,35+b,7,3);};
