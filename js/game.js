const $=id=>document.getElementById(id);
const KEY="pma-save";
let save={done:[],code:{},mute:false};
try{Object.assign(save,JSON.parse(localStorage.getItem(KEY)))}catch{}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}};
let cur=0,maze,bot,got,trace=null,pos=0,error,playing=false,busy=false,worker,ready,timer,limit,auto,audio;
const unlocked=i=>i===0||save.done.includes(i-1)||save.done.includes(i);
const say=t=>$("log").textContent=t;

function newWorker(){ready=false;worker=new Worker("js/worker.js");
  worker.onmessage=({data})=>{
    if(data.fail)return say("Couldn't load Python: "+data.fail);
    if(data.ready){ready=true;if(busy)send();return;}
    clearTimeout(limit);busy=false;trace=data.trace;error=data.error;pos=0;
    say(data.out||"Running…");playing=auto;auto?tick():advance();};
  worker.onerror=()=>say("Python worker failed. Serve the folder over http and check your connection.");}
function send(){worker.postMessage({maze,code:$("code").value});
  limit=setTimeout(()=>{halt();say("Stopped: your code ran too long (infinite loop?).");},5000);}
function halt(){playing=false;clearTimeout(timer);clearTimeout(limit);
  if(busy){busy=false;worker.terminate();newWorker();}}
function reset(){halt();trace=null;bot={...maze.start};got=new Set();$("board").classList.remove("win");draw();say("Ready.");}
function start(play){
  if(busy)return; if(trace){playing=play;clearTimeout(timer);return play?tick():advance();}
  reset();auto=play;busy=true;save.code[cur]=$("code").value;persist();
  say(ready?"Running…":"Loading Python…");if(ready)send();}
function tick(){if(!playing)return;advance();if(playing)timer=setTimeout(tick,550-$("speed").value*50);}
function advance(){
  if(!trace)return;
  if(pos<trace.length){const s=trace[pos++];if(s.x!==bot.x||s.y!==bot.y)beep(300,.04);bot={...s};
    const i=s.y*maze.w+s.x;if(maze.stars.includes(i)&&!got.has(i)){got.add(i);beep(900,.1);}
    draw();if(s.x===maze.goal.x&&s.y===maze.goal.y)return win();}
  if(pos>=trace.length){playing=false;trace=null;beep(120,.3);
    say("❌ "+(error||"Your program ended before reaching the flag."));}
}
function win(){playing=false;trace=null;if(!save.done.includes(cur))save.done.push(cur);persist();
  [523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,.15),i*130));
  $("board").classList.add("win");menus();
  say(`🏆 Level complete!${maze.stars.length?` Stars: ${got.size}/${maze.stars.length}`:""}${cur===LEVELS.length-1?" You finished the adventure!":""}`);}
function beep(f,d){if(save.mute)return;audio??=new AudioContext();const o=audio.createOscillator(),g=audio.createGain();
  g.gain.value=.05;o.frequency.value=f;o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d);}
function menus(){
  $("world").innerHTML=WORLDS.map(([n],i)=>`<option value="${i}" ${unlocked(i*4)?"":"disabled"}>World ${i+1}: ${n}</option>`).join("");
  const w=Math.floor(cur/4);$("world").value=w;
  $("level").innerHTML=WORLDS[w][1].map((l,j)=>{const i=w*4+j;return `<option value="${i}" ${unlocked(i)?"":"disabled"}>${save.done.includes(i)?"✓ ":unlocked(i)?"":"🔒 "}${l[0]}</option>`}).join("");
  $("level").value=cur;$("progress").textContent=`${save.done.length}/${LEVELS.length} done`;
  $("next").disabled=!save.done.includes(cur)||cur===LEVELS.length-1;}
function load(i){halt();cur=i;maze=LEVELS[i];
  $("code").value=save.code[i]??"# Get the robot to the flag\nmove()\n";
  menus();reset();}
$("run").onclick=()=>start(true);$("step").onclick=()=>{playing=false;start(false);};
$("stop").onclick=()=>{halt();say("Stopped.");};$("reset").onclick=reset;
$("next").onclick=()=>load(cur+1);$("level").onchange=e=>load(+e.target.value);
$("world").onchange=e=>load(e.target.value*4);
$("mute").onclick=()=>{save.mute=!save.mute;persist();$("mute").textContent=save.mute?"🔇":"🔊";};
$("mute").textContent=save.mute?"🔇":"🔊";
$("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
load(0); // draw the board first, so a Python problem can't hide the robot
try{newWorker();}catch{
  say("Python can't start from a double-clicked file. In the maze folder run: python -m http.server 8000, then open http://localhost:8000");
  $("run").disabled=$("step").disabled=true;}
