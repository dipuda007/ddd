// freehand kit: every mark is a list of points I place [x,y,pressure]
let sd=11;const R=(a=0,b=1)=>{sd=(sd*16807)%2147483647;return a+(b-a)*(sd/2147483647)};
const mk=()=>{const c=document.createElement('canvas');c.width=W*S;c.height=H*S;const x=c.getContext('2d');x.scale(S,S);x.c=c;return x};
const W=1200,H=1500,S=2;
function spl(p,n=14){const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);o.push([f(0),f(1),(b[2]??1)+((c[2]??1)-(b[2]??1))*t])}}const l=p[p.length-1];o.push([l[0],l[1],l[2]??1]);return o}
// ink: pressure from the points, plus the small drift a real hand has
function ink(x,p,w,col,o={}){let q=o.raw?p:spl(p);const h1=R(0,6),h2=R(0,6),n=q.length;const m=o.j??.7;q=q.map((v,i)=>[v[0]+Math.sin(i*.13+h1)*m,v[1]+Math.sin(i*.11+h2)*m,v[2]]);
 const A=[],B=[];for(let i=0;i<n;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,t=i/(n-1);let pr=q[i][2]*(1+.10*Math.sin(i*.29+h1));if(o.t!==0)pr*=Math.min(1,Math.pow(Math.max(0,Math.min(t/(o.ti??.18),(1-t)/(o.to??.3))),.75));const r=w*pr/2;A.push([q[i][0]-dy/l*r,q[i][1]+dx/l*r]);B.push([q[i][0]+dy/l*r,q[i][1]-dx/l*r])}
 x.fillStyle=col;x.beginPath();A.forEach((v,i)=>i?x.lineTo(v[0],v[1]):x.moveTo(v[0],v[1]));B.reverse().forEach(v=>x.lineTo(v[0],v[1]));x.closePath();x.fill()}
const shape=(...segs)=>{const p=new Path2D();let f=1;for(const s of segs)for(const v of spl(s)){f?p.moveTo(v[0],v[1]):p.lineTo(v[0],v[1]);f=0}p.closePath();return p};
const fl=(x,p,c)=>{x.fillStyle=c;x.fill(p)};const cl=(x,p,f)=>{x.save();x.clip(p);f();x.restore()};
const soft=(x,b,f)=>{x.save();x.filter=`blur(${b*S}px)`;f();x.restore()};
const air=(x,a,b,r,c,sy=1,rot=0)=>{x.save();x.translate(a,b);x.rotate(rot);x.scale(1,sy);const g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${c})`);const k=c.split(',');g.addColorStop(.5,`rgba(${k[0]},${k[1]},${k[2]},${k[3]*.45})`);g.addColorStop(1,`rgba(${k[0]},${k[1]},${k[2]},0)`);x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore()};
const lg=(x,a,b,c,d,...s)=>{const g=x.createLinearGradient(a,b,c,d);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
