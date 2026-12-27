// ---------- brush engine (all sizes are in drawing units; blur follows the current transform)
let sd=5;const R=(a=0,b=1)=>{sd=(sd*16807)%2147483647;return a+(b-a)*(sd/2147483647)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const P=d=>new Path2D(d),pe=document.createElementNS('http://www.w3.org/2000/svg','path');
const zoom=x=>{const m=x.getTransform();return Math.hypot(m.a,m.b)};
const soft=(x,b,f)=>{x.save();x.filter=`blur(${b*zoom(x)}px)`;f();x.restore()};
const clip=(x,d,f)=>{x.save();x.clip(typeof d=='string'?P(d):d);f();x.restore()};
const fill=(x,d,c)=>{x.fillStyle=c;x.fill(typeof d=='string'?P(d):d)};
const lin=(x,v,...s)=>{const g=x.createLinearGradient(...v);s.forEach((c,i)=>Array.isArray(c)?g.addColorStop(...c):g.addColorStop(i/(s.length-1),c));return g};
const rad=(x,a,b,r,...s)=>{const g=x.createRadialGradient(a,b,0,a,b,r);s.forEach((c,i)=>Array.isArray(c)?g.addColorStop(...c):g.addColorStop(i/(s.length-1),c));return g};
const pts=(d,n)=>{pe.setAttribute('d',d);const L=pe.getTotalLength();n=n||Math.max(12,L/5|0);return Array.from({length:n+1},(_,i)=>{const p=pe.getPointAtLength(L*i/n);return[p.x,p.y]})};
// pressure-sensitive stroke: pr = pressure samples along the line, col = colour or [start,...,end]
function pen(x,d,w,col,pr=[0,1,0]){const q=typeof d=='string'?pts(d):d,n=q.length,A=[],B=[];for(let i=0;i<n;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,t=i/(n-1)*(pr.length-1),k=Math.min(pr.length-2,t|0),f=t-k,s=f*f*(3-2*f),r=w*(pr[k]+(pr[k+1]-pr[k])*s)/2;A.push([q[i][0]-dy/l*r,q[i][1]+dx/l*r]);B.push([q[i][0]+dy/l*r,q[i][1]-dx/l*r])}
 x.beginPath();A.forEach((v,i)=>i?x.lineTo(...v):x.moveTo(...v));B.reverse().forEach(v=>x.lineTo(...v));x.closePath();x.fillStyle=Array.isArray(col)?lin(x,[...q[0],...q[n-1]],...col):col;x.fill()}
// hybrid fold: crisp silhouette, airbrushed fall-off along vector v
const fold=(x,d,v,c,a=1,b=0)=>{x.save();fill(x,d,lin(x,v,`rgba(${c},${a})`,[.45,`rgba(${c},${a*.62+b*.38})`],`rgba(${c},${b})`));x.restore()};
const blob=(x,a,b,rx,ry,rot,c,bl)=>soft(x,bl,()=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry,rot,0,7);x.fill()});
