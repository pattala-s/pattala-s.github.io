export type Cell = number;
export function plan(w:number,h:number,start:Cell,goal:Cell,blocked:Set<Cell>,astar:boolean){
 const open=new Set([start]), g=new Map([[start,0]]), parent=new Map<number,number>(), visited:number[]=[];
 const heuristic=(n:number)=>astar?Math.abs(n%w-goal%w)+Math.abs(Math.floor(n/w)-Math.floor(goal/w)):0;
 while(open.size){const n=[...open].reduce((a,b)=>g.get(a)!+heuristic(a)<=g.get(b)!+heuristic(b)?a:b);open.delete(n);visited.push(n);
 if(n===goal){const path=[n];while(parent.has(path[0]))path.unshift(parent.get(path[0])!);return {path,visited};}
 const x=n%w,y=Math.floor(n/w);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy,k=b*w+a;if(a<0||a>=w||b<0||b>=h||blocked.has(k))continue;const cost=g.get(n)!+1;if(cost<(g.get(k)??Infinity)){g.set(k,cost);parent.set(k,n);open.add(k);}}
 }return {path:[],visited};
}
export function fk(a:number,b:number){return {x:Math.cos(a)+.8*Math.cos(a+b),y:Math.sin(a)+.8*Math.sin(a+b)};}
export function ik(x:number,y:number){const c=(x*x+y*y-1-.64)/1.6;if(c< -1||c>1)return null;const b=Math.acos(c),a=Math.atan2(y,x)-Math.atan2(.8*Math.sin(b),1+.8*Math.cos(b));return [a,b] as const;}
export function kalman(noise:number){let x=0,p=1,seed=42;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};return Array.from({length:100},(_,i)=>{const truth=i*.08;const z=truth+(rand()+rand()+rand()+rand()-2)*Math.sqrt(3)*noise;x+=.08;p+=.002;const k=p/(p+noise*noise);x+=k*(z-x);p*=1-k;return {truth,z,x};});}
export function pid(kp:number,ki:number,kd:number){let x=0,v=0,sum=0;return Array.from({length:250},()=>{const e=1-x;sum=Math.max(-3,Math.min(3,sum+e*.02));const u=Math.max(-10,Math.min(10,kp*e+ki*sum-kd*v));v+=(u-.8*v)*.02;x+=v*.02;return x;});}
