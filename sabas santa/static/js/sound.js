// sound
let ac,on=true,beat=0,musicTimer=null;
const note=(f,d=.12,t=0,type='square',v=.05)=>{
  if(!on||!ac||ac.state!=='running')return;
  const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;
  o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(v,s);
  g.gain.exponentialRampToValueAtTime(.001,s+d);
  o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+d);
};
const tune=a=>a.forEach((f,i)=>note(f,.2,i*.11));
const song=[659,659,659,0,659,659,659,0,659,784,523,587,659,0,0,0,698,698,698,698,698,659,659,659,659,587,587,659,587,0,784,0];
async function audio(){
  if(!on)return;
  try{
    if(!ac){
      const AudioContextClass=window.AudioContext||window.webkitAudioContext;
      if(!AudioContextClass)throw new Error('Web Audio API is not supported by this browser.');
      ac=new AudioContextClass();
    }
    if(ac.state!=='running')await ac.resume();
    if(ac.state==='running'&&!musicTimer){
      musicTimer=setInterval(()=>{
        if(!on||!ac||ac.state!=='running')return;
        const f=song[beat++%song.length];
        if(f)note(f,.2,0,'triangle',.025);
      },230);
    }
  }catch(e){console.error('Santa audio could not start:',e);}
}
