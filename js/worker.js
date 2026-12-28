const BASE="https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
importScripts(BASE+"pyodide.js","maze.js","robot.js");
const ready=loadPyodide({indexURL:BASE});
ready.then(()=>postMessage({ready:true}),e=>postMessage({fail:String(e)}));
onmessage=async({data})=>{const py=await ready;let out="";
  py.setStdout({batched:s=>{if(out.length<2000)out+=s+"\n";}});
  postMessage({...runPython(py,data.maze,data.code),out});};
