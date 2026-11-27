// Deterministic seed: 7. Same geometry during prerender and hydration.
export function buildPulse(seed=7) {
 const random=()=>{let t=seed+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};
 const point=(x:number,y:number)=>`${x.toFixed(1)},${y.toFixed(1)}`;
 let y=0;let noise='M0,100';
 for(let x=6;x<=498;x+=6){y=y*.45+(random()*24-12)*(random()<.08?2.2:1);noise+=` L${point(x,100+y*Math.min(1,(500-x)/50))}`;}noise+=' L500,100';
 const beat=[[0,0],[14,0],[22,-10],[30,0],[44,0],[50,14],[58,-85],[66,38],[74,0],[96,0],[110,-18],[124,0],[140,0]];
 const draw=(x:number,s:number)=>beat.map(([dx,dy])=>` L${point(x+dx*s,100+dy*s)}`).join('');
 return {noise,signal:'M500,100'+draw(520,1),rhythm:'M660,100'+[700,830,960,1090].map(x=>draw(x,.5)).join('')+' L1200,100'};
}
