// game flow: gifts in project order, reveal, bag, ending
const last=G.length-1, got=[];
const PROGRESS_KEY='sabas-santa-progress-v1';
let queue=[], viewing=-1, shown=-1, born=0;
const saveProgress=()=>{try{localStorage.setItem(PROGRESS_KEY,JSON.stringify({got}))}catch(e){console.warn('Could not save Santa progress:',e)}};
const loadProgress=()=>{try{const data=JSON.parse(localStorage.getItem(PROGRESS_KEY)||'null');if(Array.isArray(data?.got)){got.push(...[...new Set(data.got)].filter(i=>Number.isInteger(i)&&i>=0&&i<=last))}}catch(e){console.warn('Could not load Santa progress:',e)}};
const showCollected=()=>{$('ring').replaceChildren(...got.map(thumb))};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const resetQueue=()=>{queue=[...Array(last).keys(),last]};
const paint=(cv,i,time)=>{const keep=T;c=cv.getContext('2d');c.clearRect(0,0,32,32);T=time??20;G[i][5]();T=keep};
const thumb=i=>{const cv=document.createElement('canvas');cv.width=cv.height=32;paint(cv,i);return cv};
const reveal=(el,frames)=>el.animate(frames.split('|').map(f=>({transform:f})),{duration:1300,easing:'steps(16)'});
const hello="MERRY CHRISTMAS, SABA!!\n\nGuess what? This whole bag is yours!\n\nI travelled all the way from the North Pole just to bring you these.\n\nNow let's see what's inside...";
$('go').onclick=async()=>{
  if(busy||!queue.length)return;
  busy=true;$('go').disabled=$('inv').disabled=true;audio();tune([330,440]);
  const i=queue.shift(),[name,rarity,frames,msg,quip]=G[i];
  const big=['LEGENDARY','MYTHICAL','ULTIMATE'].includes(rarity);finale=i==last;
  talk(finale?"AND NOW... THE LAST ONE. I SAVED SOMETHING SPECIAL FOR YOU.":peek());
  act(finale?'excited':'reach',999);await wait(finale?3200:1400);
  $('ov').className='open';$('card').className='box '+rarity.toLowerCase();
  $('name').textContent=big?'HOLD ON...':'';$('rar').textContent=$('msg').textContent=$('quip').textContent='';$('next').hidden=true;
  shown=-2;const a=$('art');
  if(big){a.className='shake';[98,117,147,196].forEach((f,k)=>note(f,.3,k*.4,'sawtooth'));await wait(1900)}
  a.className='';shown=i;born=T;reveal(a,frames);
  act(big?'excited':'happy',40);burst(finale?160:big?70:24);tune(big?[523,784,1047,1319,1568]:[523,659,784]);
  got.push(i);saveProgress();$('name').textContent=name;$('rar').textContent=rarity;
  await wait(900);$('msg').textContent=msg;$('quip').textContent=quip;$('next').hidden=false};
$('next').onclick=()=>{
  $('ov').className='';shown=-1;busy=finale=false;$('inv').disabled=false;tune([440,330]);
  if(queue.length){$('go').disabled=false;act('idle');talk(G[got.at(-1)][4]+' ... '+invite());return}
  done=true;$('app').classList.add('end');$('go').hidden=$('hint').hidden=true;$('again').hidden=$('thank').hidden=false;
  $('ring').replaceChildren(...got.map(thumb));act('party',1e9);burst(100);
  talk("THAT'S IT. THE BAG IS EMPTY!\nCongratulations, Saba! You've officially emptied Santa's bag.\nMERRY CHRISTMAS!")};
function restart(){got.length=0;try{localStorage.removeItem(PROGRESS_KEY)}catch(e){}done=false;resetQueue();$('app').classList.remove('end');$('ring').replaceChildren();$('go').hidden=$('hint').hidden=false;$('go').disabled=$('thank').disabled=false;$('again').hidden=$('thank').hidden=true;act('wave',30);talk(hello)}
function resumeProgress(){
  loadProgress();
  queue=Array.from({length:last+1},(_,i)=>i).filter(i=>!got.includes(i));
  showCollected();
  $('app').classList.remove('end');
  $('again').hidden=$('thank').hidden=true;
  $('go').hidden=$('hint').hidden=false;
  $('go').disabled=false;$('inv').disabled=false;
  if(!queue.length){done=true;$('app').classList.add('end');$('go').hidden=$('hint').hidden=true;$('again').hidden=$('thank').hidden=false;act('party',1e9);talk("THAT'S IT. THE BAG IS EMPTY!\nCongratulations, Saba! You've officially emptied Santa's bag.\nMERRY CHRISTMAS!")}
  else{done=false;act('wave',30);talk(got.length?`WELCOME BACK! YOU'VE ALREADY OPENED ${got.length} GIFTS. LET'S CONTINUE!`:hello)}
}
$('again').onclick=restart;
$('thank').onclick=()=>{act('wave',1e9);$('thank').disabled=true;burst(50);tune([784,659,523,659,784,1047]);talk("YOU'RE WELCOME, SABA. HO HO HO... SEE YOU NEXT CHRISTMAS!")};
$('inv').onclick=()=>{
  audio();viewing=-1;$('view').hidden=true;$('info').textContent=got.length?'Tap something to look at it again.':'Nothing in here yet.';
  $('slots').replaceChildren(...got.map(i=>{const b=document.createElement('button');b.append(thumb(i));b.setAttribute('aria-label',G[i][0]);
    b.onclick=()=>{viewing=i;$('view').hidden=false;$('info').textContent=`${G[i][0]}\n[${G[i][1]}]\n\n${G[i][3]}`;reveal($('view'),G[i][2]);tune([659,880])};return b}));
  $('bag').className='open'};
$('shut').onclick=()=>{$('bag').className='';viewing=-1};
$('snd').onclick=()=>{on=!on;$('snd').textContent=on?'SOUND ON':'SOUND OFF';audio()};
setInterval(()=>{T++;if(T>until)pose='idle';scene();santa();
  if(shown!=-1){if(shown<0){c=$('art').getContext('2d');c.clearRect(0,0,32,32);box('#d62839',1)}else paint($('art'),shown,T-born)}
  if(viewing>=0)paint($('view'),viewing,T)},100);
resumeProgress();
