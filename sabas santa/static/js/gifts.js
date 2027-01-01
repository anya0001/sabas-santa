// [name, rarity, reveal keyframes, message, Santa's reaction, draw]
const m=i=>O[i][3], t=i=>O[i][2];
const potato=(hat)=>()=>{O[1][3]();R('#111',11,17,2,2);R('#111',19,17,2,2);if(hat){R('#d62839',11,3,11,5);R('#f4f8ff',10,8,13,2)}else{R('#ffd23f',10,3,13,4);R('#ffd23f',10,1,2,2);R('#ffd23f',15,0,3,3);R('#ffd23f',21,1,2,2)}};
const spidey=()=>{D('#d62839',16,12,9);D('#f4f8ff',12,12,3);D('#f4f8ff',20,12,3);R('#2456c9',12,21,9,6);R('#d62839',10,27,5,3);R('#d62839',18,27,5,3)};
const G=[
['The first letter','RARE','translateY(90px) scale(.2)|scale(1.1)',t(0).replace('Twenty little surprises','A whole pile of little surprises'),"AWW. KEEP THAT ONE SOMEWHERE SAFE.",m(0)],
['Box of sweets','COMMON','scaleY(.2)|scaleY(1.3)|scaleY(.9)|none',t(4),"I ONLY ATE TWO. MAYBE SIX.",m(4)],
['Football','UNCOMMON','translate(-150px,-100px)|translate(-60px,30px)|translate(0,-50px) rotate(360deg)|rotate(360deg)',t(5),"NOT IN THE LIVING ROOM, SABA.",m(5)],
['Spider-Man toy','RARE','rotate(70deg) translateY(-150px)|rotate(-30deg)|rotate(12deg)|none',t(6),"HE CAME IN THROUGH MY CHIMNEY. RUDE.",m(6)],
['Little racing car','UNCOMMON','translateX(-300px) skewX(-20deg)|translateX(25px) skewX(12deg)|none',t(7),"VROOM. NO LICENCE REQUIRED.",m(7)],
['The Holy Potato','LEGENDARY','scale(0) rotate(-720deg)|scale(1.5)|scale(1)',t(1),"WAIT. EVERYONE STAY CALM. WE HAVE A LEGENDARY ITEM.",m(1)],
['Teddy','COMMON','translateY(-120px)|none|translateY(-45px)|none',t(2),"HE ASKED TO SIT ON YOUR BED. I SAID MAYBE.",m(2)],
['Mystery plushie','UNCOMMON','rotate(-20deg)|rotate(20deg)|rotate(-15deg)|scale(1.25)|none',t(9),"HE'S SHY. BE NICE.",m(9)],
['The Rock','MYTHICAL','translateY(-400px)|translateY(20px) scaleY(.6)|none',t(10),"IT'S... A ROCK. A VERY IMPORTANT ROCK.",m(10)],
['Christmas cookie box','COMMON','translateY(100px) rotate(30deg)|rotate(-10deg)|none',t(11),"MRS. CLAUS COUNTED THESE. PLEASE HURRY.",m(11)],
['Mini Christmas tree','UNCOMMON','scale(1,0)|scale(.8,1.25)|none',t(13),"NO WATERING. I CHECKED.",m(13)],
["Messi's number 10 shirt",'LEGENDARY','rotateY(900deg) scale(.3)|none',t(3),"ONE SIZE FITS GOATS.",m(3)],
['Golden trophy','EPIC','translateY(150px)|translateY(-30px)|none',t(14),"YOU WON. NOBODY KNOWS WHAT. CONGRATS.",m(14)],
['Mystery box','RARE','scale(1.3) rotate(8deg)|rotate(-8deg)|scale(.7)|none',t(15),"I'M NOT RESPONSIBLE FOR WHAT'S IN THIS BAG.",m(15)],
['Penguin plushie','UNCOMMON','translateX(-120px) rotate(-15deg)|translateX(-60px) rotate(15deg)|translateX(-20px) rotate(-15deg)|none',t(17),"HE WALKED HERE FROM THE OTHER POLE.",m(17)],
['A heartfelt letter','EPIC','translateY(-160px) rotate(-25deg)|translateX(40px) rotate(15deg)|translateX(-20px) rotate(-6deg)|none',`HAPPY NEW YEAR, SABAAA!!&#x20;

Imagine meeting someone in 2026 while you are the biggest crackhead and you can never imagine being with someone and then HE steps in. Pretty unexpected plot twist, huh?

Our first New Year!! Even if geography decided to be our biggest enemy, I'm really happy we found each other. From all our random conversations and nonsense to the little things we've shared, I'm glad 2026 brought you into my life.

I hope 2027 gives us more laughs, more ridiculous memories, fewer kilometres between us, and many many moneh and food.

May all your dreams come true, may you receive unlimited potatoes, and may life treat you as nicely as you deserve.

Thank you for being my favourite unexpected plot twist of 2026. Here's to more of us being absolute idiots together.

LOVE YOU, YOU LITTLE POTATO. HAPPY 2027!! 
`,"I CRIED FOR NO REASON.",m(18)],
['Potato in a Santa hat','EPIC','translateY(-90px) rotate(180deg)|rotate(360deg)',"He took the job very seriously. He is still a potato.","HEY. THAT'S MY SPARE HAT.",potato(1)],
['His Majesty, Potato III','LEGENDARY','scale(3)|scale(.6)|scale(1)',"Rules a small kingdom under the sofa. Bow politely.","ANOTHER ONE?! WHO KEEPS PACKING THESE?",potato(0)],
['Chocolate bar','COMMON','rotate(-90deg) translateX(-100px)|rotate(10deg)|none',"Best before: immediately.","IT MELTED A LITTLE. THAT WAS MY POCKET.",()=>{R('#7a3f1d',8,3,16,26);for(let y=5;y<15;y+=5)for(let x=10;x<20;x+=8)R('#9a5b2b',x,y,5,3);R('#d62839',8,16,16,13);R('#ffd23f',8,20,16,3)}],
['Tiny dinosaur','RARE','translateX(200px)|translateX(80px) translateY(-30px)|translateX(30px)|none',"Extinct? He says no.","RAWR MEANS MERRY CHRISTMAS.",()=>{const g='#3fae5a';D(g,14,20,7);R(g,17,8,8,12);R(g,17,6,11,6);R('#111',23,8,2,2);R(g,3,19,7,4);R(g,11,25,3,5);R(g,18,25,3,5);for(let x=8;x<18;x+=4)R('#ffd23f',x,12+(T%8<4),2,2)}],
['Gaming controller','RARE','translateY(-20px)|translateX(-20px)|translateY(20px)|translateX(20px)|none',"Player 1 is you. Obviously.","You know what it is wink wink.",()=>{R('#3a3f55',6,11,20,11);D('#3a3f55',7,21,5);D('#3a3f55',25,21,5);R('#ddd',9,13,2,7);R('#ddd',7,15,6,2);D('#d62839',23,14,1);D('#2456c9',20,17,1);if(T%10<5)R('#3fae5a',15,14,2,2)}],
['Little crown','EPIC','translateY(-200px) rotate(40deg)|translateY(15px) rotate(-10deg)|none',"Wear it while doing absolutely nothing royal.","BOW? NO. MY BACK.",()=>{R('#ffd23f',6,16,20,9);for(const x of[6,14,23]){R('#ffd23f',x,8,3,8);D('#d62839',x+1,7,1)}D('#2456c9',16,20,2);R('#fff3b0',7,17,18,1)}],
['Christmas cookie','COMMON','rotate(0)|rotate(720deg) translateY(-70px)|rotate(1080deg)',"Gingerbread man. He has seen things.","DON'T BITE HIS HEAD FIRST. HAVE MANNERS.",()=>{const k='#c98a45';D(k,16,8,6);R(k,11,13,11,11);R(k,4,14,25,5);R(k,10,23,5,7);R(k,18,23,5,7);R('#111',13,6,2,2);R('#111',18,6,2,2);R('#fff',13,10,7,1);D('#d62839',16,16,1);D('#1f8a4c',16,20,1)}],
['Golden key','MYTHICAL','translateY(80px) scale(0)|rotate(360deg) scale(1.4)|rotate(-45deg)|none',"Opens something. I forgot what. Maybe my heart.","DO NOT LOSE IT. OR I KILL YOU.",()=>{D('#ffd23f',9,11,7);D('#161f55',9,11,3);R('#ffd23f',14,10,15,3);R('#ffd23f',23,13,3,5);R('#ffd23f',27,13,2,4);if(T%9<3)R('#fff',5,6,3,3)}],
['Tiny treasure chest','EPIC','skewX(25deg)|skewX(-25deg)|skewX(12deg)|scale(1.2)|none',"Contains 3 coins, 1 button and great ambition.","SPEND IT WISELY. OR ON SNACKS.",()=>{R('#7a3f1d',5,9,22,7);R('#9a5b2b',5,18,22,11);R('#ffd23f',5,16,22,2);R('#ffd23f',14,17,4,6);for(let x=7;x<26;x+=4)D('#ffd23f',x,15-(x%3),1)}],
['Mystery egg','MYTHICAL','rotate(25deg)|rotate(-25deg)|rotate(25deg)|rotate(-25deg)|none',"Something inside just knocked.","IF IT HATCHES, I'M NOT ITS DAD.",()=>{D('#f3e6c4',16,19,9);D('#f3e6c4',16,13,7);D('#6b3fc4',12,18,2);D('#1f8a4c',20,23,2);D('#d62839',19,11,1);for(let i=0;i<6;i++)R('#111',11+i*2,8+(i%2)*2+(T%12<6),2,1)}],
['Mini Spider-Man','RARE','translateY(-300px)|translateY(40px)|translateY(-15px)|none',"Smaller hero. Same problems.","HE'S TINY. DO NOT STEP ON HIM.",spidey],
['Messi collectible card','LEGENDARY','rotateY(180deg) scale(2)|rotateY(0) scale(.8)|rotateY(360deg)',"Shiny edition. Number 10. Handle by the edges.","NOT FOR TRADE. I ASKED.",()=>{R('#ffd23f',6,1,20,30);R('#2456c9',8,3,16,20);D('#e0a868',16,10,4);R('#6b4020',12,5,9,3);R('#7a4a20',13,12,7,3);R('#f4f8ff',10,15,12,8);for(const x of[11,15,19])R('#7cc4ff',x,15,2,8);c.fillStyle='#111';c.font='bold 6px monospace';c.fillText('10',12,29);R('#fff',8+T%16,3,1,20)}],
['Tiny pixel pet','MYTHICAL','translateY(-30px) scale(.6,1.4)|scale(1.4,.6)|translateY(-50px)|scale(1.3,.7)|none',"He is called Bloop. He eats notifications.","FEED HIM. OR DON'T. HE'LL TELL ME.",()=>{const y=T%8<4?1:0;D('#5fd3a2',16,19+y,9);R('#5fd3a2',9,6+y,3,7);R('#5fd3a2',20,6+y,3,7);R('#111',12,17+y,2,3);R('#111',19,17+y,2,3);R('#d62839',15,23+y,3,1)}],
['The last present','ULTIMATE','scale(0) rotate(180deg)|scale(1.4)|scale(.9)|scale(1.15)|none',t(19),"MERRY CHRISTMAS, HAPPY NEW YEAR, AND I LOVE YOU MY LITTLE POTATO. I wish i could give you all these in real life but... this is what I can do tho =] LOB YOU!!!",m(19)]];
