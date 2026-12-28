// Movement and collision rules, shared by game and tests
class Robot{
  constructor(maze){this.m=maze;Object.assign(this,maze.start);this.trace=[];}
  clear(turn=0){return !(this.m.cells[this.y*this.m.w+this.x]&(1<<((this.dir+turn+4)%4)));}
  log(){if(this.trace.length>=5000)throw new Error("Too many actions (5000). Infinite loop?");
    this.trace.push({x:this.x,y:this.y,dir:this.dir});}
  move(){if(!this.clear())throw new Error("Crash! There's a wall ahead.");this.x+=DX[this.dir];this.y+=DY[this.dir];this.log();}
  turn(t){this.dir=(this.dir+t+4)%4;this.log();}
  atGoal(){return this.x===this.m.goal.x&&this.y===this.m.goal.y;}
  api(){return {move:()=>this.move(),turn_left:()=>this.turn(-1),turn_right:()=>this.turn(1),
    front_is_clear:()=>this.clear(0),right_is_clear:()=>this.clear(1),left_is_clear:()=>this.clear(-1),at_goal:()=>this.atGoal()};}
}
// Runs the player's Python and records every action
function runPython(py,maze,code){
  const robot=new Robot(maze), globals=py.toPy({});
  for(const [k,f] of Object.entries(robot.api()))globals.set(k,f);
  let error=null;
  try{py.runPython(code,{globals});}catch(e){const last=e.message.trim().split("\n").pop().replace("pyodide.ffi.JsException: Error: ",""), at=[...e.message.matchAll(/"<exec>", line (\d+)/g)].pop();
    error=(at?`Line ${at[1]}: `:"")+last;}
  globals.destroy();
  return {trace:robot.trace,error};
}
