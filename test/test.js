// Solves every level with real Python (npm i pyodide@0.26.4)
const fs=require("fs"),{loadPyodide}=require("pyodide");
const src=["maze","levels","robot"].map(f=>fs.readFileSync(__dirname+`/../js/${f}.js`,"utf8")).join("\n");
const {LEVELS,runPython}=new Function(src+"\nreturn {LEVELS,runPython}")();
const solve=`
while not at_goal():
    if right_is_clear():
        turn_right()
        move()
    elif front_is_clear():
        move()
    else:
        turn_left()
`;
(async()=>{const py=await loadPyodide();let bad=0;
  LEVELS.forEach((m,i)=>{const r=runPython(py,m,solve),e=r.trace.at(-1);
    const ok=!r.error&&e.x===m.goal.x&&e.y===m.goal.y;if(!ok)bad++;
    console.log(i+1,m.name,ok?"PASS":"FAIL "+r.error,r.trace.length);});
  const crash=runPython(py,LEVELS[0],"for i in range(99): move()").error;
  const syntax=runPython(py,LEVELS[0],"while").error;
  const loop=runPython(py,LEVELS[0],"while True: turn_left()").error;
  console.log({bad,levels:LEVELS.length,crash,syntax,loop});})();
