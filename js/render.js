// Visuals only. Reads game state (maze, bot, got) and never changes it.
const T=64;
let view,trail=new Set(),shownMaze,looping=false;
function draw(){
  if(shownMaze!==maze||(!trace&&bot.x===maze.start.x&&bot.y===maze.start.y&&!busy)){trail.clear();view=null;shownMaze=maze;}
  trail.add(bot.y*maze.w+bot.x);
  $("info").textContent=`World ${Math.floor(cur/4)+1}: ${maze.world}, level ${cur+1} of ${LEVELS.length}: ${maze.name}`;
  if(!looping){looping=true;requestAnimationFrame(frame);}
}
function frame(t){
  requestAnimationFrame(frame);
  const c=$("board"),W=maze.w*T+24,H=maze.h*T+24;
  if(c.width!==W||c.height!==H){c.width=W;c.height=H;}
  const x=c.getContext("2d");x.clearRect(0,0,W,H);x.save();x.translate(12,12);
  $("meter").value=save.done.length;
  const at=i=>[i%maze.w*T,Math.floor(i/maze.w)*T];
  const glow=(color,blur)=>{x.shadowColor=color;x.shadowBlur=blur;};
  const box=(px,py,w,h,color,r=0)=>{x.fillStyle=color;x.beginPath();x.roundRect(px,py,w,h,r);x.fill();};
  // flagstone floor and the path walked so far
  maze.cells.forEach((_,i)=>{const [px,py]=at(i);
    box(px,py,T,T,"#141b2e");box(px+2,py+2,T-4,T-4,["#252f4a","#222b44","#28324f"][(i*7)%3],7);
    box(px+10+(i*13)%34,py+12+(i*29)%34,5,3,"#ffffff12");
    if(trail.has(i)){glow("#38e1ff",10);box(px+T/2-5,py+T/2-5,10,10,"#38e1ff88",5);glow("#000",0);}});
  // start and goal tiles
  const [sx,sy]=at(maze.start.y*maze.w),gx=maze.goal.x*T,gy=maze.goal.y*T,pulse=Math.sin(t/300);
  box(sx+8,sy+8,T-16,T-16,"#38e1ff22",10);
  glow("#ff9d3c",22+pulse*10);box(gx+5,gy+5,T-10,T-10,"#ff9d3c55",12);
  box(gx+18,gy+10,5,44,"#fff");x.fillStyle="#ff9d3c";x.beginPath();x.moveTo(gx+23,gy+11);x.lineTo(gx+52,gy+20+pulse*3);x.lineTo(gx+23,gy+32);x.fill();glow("#000",0);
  // stars
  maze.stars.forEach(i=>{if(got.has(i))return;const [px,py]=at(i);x.save();x.translate(px+T/2,py+T/2+pulse*3);glow("#ffd84d",16);x.fillStyle="#ffd84d";x.beginPath();
    for(let k=0;k<10;k++){const r=k%2?7:17,a=k*Math.PI/5-Math.PI/2;x.lineTo(r*Math.cos(a),r*Math.sin(a));}x.fill();x.restore();});
  // stone walls: shadow, rock, lit top, mortar gaps
  const walls=[];maze.cells.forEach((w,i)=>{const [px,py]=at(i);
    [[0,0,T,0],[T,0,T,T],[0,T,T,T],[0,0,0,T]].forEach(([a,b,d,e],k)=>{if(w&1<<k)walls.push([px+a,py+b,px+d,py+e]);});});
  x.lineCap="round";
  for(const [color,width,dy,dash] of [["#000a",14,5,[]],["#59627c",12,0,[]],["#8d97b3",6,-2,[]],["#3a4158",6,-1,[2,19]]]){
    x.lineCap=dash.length?"butt":"round";x.strokeStyle=color;x.lineWidth=width;x.setLineDash(dash);x.beginPath();
    for(const [a,b,d,e] of walls){x.moveTo(a,b+dy);x.lineTo(d,e+dy);}x.stroke();}
  x.setLineDash([]);
  // robot: eases toward its real position and heading
  const angle=(bot.dir-1)*Math.PI/2;
  view??={x:bot.x,y:bot.y,a:angle};
  view.x+=(bot.x-view.x)*.3;view.y+=(bot.y-view.y)*.3;
  view.a+=Math.atan2(Math.sin(angle-view.a),Math.cos(angle-view.a))*.3;
  x.translate(view.x*T+T/2,view.y*T+T/2);x.rotate(view.a);
  const bob=1+Math.sin(t/250)*.04;x.scale(bob,bob);
  box(-17,-23,30,9,"#0b1020",4);box(-17,14,30,9,"#0b1020",4);
  glow("#38e1ff",20);box(-18,-17,36,34,"#38e1ff",11);glow("#000",0);
  box(-12,-11,20,22,"#c8f8ff",7);box(2,-11,14,22,"#0b1020",5);
  box(8,-8,5,5,"#ff9d3c",2);box(8,3,5,5,"#ff9d3c",2);box(-19,-3,9,6,"#ff9d3c",2);
  x.restore();
}
