// Seeded maze generator. Wall bits: N=1 E=2 S=4 W=8
const DX=[0,1,0,-1], DY=[-1,0,1,0];
function buildMaze([name,w,h,seed,braid=0,gems=0]){
  const rnd=()=>(seed=(seed*48271)%2147483647)/2147483647;
  const cells=Array(w*h).fill(15), seen=new Set();
  const open=(x,y,d)=>{cells[y*w+x]&=~(1<<d);cells[(y+DY[d])*w+x+DX[d]]&=~(1<<((d+2)%4));};
  const inside=(x,y)=>x>=0&&y>=0&&x<w&&y<h;
  const stack=[[0,h-1]];seen.add((h-1)*w);
  while(stack.length){
    const [x,y]=stack.at(-1);
    const n=[0,1,2,3].filter(d=>inside(x+DX[d],y+DY[d])&&!seen.has((y+DY[d])*w+x+DX[d]));
    if(!n.length){stack.pop();continue;}
    const d=n[Math.floor(rnd()*n.length)];open(x,y,d);
    seen.add((y+DY[d])*w+x+DX[d]);stack.push([x+DX[d],y+DY[d]]);
  }
  // braid: knock out extra walls to create alternative paths
  for(let i=0;i<braid;){const x=Math.floor(rnd()*w),y=Math.floor(rnd()*h),d=Math.floor(rnd()*4);
    if(inside(x+DX[d],y+DY[d])){open(x,y,d);i++;}}
  const stars=new Set();
  while(stars.size<gems){const i=Math.floor(rnd()*w*h);if(i!==(h-1)*w&&i!==w-1)stars.add(i);}
  return {name,w,h,cells,start:{x:0,y:h-1,dir:1},goal:{x:w-1,y:0},stars:[...stars]};
}
