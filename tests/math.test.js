const assert=require('node:assert/strict');
const M=require('../lab-math.js');
const close=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
let n=0;
for(const x of [[0,0,0],[1,1,1],[.72,.65,.58],[.25,.9,.1],[.4,.4,.4]])for(const ref of Object.values(M.refs)){
 const s=M.shapley(x,ref),phi=[0,0,0];
 for(const p of perms){let z=[...ref],prev=M.score(z);for(const j of p){z[j]=x[j];let now=M.score(z);phi[j]+=(now-prev)/6;prev=now;}}
 for(let j=0;j<3;j++)close(phi[j],s.phi[j]);close(s.residual,0);close(s.prediction,M.score(x));
 const g=M.integratedGradients(x,ref);close(g.residual,0,2e-6);n++;
}
for(let i=0;i<3;i++){let x=[.52,.41,.83],a=[...x],b=[...x];a[i]+=1e-6;b[i]-=1e-6;close(M.gradient(x)[i],(M.score(a)-M.score(b))/2e-6,1e-8);}
for(const x of [[0,0,0],[1,1,1],[.72,.65,.58]])for(const w of [.12,.27,.8]){let r=M.lime(x,w);assert.ok(r.coef.every(Number.isFinite)&&Number.isFinite(r.r2));assert.equal(r.points.length,729);close(r.residual,M.score(x)-r.intercept);let sw=M.sum(r.points.map(p=>p.w));let interceptGradient=M.sum(r.points.map(p=>p.w*(p.yhat-p.y)))/sw;close(interceptGradient,0);for(let i=0;i<3;i++){let grad=M.sum(r.points.map(p=>p.w*p.d[i]*(p.yhat-p.y)))/sw+.0001*r.coef[i];close(grad,0);}assert.ok(r.effectiveN>0&&r.effectiveN<=729+1e-8);}
for(const x of [[0,0,0],[1,1,1],[.72,.65,.58]])for(let i=0;i<3;i++)for(let t of [.15,.55,.9]){let r=M.anchor(x,i,t);assert.equal(r.n, M.grid.filter(z=>r.direction==='ge'?z[i]>=t:z[i]<t).length);close(r.coverage,r.n/729);close(r.precision,r.matches/r.n);assert.ok(r.precision>=0&&r.precision<=1);}
close(M.affinity(5,1.4,5,1.4),1);close(M.affinity(5,.1,5,.4),Math.sqrt(.04/.085));
const r=M.overlap({c1:3,c2:7,s1:1.4,s2:1.4,eps:.25,opposite:true});close(r.consistency,1-r.jac);close(r.conditional,0);assert.ok(r.coverage>0&&r.coverage<=1);
for(let x of [0,2,5,8,10])for(let w of [.3,1.4,3]){let r=M.local({x,width:w,eps:.25});close(M.sum(r.h),1);close(r.score,M.sum(r.contrib));assert.ok(r.score>=.18-1e-12&&r.score<=.86+1e-12);}
let d=M.drift({shift:0,width:1.4,eps:.25});close(d.stab,1);close(d.coverageChange,0);close(d.distChange,0);
console.log(`PASS: ${n} Shapley/IG pairs, gradient checks, nine weighted ridge fits, 27 anchor cases, Gaussian and temporal invariants, 15 rule reconstructions.`);
