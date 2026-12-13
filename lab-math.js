/* Small deterministic educational models. No trained IEFS model or student data. */
(function(root){
'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), sum=a=>a.reduce((s,v)=>s+v,0), mean=a=>sum(a)/a.length;
const featureNames=['Cold stress','Evening activity','Recent demand'];
const refs={low:[.15,.20,.20],typical:[.35,.40,.45],high:[.8,.8,.8]};
// Synthetic nonlinear score, not a probability or trained energy predictor.
function score(x){let [a,b,c]=x;return .18+.18*a+.13*b+.16*c+.32*a*c-.12*b*c+.08*Math.sin(Math.PI*a)*b;}
function gradient(x){let [a,b,c]=x;return [.18+.32*c+.08*Math.PI*Math.cos(Math.PI*a)*b,.13-.12*c+.08*Math.sin(Math.PI*a),.16+.32*a-.12*b];}
function shapley(x,b){let v=[];for(let mask=0;mask<8;mask++)v.push(score(x.map((t,i)=>mask&(1<<i)?t:b[i])));let phi=[0,0,0];for(let i=0;i<3;i++){for(let m=0;m<8;m++){if(m&(1<<i))continue;let n=m.toString(2).replace(/0/g,'').length;phi[i]+=(n===1?1/6:1/3)*(v[m|(1<<i)]-v[m]);}}return {base:v[0],prediction:v[7],phi,coalitions:v,residual:v[7]-v[0]-sum(phi)};}
function integratedGradients(x,b,n=240){let phi=[0,0,0];for(let k=0;k<n;k++){let a=(k+.5)/n,g=gradient(x.map((v,i)=>b[i]+a*(v-b[i])));for(let i=0;i<3;i++)phi[i]+=g[i]*(x[i]-b[i])/n;}return {base:score(b),prediction:score(x),phi,residual:score(x)-score(b)-sum(phi),n};}
const grid=[];for(let i=0;i<=8;i++)for(let j=0;j<=8;j++)for(let k=0;k<=8;k++)grid.push([i/8,j/8,k/8]);
function solve(A,b){A=A.map((r,i)=>[...r,b[i]]);let n=b.length;for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];if(Math.abs(A[i][i])<1e-14)throw Error('Singular fit');let d=A[i][i];for(let k=i;k<=n;k++)A[i][k]/=d;for(let j=0;j<n;j++){if(j===i)continue;let v=A[j][i];for(let k=i;k<=n;k++)A[j][k]-=v*A[i][k];}}return A.map(r=>r[n]);}
function lime(x,width){let pts=grid.map(z=>{let d=z.map((v,i)=>v-x[i]);let w=Math.exp(-sum(d.map(v=>v*v))/(2*width*width));return {z,d,w,y:score(z)}});let ws=sum(pts.map(p=>p.w));let A=Array.from({length:4},()=>[0,0,0,0]),b=[0,0,0,0];for(let p of pts){let row=[1,...p.d];let w=p.w/ws;for(let i=0;i<4;i++){b[i]+=w*row[i]*p.y;for(let j=0;j<4;j++)A[i][j]+=w*row[i]*row[j];}}for(let i=1;i<4;i++)A[i][i]+=.0001;let beta=solve(A,b);let ym=sum(pts.map(p=>p.w*p.y))/ws;let ss=0,st=0;pts=pts.map(p=>{let yhat=beta[0]+sum(p.d.map((v,i)=>v*beta[i+1]));ss+=p.w*(p.y-yhat)**2;st+=p.w*(p.y-ym)**2;return {...p,yhat}});return {prediction:score(x),intercept:beta[0],coef:beta.slice(1),r2:st>1e-15?1-ss/st:NaN,rmse:Math.sqrt(ss/ws),residual:score(x)-beta[0],points:pts,effectiveN:ws*ws/sum(pts.map(p=>p.w*p.w))};}
function anchor(x,feature,threshold){let cls=score(x)>=.55, direction=x[feature]>=threshold?'ge':'lt';let chosen=grid.filter(z=>direction==='ge'?z[feature]>=threshold:z[feature]<threshold);let matches=chosen.filter(z=>(score(z)>=.55)===cls).length;return {class:cls,direction,n:chosen.length,total:grid.length,precision:chosen.length?matches/chosen.length:NaN,coverage:chosen.length/grid.length,matches};}
function gauss(x,c,s){return Math.exp(-.5*((x-c)/s)**2)}
function affinity(c1,s1,c2,s2){let v=(s1*s1+s2*s2)/2;return Math.exp(-((c1-c2)**2)/(8*v)-.5*Math.log(v/(s1*s2)));}
const axis=Array.from({length:101},(_,i)=>i/10);
function overlap(p){let a=axis.map(x=>gauss(x,p.c1,p.s1)),b=axis.map(x=>gauss(x,p.c2,p.s2));let jac=sum(a.map((v,i)=>Math.min(v,b[i])))/sum(a.map((v,i)=>Math.max(v,b[i])));let g=affinity(p.c1,p.s1,p.c2,p.s2);let coverage=mean(a.map((v,i)=>Math.max(v,b[i])>=p.eps?1:0));return {a,b,jac,g,coverage,conflict:p.opposite?jac:0,consistency:1-(p.opposite?jac:0),conditional:jac>0?(p.opposite?0:1):NaN};}
function local(p){let c=[2,5,8],s=[p.width,p.width,p.width];let z=c.map((v,i)=>gauss(p.x,v,s[i]));let h=z.map(v=>v/sum(z));let f=[.18,.52,.86],contrib=h.map((v,i)=>v*f[i]);return {z,h,f,contrib,score:sum(contrib),coverage:Math.max(...z)>=p.eps};}
function drift(p){let prev={c1:3,s1:1.4,c2:7,s2:1.4,eps:p.eps,opposite:true};let curr={...prev,c2:7+p.shift,s2:p.width};let a=overlap(prev),b=overlap(curr);let stab=(1+affinity(7,1.4,curr.c2,curr.s2))/2;return {prev,curr,a,b,stab,coverageChange:b.coverage-a.coverage,distChange:(1-b.g)-(1-a.g)};}
const api={clamp,sum,mean,featureNames,refs,score,gradient,shapley,integratedGradients,lime,anchor,gauss,affinity,overlap,local,drift,axis,grid};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.XAIMath=api;
})(typeof window!=='undefined'?window:globalThis);
