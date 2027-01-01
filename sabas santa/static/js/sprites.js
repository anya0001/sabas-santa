const $=i=>document.getElementById(i);
let c,T=0;
const R=(k,x,y,w,h)=>{c.fillStyle=k;c.fillRect(x|0,y|0,w,h)};
const D=(k,x,y,r)=>{for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r+r-j*j)|0;R(k,x-w,y+j,w*2+1,1)}};
const red='#d62839',grn='#1f8a4c',yel='#ffd23f',wht='#f4f8ff',blk='#111',brn='#9a5b2b',tan='#e0a868',blu='#2456c9',sky='#7cc4ff',gry='#8b90a3';
const env=(seal)=>{const o=Math.min(1,T/15);R(wht,7,16-o*13,18,14);for(let i=0;i<4;i++)R(gry,10,19-o*13+i*3,12-i%2*4,1);R('#f1d9a6',3,14,26,16);for(let i=0;i<13;i++){R(brn,3+i,14+i*.6,1,1);R(brn,28-i,14+i*.6,1,1)}R(seal,14,21,4,4)};
const bear=(k,m)=>{D(k,9,7,3);D(k,23,7,3);D(k,16,12,8);D(k,16,24,7);D(k,7,22,3);D(k,25,22,3);D(m,16,15,3);D(m,16,25,3);R(blk,12,10,2,2);R(blk,19,10,2,2);R(blk,15,14,3,2);R(red,12,19,9,2)};
const box=(k,q)=>{R(k,5,13,22,16);R(yel,3,10,26,5);R(yel,14,10,4,19);D(yel,12,7,2);D(yel,20,7,2);if(q){R(wht,8,17,5,2);R(wht,11,19,2,2);R(wht,9,21,2,2);R(wht,9,25,2,2)}};
const cup=(ball)=>{R(yel,9,4,14,11);R(yel,11,15,10,3);R(yel,4,6,5,2);R(yel,4,6,2,7);R(yel,23,6,5,2);R(yel,26,6,2,7);R(yel,14,18,4,6);R(brn,8,24,16,5);R(wht,11,6,2,7);if(ball){D(wht,17,9,4);D(blk,17,9,1)}};
const heart=(k,x,y,s)=>{D(k,x-s,y,s);D(k,x+s,y,s);for(let j=0;j<=s*2+1;j++)R(k,x-s*2+j,y+j+1,(s*2-j)*2+1,1)};
const letter=`Dear Saba,

Merry Christmas! I wanted to give you something special this year. Since I couldn't wrap everything I wanted to give you into a real box, I decided to make you an entire little world instead.

So here you are. Little surprises, made with love and a questionable amount of coding.

Enjoy every single one.

Merry Christmas and happy new year! <3`;
// [name, animation, message, draw, rarity]
const O=[
['THE FIRST LETTER','pop',letter,()=>env(red)],
['"THE HOLY POTATO"','grow',`One of a kind. Extremely powerful. Nobody knows what it does. Scientists are still investigating.`,()=>{D(tan,13,18,8);D(tan,19,15,8);R(brn,11,16,2,1);R(brn,21,12,2,2);R(brn,17,21,2,1);R(wht,16,9,3,1);if(T%6<3){R(yel,3,6,2,2);R(yel,28,24,2,2);R(yel,27,3,2,2)}},'<LEGENDARY ITEM>'],
['A LITTLE PLUSHIE','bounce',`A tiny companion for your collection. He has absolutely no responsibilities.`,()=>bear(brn,tan)],
["MESSI'S FOOTBALL SHIRT",'spin',`FOR THE GOAT HIMSELF.

Number 10. No explanation needed.`,()=>{R(wht,8,4,16,25);R(wht,2,5,28,8);for(const x of[3,9,15,21,27])R(sky,x,5,3,x>7&&x<24?24:8);R(yel,11,3,10,2);R(yel,6,5,2,25);R(yel,24,5,2,25);R(blk,13,4,6,2);R(blk,11,14,2,9);R(blk,15,14,6,9);R(wht,17,16,2,5);c.fillStyle=blk;c.font='bold 7px monospace';c.textAlign='center';c.fillText('10',16,24);c.textAlign='left'} ,'LEGENDARY ITEM'],
['A BOX OF SWEETS','pop',`Emergency happiness supply. Use whenever necessary.`,()=>{R('#b5478f',4,18,24,12);R(yel,4,21,24,2);[red,grn,yel,sky,wht].forEach((k,i)=>{const y=15-Math.abs(Math.sin(T/4+i*2))*11;D(k,6+i*5,y,2);R(k,3+i*5,y,1,1);R(k,9+i*5,y,1,1)})}],
['A FOOTBALL','bounce',`One ball. Infinite possibilities.`,()=>{D(blk,16,16,13);D(wht,16,16,12);D(blk,16,16,4);for(const[x,y]of[[16,5],[6,13],[26,13],[10,25],[22,25]])D(blk,x,y,2)}],
['SPIDER-MAN ACTION FIGURE','swing',`Your friendly neighborhood Spider-Man has arrived.`,()=>{R(wht,16,0,1,6);D(red,16,9,5);R(wht,12,8,3,2);R(wht,18,8,3,2);R(red,11,14,11,9);R(blu,8,15,3,7);R(blu,22,15,3,7);R(red,7,22,4,3);R(red,22,22,4,3);R(blu,11,23,4,7);R(blu,18,23,4,7);R(red,10,28,5,3);R(red,18,28,5,3);R(blk,15,17,3,3);R(blk,13,16,7,1);R(blk,13,21,7,1)}],
['A LITTLE RACING CAR','drive',`Your new ride. Fuel not included.`,()=>{R(red,3,17,26,7);R(red,9,11,13,6);R(sky,11,12,5,5);R(sky,17,12,4,5);R(yel,27,18,2,3);R(wht,4,20,22,1);D(blk,9,24,4);D(blk,23,24,4);D(gry,9,24,1);D(gry,23,24,1);for(let i=0;i<3;i++)D(gry,(T*2+i*5)%5,27-i*3,1)}],
['THE SECOND LETTER','pop',`Important announcement:

You are officially the owner of this entire Christmas sack.

Please do not attempt to return it. Santa does not accept refunds.`,()=>env(grn)],
['A MYSTERY PLUSHIE','pop',`Another little friend. He has been waiting a long time to meet you.`,()=>{bear('#a9a3b8',wht);R(red,3,27,26,5);R(yel,14,27,4,5)}],
['"THE ROCK."','grow',`An ancient artifact of unknown origin. Estimated value: emotionally priceless.`,()=>{D(T%8<4?'#8e44ff':'#4b2a8a',16,15,12);R(gry,9,12,14,10);R(gry,12,8,8,5);R(gry,7,16,19,6);R(wht,12,10,5,2);R(blk,18,14,1,5);R(yel,6,23,20,3);R(brn,10,26,12,6)},'RARITY: MYTHICAL'],
['CHRISTMAS COOKIE BOX','pop',`Freshly delivered from the North Pole bakery.`,()=>{R(red,3,20,26,11);R(wht,3,23,26,2);const y=Math.abs(Math.sin(T/4))*4|0;D(tan,10,7+y,4);R(tan,7,11+y,7,7);R(tan,4,12+y,13,2);R(blk,8,6+y,1,1);R(blk,12,6+y,1,1);D(brn,23,16-y,4);R(blk,22,15-y,1,1);R(blk,25,17-y,1,1);for(let i=0;i<9;i++)R(i%2?red:wht,19,3+i+y,2,1);R(red,21,2+y,4,2);R(yel,17,2,2,2)}],
["SPIDER-MAN'S WEB SHOOTER",'spin',`With great power comes great responsibility. Please use responsibly.`,()=>{for(let i=0;i<14;i++){R(wht,30-i,i,1,1);R(wht,30-i*2,7,1,1);R(wht,24,i,1,1)}R(red,6,18,18,10);R(blk,6,21,18,3);R(gry,12,14,7,5);D(yel,15,23,2);c.fillStyle=yel;c.font='bold 9px monospace';c.fillText('POW!',1,9)}],
['A MINI CHRISTMAS TREE','pop',`A Christmas tree that will never need watering.`,()=>{for(let i=0;i<22;i++){const w=(i%8)+3+(i/8|0)*3;R(grn,16-w,4+i,w*2,1)}R(brn,13,26,6,5);R(yel,14,1,4,4);[[15,8],[12,13],[19,15],[9,20],[16,20],[23,22],[13,24]].forEach(([x,y],i)=>R([red,yel,sky][(i+(T/4|0))%3],x,y,2,2))}],
['A GOLDEN TROPHY','drop',`For surviving another year of being you. Achievement unlocked!`,()=>cup()],
['A MYSTERY GIFT BOX','pop',`Even Santa doesn't remember what he put in this one.`,()=>{if(T<12){box('#6b3fc4',1);return}R(wht,9,16,14,12);R(blu,9,22,14,2);R(wht,12,8,8,8);R(red,10,6,12,3);D(red,21,5,1);R(blk,13,11,2,2);R(blk,17,11,2,2);c.fillStyle=yel;c.font='5px monospace';c.fillText('A SOCK?!',4,32)}],
['A MINI FOOTBALL TROPHY','spin',`GOAT STATUS: CONFIRMED.`,()=>cup(1)],
['A LITTLE PENGUIN PLUSHIE','waddle',`He's cold. Please give him a warm welcome.`,()=>{D(blk,16,11,8);D(blk,16,21,9);D(wht,16,22,6);D(wht,13,10,2);D(wht,19,10,2);R(blk,13,10,2,2);R(blk,18,10,2,2);R(yel,14,13,5,2);R(red,9,16,14,2);R(yel,9,29,5,2);R(yel,19,29,5,2)}],
['THE THIRD LETTER','pop',`Well, look at that. We're almost at the end of the bag.

I hope these little surprises made you smile.

Some gifts are things, some are memories, and some are just potatoes.

But this little game is something I made especially for you.

Lob you, Saba. <3`,()=>env('#ff5c8a')],
['THE FINAL PRESENT','grow',`THE BEST PART OF CHRISTMAS IS SHARING IT WITH SOMEONE SPECIAL.

MERRY CHRISTMAS, SABA!`,()=>{heart(yel,16,9,7);heart(T%8<4?red:'#ff5c8a',16,10,6);R(wht,9,7,3,3);for(let i=0;i<8;i++)R(yel,(i*11+T)%32,(i*7+T)%32,1,1)},'ULTIMATE GIFT']];

