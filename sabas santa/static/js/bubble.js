// Santa's speech bubble: typing effect and chatter
const say=$('say');
let line='',pos=0,quiet=0;
function talk(text){line=text;pos=0;quiet=0;say.textContent='';say.scrollTop=0}
function deck(list){let left=[];return()=>{if(!left.length)left=[...list].sort(()=>Math.random()-.5);return left.pop()}}
const invite=deck(["GO ON, PICK ONE!","HO HO HO! READY FOR YOUR SURPRISE?","WAIT... I THINK I LOST SOMETHING IN THERE.","YOU BETTER APPRECIATE THE NEXT ONE!","MY ARM IS IN. NO TURNING BACK.","IS IT SOCKS? ...IT MIGHT BE SOCKS.","THE ELVES WRAPPED THIS. BLAME THEM.","SHAKE THE BAG? ABSOLUTELY NOT.","I LIKE YOUR FACE. HAVE ANOTHER."]);
const peek=deck(["OOOH, THIS ONE IS INTERESTING...","HMM. IT'S WIGGLING.","NO PEEKING!","ANOTHER MASTERPIECE FROM SANTA!","HANG ON, IT'S STUCK ON MY GLOVE."]);
const idle=deck(["*HUMS JINGLE BELLS, BADLY*","STILL THERE? MY NOSE IS COLD.","THE REINDEER SAY HI. ONE OF THEM.","TAP THE BUTTON. I'M AGEING.","PSST. SOMEONE LIKES YOU A LOT."]);
setInterval(()=>{typing=pos<line.length;if(typing){say.textContent=line.slice(0,++pos);say.scrollTop=say.scrollHeight;if(pos%3==0)note(200+Math.random()*80,.04,0,'square',.02)}
else if(!busy&&!done&&++quiet>220){talk(idle());act(Math.random()<.5?'wave':'happy')}},40);
$('bubble').onclick=()=>{pos=line.length;say.textContent=line};
