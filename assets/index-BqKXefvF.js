(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var i=`ca-0.1`,fe=e=>Math.PI/2-e,U={Sand:0,Shingle:1,Rock:2,Basalt:3,Soil:4,Reef:5},be={Dry:0,WetSand:1,Swash:2,Shallow:3,Wading:4,Deep:5},e=(e,t,n,r)=>({value:e,unit:t,min:n,max:r}),a={pace:{base:e(1.25,`m/s, healthy, unloaded, firm level ground`,.8,1.8),sand:e(.68,`x`,.3,1),shingle:e(.6,`x`,.3,1),rock:e(.55,`x`,.2,1),basalt:e(.5,`x`,.2,1),soil:e(.7,`x`,.3,1),reef:e(.4,`x`,.1,1),coverDrag:e(.6,`fraction of pace lost in the densest cover`,0,.9),ankleDrag:e(.7,`fraction of pace lost at ankle severity 1`,0,.9),loadPerKg:e(.02,`extra time per kg carried, x`,0,.1),uphill:e(3,`extra time per unit slope up, x`,0,12),downhill:e(2,`extra time per unit slope down, x`,0,12),maxSlope:e(.55,`rise over run that can be walked`,.3,2),waterDrag:e(.9,`fraction of pace lost per metre deeper than ankle depth`,0,3),waterFloor:e(.3,`x, slowest wading factor`,.1,1),fatigueFrom:e(.55,`fatigue 0..1 at which pace starts to fall`,0,1),fatigueDrag:e(.3,`fraction of pace lost at fatigue 1`,0,.6)},water:{ankleDepth:e(.2,`m, deeper than this slows and tests footing`,.05,.4),closeDepth:e(.45,`m, at or above this moving water is not safely wadeable`,.3,.9),wadingMax:e(.9,`m, drawn as Wading below this and Deep above`,.5,1.4),floatDepth:e(1.15,`m, feet no longer reach reliably`,.8,1.6),runupPerSwell:e(.35,`m of run-up per m of swell`,0,1),wetSandAbove:e(.06,`m above run-up still damp`,0,.5),wetSandMemory:e(2700,`s sand stays dark after the sea leaves`,0,7200),viewQuantum:e(2e3,`micrometres of level change before wet/depth are recomputed`,500,1e4)},footing:{tick:e(5,`s between footing checks in water`,1,15),limitFree:e(1050,`push units (mm depth x (1 + flow m/s)) held with empty hands`,500,2e3),limitPerKg:e(11,`push units of footing lost per kg carried`,0,40),gain:e(1500,`strain per thousand push units above the limit`,100,8e3),spread:e(200,`per-mille, +/- spread of the keyed draw on each gain`,0,500),recover:e(60,`strain shed per tick when footing is good`,0,1e3),warnAt:e(300,`strain that brings a critical interrupt`,100,900),stumbleFrom:e(350,`strain from which a stumble can happen`,100,1e3),stumbleChance:e(2500,`per ten thousand per tick`,0,1e4),stumbleStrain:e(120,`strain added by a stumble (cannot itself exceed loseAt)`,0,400),loseAt:e(1e3,`strain at which feet leave the bottom`,1e3,1e3)},swim:{free:e(450,`mm/s toward the nearest standable ground, empty handed`,100,1200),withCargo:e(80,`mm/s while still holding bulky cargo`,0,600),ambientFlow:e(150,`mm/s offshore set outside named channels`,0,800),airway:e(1e5,`units, capacity to keep the airway clear`,1e5,1e5),drainFree:e(350,`airway units per s, empty handed`,50,2e3),drainCargo:e(500,`airway units per s, holding cargo`,50,2e3),drainFatigue:e(50,`per cent extra drain at fatigue 1`,0,200),recover:e(200,`airway units per s once standing`,0,2e3),ordealExertion:e(2e4,`exertion units added by a swim to safety`,0,6e4)},hazard:{wadeFlow:e(100,`mm/s of moving water outside named channels`,0,1e3),searchCells:e(14,`cells searched for somewhere to stand`,2,40),maxClimbOut:e(2,`m above the water a swimmer can haul out`,.2,4),standAgain:e(.85,`x closeDepth at which feet hold again`,.3,1),strainAfter:e(500,`strain left on finding the bottom`,0,999),idleWater:e(.1,`m at the feet that ends a wait`,0,.4),idleDeep:e(.3,`m at the feet that brings a second warning`,.1,.6),wornOut:e(9e4,`exertion units that bring a critical interrupt`,5e4,1e5)},body:{tick:e(60,`s between body cost settlements`,60,60),full:e(1e5,`units in a full ledger`,1e5,1e5),walk:e(7,`exertion units per s`,0,50),walkLoaded:e(13,`exertion units per s`,0,60),climbExtra:e(5,`exertion units per s on slopes above climbSlope`,0,60),climbSlope:e(.06,`rise over run`,0,.5),wadeExtra:e(6,`exertion units per s in water over the ankle`,0,60),work:e(6,`exertion units per s`,0,60),idle:e(-6,`exertion units per s`,-50,0),rest:e(-14,`exertion units per s`,-60,0),swim:e(60,`exertion units per s`,0,200),ankleWalk:e(3,`ankle soreness units per s`,0,50),ankleLoaded:e(6,`ankle soreness units per s`,0,50),ankleRest:e(-2,`ankle soreness units per s`,-50,0),soak:e(400,`wetness units per s in water`,0,5e3),dry:e(-12,`wetness units per s out of water`,-200,0)},task:{queueMax:e(5,`tasks, active plus queued`,1,5),lift:e(20,`s`,5,120),place:e(8,`s`,2,60),letGo:e(1,`s, releasing cargo while afloat`,1,5),inspect:e(30,`s`,5,300),measure:e(120,`s watching the water against a marked stick`,30,900),reach:e(2.5,`m`,.5,5),measureRange:e(70,`m from the wash within which a mark can be read`,5,200),maxWait:e(28800,`s, longest single wait or rest`,60,86400),travelSlack:e(2,`x the estimate before a journey is stopped for review`,1.2,5),travelSlackFixed:e(300,`s added to that limit`,0,3600),keepFinished:e(6,`finished tasks kept for the itinerary`,0,50),chaseLimit:e(4,`re-plans toward a drifting object`,0,20)},cargo:{putDown:e(700,`mm to the right of the feet`,0,1500),draft:e(.15,`m of water that lifts the sealed drum`,.02,.6),driftTick:e(10,`s`,5,60),windPush:e(20,`mm/s of drift per m/s of wind`,0,100)},knowledge:{lookEvery:e(120,`s between fresh judgements of the tide by eye`,30,900),judgeEvery:e(15,`s between plan reviews`,5,60),errorBase:e(120,`per-mille of the remaining time, least error each way`,0,500),errorSpread:e(60,`per-mille shared between early and late by a keyed draw`,0,500),horizon:e(5400,`s ahead that the eye can judge a closure`,600,21600),etaLow:e(.96,`x`,.5,1),etaHigh:e(1.1,`x`,1,2),turnbackMargin:e(60,`s kept in hand when judging a return`,0,900),opportunityMargin:e(10,`s kept in hand when judging a last chance`,0,600),commitRange:e(30,`m from dangerous water within which an order counts as accepting it`,5,80),gateTime:e(1.05,`x travel time when judging whether water will stay wadeable`,1,2),gateSlack:e(10,`s added to the same`,0,120),escapeCost:e(3,`extra cost, x, of each step while getting out of unsafe water`,0,20),searchTime:e(1.05,`x travel time used by the path search`,1,2)},life:{meetEvery:e(60,`s between telling the wildlife where the survivor is`,60,60),sharkNear:e(30,`m within which a wading survivor remarks on a shark in sight`,5,100),atFeet:e(3,`m within which fresh tracks are at the feet`,1,9)}},o=(()=>{let e={};for(let[t,n]of Object.entries(a)){e[t]={};for(let[r,i]of Object.entries(n)){if(!(i.value>=i.min&&i.value<=i.max))throw Error(`Rule ${t}.${r} is outside its range`);e[t][r]=i.value}}return e})(),s=[i],c=[o.pace.sand,o.pace.shingle,o.pace.rock,o.pace.basalt,o.pace.soil,o.pace.reef],l=e=>({x:e[0]/1e3,y:e[1]/1e3}),u=e=>[Math.round(e.x*1e3),Math.round(e.y*1e3)],d=(e,t)=>Math.sqrt((e[0]-t[0])**2+(e[1]-t[1])**2);function f(e,t){let n=e.t1>e.t0?Math.min(1,Math.max(0,(t*1e3-e.t0)/(e.t1-e.t0))):1;return[Math.round(e.from[0]+(e.to[0]-e.from[0])*n),Math.round(e.from[1]+(e.to[1]-e.from[1])*n)]}var p=(e,t)=>e.leg?f(e.leg,t):e.pos,m=(e,t)=>t.state===`carried`?p(e.survivor,e.time):t.drift?f(t.drift,e.time):t.pos,h=(e,t)=>e.odometer+(e.leg?Math.round(d(e.leg.from,f(e.leg,t))):0),g=e=>{let t=e.survivor.carrying===null?void 0:e.entities.find(t=>t.id===e.survivor.carrying);return t?t.massG/1e3:0},_=e=>Math.round(e.ledgers.exertion/o.body.full*20)/20;function v(e,t,n){e.ledgers[t]=Math.min(o.body.full,Math.max(0,e.ledgers[t]+n))}function y(e,t){let n=e.survivor,r=e.time-n.settledAt,i=o.body;if(n.settledAt=e.time,r<=0||!n.alive)return;let a=n.carrying!==null,s=t>o.water.ankleDepth,c=(a?i.walkLoaded:i.walk)+(n.climbing?i.climbExtra:0)+(s?i.wadeExtra:0);v(n,`exertion`,r*{idle:i.idle,walk:c,work:i.work,rest:i.rest,swim:i.swim}[n.activity]),v(n,`ankle`,n.ankleSide===null?0:r*(n.activity===`walk`?a?i.ankleLoaded:i.ankleWalk:i.ankleRest)),v(n,`wet`,r*(s||n.water.swept?i.soak:i.dry)),n.water.swept||v(n,`airway`,r*o.swim.recover)}function b(e,t=0x811c9dc5){let n=t>>>0;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619)>>>0;return n^=n>>>16,n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),(n^=n>>>16)>>>0}function x(e,t,n,r,i){return b(`${e}|${t}|${n}|${r}|${i}`)%1e4}function S(e){if(typeof e!=`object`||!e)return JSON.stringify(e)??`null`;if(Array.isArray(e))return`[${e.map(S).join(`,`)}]`;let t=e;return`{${Object.keys(t).filter(e=>t[e]!==void 0).sort().map(e=>`${JSON.stringify(e)}:${S(t[e])}`).join(`,`)}}`}var C=e=>[0x811c9dc5,19088743,0x9e3779b9].map(t=>b(e,t).toString(16).padStart(8,`0`)).join(``);function w(e,t){let{turns:n,period:r}=e,i=n.length,a=Math.floor((t-n[0].t)/r)*r,o=i-1;for(;o>0&&n[o].t+a>t;)o--;let s=n[o],c=o+1<i?n[o+1]:{t:n[0].t+r,um:n[0].um};return{t0:s.t+a,t1:c.t+a,u0:s.um,u1:c.um}}function T(e,t){let n=w(e,t),r=(t-n.t0)/(n.t1-n.t0);return Math.round(n.u0+(n.u1-n.u0)*r*r*(3-2*r))}var E=(e,t)=>(T(e,t+30)-T(e,t-30))/6e7;function D(e,t,n,r,i=259200){let a=n=>T(e,n)>=t===r,o=n,s=a(n);for(;o<n+i;){let t=w(e,o).t1,n=a(t);if(!s&&n){let e=o,n=t;for(;n-e>1;){let t=e+n>>1;a(t)?n=t:e=t}return n}s=n,o=t}return null}var O=-999,k=(e,t)=>Math.sqrt((e.x-t.x)**2+(e.y-t.y)**2),A=(e,t,n)=>({x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n});function j(e,t){let n=Math.min(e.w-1,Math.max(0,Math.floor(t.x/e.cellSize)));return Math.min(e.h-1,Math.max(0,Math.floor(t.y/e.cellSize)))*e.w+n}var M=(e,t)=>({x:(t%e.w+.5)*e.cellSize,y:(Math.floor(t/e.w)+.5)*e.cellSize}),N=(e,t)=>t.x>=0&&t.y>=0&&t.x<e.w*e.cellSize&&t.y<e.h*e.cellSize;function P(e,t){let n=Math.min(e.w-1,Math.max(0,t.x/e.cellSize-.5)),r=Math.min(e.h-1,Math.max(0,t.y/e.cellSize-.5)),i=Math.floor(n),a=Math.floor(r),o=Math.min(e.w-1,i+1),s=Math.min(e.h-1,a+1),c=n-i,l=r-a,u=e.elevation;return(u[a*e.w+i]*(1-c)+u[a*e.w+o]*c)*(1-l)+(u[s*e.w+i]*(1-c)+u[s*e.w+o]*c)*l}function F(e,t,n){return e.landlocked(t)?0:Math.max(0,e.level+Math.max(0,e.trend)*n-e.g.elevation[t])}function I(e){let{elevation:t}=e.grid,{wet:n,level:r}=e.sea;return{g:e.grid,level:r,trend:e.sea.trend,ankle:e.survivor.ankleSeverity,fatigue:e.survivor.fatigue,landlocked:e=>n[e]===be.Dry&&t[e]<r}}function L(e,t){let n=t.length?[t[0]]:[],r=e.cellSize;for(let e=1;e<t.length;e++){let i=t[e-1],a=t[e],o=[];for(let[e,t]of[[i.x,a.x],[i.y,a.y]]){if(e===t)continue;let n=Math.min(e,t),i=Math.max(e,t);for(let a=Math.floor(n/r)+1;a*r<i;a++)o.push((a*r-e)/(t-e))}o.sort((e,t)=>e-t);let s=0;for(let e of o)e-s>1e-6&&e<1&&(n.push(A(i,a,e)),s=e);(a.x!==i.x||a.y!==i.y)&&n.push(a)}return n}function ee(e,t,n,r,i){let a=k(t,n);if(a===0)return 0;let s=j(e.g,A(t,n,.5));return a/function(e){let t=o.pace,n=e.depth-o.water.ankleDepth;return t.base*c[e.substrate]*(1-t.coverDrag*e.cover/255)*(1-t.ankleDrag*e.ankle)/(1+t.loadPerKg*e.massKg)/(1+(e.slope>0?t.uphill*e.slope:-t.downhill*e.slope))*(n>0?Math.max(t.waterFloor,1-t.waterDrag*n):1)*(1-t.fatigueDrag*Math.max(0,e.fatigue-t.fatigueFrom)/(1-t.fatigueFrom))}({substrate:e.g.substrate[s],cover:e.g.cover[s],slope:(P(e.g,n)-P(e.g,t))/a,depth:F(e,s,i),massKg:r,ankle:e.ankle,fatigue:e.fatigue})}var R=(e,t,n)=>F(e,t,n*o.knowledge.gateTime+o.knowledge.gateSlack);function te(e,t,n,r=0){let i=0,a=0,s=null;for(let c=r+1;c<t.length;c++){let r=ee(e,t[c-1],t[c],n,i);if(!s){let n=R(e,j(e.g,A(t[c-1],t[c],.5)),i+r);n>=o.water.closeDepth&&(s={at:a,pos:t[c-1],depth:n,leg:c-1,seconds:i})}i+=r,a+=k(t[c-1],t[c])}return{seconds:i,length:a,danger:s}}function z(e,t,n,r){let i=0,a=0;for(let o=1;o<t.length;o++){let s=k(t[o-1],t[o]),c=ee(e,t[o-1],t[o],n,i);if(a+s>=r)return i+(s?c*(r-a)/s:0);i+=c,a+=s}return i}var B=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function ne(e,t,n,r,i){if(r<0||i<0||r>=e.w||i>=e.h)return!1;let a=e.elevation,s=n*e.w+t,c=r!==t&&i!==n?Math.SQRT2:1,l=(t,n,r)=>Math.abs(a[n*e.w+t]-a[s])<=o.pace.maxSlope*e.cellSize*r;return l(r,i,c)&&(c===1||l(r,n,1)&&l(t,i,1))}var re=class{k=[];v=[];get size(){return this.k.length}less(e,t){return this.k[e]<this.k[t]||this.k[e]===this.k[t]&&this.v[e]<this.v[t]}swap(e,t){[this.k[e],this.k[t]]=[this.k[t],this.k[e]],[this.v[e],this.v[t]]=[this.v[t],this.v[e]]}push(e,t){let n=this.k.push(e)-1;for(this.v.push(t);n>0;){let e=n-1>>1;if(!this.less(n,e))break;this.swap(n,e),n=e}}pop(){let e={key:this.k[0],val:this.v[0]},t=this.k.pop(),n=this.v.pop();if(this.k.length){this.k[0]=t,this.v[0]=n;for(let e=0;;){let t=e,n=2*e+1,r=n+1;if(n<this.k.length&&this.less(n,t)&&(t=n),r<this.k.length&&this.less(r,t)&&(t=r),t===e)break;this.swap(e,t),e=t}}return e}};function ie(e,t){let n=new Float32Array(e.w*e.h).fill(1e9),r=new re;for(let i of t)n[i]=e.elevation[i],r.push(n[i],i);for(;r.size;){let{key:t,val:i}=r.pop();if(t>n[i])continue;let a=i%e.w,o=Math.floor(i/e.w);for(let i=0;i<4;i++){let s=a+B[i][0],c=o+B[i][1];if(s<0||c<0||s>=e.w||c>=e.h)continue;let l=c*e.w+s,u=Math.max(t,e.elevation[l]);u<n[l]&&(n[l]=u,r.push(n[l],l))}}return n}function ae(e,t,n){let r=L(e.g,[t,n]),i=j(e.g,t);for(let t=1;t<r.length;t++){let n=j(e.g,A(r[t-1],r[t],.5));if(n!==i&&!ne(e.g,i%e.g.w,Math.floor(i/e.g.w),n%e.g.w,Math.floor(n/e.g.w)))return!1;i=n}return!0}function oe(e,t,n){let r=[t[0]],i=0,a=0;for(;i<t.length-1;){let o=i+1,s=se(e,t[i],t[o],n,a).seconds,c=s;for(let r=i+2;r<t.length&&r<=i+24;r++){if(s+=se(e,t[r-1],t[r],n,a+s).seconds,!ae(e,t[i],t[r]))continue;let l=se(e,t[i],t[r],n,a);l.seconds<=s+1e-6&&!l.danger&&(o=r,c=l.seconds)}a+=c,r.push(t[o]),i=o}return r}function se(e,t,n,r,i){let a=L(e.g,[t,n]),s=0,c=!1;for(let t=1;t<a.length;t++)s+=ee(e,a[t-1],a[t],r,i+s),R(e,j(e.g,A(a[t-1],a[t],.5)),i+s)>=o.water.closeDepth&&(c=!0);return{seconds:s,danger:c}}function ce(e,t,n,r){let i=e.g,a=j(i,t),s=j(i,n);if(a===s)return[t,n];let l=M(i,s),u=o.pace.base*Math.max(...c)*(1-o.pace.ankleDrag*e.ankle)/(1+o.pace.loadPerKg*r),d=e=>k(M(i,e),l)/u,f=new Float64Array(i.w*i.h).fill(1/0),p=new Int32Array(i.w*i.h).fill(-1),m=new re;f[a]=0,m.push(d(a),a);let h=new Uint8Array(i.w*i.h),g=R(e,a,0)>=o.water.closeDepth;for(;m.size;){let c=m.pop().val;if(h[c])continue;if(h[c]=1,c===s){let o=[n];for(let e=p[c];e!==a&&e>=0;e=p[e])o.push(M(i,e));return o.push(t),oe(e,o.reverse(),r)}let l=c%i.w,u=Math.floor(c/i.w);for(let[t,n]of B){let a=l+t,s=u+n;if(!ne(i,l,u,a,s))continue;let _=s*i.w+a;if(h[_])continue;let v=f[c]+ee(e,M(i,c),M(i,_),r,f[c])*o.knowledge.searchTime;if(R(e,_,v)>=o.water.closeDepth){if(!g||R(e,c,f[c])<o.water.closeDepth)continue;v+=(v-f[c])*o.knowledge.escapeCost}v>=f[_]||(f[_]=v,p[_]=c,m.push(v+d(_),_))}}return null}function le(e,t){let n={d:1/0,along:0,seg:0,pos:e[0],side:0},r=0;for(let i=1;i<e.length;i++){let a=e[i-1],o=e[i],s=o.x-a.x,c=o.y-a.y,l=s*s+c*c,u=Math.sqrt(l),d=l?Math.min(1,Math.max(0,((t.x-a.x)*s+(t.y-a.y)*c)/l)):0,f=A(a,o,d),p=k(t,f);p<n.d-1e-9&&(n={d:p,along:r+d*u,seg:i-1,pos:f,side:s*(t.y-a.y)-c*(t.x-a.x)}),r+=u}return n}function ue(e,t){let n=0;for(let r=1;r<e.length;r++){let i=k(e[r-1],e[r]);if(n+i>=t||r===e.length-1){let a=i?Math.min(1,Math.max(0,(t-n)/i)):0;return{pos:A(e[r-1],e[r],a),dir:{x:(e[r].x-e[r-1].x)/(i||1),y:(e[r].y-e[r-1].y)/(i||1)}}}n+=i}return{pos:e[0],dir:{x:1,y:0}}}var de=e=>{let t=0;for(let n=1;n<e.length;n++)t+=k(e[n-1],e[n]);return t},t=(e,t,n,r)=>({value:e,unit:t,min:n,max:r}),pe=`eco-0.1`,me={habitat:{maxCells:t(160,`cells in one patch before it is split`,20,1e3),minCells:t(4,`cells below which a scrap joins its neighbour (pools are kept)`,1,20),poolDepth:t(120,`mm a dip must hold when the sea leaves to be a pool`,30,1e3),flatDepth:t(1200,`mm below low water where reef flat ends and reef edge begins`,200,5e3),seabedDepth:t(2500,`mm below low water where sandy seabed ends and the channel begins`,500,1e4),canopyCover:t(200,`cover 0..255 from which trees close overhead`,100,255),woodCover:t(40,`cover 0..255 from which ground counts as woodland`,10,200),coastWidth:t(24,`m from the shore in which closed trees are still coastal woodland`,0,100),poolsPerHa:t(40,`small rock pools per hectare of exposed reef flat or rock`,0,200),poolsMax:t(6,`small pools in one patch`,0,20)},growth:{foodFloor:t(300,`pm of capacity left with no food at all`,0,1e3),dieBack:t(250,`pm per day, fastest shrink toward a lower capacity`,10,1e3),refuge:t(200,`pm of base capacity that predators cannot find`,0,800),preyShare:t(400,`pm of a prey patch that hunters can take in a day, at most`,0,1e3),foodMax:t(1200,`pm, most that plentiful food counts for`,1e3,2e3),rescue:t(6,`pm of base capacity arriving per day at the edge of the map (rest of the island, open sea)`,0,100),plantRegrow:t(6,`pm of base stock per day`,0,100),vegRecover:t(12,`pm of lost vegetation per day`,0,200)},wary:{decay:t(8,`pm of wariness lost per hour`,1,500),capture:t(140,`pm added by one act of catching`,0,1e3),perShare:t(400,`pm added when the whole stock is taken at once`,0,2e3),neighbour:t(300,`pm of any disturbance that reaches touching patches`,0,1e3),presence:t(15,`pm per ten minutes with the survivor in the patch`,0,300),presenceMax:t(300,`pm, as wary as mere company makes them`,0,1e3),flightMore:t(1500,`pm, extra flight distance when fully wary`,0,5e3)},weather:{rainChance:t(3300,`per ten thousand, a day with rain`,0,1e4),rainMax:t(45,`mm on the wettest ordinary day`,1,300),dryChance:t(180,`per ten thousand per day that a dry spell begins`,0,1e4),dryDays:t(16,`days, longest dry spell`,1,60),soak:t(9,`pm of soil moisture per mm of rain`,1,50),evaporate:t(55,`pm of soil moisture lost per day`,1,500),poolFill:t(14,`pm of fresh water per mm of rain`,1,50),poolDry:t(35,`pm of fresh water lost per day`,1,500),saltFlush:t(5,`pm of salt in fresh water washed out per mm of rain`,0,100),trackRain:t(8,`mm in a day that wipes tracks`,0,100),leanChance:t(130,`per ten thousand per day that the sea turns poor for a while`,0,1e4),leanDepth:t(550,`pm of marine productivity lost in a lean spell`,0,1e3),leanDays:t(18,`days, longest lean spell`,1,60),clearing:t(180,`pm of storm murk that settles per day`,1,1e3)},storm:{chance:t(160,`per ten thousand per day during the history`,0,1e4),fruitDrop:t(850,`pm of ripe fruit thrown down at full strength`,0,1e3),vegLoss:t(350,`pm of vegetation lost at full strength`,0,1e3),nestLoss:t(800,`pm chance that a nest is wrecked at full strength`,0,1e3),debris:t(12,`pieces washed up at full strength`,0,40),fishMove:t(500,`pm of shallow fish moved to deeper neighbours at full strength`,0,900),crabMove:t(400,`pm of shore crabs moved to neighbouring ground at full strength`,0,900),insectLoss:t(600,`pm of insects lost at full strength`,0,1e3),treesPerHa:t(4,`trees down per wooded hectare at full strength`,0,50),surge:t(1400,`mm of surge above high water at full strength`,0,4e3),recentDays:t(8,`days a storm still counts as recent`,1,60)},fruit:{drop:t(110,`pm of ripe fruit falling per day`,0,1e3),rot:t(170,`pm of fallen fruit rotting per day`,0,1e3),normalDays:t(4,`days of peak yield that count as plenty`,1,30)},waste:{rot:t(150,`pm of food waste rotting per day`,0,1e3),plenty:t(400,`g in one patch that feeds scavengers as well as a full habitat`,10,1e4),bonusMax:t(3e3,`pm of capacity that waste can add for a species drawn to it`,0,2e4),gone:t(5,`g below which nothing is left`,0,100),max:t(60,`separate leavings remembered`,4,200),reach:t(12,`m from the leavings where scavengers and flies gather`,2,40)},pools:{trapChance:t(6e3,`per ten thousand that a species is caught by the falling tide`,0,1e4),trapShare:t(50,`pm of the patch stock that can be cut off in one pool`,0,500),trapMax:t(12,`animals of one species in one small pool`,1,100)},signs:{max:t(110,`signs kept on the map`,20,2e3),perKind:t(1,`signs of one species and kind in one patch`,1,10),swash:t(150,`mm of wave run-up that also wipes tracks`,0,1e3),trackLen:t(180,`s of movement that one track shows`,10,1800)},view:{unitCap:t(24,`animals or groups of one species shown in one patch`,1,80),siteCap:t(24,`burrows or crevices of one species in one patch`,1,80),emergeSpread:t(2900,`s of each hour over which animals come out or go in`,600,3300),perSize:t(1300,`mm of sight range per cm of body`,100,1e4),minSight:t(6,`m`,1,50),maxSight:t(350,`m`,20,3e3),nightSight:t(160,`pm of daytime sight range left at night`,0,1e3),coverLoss:t(700,`pm of sight range lost in the densest cover`,0,1e3),identify:t(550,`pm of sight range within which a species is sure`,0,1e3),waterClear:t(4e3,`mm of depth seen into calm clear water from above`,200,3e4),hearing:t(90,`m at which a full chorus carries`,10,500),signRange:t(9,`m at which small signs are noticed`,1,40),siteRange:t(12,`m at which a hole or crevice is noticed`,1,40),treeRange:t(45,`m at which fruit on a tree is noticed`,5,200)},monitor:{tick:t(600,`s between decisions`,600,600),territory:t(260,`m radius`,30,1e3),speed:t(550,`mm/s walking`,100,2e3),dash:t(1500,`mm/s fleeing`,100,5e3),hungerPerTick:t(7,`pm per ten waking minutes`,0,100),hungry:t(250,`pm of hunger below which food does not tempt it`,0,1e3),mealG:t(500,`g that takes hunger from full to nothing`,50,5e3),smellBase:t(35,`m at which any food is smelt`,0,300),smellPer100g:t(40,`m further per 100 g`,0,300),smellMax:t(240,`m`,10,1e3),learn:t(350,`pm a place gains in memory from a meal`,0,1e3),forget:t(12,`pm of a memory lost per day`,0,500),disappoint:t(350,`pm of a memory lost by finding nothing`,0,1e3),revisit:t(5,`h before it checks a remembered place again`,0,48),flight:t(7,`m at which it bolts when unafraid`,0,50),flightFear:t(16,`m more at full fear`,0,100),fright:t(90,`pm of fear gained by bolting`,0,1e3),settle:t(45,`pm of fear lost per meal in peace`,0,1e3),calmPerDay:t(10,`pm of fear lost per day`,0,500),regular:t(3,`meals at one place before it is a habit`,1,20),hunt:t(1200,`per ten thousand, a roam that ends in a catch, for each kind of prey there`,0,1e4),recall:t(1600,`pm, pull of a remembered place against other wants`,0,5e3),memories:t(6,`places remembered`,1,20)},shark:{notice:t(120,`m at which a shark may turn toward someone in the water`,0,1e3),needDepth:t(700,`mm of water a shark needs to come in`,100,3e3),inspect:t(1800,`per ten thousand per ten minutes, before scent and species`,0,1e4),close:t(2200,`per ten thousand per ten minutes once inspecting, before scent and species`,0,1e4),leave:t(3500,`per ten thousand per ten minutes`,0,1e4),inspectRadius:t(14,`m`,3,50),closeRadius:t(4,`m`,1,20),turnIn:t(420,`s to swing in or away`,60,590),alarm:t(16,`m at which small fish scatter from a hunter`,1,60),scatter:t(7,`m that a shoal is pushed`,0,30)},history:{days:t(90,`days before the shipwreck`,10,400),step:t(6,`h per coarse step`,1,24),keep:t(60,`history lines and events kept`,10,500),abundant:t(350,`pm of normal fruit that counts as abundant`,0,5e3),scarce:t(150,`pm of normal fruit that counts as scarce`,0,5e3),fishLow:t(740,`pm of normal small fish below which they are recovering`,0,1e3)},debris:{tideChance:t(900,`per ten thousand per day that an ordinary tide leaves something`,0,1e4),max:t(40,`pieces lying about`,1,200),lasts:t(40,`days before a piece is buried or gone`,1,400)},nests:{max:t(4,`nests per species`,0,20),build:t(1500,`per ten thousand per day that a missing nest is built`,0,1e4),lay:t(3e3,`per ten thousand per day that an egg is added`,0,1e4)}},V=(()=>{let e={};for(let[t,n]of Object.entries(me)){e[t]={};for(let[r,i]of Object.entries(n)){if(!Number.isInteger(i.value)||!(i.value>=i.min&&i.value<=i.max))throw Error(`Ecology rule ${t}.${r} is outside its range`);e[t][r]=i.value}}return e})(),he=new Set([`tidalPool`]);function ge(e,t,n={}){let{w:r,h:i,cellSize:a}=e,o=r*i,s=Math.round(t.lowUm/1e3),c=Math.round(t.highUm/1e3),l=[];for(let t=0;t<o;t++){let n=t%r,a=Math.floor(t/r);(n===0||a===0||n===r-1||a===i-1)&&e.elevation[t]<-.2&&l.push(t)}let u=ie(e,l),d=new Int32Array(o),f=new Int32Array(o);for(let t=0;t<o;t++)d[t]=Math.round(e.elevation[t]*1e3),f[t]=Math.min(1e6,Math.max(d[t],Math.round(u[t]*1e3)));let p=new Int32Array(o).fill(-1),m=[];for(let e=0;e<o;e++)f[e]<=c&&(p[e]=0,m.push(e));for(let e=1;m.length;e++){let t=[];for(let n of m)for(let a of H(n,r,i))p[a]<0&&(p[a]=e,t.push(a));m=t}let h=Array(o);for(let t=0;t<o;t++){let r=e.substrate[t],i=d[t],o=f[t],l=e.cover[t],u=r===U.Rock||r===U.Basalt||r===U.Shingle,m=r===U.Reef,g;g=n[t]?n[t]:o>c?i<c&&r===U.Soil?`dampGround`:u||m?`rockOutcrop`:l<V.habitat.woodCover?r===U.Soil?`coastalWoodland`:`sandyBeach`:l>=V.habitat.canopyCover&&(p[t]<0||p[t]*a>V.habitat.coastWidth)?`forestFloor`:`coastalWoodland`:o>s?o-i>=V.habitat.poolDepth?`tidalPool`:m?`reefFlat`:u?`intertidalRock`:`intertidalSand`:m||u?i>s-V.habitat.flatDepth?`reefFlat`:`reefEdge`:i>s-V.habitat.seabedDepth?`sandySeabed`:`channel`,h[t]=g}let g=new Int32Array(o).fill(-1),_=[],v=(e,t,n)=>{for(let a=0;a<o;a++){if(t[a]>=0||!e(a))continue;let o=_.length,s=[a],c=n(a);t[a]=o;for(let a=0;a<s.length&&s.length<V.habitat.maxCells;a++)for(let l of H(s[a],r,i))t[l]<0&&e(l)&&n(l)===c&&s.length<V.habitat.maxCells&&(t[l]=o,s.push(l));_.push({k:c,cells:s})}};v(()=>!0,g,e=>h[e]);for(let e=0;e<_.length;e++){let{k:t,cells:a}=_[e];if(a.length>=V.habitat.minCells||he.has(t)||a.some(e=>n[e]))continue;let o=new Map;for(let n of a)for(let a of H(n,r,i)){let r=g[a];r===e||he.has(_[r].k)||f[n]>c!=f[a]>c||o.set(r,(o.get(r)??0)+(_[r].k===t?100:1))}let s=-1,l=0;for(let[e,t]of[...o].sort((e,t)=>e[0]-t[0]))t>l&&(s=e,l=t);if(!(s<0)){for(let e of a)g[e]=s;_[s].cells.push(...a),_[e].cells=[]}}let y=new Int32Array(o).fill(-1);v(t=>f[t]>c&&e.cover[t]>=V.habitat.canopyCover&&(h[t]===`forestFloor`||h[t]===`coastalWoodland`),y,()=>`canopy`);let b=new Int32Array(_.length).fill(-1),x=[];_.forEach((t,n)=>{if(!t.cells.length||t.k===`canopy`&&t.cells.length<V.habitat.minCells)return;let o=t.cells.sort((e,t)=>e-t),l=o.length,u=t.k===`canopy`&&y[o[0]]===n;b[n]=x.length;let p=0,m=0,h=0,g=0,_=0,v=!1,S=[];for(let t of o){let n=t%r,a=Math.floor(t/r);p+=d[t],m+=e.cover[t],h+=n,g+=a,S.push(f[t]),_+=Math.min(1e3,Math.max(0,Math.round((f[t]-s)*1e3/(c-s||1)))),(n===0||a===0||n===r-1||a===i-1)&&(v=!0)}S.sort((e,t)=>e-t);let C=Math.round(_/l);x.push({id:`${t.k}-${o[0]}`,index:x.length,habitat:t.k,layer:u?`canopy`:`ground`,cells:o,areaM2:l*a*a,meanMm:Math.round(p/l),exposure:C>=990?`dry`:C<=10?`submerged`:`intertidal`,exposedPm:C,reach:S,centre:{x:(h/l+.5)*a,y:(g/l+.5)*a},neighbours:[],open:v,cover:Math.round(m/l)})});let S=new Int32Array(o).fill(-1);for(let e=0;e<o;e++)g[e]=b[g[e]],y[e]>=0&&(S[e]=b[y[e]]);let w=x.map(()=>new Set),T=(e,t)=>{e!==t&&e>=0&&t>=0&&(w[e].add(t),w[t].add(e))};for(let e=0;e<o;e++){for(let t of H(e,r,i))T(g[e],g[t]),S[e]>=0&&T(S[e],S[t]);T(g[e],S[e])}x.forEach((e,t)=>{e.neighbours=[...w[t]].sort((e,t)=>e-t)});let E=C(`${r}|${i}|${a}|${s}|${c}|${x.map(e=>`${e.id}:${e.cells.length}:${e.meanMm}`).join(`,`)}`);return{w:r,h:i,cellSize:a,patches:x,patchOf:g,canopyOf:S,reachMm:f,elevMm:d,substrate:e.substrate,cover:e.cover,range:{lowMm:s,highMm:c},hash:E}}function H(e,t,n){let r=e%t,i=[];return r>0&&i.push(e-1),r<t-1&&i.push(e+1),e>=t&&i.push(e-t),e<t*(n-1)&&i.push(e+t),i}function _e(e,t){let n=e.reach,r=n.length;if(n[0]>=t)return 0;if(n[r-1]<t)return 1e3;let i=0,a=r;for(;i<a;){let e=i+a>>1;n[e]<t?i=e+1:a=e}return Math.floor(i*1e3/r)}function ve(e,t,n){let r=e.cellSize*1e3,i=Math.min(e.w-1,Math.max(0,Math.floor(t/r)));return Math.min(e.h-1,Math.max(0,Math.floor(n/r)))*e.w+i}var ye={groundScavenger:{medium:`land`,diet:{},eats:1e3,growth:40,roam:12,range:0,shy:400,active:[300,500,500],tide:`any`,groupSize:1,wander:14,speed:300,flight:6,size:15,height:0,threat:0},smallFleeing:{medium:`land`,diet:{},eats:3e3,growth:50,roam:6,range:0,shy:300,active:[500,300,100],tide:`any`,groupSize:1,wander:4,speed:400,flight:4,size:12,height:0,threat:0},ambushPredator:{medium:`land`,diet:{},eats:150,growth:6,roam:60,range:0,shy:200,active:[150,400,500],tide:`any`,groupSize:1,wander:8,speed:100,flight:0,size:60,height:0,threat:1},shoalingFish:{medium:`sea`,diet:{plankton:1e3},eats:0,growth:70,roam:10,range:0,shy:700,active:[800,900,500],tide:`covered`,groupSize:60,wander:16,speed:500,flight:5,size:12,height:-.4,threat:0},reefSwimmer:{medium:`sea`,diet:{seaweed:1e3},eats:0,growth:25,roam:8,range:0,shy:600,active:[700,500,100],tide:`covered`,groupSize:1,wander:10,speed:400,flight:4,size:35,height:-.8,threat:0},marinePredator:{medium:`sea`,diet:{baitfish:1e3},eats:3e3,growth:5,roam:160,range:0,shy:200,active:[600,900,800],tide:`covered`,groupSize:1,wander:40,speed:700,flight:0,size:140,height:-.6,threat:2},flyingBird:{medium:`air`,diet:{},eats:3e3,growth:12,roam:90,range:160,shy:700,active:[700,600,0],tide:`any`,groupSize:1,wander:24,speed:3e3,flight:16,size:40,height:7,threat:0},divingBird:{medium:`air`,diet:{baitfish:1e3},eats:4e3,growth:10,roam:120,range:200,shy:700,active:[700,600,0],tide:`any`,groupSize:1,wander:20,speed:5e3,flight:20,size:40,height:9,threat:0},burrowing:{medium:`shore`,diet:{litter:1e3},eats:0,growth:30,roam:3,range:0,shy:400,active:[250,600,700],tide:`exposed`,groupSize:1,wander:5,speed:500,flight:8,size:6,height:0,threat:0},insectSwarm:{medium:`air`,diet:{litter:1e3},eats:0,growth:250,roam:20,range:0,shy:0,active:[500,700,300],tide:`any`,groupSize:300,wander:4,speed:400,flight:0,size:12,height:1,threat:0},stationary:{medium:`shore`,diet:{plankton:1e3},eats:0,growth:6,roam:0,range:0,shy:0,active:[1e3,1e3,1e3],tide:`any`,groupSize:30,wander:0,speed:0,flight:0,size:10,height:0,threat:0},plant:{medium:`land`,diet:{},eats:0,growth:0,roam:0,range:0,shy:0,active:[1e3,1e3,1e3],tide:`any`,groupSize:1,wander:0,speed:0,flight:0,size:300,height:0,threat:0}},n=[{id:`monitorLizard`,name:`Monitor lizard`,vague:`something long and low`,system:`groundScavenger`,scope:`whole`,habitats:{forestFloor:.25,coastalWoodland:.6,sandyBeach:.3,rockOutcrop:.3,dampGround:.5,mangrove:.5},diet:{rodent:350,skink:300,fallenFruit:50,ghostCrab:200,scrubfowl:100},eats:500,growth:4,roam:80,waste:300,active:[700,200,0],wander:25,speed:550,flight:10,size:110,threat:1,signs:{tracks:[250,60],droppings:[30,120]}},{id:`carpetPython`,name:`Carpet python`,vague:`a thick patterned coil`,system:`ambushPredator`,scope:`whole`,habitats:{forestFloor:.4,canopy:.2,coastalWoodland:.5,rockOutcrop:.3},diet:{rodent:700,fruitBat:150,skink:150},size:90,threat:1,signs:{slough:[6,900]}},{id:`skink`,name:`Skink`,vague:`a quick rustle`,system:`smallFleeing`,habitats:{forestFloor:40,coastalWoodland:70,rockOutcrop:80,sandyBeach:8,dampGround:40},diet:{cricket:500,termite:300,greenAnt:200},active:[600,200,0],rain:-150},{id:`gecko`,name:`Gecko`,vague:`something small on the bark`,system:`smallFleeing`,habitats:{forestFloor:20,canopy:35,coastalWoodland:45,rockOutcrop:30},diet:{mosquito:300,cricket:400,termite:300},active:[0,400,700],size:9,waste:100,sound:{text:`A gecko chirps.`,when:`night`}},{id:`rodent`,name:`Native rat`,vague:`something scuttling`,system:`groundScavenger`,habitats:{forestFloor:22,coastalWoodland:30,sandyBeach:2,rockOutcrop:8,dampGround:20,mangrove:12},diet:{fallenFruit:500,litter:350,cricket:150},growth:60,roam:40,waste:1e3,active:[20,450,700],speed:700,size:16,signs:{tracks:[150,40],droppings:[60,72],gnawed:[40,72]},sound:{text:`Something scratches about in the leaves.`,when:`night`}},{id:`fruitBat`,name:`Fruit bat`,vague:`a big dark wing`,system:`flyingBird`,scope:`whole`,habitats:{canopy:7,mangrove:6},diet:{ripeFruit:1e3},eats:4e3,active:[0,600,800],groupSize:3,size:60,height:9,signs:{droppings:[40,72],remains:[40,72]},sound:{text:`Bats squabble in a tree.`,when:`night`}},{id:`landHermitCrab`,name:`Land hermit crab`,vague:`a shell that moved`,system:`groundScavenger`,habitats:{sandyBeach:90,coastalWoodland:45,dampGround:20},diet:{litter:600,fallenFruit:400},eats:60,growth:20,waste:500,active:[80,500,700],wander:5,speed:40,flight:2,size:5,rain:200,signs:{tracks:[250,30]}},{id:`treeFrog`,name:`Tree frog`,vague:`something green and damp`,system:`smallFleeing`,habitats:{dampGround:220,canopy:14,forestFloor:10,mangrove:20},diet:{mosquito:600,cricket:400},active:[30,600,850],wander:2,speed:200,size:7,rain:700,sound:{text:`Frogs are calling. There must be damp ground.`,when:`night`}}],r=[{id:`baitfish`,name:`Baitfish`,vague:`a dark patch in the water`,system:`shoalingFish`,habitats:{intertidalSand:900,sandySeabed:1500,reefFlat:1500,reefEdge:1200,channel:400,seagrass:1800,mangrove:1200,tidalPool:600},growth:150,groupSize:80},{id:`mullet`,name:`Mullet`,vague:`long shapes in the shallows`,system:`shoalingFish`,habitats:{intertidalSand:110,sandySeabed:160,seagrass:160,mangrove:200},diet:{litter:300,plankton:700},growth:60,groupSize:14,size:35},{id:`parrotfish`,name:`Parrotfish`,vague:`a bright fish`,system:`reefSwimmer`,habitats:{reefFlat:60,reefEdge:90},growth:40,active:[800,400,0],groupSize:3},{id:`snapper`,name:`Snapper`,vague:`a solid, pale fish`,system:`reefSwimmer`,habitats:{reefEdge:90,reefFlat:30,channel:12,sandySeabed:6},diet:{baitfish:600,prawn:200,rockCrab:200},eats:400,active:[350,800,600],size:50,height:-1.2},{id:`morayEel`,name:`Moray eel`,vague:`something in the crack`,system:`ambushPredator`,habitats:{reefFlat:14,reefEdge:30},medium:`sea`,tide:`any`,diet:{rockCrab:500,parrotfish:300,baitfish:200},eats:120,growth:10,roam:1,active:[120,400,700],wander:1,speed:120,size:45,height:-.5,site:`crevice`,threat:2},{id:`greenTurtle`,name:`Green turtle`,vague:`a broad dark shape`,system:`reefSwimmer`,scope:`whole`,habitats:{seagrass:1.5,reefFlat:.8,sandySeabed:.6,channel:.4},diet:{seaweed:500,seagrass:500},growth:1,roam:90,active:[700,500,200],wander:25,speed:350,flight:5,size:95,height:-.7,thin:`Swims and grazes. No nesting on the beach yet.`},{id:`epauletteShark`,name:`Epaulette shark`,vague:`a slim spotted fish on the bottom`,system:`marinePredator`,scope:`whole`,habitats:{reefFlat:7,reefEdge:4,tidalPool:4},diet:{rockCrab:400,prawn:400,baitfish:200},eats:1200,growth:12,roam:40,active:[200,700,900],wander:10,speed:200,flight:2,size:75,height:-.3,threat:1},{id:`blacktipShark`,name:`Blacktip reef shark`,vague:`a dark-tipped fin`,system:`marinePredator`,scope:`whole`,habitats:{reefFlat:1.2,reefEdge:2,intertidalSand:.35,sandySeabed:.6},diet:{baitfish:500,mullet:500},growth:3,size:130,threat:2},{id:`greyReefShark`,name:`Grey reef shark`,vague:`a grey shape, heavy in the shoulder`,system:`marinePredator`,scope:`whole`,habitats:{channel:.9,reefEdge:1.5},diet:{snapper:400,baitfish:600},growth:3,size:170,height:-1.5,threat:3},{id:`tigerShark`,name:`Tiger shark`,vague:`a very large shadow`,system:`marinePredator`,scope:`whole`,habitats:{channel:.8,sandySeabed:.1},diet:{greenTurtle:500,greyReefShark:500},eats:0,growth:0,visitor:[60,14],size:380,height:-1.8,threat:4,thin:`A rare passing visitor. It frightens fish but takes nothing from the stocks.`}],W=[{id:`osprey`,name:`Osprey`,vague:`a big bird circling`,system:`divingBird`,scope:`whole`,habitats:{channel:.35,sandySeabed:.4,reefEdge:.4,reefFlat:.4,intertidalSand:.1},diet:{mullet:700,baitfish:300},eats:2e3,growth:1,roam:300,wander:30,speed:6e3,flight:25,size:90,height:22,signs:{remains:[60,96]},nests:{eggs:3,kind:`nest`},thin:`Circles, dives and nests. It does not carry fish back to the nest.`},{id:`crestedTern`,name:`Crested tern`,vague:`white birds working the water`,system:`divingBird`,habitats:{intertidalSand:6,sandySeabed:14,reefFlat:14,reefEdge:14,channel:6,seagrass:12},eats:3e3,sound:{text:`Terns are screaming over the water.`,when:`day`},nests:{eggs:2,kind:`nest`}},{id:`reefHeron`,name:`Reef heron`,vague:`a still grey bird`,system:`flyingBird`,scope:`whole`,habitats:{reefFlat:2,intertidalSand:.9,intertidalRock:2,tidalPool:3,mangrove:2},medium:`land`,diet:{baitfish:500,prawn:300,ghostCrab:200},tide:`exposed`,wander:12,speed:300,height:0,size:60,signs:{tracks:[250,20],remains:[80,60]}},{id:`imperialPigeon`,name:`Imperial pigeon`,vague:`pale birds in the treetops`,system:`flyingBird`,scope:`whole`,habitats:{canopy:8,mangrove:6},diet:{ripeFruit:1e3},eats:5e3,groupSize:3,signs:{droppings:[40,60]},sound:{text:`Deep cooing from the treetops.`,when:`day`},nests:{eggs:1,kind:`nest`}},{id:`cockatoo`,name:`Cockatoo`,vague:`a loud white flock`,system:`flyingBird`,scope:`whole`,habitats:{canopy:5,coastalWoodland:6},diet:{ripeFruit:500,litter:500},eats:2500,groupSize:5,flight:25,size:48,signs:{gnawed:[50,72]},sound:{text:`Cockatoos screech in the trees.`,when:`day`},nests:{eggs:2,kind:`nest`}},{id:`scrubfowl`,name:`Scrubfowl`,vague:`something raking the leaves`,system:`flyingBird`,scope:`whole`,habitats:{forestFloor:3,coastalWoodland:3,dampGround:3},medium:`land`,diet:{fallenFruit:300,litter:300,termite:400},eats:4e3,growth:20,roam:15,range:0,wander:14,speed:400,height:0,flight:10,groupSize:1,signs:{scrape:[150,72],tracks:[100,48]},sound:{text:`A loud double call from the undergrowth.`,when:`night`},nests:{eggs:6,kind:`mound`}}],xe=[{id:`ghostCrab`,name:`Ghost crab`,vague:`something pale on the sand`,system:`burrowing`,habitats:{sandyBeach:160,intertidalSand:60},waste:500,site:`burrow`,signs:{tracks:[900,30]}},{id:`rockCrab`,name:`Rock crab`,vague:`a crab between the rocks`,system:`groundScavenger`,habitats:{intertidalRock:260,reefFlat:350,reefEdge:200,tidalPool:400},medium:`shore`,diet:{seaweed:600,limpet:400},eats:60,growth:60,roam:3,wander:3,speed:350,flight:4,size:8,site:`crevice`},{id:`mudCrab`,name:`Mud crab`,vague:`a heavy crab under the roots`,system:`burrowing`,habitats:{mangrove:45},diet:{litter:700,prawn:300},eats:100,growth:15,tide:`covered`,size:18,threat:1,site:`burrow`,thin:`Mangrove only. Absent until a map tags mangrove cells.`},{id:`prawn`,name:`Prawn`,vague:`glints in the water`,system:`shoalingFish`,habitats:{intertidalSand:120,sandySeabed:200,seagrass:700,mangrove:900,tidalPool:500,reefFlat:100},diet:{litter:500,plankton:500},growth:80,active:[150,600,900],groupSize:25,wander:6,speed:150,size:4,height:-.2,flight:2},{id:`rockOyster`,name:`Rock oyster`,vague:`rough shells on the rock`,system:`stationary`,habitats:{intertidalRock:9e3,reefFlat:1500},groupSize:40,threat:1},{id:`limpet`,name:`Limpet`,vague:`small cones on the rock`,system:`stationary`,habitats:{intertidalRock:7e3,reefFlat:1200},diet:{seaweed:1e3},growth:12,size:5},{id:`cockle`,name:`Cockle`,vague:`a dimple in the sand`,system:`stationary`,habitats:{intertidalSand:2200,sandySeabed:800,seagrass:1500},growth:10,groupSize:20,size:2,thin:`Buried. Seen only as a dimple, and only from close by.`},{id:`seaUrchin`,name:`Sea urchin`,vague:`black spines`,system:`stationary`,habitats:{reefFlat:500,reefEdge:700,intertidalRock:300},diet:{seaweed:1e3},growth:8,groupSize:6,size:9,threat:2}],Se=[{id:`fly`,name:`Flies`,vague:`a buzzing`,system:`insectSwarm`,habitats:{forestFloor:3e3,coastalWoodland:4e3,sandyBeach:3e3,dampGround:6e3,mangrove:5e3,rockOutcrop:500},diet:{litter:700,fallenFruit:300},growth:400,waste:3e3,roam:40,active:[900,400,0],sound:{text:`Flies are buzzing.`,when:`day`}},{id:`mosquito`,name:`Mosquitoes`,vague:`a thin whine`,system:`insectSwarm`,habitats:{dampGround:6e4,forestFloor:6e3,coastalWoodland:4e3,mangrove:4e4},rain:800,active:[100,1e3,700],sound:{text:`Mosquitoes whine around your ears.`,when:`night`},threat:1},{id:`cricket`,name:`Crickets`,vague:`chirring in the dark`,system:`insectSwarm`,habitats:{forestFloor:5e3,coastalWoodland:7e3,dampGround:5e3,canopy:2500,rockOutcrop:1500},wander:1,speed:100,height:0,active:[50,700,900],size:3,sound:{text:`Crickets.`,when:`night`}},{id:`greenAnt`,name:`Green ants`,vague:`leaves stitched together`,system:`insectSwarm`,habitats:{canopy:2e4,coastalWoodland:15e3,forestFloor:6e3},growth:60,roam:3,groupSize:1500,wander:1,speed:20,active:[900,500,100],threat:1,thin:`Colonies are stock and can be seen; they do not yet sting anyone.`},{id:`termite`,name:`Termites`,vague:`mud runs on dead wood`,system:`insectSwarm`,habitats:{forestFloor:4e4,coastalWoodland:3e4,dampGround:1e4},growth:40,roam:1,groupSize:5e3,wander:0,speed:0,height:0,active:[600,600,600],thin:`Food for skinks and scrubfowl. Timber damage is left to the building rules.`}],Ce=(e,t,n,r,i=null,a={})=>({id:e,name:t,vague:`vegetation`,system:`plant`,habitats:n,plant:{materials:r,fruit:i},...a}),we=[Ce(`coconutPalm`,`Coconut palm`,{sandyBeach:30,coastalWoodland:25},[`fibre`,`frond`,`husk`,`trunk`],{every:60,lasts:45,yield:.25,name:`coconut`}),Ce(`pandanus`,`Pandanus`,{coastalWoodland:60,sandyBeach:12,rockOutcrop:8},[`longLeaf`,`weavable`],{every:90,lasts:25,yield:.2,name:`pandanus fruit`}),Ce(`beachAlmond`,`Beach almond`,{coastalWoodland:25,sandyBeach:6},[`timber`,`shade`],{every:80,lasts:28,yield:6,name:`beach almond`}),Ce(`casuarina`,`Casuarina`,{sandyBeach:20,coastalWoodland:40},[`timber`,`deadBranch`,`windbreak`]),Ce(`mangroveTree`,`Mangrove`,{mangrove:900},[`denseTimber`,`root`],null,{thin:`Absent until a map tags mangrove cells.`}),Ce(`paperbark`,`Paperbark`,{dampGround:160,coastalWoodland:10,mangrove:40},[`barkSheet`,`timber`]),Ce(`acacia`,`Acacia`,{coastalWoodland:60,forestFloor:20,rockOutcrop:15},[`denseTimber`,`branch`]),Ce(`eucalyptus`,`Eucalyptus`,{forestFloor:45,coastalWoodland:30},[`timber`,`bark`]),Ce(`nativeFig`,`Native fig`,{forestFloor:9,canopy:9,dampGround:10,rockOutcrop:2},[`timber`,`shade`],{every:45,lasts:24,yield:45,name:`fig`},{thin:`Counted in both the floor and treetop layers, since both feed from it.`}),Ce(`vine`,`Climbing vine`,{forestFloor:120,coastalWoodland:60,dampGround:100},[`fastening`,`flexible`],null,{size:60}),Ce(`coastalGrass`,`Coastal grass`,{sandyBeach:400,coastalWoodland:700,rockOutcrop:150},[`bedding`,`thatch`],null,{size:40}),Ce(`fern`,`Fern`,{forestFloor:260,dampGround:700},[`groundCover`,`bedding`],null,{size:40,rain:300}),Ce(`reed`,`Reed`,{dampGround:2500},[`lightStem`,`hollow`],null,{size:60,rain:500}),Ce(`seagrass`,`Seagrass`,{seagrass:9e3},[],null,{medium:`sea`,size:20,thin:`Absent until a map tags seagrass cells.`}),Ce(`seaweed`,`Seaweed`,{reefFlat:6e3,reefEdge:5e3,intertidalRock:5e3,tidalPool:4e3,sandySeabed:400},[`cordage`,`compost`],null,{medium:`sea`,size:15})],Te=(e,t)=>t.map(t=>({...ye[t.system],...t,group:e,growth:t.system===`plant`?0:t.growth??ye[t.system].growth})),Ee=[...Te(`land`,n),...Te(`marine`,r),...Te(`bird`,W),...Te(`intertidal`,xe),...Te(`insect`,Se),...Te(`plant`,we)],et=new Map(Ee.map(e=>[e.id,e])),tt=[`epauletteShark`,`blacktipShark`,`greyReefShark`,`tigerShark`],nt=[`plankton`,`litter`,`ripeFruit`,`fallenFruit`,`waste`];for(let e of Ee){for(let t of Object.keys(e.diet))if(!et.has(t)&&!nt.includes(t))throw Error(`${e.id} eats ${t}, which is not in the catalogue`);if(!Object.keys(e.habitats).length)throw Error(`${e.id} lives nowhere`)}var rt=3600,it=86400,at=1e6,ot=e=>e.layer===`canopy`;function st(e,t,n){let r=e.cellSize*1e3,i=b(`${n}|spot`);return[t%e.w*r+300+i%(r-600),Math.floor(t/e.w)*r+300+(i>>>12)%(r-600)]}var ct=(e,t)=>Math.floor(T(e.tide,t)/1e3),lt=(e,t)=>(e%t+t)%t,ut=e=>Math.floor(e/rt)*rt,dt=(e,t,n)=>e.map.reachMm[ve(e.map,t[0],t[1])]<n,ft=(e,t,n)=>{let r=ve(e.map,t[0],t[1]);return e.map.reachMm[r]<n?n-e.map.elevMm[r]:0},pt=(e,t)=>Math.sqrt((e[0]-t[0])**2+(e[1]-t[1])**2),mt=e=>[Math.round(e.x*1e3),Math.round(e.y*1e3)];function ht(e,t){let n=lt(t,it),r=2400,i=(n-(e.sun.rise-r))/(2*r),a=(e.sun.set+r-n)/(2*r);return Math.round(1e3*Math.min(1,Math.max(0,Math.min(i,a))))}function gt(e,t,n){let r=ht(e,n),[i,a,o]=t.active;return Math.round(r>=500?a+(i-a)*(r-500)/500:o+(a-o)*r/500)}function _t(e){let t=e=>{let t=e-Math.floor(e),n=t<.5?t*360:(t-.5)*360,r=n*(180-n),i=4*r/(40500-r);return t<.5?i:-i};return[t(e+.25),t(e)]}function vt(e,t){let n=Math.abs(e),r=Math.abs(t);if(n+r===0)return 0;let i=Math.min(n,r)/Math.max(n,r),a=i*(.7853981634+.273*(1-i));return r>n&&(a=Math.PI/2-a),e<0&&(a=Math.PI-a),t<0?-a:a}var yt=e=>e<0?0:e>1?1:e,bt=e=>{let t=yt(e);return t*t*(3-2*t)},xt=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],St=e=>`a${b(e).toString(36)}${b(e,0x51ed270b).toString(36).slice(0,3)}`,Ct=(e,t,n,r)=>`${t.sp.id}:${e.map.patches[t.patches[n]].id}:${r}`,wt=(e,t,n)=>Math.floor(e.stock[t.sp.id][n]/at),Tt=(e,t,n)=>Math.ceil(wt(e,t,n)/t.sp.groupSize);function Et(e,t,n,r){let i=r;for(let[r,a]of e.taken[t.sp.id]??[])r===n&&a<=i&&i++;return i}function en(e,t,n,r,i){let a=Tt(t,n,r);if(!a)return 0;let{sp:o}=n,s=e.map.patches[n.patches[r]];if(o.system===`stationary`)return Math.min(V.view.unitCap,a);let c=gt(e,o,i);if(o.tide!==`any`&&s.exposure!==`dry`){let t=_e(s,ct(e,i));c=c*(o.tide===`covered`?t:1e3-t)/1e3}c=c*(1e3-t.wary[s.index]*o.shy/1400)/1e3;let l=x(t.seed,`out`,`${o.id}|${s.id}`,Math.floor(i/rt),`count`)/1e4;return Math.min(V.view.unitCap,a,Math.floor(a*c/1e3+l))}function tn(e,t,n,r=!1){for(let i of e.animals){if(i.sp.scope===`whole`)continue;let a=t.out[i.sp.id];for(let o=0;o<a.length;o++){let s=en(e,t,i,o,n);a[o]=(r?s:a[o]%100)*100+s}let o=t.taken[i.sp.id];if(o){let e=o.filter(([e,,t])=>n-t<432e3||a[e]!==0);e.length?t.taken[i.sp.id]=e:delete t.taken[i.sp.id]}}}var nn=new WeakMap;function rn(e,t,n,r,i){let a=nn.get(e);a||(a=new Map,nn.set(e,a));let o=`${t}|${Ct(e,n,r,i)}`,s=a.get(o);if(s)return s;let{cells:c}=e.map.patches[n.patches[r]],{reachMm:l}=e.map,u=c[x(t,`home`,o,0,`cell`)%c.length];if(n.sp.medium===`sea`||n.sp.medium===`shore`)for(let e=1;e<3;e++){let r=c[x(t,`home`,o,e,`cell`)%c.length];(n.sp.medium===`sea`?l[r]<l[u]:n.sp.system===`burrowing`&&l[r]>l[u])&&(u=r)}let d=st(e.map,u,o);return a.size>2e4&&a.clear(),a.set(o,d),d}function an(e,t,n,r,i,a,o){let s=n.sp.wander*1e3,c=e.map.cellSize*1e3,l=n.sp.medium===`air`,u=l?0:ct(e,a*n.leg-o);for(let o=0;o<3;o++){let d=b(`${t}|way|${r}|${a}|${o}`),f=i[0]+(d%2001-1e3)*s/1e3,p=i[1]+((d>>>11)%2001-1e3)*s/1e3;if(f<0||p<0||f>=e.map.w*c||p>=e.map.h*c)continue;let m=ve(e.map,f,p),h=e.map.patchOf[m],g=e.map.canopyOf[m];if(!(n.slot[h]<0&&!(g>=0&&n.slot[g]>=0))&&(l||n.sp.medium===`sea`==e.map.reachMm[m]<u-(n.sp.medium===`sea`?100:0)))return[Math.round(f),Math.round(p)]}return i}function on(e,t,n,r,i,a){if(!n.sp.wander||!n.sp.speed)return{at:i,from:i,to:i,moving:!1};let o=b(`${r}|phase`)%n.leg,s=Math.floor((a+o)/n.leg),c=(a+o-s*n.leg)/n.leg/.7,l=an(e,t,n,r,i,s,o),u=an(e,t,n,r,i,s+1,o);return{at:c>=1?u:xt(l,u,c),from:l,to:u,moving:c<1&&pt(l,u)>50}}function sn(e,t,n,r,i,a){if(t&&n)return 1;if(!t&&!n)return 0;let o=yt((i-(r+b(`${e}|${r}|go`)%V.view.emergeSpread))/a);return n?o:1-o}function cn(e,t,n,r,i,a,o=ut(a)){let{sp:s}=n,c=t.out[s.id][r],l=Tt(t,n,r);if(i>=l)return null;let u=Et(t,n,r,i),d=Ct(e,n,r,u),f=n.patches[r],p=sn(d,i<Math.floor(c/100),i<c%100,o,a,n.emerge);if(p<=0)return null;let m=rn(e,t.seed,n,r,u),h,g,_,v,y=s.height,x=!0;if(s.id===`crestedTern`){let n=e.byId.get(`baitfish`),r=n.slot[f],i=r>=0?rn(e,t.seed,n,r,Et(t,n,r,0)):m,c=r>=0?on(e,t.seed,n,Ct(e,n,r,Et(t,n,r,0)),i,a).at:m,l=r>=0&&cn(e,t,n,r,0,a,o)!==null,u=(a+b(`${d}|phase`)%60)/60,[p,x]=_t(u),S=9e3+b(`${d}|r`)%8e3;_=g=[c[0]+p*S,c[1]+x*S],v=[g[0]-x*1e3,g[1]+p*1e3];let C=Math.floor(u*2)%3==0?1-Math.abs(u*2%1*2-1):0;y=l?s.height*(1-.95*C):s.height,h=l&&C>0?`dive`:`circle`}else{let r=function(e,t,n,r,i,a){if(!t.sp.waste||!e.waste.length)return i;let o=0,s=0,c=0;for(let t of e.waste){if(t.patch!==n)continue;let e=bt((a-t.left)/rt)*(t.gone===null?1:1-bt((a-t.gone)/rt));if(e<=0)continue;let l=b(`${r}|${t.id}`),u=V.waste.reach*250;o+=e,s+=e*(t.pos[0]+(l%2001-1e3)*u/1e3-i[0]),c+=e*(t.pos[1]+((l>>>11)%2001-1e3)*u/1e3-i[1])}if(!o)return i;let l=Math.max(1,o);return[i[0]+s/l,i[1]+c/l]}(t,n,f,d,m,a),i=on(e,t.seed,n,d,m,a);g=[i.at[0]+r[0]-m[0],i.at[1]+r[1]-m[1]],_=i.from,v=i.to,x=i.moving,h=x?`travel`:s.id===`skink`?`bask`:s.system===`stationary`||s.system===`ambushPredator`?`rest`:`feed`}let S=xt(m,g,p),C=l-1;return p<1&&(x=!0,v=i<c%100?g:m,_=S),{ref:{sp:s.id,patch:f,unit:u,whole:null},mm:[Math.round(S[0]),Math.round(S[1])],id:St(d),species:s.id,pos:{x:S[0]/1e3,y:S[1]/1e3},height:y,heading:vt(v[0]-_[0],v[1]-_[1]),speed:x?s.speed/1e3:0,activity:h,count:i===C?wt(t,n,r)-C*s.groupSize:s.groupSize,spread:s.groupSize>1?Math.round(Math.sqrt(s.groupSize)*(s.system===`insectSwarm`?.05:s.size/40)*10)/10:0,atCover:p<1}}function ln(e,t,n,r,i,a){let o=`${r.id}@${e.map.patches[i].id}`,s=n.slot[i],c=e.map.patches[i].cells,l=st(e.map,c[x(t.seed,`home`,o,0,`cell`)%c.length],o);return s>=0&&n.sp.medium===`sea`&&(l=rn(e,t.seed,n,s,b(r.id)%1e3)),on(e,t.seed,n,o,l,a)}var un=(e,t)=>Math.min(3500,Math.max(60,e*1.6/t));function dn(e,t,n,r,i=ut(r)){let a=e.byId.get(n.sp),{sp:o}=a,s=n.id,c=sn(s,n.was===1,n.out===1,i,r,300);if(c<=0)return null;let l=ln(e,t,a,n,n.patch,r),u=l.at,d=[l.to[0]-l.from[0],l.to[1]-l.from[1]],f=l.moving,p=o.height,m=f?`travel`:o.system===`ambushPredator`?`rest`:`feed`;if(n.from!==n.patch&&r-n.movedAt<3600){let i=ln(e,t,a,n,n.from,r).at,s=(r-n.movedAt)/un(pt(i,u),o.speed);s<1&&(d=[u[0]-i[0],u[1]-i[1]],u=xt(i,u,bt(s)),f=!0,m=`travel`)}if(o.id===`osprey`){let i=(r+b(s)%90)/40,[a,o]=_t(i);u=[u[0]+a*18e3,u[1]+o*18e3],d=[-o*1e3,a*1e3],m=`circle`,f=!0;let c=Math.floor(i)%9==0?1-Math.abs(i%1*2-1):0,l=e.byId.get(`mullet`).slot[n.patch],h=e.byId.get(`baitfish`).slot[n.patch];c>0&&(l>=0&&t.out.mullet[l]%100>0||h>=0&&t.out.baitfish[h]%100>0)&&(p*=1-.97*c,m=`dive`)}o.system===`marinePredator`&&(m=`transit`);let h=n.shark;if(h&&h.target){let e=V.shark,t=bt((r-h.at)/e.turnIn),n=e=>e===`transit`?0:1,i=t=>t===`close`?e.closeRadius:e.inspectRadius,a=n(h.was)+(n(h.mode)-n(h.was))*t,o=(i(h.was)+(i(h.mode)-i(h.was))*t)*1e3;if(a>0){let[e,t]=_t(r%120/120),n=[h.target[0]+e*o,h.target[1]+t*o];a>=1?d=[-t*1e3,e*1e3]:h.mode!==`transit`&&(d=[n[0]-u[0],n[1]-u[1]]),u=xt(u,n,a),f=!0,m=h.mode}}return{ref:{sp:o.id,patch:n.patch,unit:null,whole:n.id},mm:[Math.round(u[0]),Math.round(u[1])],id:St(s),species:o.id,pos:{x:u[0]/1e3,y:u[1]/1e3},height:p,heading:vt(d[0],d[1]),speed:f?o.speed/1e3:0,activity:m,count:n.n,spread:n.n>1?Math.round(Math.sqrt(n.n)*o.size/4)/10:0,atCover:c<1}}function fn(e,t){let n=e.length-1;if(t>=e[n].t||n===0){let t=e[Math.max(0,n-1)].at,r=e[n].at;return{at:r,dir:[r[0]-t[0],r[1]-t[1]],moving:!1}}let r=0;for(;e[r+1].t<=t;)r++;let i=e[r],a=e[r+1];return{at:xt(i.at,a.at,yt((t-i.t)/Math.max(1,a.t-i.t))),dir:[a.at[0]-i.at[0],a.at[1]-i.at[1]],moving:!0}}function pn(e,t,n,r=t.time){let i=ct(e,r),a=ut(t.time),o=[],s=45e3,c=Math.min(Math.max(r,a),a+rt-1),l=r=>{if(!r)return;let{sp:a}=e.byId.get(r.species);if(n.survivor&&a.flight&&r.ref.whole!==t.monitor.id&&function(e,t,n,r){let i=t.byId.get(e.species),{sp:a}=i,o=a.flight*1e3*(1e3+V.wary.flightMore*n.wary[e.ref.patch]/1e3)/1e3,s=pt(e.mm,r);if(s>=o)return;let c=[e.mm[0]-r[0],e.mm[1]-r[1]];if(e.ref.unit!==null&&a.medium!==`air`&&a.medium!==`sea`){let r=rn(t,n.seed,i,i.slot[e.ref.patch],e.ref.unit),a=yt((o-s)*2/o);if(a>=1){e.mm=[1/0,1/0];return}e.heading=vt(r[0]-e.mm[0],r[1]-e.mm[1]);let c=xt(e.mm,r,a);e.mm=[Math.round(c[0]),Math.round(c[1])],e.pos={x:e.mm[0]/1e3,y:e.mm[1]/1e3},e.atCover=!0}else e.heading=vt(c[0],c[1]),a.medium===`air`&&(e.height+=(1-s/o)*6),hn(e,r,o,o*.4);e.activity=`flee`}(r,e,t,n.survivor),pt(r.mm,n.at)>n.radius)return;let s=ft(e,r.mm,i);(a.medium===`sea`?s<100:(a.medium===`land`||a.medium===`shore`&&a.tide===`exposed`)&&s>0)||(a.medium===`sea`&&(r.height=Math.max(r.height,-(s-50)/1e3)),o.push(r))},u=[];for(let n of t.whole){let r=dn(e,t,n,c,a);r&&r.activity!==`rest`&&e.byId.get(n.sp).sp.system===`marinePredator`&&ft(e,r.mm,i)>=100&&u.push(r.mm),l(r)}return l(function(e,t,n){let r=t.monitor;if(!r.alive||!r.path.length)return null;let i=fn(r.path,n);if(r.activity===`sleep`&&!i.moving)return null;let a=[Math.round(i.at[0]),Math.round(i.at[1])];return{ref:{sp:`monitorLizard`,patch:e.map.patchOf[ve(e.map,a[0],a[1])],unit:null,whole:r.id},mm:a,id:St(r.id),species:`monitorLizard`,pos:{x:a[0]/1e3,y:a[1]/1e3},height:0,heading:vt(i.dir[0],i.dir[1]),speed:i.moving?(r.activity===`flee`?V.monitor.dash:V.monitor.speed)/1e3:0,activity:r.activity===`flee`?`flee`:i.moving?`travel`:r.activity===`bask`?`bask`:r.activity===`feed`?`feed`:`rest`,count:1,spread:0,atCover:!1}}(e,t,c)),e.map.patches.forEach((r,i)=>{let o=e.box[i];if(!(n.at[0]<o[0]-n.radius-s||n.at[0]>o[2]+n.radius+s||n.at[1]<o[1]-n.radius-s||n.at[1]>o[3]+n.radius+s))for(let n of e.animals){let r=n.slot[i];if(r<0||n.sp.scope===`whole`)continue;let o=t.out[n.sp.id][r],s=Math.max(Math.floor(o/100),o%100);for(let i=0;i<s;i++){let o=cn(e,t,n,r,i,c,a);if(o&&n.sp.system===`shoalingFish`)for(let e of u)gn(o,e);l(o)}}}),o}var mn=e=>e>=1?0:4*e*(1-e);function hn(e,t,n,r){let i=pt(e.mm,t),a=i>0?mn(i/n)*r/i:0;e.mm=[Math.round(e.mm[0]+(e.mm[0]-t[0])*a),Math.round(e.mm[1]+(e.mm[1]-t[1])*a)],e.pos={x:e.mm[0]/1e3,y:e.mm[1]/1e3}}function gn(e,t){let n=V.shark.alarm*1e3,r=pt(e.mm,t);r>=n||(e.heading=vt(e.mm[0]-t[0],e.mm[1]-t[1]),e.spread=Math.round(e.spread*(2-r/n)*10)/10,e.activity=`scatter`,hn(e,t,n,V.shark.scatter*1e3))}var _n=e=>Math.floor(e/it),vn=(e,t)=>`${t}#${e.next++}`;function yn(e,t,n,r,i,a=0,o=e.time){e.events.push({id:e.next++,t:o,kind:t,sp:n,source:r,pos:i,amount:a}),e.events.length>V.history.keep&&e.events.splice(0,e.events.length-V.history.keep)}function bn(e,t){e.history.push(t),e.history.length>V.history.keep&&e.history.shift()}function xn(e,t,n){let r=Array(n.patches.length).fill(0);for(let e of t.whole)e.sp===n.sp.id&&n.slot[e.patch]>=0&&(r[n.slot[e.patch]]+=e.n);if(n.sp.id===`monitorLizard`&&t.monitor.alive){let i=t.monitor.path[t.monitor.path.length-1].at,a=n.slot[e.map.patchOf[ve(e.map,i[0],i[1])]];a>=0&&r[a]++}return r}function Sn(e,t,n,r){let i=e.byId.get(n),a=i.slot[r];return a<0?0:i.sp.scope===`whole`?xn(e,t,i)[a]:Math.floor(t.stock[n][a]/at)}function Cn(e,t,n){if(e.byId.get(n).sp.scope===`whole`)return(t.whole.reduce((e,t)=>e+(t.sp===n?t.n:0),0)+(n===`monitorLizard`&&t.monitor.alive?1:0))*at;let r=0;for(let e of t.stock[n])r+=e;for(let e of t.pools)r+=(e.held[n]??0)*at;return r}function wn(e,t,n,r){let i=n/24,{patches:a}=e.map,o=V.growth,s=e.ranges.map(n=>n.sp.scope===`whole`?xn(e,t,n).map(e=>e*at):t.stock[n.sp.id].slice()),c=e.ranges.map(e=>new Float64Array(e.patches.length)),l={},u={};for(let e of Object.keys(t.ripe))l[e]=t.ripe[e].slice(),u[e]=t.fallen[e].slice();let d=new Float64Array(a.length);for(let e of t.waste)d[e.patch]+=e.g;let f=t.plankton*(1e3-t.murk*.3)/1e3,p={};for(let n of e.animals){let{sp:r}=n,m=n.index,h=Array(n.patches.length),g=r.scope===`whole`,_=Math.max(...Object.values(r.habitats)),v=r.rain?Math.max(100,1e3+r.rain*(t.soil-500)/500):1e3;for(let p=0;p<n.patches.length;p++){let y=n.patches[p],b=a[y],x=s[m][p],S=n.base[p],C=b.exposure===`dry`?t.veg[y]*(700+t.soil*.6)/1e3:1e3,w=0,T=0,E=[];for(let r of n.meals[p]){let n=0;if(r.food===`plankton`)n=f;else if(r.food===`litter`)n=C;else if(r.food===`waste`)n=0;else if(r.plants.length){let i=r.food===`ripeFruit`?t.ripe:t.fallen,a=0,o=0;for(let t of r.plants){let n=e.ranges[t.sp].sp.id;a+=i[n][t.k],o+=e.fruitBase[n][t.k]}n=a*1e3/o}else if(r.prey.length)for(let t of r.prey)n+=s[t.sp][t.k]*t.pm/Math.max(1,e.ranges[t.sp].base[t.k]);n=Math.min(o.foodMax,n),E.push(n*r.weight),w+=n*r.weight,T+=r.weight}let D=w;w=T?w/T:1e3;let O=(o.foodFloor+(1e3-o.foodFloor)*w/1e3)/1e3,k=r.waste?_*b.areaM2/1e4*at*Math.min(V.waste.bonusMax,d[y]*1e3/V.waste.plenty)/1e3*r.waste/1e3:0,A=Math.max(1,Math.floor(S*O*v/1e3+k));if(h[p]=Math.max(1,Math.floor(A*(1e3-t.wary[y]*r.shy/1e3)/1e3)),x>0&&r.eats&&D>0){let a=x*r.eats/1e3*i*Math.min(1e3,w)/1e3;n.meals[p].forEach((n,r)=>{if(!E[r])return;let d=a*E[r]/D;if(n.plants.length){let r=n.food===`ripeFruit`?l:u,i=n.food===`ripeFruit`?t.ripe:t.fallen,a=0;for(let t of n.plants)a+=i[e.ranges[t.sp].sp.id][t.k];if(a>0)for(let t of n.plants){let n=e.ranges[t.sp].sp.id;r[n][t.k]-=Math.floor(Math.min(d/1e3,a/2)*i[n][t.k]/a)}}else for(let t of n.prey){let n=e.ranges[t.sp],r=Math.max(0,s[t.sp][t.k]-n.base[t.k]*o.refuge/1e3);c[t.sp][t.k]-=Math.min(d*t.pm/1e3,r*o.preyShare/1e3*i)}})}g||(x<=A?(c[m][p]+=x*r.growth/1e3*i*(A-x)/A,b.open&&(c[m][p]+=S*o.rescue/1e3*i*(A-x)/A)):c[m][p]-=x*Math.min(o.dieBack,r.growth*4)/1e3*i*Math.min(1,(x-A)/A))}p[r.id]=h}for(let r of e.animals){if(r.sp.scope===`whole`)continue;let e=r.index,i=s[e],a=p[r.sp.id],o=t.stock[r.sp.id];for(let t=0;t<i.length;t++)o[t]=Math.max(0,i[t]+Math.floor(c[e][t]));let l=Math.min(500,r.sp.roam*n)/1e3;if(l>0)for(let e=0;e<i.length;e++){let t=i[e]/a[e];for(let n of r.links[e]){let s=i[n]/a[n];if(t<=s)continue;let c=Math.min(o[e],Math.floor(i[e]*l*(t-s)/(t+s)/r.links[e].length));o[e]-=c,o[n]+=c}}}for(let n of e.animals)if(n.sp.scope===`whole`&&!n.sp.visitor&&n.base.length){let e=0,r=0;for(let t of s[n.index])e+=t;for(let e of p[n.sp.id])r+=e;let a=0;for(let e of c[n.index])a+=e;t.birth[n.sp.id]=(t.birth[n.sp.id]??0)+Math.floor((e*n.sp.growth/1e3*Math.max(-3,(r-e)/r)+(e<r?r*o.rescue/1e3:0))*i+a)}for(let n of e.plants){let s=n.sp.id,c=t.stock[s],d=n.sp.plant.fruit;for(let f=0;f<c.length;f++){if(c[f]=Math.min(n.base[f],c[f]+Math.ceil((n.base[f]-c[f])*o.plantRegrow/1e3*i)),!d)continue;let p=c[f]/1e3*d.yield*En(t.seed,s,d,a[n.patches[f]].id,r)/1e3*t.veg[n.patches[f]]/1e3*(600+t.soil*.8)/1e3*i,m=l[s][f]*V.fruit.drop/1e3*i;t.ripe[s][f]=Math.max(0,Math.min(e.fruitBase[s][f]*3,Math.floor(l[s][f]+p-m))),t.fallen[s][f]=Math.max(0,Math.floor(u[s][f]+m-u[s][f]*V.fruit.rot/1e3*i))}}for(let e=0;e<a.length;e++)t.veg[e]=Math.min(1e3,t.veg[e]+Tn(t,`veg`,String(e),Math.floor(r/rt),(1e3-t.veg[e])*o.vegRecover/1e3*i)),t.wary[e]=Math.max(0,t.wary[e]-V.wary.decay*n);return p}function Tn(e,t,n,r,i){let a=Math.floor(i),o=Math.floor((i-a)*1e4);return o>0&&x(e.seed,`ecology`,`${t}|${n}`,r,`round`)<o?a+1:a}function En(e,t,n,r,i){let a=`${e}|${t}|${r}`,o=er.get(a);o===void 0&&(o=x(e,`ecology`,t,0,`season`)*n.every*8.64+x(e,`ecology`,`${t}|${r}`,0,`season`)*51.84,er.size>2e4&&er.clear(),er.set(a,o));let s=lt(i+Math.floor(o),n.every*it)/(n.lasts*it);return s>=1?0:Math.floor(2e3*Math.min(s,1-s))}var er=new Map;function tr(e,t,n){let r=_n(n),i=V.weather,a=t.weather,o=e=>x(t.seed,`weather`,`island`,r,e);a.external||(a.dryUntil<r&&o(`dry`)<i.dryChance&&(a.dryUntil=r+5+Math.floor(o(`dryDays`)*(i.dryDays-4)/1e4),bn(t,{day:r,kind:`drySpell`,what:null,strength:a.dryUntil-r})),a.rainMm=a.dryUntil<r&&o(`rain`)<i.rainChance?1+Math.floor(o(`rainMm`)*o(`rainMm2`)/1e8*i.rainMax):0,a.rainMm>i.rainMax*.6&&bn(t,{day:r,kind:`rains`,what:null,strength:a.rainMm})),t.soil=Math.min(1e3,Math.max(0,t.soil+a.rainMm*i.soak-i.evaporate)),t.fresh=Math.min(1e3,Math.max(0,t.fresh+a.rainMm*i.poolFill-i.poolDry)),t.salt=Math.max(0,t.salt-a.rainMm*i.saltFlush),t.murk=Math.max(0,Math.floor(t.murk*(1e3-i.clearing)/1e3)),a.leanUntil<r&&o(`lean`)<i.leanChance&&(a.leanUntil=r+6+Math.floor(o(`leanDays`)*(i.leanDays-5)/1e4),bn(t,{day:r,kind:`leanSea`,what:null,strength:a.leanUntil-r}));let s=a.leanUntil>=r?1e3-i.leanDepth:950+Math.floor(o(`plankton`)/100);t.plankton+=Math.trunc((s-t.plankton)/3),a.rainMm>=i.trackRain&&(t.signs=t.signs.filter(e=>e.kind!==`tracks`))}var nr=[[`plank`,4e3],[`rope`,900],[`bottle`,60],[`net`,2500],[`driftwood`,6e3],[`kelp`,1500],[`crate`,5e3],[`buoy`,1800]];function rr(e,t,n,r,i){if(t.debris.length>=V.debris.max)return;let{map:a}=e,o=e=>x(t.seed,`debris`,i,0,e),s=function(e,t){let n=ir.get(e);if(!n){let t=(t,n)=>{let r=[];return e.map.reachMm.forEach((i,a)=>{i>t&&i<=n&&e.map.cover[a]<120&&r.push(a)}),r},r=e.map.range.highMm;n={calm:t(r-900,r),storm:t(r-700,r+V.storm.surge)},ir.set(e,n)}return t?n.storm:n.calm}(e,r);if(!s.length)return;let c=s[o(`cell`)*s.length/1e4|0],[l,u]=nr[o(`kind`)%nr.length],d=vn(t,`debris`);t.debris.push({id:d,kind:l,pos:st(a,c,d),patch:a.patchOf[c],t:n,massG:u,storm:r})}var ir=new WeakMap;function ar(e,t,n,r=t.time){let i=V.storm,a=Math.min(1e3,Math.max(0,Math.round(n)))/1e3,{patches:o,range:s}=e.map,c=t.next++,l=(e,n)=>x(t.seed,`storm`,e,c,n),u=s.highMm+Math.round(i.surge*a),d=0;for(let e of Object.keys(t.ripe))t.ripe[e].forEach((n,r)=>{let o=Math.floor(n*i.fruitDrop*a/1e3);t.ripe[e][r]-=o,t.fallen[e][r]+=o,d+=o});o.forEach((e,n)=>{e.exposure===`dry`&&(t.veg[n]=Math.max(100,Math.floor(t.veg[n]*(1e3-i.vegLoss*a*(.6+l(e.id,`veg`)/12500))/1e3)))});for(let n of e.animals){if(n.sp.scope===`whole`)continue;let e=t.stock[n.sp.id],r=n.sp.medium===`sea`,s=n.sp.medium===`shore`&&n.sp.system!==`stationary`;if(n.sp.group===`insect`){for(let t=0;t<e.length;t++)e[t]=Math.floor(e[t]*(1e3-i.insectLoss*a)/1e3);continue}if(!r&&!s)continue;let c=e.slice();n.links.forEach((t,s)=>{let u=o[n.patches[s]],d=t.filter(e=>r?o[n.patches[e]].meanMm<u.meanMm:o[n.patches[e]].meanMm>u.meanMm);if(!d.length)return;let f=d[l(`${n.sp.id}|${u.id}`,`to`)%d.length],p=Math.floor(c[s]*(r?i.fishMove:i.crabMove)*a/1e3);e[s]-=p,e[f]+=p})}for(let e of t.nests)e.ok&&l(e.id,`nest`)<i.nestLoss*a*10&&(e.ok=!1,e.eggs=0,yn(t,`nestWrecked`,e.sp,e.id,e.pos,0,r));let f=Math.round(i.debris*a);for(let n=0;n<f;n++)rr(e,t,r,!0,`storm|${c}|${n}`);let p=[`eucalyptus`,`acacia`,`casuarina`,`coconutPalm`,`beachAlmond`].map(t=>e.byId.get(t));for(let n of e.wooded){let s=o[n],c=s.areaM2/1e4*i.treesPerHa*a,u=Math.floor(c)+ +(l(s.id,`trees`)<c%1*1e4);for(let i=0;i<u;i++){let a=p.filter(e=>e.slot[n]>=0&&t.stock[e.sp.id][e.slot[n]]>=1e6);if(!a.length)break;let o=a[l(`${s.id}|${i}`,`kind`)%a.length],c=s.cells[l(`${s.id}|${i}`,`cell`)%s.cells.length],u=vn(t,`tree`);t.stock[o.sp.id][o.slot[n]]-=at,t.trees.push({id:u,sp:o.sp.id,cell:c,pos:st(e.map,c,u),t:r})}}t.trees.length>60&&t.trees.splice(0,t.trees.length-60),t.waste=t.waste.filter(t=>e.map.reachMm[ve(e.map,t.pos[0],t.pos[1])]>u),t.signs=[],t.soil=1e3,t.fresh=1e3,t.murk=Math.max(t.murk,Math.round(900*a)),o.some(e=>e.habitat===`dampGround`&&e.meanMm<u)&&(t.salt=Math.min(1e3,t.salt+Math.round(700*a))),bn(t,{day:_n(r),kind:`storm`,what:null,strength:Math.round(a*1e3)}),yn(t,`storm`,null,null,null,Math.round(a*1e3),r),d>0&&yn(t,`fruitDropped`,null,null,null,Math.floor(d/1e3),r)}function or(e,t,n){let r=0;for(let e of t)r+=e;if(r<=0)return e[Math.floor(n*e.length/1e4)];let i=n/1e4*r;for(let n=0;n<e.length;n++)if((i-=t[n])<0)return e[n];return e[e.length-1]}function sr(e,t,n,r,i){let a=Math.floor(i/rt),o=ct(e,i),s=new Set;for(let c of t.whole){let l=e.byId.get(c.sp),{sp:u}=l,d=l.slot[c.patch],f=e=>x(t.seed,`roam`,c.id,a,e);if(c.was=c.out,c.leaves!==null&&i>=c.leaves){c.was||s.add(c.id),c.out=0;continue}if(c.out=+(c.leaves!==null||x(t.seed,`roam`,c.id,Math.floor(a/3),`out`)<gt(e,u,i)*10),u.tide===`exposed`&&_e(e.map.patches[c.patch],o)>800&&(c.out=0),c.shark&&(c.shark.mode!==`transit`||c.shark.target))continue;let p=l.links[d],m=u.medium===`sea`&&_e(e.map.patches[c.patch],o)<400;if(!p.length||!m&&f(`go`)>=Math.min(900,u.roam*r)*10)continue;let h=p.map(t=>u.medium===`sea`&&_e(e.map.patches[l.patches[t]],o)<600?0:n[u.id][t]);h.every(e=>e===0)||(c.from=c.patch,c.patch=l.patches[or(p,h,f(`to`))],c.movedAt=i)}s.size&&(t.whole=t.whole.filter(e=>!s.has(e.id)));for(let r of e.animals){if(r.sp.scope!==`whole`||!r.patches.length||r.sp.visitor)continue;let o=r.sp.id,s=t.birth[o]??0;if(s>=1e6){t.birth[o]=s-at;let c=t.whole.find(e=>e.sp===o&&e.n<r.sp.groupSize);if(c){c.n++;continue}let l=r.patches.map((e,t)=>t).filter(t=>e.map.patches[r.patches[t]].open),u=l.length?l:r.patches.map((e,t)=>t);cr(t,o,r.patches[or(u,u.map(e=>n[o][e]),x(t.seed,`roam`,o,a,`arrive`))],i)}else if(s<=-1e6){let e=t.whole.findIndex(e=>e.sp===o&&!e.was&&!e.out);e>=0&&(--t.whole[e].n<=0&&t.whole.splice(e,1),t.birth[o]=s+at)}}}function cr(e,t,n,r,i=null,a=1){let o=t.endsWith(`Shark`),s={id:vn(e,t),sp:t,n:a,patch:n,from:n,movedAt:r,was:0,out:0,leaves:i,shark:o?{mode:`transit`,was:`transit`,at:r,target:null}:null};return e.whole.push(s),s}function lr(e,t,n){if(ft(e,t,n)>=V.shark.needDepth)return[t[0],t[1]];let{map:r}=e,i=r.cellSize*1e3,a=ve(r,t[0],t[1]),o=a%r.w,s=Math.floor(a/r.w),c=null,l=26e3;for(let a=Math.max(0,s-7);a<=Math.min(r.h-1,s+7);a++)for(let s=Math.max(0,o-7);s<=Math.min(r.w-1,o+7);s++){let r=[s*i+i/2,a*i+i/2],o=pt(r,t);o<l&&ft(e,r,n)>=V.shark.needDepth&&(c=r,l=o)}return c}var ur=[`a pale scar across the left shoulder`,`a missing tip to its tail`,`one white toe on the right forefoot`,`a notch out of the crest of its neck`,`a yellow blaze down one side of its jaw`,`a dark ring broken at the base of the tail`],dr=(e,t,n)=>e.map.reachMm[t]>n+300;function fr(e,t,n,r){let i=Math.ceil(pt(t,n)/1500);for(let a=0;a<=i;a++)if(!dr(e,ve(e.map,t[0]+(n[0]-t[0])*a/(i||1),t[1]+(n[1]-t[1])*a/(i||1)),r))return!1;return!0}function pr(e,t,n,r,i,a){let o=fn(t.path,r).at,s=function(e,t,n,r){if(fr(e,t,n,r))return[t,n];let{map:i}=e,a=ve(i,t[0],t[1]),o=ve(i,n[0],n[1]),s=i.w*i.h;if(!dr(e,o,r))return null;let c=new Int32Array(s).fill(-1),l=[o];c[o]=o;for(let t=0;t<l.length&&c[a]<0;t++){let n=l[t],o=n%i.w;for(let t of[o>0?n-1:-1,o<i.w-1?n+1:-1,n-i.w,n+i.w])t>=0&&t<s&&c[t]<0&&(t===a||dr(e,t,r))&&(c[t]=n,l.push(t))}if(c[a]<0)return null;let u=i.cellSize*1e3,d=[t];for(let e=a;e!==o;)e=c[e],d.push(e===o?n:[e%i.w*u+u/2,Math.floor(e/i.w)*u+u/2]);let f=[t];for(let t=0;t<d.length-1;){let n=Math.min(d.length-1,t+40);for(;n>t+1&&!fr(e,d[t],d[n],r);)n--;f.push(d[n]),t=n}return f}(e,[Math.round(o[0]),Math.round(o[1])],n,a);if(!s)return!1;let c=r;return t.path=s.map((e,t)=>({t:t?c+=Math.max(1,Math.ceil(pt(s[t-1],e)/i)):r,at:e})),!0}function mr(e,t){!fn(e.path,t).moving&&e.path.length>2&&(e.path=e.path.slice(-2))}var hr=e=>Math.min(V.monitor.smellMax,V.monitor.smellBase+e*V.monitor.smellPer100g/100)*1e3,gr=(e,t)=>e.map.substrate[t]===U.Sand||e.map.patches[e.map.patchOf[t]].habitat===`dampGround`||e.map.patches[e.map.patchOf[t]].habitat===`mangrove`;function _r(e,t,n,r,i,a,o,s,c){let l=ve(e.map,o[0],o[1]),u=e.map.reachMm[l],d=ct(e,a);if(u-V.signs.swash<=d||n===`tracks`&&!gr(e,l))return;let f=u-V.signs.swash>e.map.range.highMm?null:D(e.tide,(u-V.signs.swash)*1e3,a,!0),p=e.map.patchOf[l],m=t.signs.filter(e=>e.patch===p&&e.sp===r&&e.kind===n);m.length>=V.signs.perKind&&t.signs.splice(t.signs.indexOf(m[0]),1);let h={id:vn(t,`sign`),kind:n,sp:r,source:i,t:a,pos:[Math.round(o[0]),Math.round(o[1])],to:s?[Math.round(s[0]),Math.round(s[1])]:null,cell:l,patch:p,substrate:e.map.substrate[l],washAt:f,fadeAt:a+c*rt};t.signs.push(h),t.signs.length>V.signs.max&&t.signs.splice(0,t.signs.length-V.signs.max)}var vr=(e,t)=>t>=e.fadeAt||e.washAt!==null&&t>=e.washAt;function yr(e,t,n){for(let r of Object.keys(n.held).sort()){let i=e.byId.get(r).slot[n.patch];i>=0&&(t.stock[r][i]+=n.held[r]*at)}n.held={}}var br=V.monitor.tick;function xr(e,t,n){let r=_n(n);t.debris=t.debris.filter(e=>n-e.t<V.debris.lasts*it),function(e,t,n){let r=_n(n);for(let n of e.animals){let i=n.sp.nests;if(!i||!n.patches.length)continue;let a=Math.min(V.nests.max,Math.floor(Cn(e,t,n.sp.id)/at/2)),o=t.nests.filter(e=>e.sp===n.sp.id),s=o.filter(e=>e.ok).length;for(let e of o)e.ok&&e.eggs<i.eggs&&x(t.seed,`nest`,e.id,r,`lay`)<V.nests.lay&&e.eggs++;if(s>=a||x(t.seed,`nest`,n.sp.id,r,`build`)>=V.nests.build)continue;let c=o.find(e=>!e.ok);if(c){c.ok=!0;continue}let l=n.patches.filter(t=>e.map.patches[t].exposure===`dry`),u=l.length?l:e.map.patches.filter(e=>n.sp.id===`osprey`?e.habitat===`rockOutcrop`:e.habitat===`sandyBeach`).map(e=>e.index);if(!u.length)continue;let d=e.map.patches[u[x(t.seed,`nest`,n.sp.id,r,`patch`)%u.length]],f=vn(t,`nest`);t.nests.push({id:f,sp:n.sp.id,patch:d.index,pos:st(e.map,d.cells[x(t.seed,`nest`,n.sp.id,r,`cell`)%d.cells.length],f),eggs:0,ok:!0})}}(e,t,n),function(e,t,n){for(let r of e.animals){let i=r.sp.visitor;if(!i||!r.patches.length||t.whole.some(e=>e.sp===r.sp.id)||x(t.seed,`visitor`,r.sp.id,_n(n),`come`)>=i[0]*10)continue;let a=r.patches.filter(t=>e.map.patches[t].open&&e.map.patches[t].exposure===`submerged`);if(!a.length)continue;let o=cr(t,r.sp.id,a[x(t.seed,`visitor`,r.sp.id,_n(n),`where`)%a.length],n,n+Math.floor(i[1]*rt*(.4+x(t.seed,`visitor`,r.sp.id,_n(n),`stay`)/8e3)));yn(t,`visitorCame`,r.sp.id,o.id,null,0,n)}}(e,t,n),x(t.seed,`debris`,`tide`,r,`land`)<V.debris.tideChance&&rr(e,t,n,!1,`tide|${r}`);for(let i of e.plants){let a=i.sp.plant.fruit;if(!a||!i.patches.length)continue;let o=e.map.patches[i.patches[0]].id;En(t.seed,i.sp.id,a,o,n)>0&&En(t.seed,i.sp.id,a,o,n-86400)===0&&bn(t,{day:r,kind:`fruiting`,what:i.sp.id,strength:a.lasts})}}function Sr(e,t,n){if(t.time=n,n%3600==0){(function(e,t,n){t.signs=t.signs.filter(e=>!vr(e,n));let r=n-rt,i=Math.floor(r/rt),a=(n,a,o,s,c)=>{for(let l of Object.keys(s)){let[u,d]=s[l],f=e=>x(t.seed,`sign`,`${n}|${l}`,i,e);if(f(`leave`)>=u*10)continue;let p=r+Math.floor(f(`when`)*(rt-V.signs.trackLen-1)/1e4),m=c(p);if(!m)continue;let h=l===`tracks`?c(p+V.signs.trackLen):null;_r(e,t,l,a,o,p,m.mm,h?h.mm:null,d)}};for(let o of e.animals)if(o.sp.signs&&o.sp.scope!==`whole`)for(let s=0;s<o.patches.length;s++){let c=t.out[o.sp.id][s],l=Math.max(Math.floor(c/100),c%100);if(!l)continue;let u=e.map.patches[o.patches[s]].id,d=x(t.seed,`sign`,`${o.sp.id}|${u}`,i,`who`)%l,f=cn(e,t,o,s,d,r+1800,r)??cn(e,t,o,s,d,n-1,r);f&&a(`${o.sp.id}|${u}`,o.sp.id,Ct(e,o,s,f.ref.unit),o.sp.signs,n=>cn(e,t,o,s,d,n,r))}for(let n of t.whole){let{sp:i}=e.byId.get(n.sp);i.signs&&(n.out||n.was)&&a(n.id,n.sp,n.id,i.signs,i=>dn(e,t,n,i,r))}let o=t.monitor;if(o.alive&&o.path.length>1&&o.path[o.path.length-1].t>r){let a=Math.max(r,o.path[0].t),s=Math.min(n,o.path[o.path.length-1].t);if(s-a>30)for(let n=0;n<2;n++){let r=a+Math.floor((s-a-20)*x(t.seed,`sign`,o.id,i,`when${n}`)/1e4);_r(e,t,`tracks`,`monitorLizard`,o.id,r,fn(o.path,r).at,fn(o.path,r+20).at,60)}}})(e,t,n),n%86400==0&&(tr(e,t,n),xr(e,t,n));let r=wn(e,t,1,n);(function(e,t,n){if(!t.waste.length)return;let r=Math.floor(n/rt);for(let i of t.waste){if(i.gone!==null||i.left>=n)continue;let a=i.g*V.waste.rot/24e3;for(let[r,o]of[[`rodent`,5],[`landHermitCrab`,.5],[`ghostCrab`,.5],[`fly`,.004]]){let s=e.byId.get(r),c=s.slot[i.patch];if(c<0)continue;let l=Sn(e,t,r,i.patch)*gt(e,s.sp,n-1)/1e3;l<1||t.out[r][c]%100==0||(r!==`fly`&&(a+=l*o/Math.max(1,t.waste.filter(e=>e.patch===i.patch&&e.gone===null).length)),!i.found.includes(r)&&n-i.left>=3600&&(i.found.push(r),yn(t,`wasteFound`,r,i.id,i.pos,i.g,n)))}i.g=Math.max(0,i.g-Tn(t,`waste`,i.id,r,a)),i.g<V.waste.gone&&(i.g=0,i.gone=n,yn(t,`wasteGone`,null,i.id,i.pos,0,n))}t.waste=t.waste.filter(e=>e.gone===null||n-e.gone<7200)})(e,t,n),function(e,t,n){let r=ct(e,n),i=Math.floor(n/rt);for(let n of t.pools){let a=r<e.map.reachMm[n.cell];if(a!==n.open){if(n.open=a,!a)yr(e,t,n);else for(let r of[`baitfish`,`prawn`,`mullet`]){let a=e.byId.get(r).slot[n.patch],o=e=>x(t.seed,`pool`,`${n.id}|${r}`,i,e);if(a<0||o(`trap`)>=V.pools.trapChance)continue;let s=Math.min(V.pools.trapMax,Math.floor(t.stock[r][a]/at*V.pools.trapShare/1e3),1+o(`count`)%V.pools.trapMax);s<=0||(t.stock[r][a]-=s*at,n.held[r]=s)}}}}(e,t,n),sr(e,t,r,1,n),tn(e,t,n)}if(t.survivor)for(let n of e.map.patches){let r=e.box[n.index],i=t.survivor.pos;if(i[0]<r[0]||i[1]<r[1]||i[0]>=r[2]||i[1]>=r[3])continue;let a=Math.floor(i[1]/(e.map.cellSize*1e3))*e.map.w+Math.floor(i[0]/(e.map.cellSize*1e3));(e.map.patchOf[a]===n.index||e.map.canopyOf[a]===n.index)&&(t.wary[n.index]=Math.max(t.wary[n.index],Math.min(V.wary.presenceMax,t.wary[n.index]+V.wary.presence)))}(function(e,t,n){let r=V.shark,i=t.survivor,a=ct(e,n),o=Math.floor(n/600);for(let s of t.whole){let c=s.shark;if(!c)continue;let l=(e,t)=>{s.shark={mode:e,was:c.mode,at:n,target:t}},u=x(t.seed,`shark`,s.id,o,`mood`),d=i&&(i.inWater||i.scent>300)?lr(e,i.pos,a):null;if(c.mode===`transit`){if(c.target){l(`transit`,null);continue}if(!d||!s.out||!s.was)continue;let a=dn(e,t,s,n),{sp:o}=e.byId.get(s.sp);if(!a||pt(a.mm,d)>r.notice*1e3)continue;u<r.inspect*(400+i.scent)/1e3*o.threat/2&&(l(`inspect`,d),yn(t,`sharkInspecting`,s.sp,s.id,d,0,n))}else!d||pt(d,c.target)>15e3||!s.out||u<r.leave?l(`transit`,c.target):c.mode===`inspect`&&u<r.leave+r.close*(400+i.scent)/1e3?(l(`close`,c.target),yn(t,`sharkClose`,s.sp,s.id,c.target,0,n)):c.was!==c.mode&&l(c.mode,c.target)}})(e,t,n),function(e,t,n){let r=t.monitor,i=V.monitor;if(!r.alive)return;let a=Math.floor(n/i.tick),o=e=>x(t.seed,`monitor`,r.id,a,e),s=ct(e,n),c=lt(n,it),l=c>=e.sun.rise+2400&&c<e.sun.set-2400,u=fn(r.path,n),d=[Math.round(u.at[0]),Math.round(u.at[1])];if(n%86400==0){r.fear=Math.max(0,r.fear-i.calmPerDay);for(let e of r.memory)e.value-=i.forget;r.memory=r.memory.filter(e=>e.value>0)}l&&(r.hunger=Math.min(1e3,r.hunger+i.hungerPerTick));let f=t.survivor?.pos??null,p=f?pt(f,d):1/0,m=(i.flight+i.flightFear*r.fear/1e3)*1e3*(1300-r.bold)/1e3;if(f&&p<m&&l&&r.activity!==`flee`){let a=p||1,o=[d[0]+(d[0]-f[0])/a*4e4,d[1]+(d[1]-f[1])/a*4e4].map(Math.round);if(o[0]>0&&o[1]>0&&o[0]<e.map.w*e.map.cellSize*1e3&&o[1]<e.map.h*e.map.cellSize*1e3&&pr(e,r,o,n,i.dash,s)||pr(e,r,r.den,n,i.dash,s)){r.activity=`flee`,r.goal=null,r.until=r.path[r.path.length-1].t+1200,r.fear=Math.min(1e3,r.fear+i.fright),yn(t,`monitorBolted`,`monitorLizard`,r.id,d,0,n);return}}if(n<r.path[r.path.length-1].t||n<r.until)return;let h=r.goal;if(r.goal=null,h){let a=t.waste.filter(e=>e.gone===null&&pt(e.pos,d)<6e3).sort((e,t)=>t.g-e.g||(e.id<t.id?-1:1))[0],s=r.memory.find(e=>pt(e.pos,d)<15e3);if(a&&r.hunger>=i.hungry){let e=Math.min(a.g,Math.max(40,Math.ceil(r.hunger*i.mealG/1e3)));a.g-=e,a.g<V.waste.gone&&(a.g=0,a.gone=n),a.found.includes(`monitorLizard`)||a.found.push(`monitorLizard`),r.hunger=Math.max(0,r.hunger-Math.floor(e*1e3/i.mealG)),r.fear=Math.max(0,r.fear-i.settle);let o=s??{pos:[a.pos[0],a.pos[1]],value:0,meals:0,lastVisit:n,lastMeal:null};o.value=Math.min(1e3,o.value+i.learn),o.meals++,o.lastVisit=n,o.lastMeal=n,s||(r.memory.push(o),r.memory.length>i.memories&&r.memory.sort((e,t)=>t.value-e.value||e.lastVisit-t.lastVisit).pop()),r.activity=`feed`,r.until=n+1200,yn(t,`monitorFed`,`monitorLizard`,a.id,[a.pos[0],a.pos[1]],e,n),o.meals===i.regular&&yn(t,`monitorHabit`,`monitorLizard`,r.id,o.pos,o.meals,n);return}h.startsWith(`memory`)&&s&&(s.lastVisit=n,s.value=Math.floor(s.value*(1e3-i.disappoint)/1e3),yn(t,`monitorChecked`,`monitorLizard`,r.id,s.pos,0,n));let c=t.nests.find(e=>h===e.id&&e.ok&&e.eggs>0);if(c){let e=Math.min(2,c.eggs);c.eggs-=e,r.hunger=Math.max(0,r.hunger-200*e),r.activity=`feed`,r.until=n+1200,yn(t,`nestRaided`,c.sp,r.id,c.pos,e,n);return}let l=e.map.patchOf[ve(e.map,d[0],d[1])];for(let a of[`rodent`,`skink`,`ghostCrab`]){let s=e.byId.get(a).slot[l];if(!(s<0||t.stock[a][s]<3e6||o(a)>=i.hunt)){t.stock[a][s]-=at,r.hunger=Math.max(0,r.hunger-250),r.activity=`feed`,r.until=n+600;return}}}if(!l){if(pt(d,r.den)>1500&&pr(e,r,r.den,n,i.speed,s)){r.activity=`roam`;return}r.activity=`sleep`,mr(r,n);return}let g=[],_=e=>f&&pt(f,e)<m?r.fear*.8:0;for(let e of t.waste){if(e.gone!==null||r.hunger<i.hungry)continue;let t=pt(e.pos,d),n=hr(e.g);t<n&&g.push({score:r.hunger+r.curious*.5+200*(1-t/n)-_(e.pos),goal:`waste:${e.id}`,pos:e.pos,kind:`investigate`})}for(let e of r.memory)n-e.lastVisit>i.revisit*3600&&g.push({score:e.value*i.recall/1e3*(300+r.hunger)/1e3+r.curious*.2-_(e.pos),goal:`memory`,pos:e.pos,kind:`investigate`});for(let n of t.nests)n.ok&&n.eggs>0&&e.byId.get(n.sp).sp.nests.kind===`mound`&&pt(n.pos,r.den)<i.territory*1e3&&g.push({score:r.hunger*.6,goal:n.id,pos:n.pos,kind:`investigate`});g.push({score:250+r.hunger*.3+o(`roam`)/60,goal:`roam`,pos:d,kind:`roam`}),g.push({score:(c<e.sun.rise+10800?520:200)+o(`bask`)/50-r.hunger*.2,goal:`bask`,pos:d,kind:`bask`}),g.sort((e,t)=>t.score-e.score||(e.goal<t.goal?-1:1));for(let t of g){if(t.goal===`bask`){r.activity=`bask`,r.until=n+1800,mr(r,n);return}if(t.goal!==`roam`){if(!pr(e,r,t.pos,n,i.speed,s))continue;r.activity=t.kind,r.goal=t.goal,r.until=n;return}for(let t=0;t<4;t++){let a=i.territory*1e3,c=[Math.round(r.den[0]+(o(`x${t}`)-5e3)*a/5e3),Math.round(r.den[1]+(o(`y${t}`)-5e3)*a/5e3)],l=e.map.cellSize*1e3;if(!(c[0]<0||c[1]<0||c[0]>=e.map.w*l||c[1]>=e.map.h*l||pt(c,r.den)>a)&&pr(e,r,c,n,i.speed,s)){r.activity=`roam`,r.goal=`roam`,r.until=n;return}}}r.activity=`bask`,r.until=n+1800,mr(r,n)}(e,t,n)}function Cr(e,t,n){if(t.map!==e.map.hash)throw Error(`This ecology belongs to a different map.`);if(!Number.isSafeInteger(n))throw Error(`Time is in whole seconds.`);for(let r=(Math.floor(t.time/br)+1)*br;r<=n;r+=br)Sr(e,t,r);t.time=Math.max(t.time,n)}var wr=(e,t)=>Math.min(V.view.siteCap,Math.ceil(e.base[t]/at));function Tr(e,t,n){let r=[];for(let i of e.animals){let a=i.slot[n];if(!(!i.sp.site||a<0||i.sp.scope===`whole`))for(let n=0;n<wr(i,a);n++)r.push({id:`${i.sp.site}:${Ct(e,i,a,n)}`,r:i,k:a,unit:n,pos:rn(e,t.seed,i,a,n),kind:i.sp.site})}return r}function Er(e,t,n){let r=function(e,t,n){let[r,i,a,o]=n.split(`:`),s=e.byId.get(i),c=e.map.patches.find(e=>e.id===a),l=Number(o);if(!s||!c||s.sp.site!==r||!Number.isInteger(l)||l<0)return null;let u=s.slot[c.index];return u<0||l>=wr(s,u)?null:{id:n,r:s,k:u,unit:l,pos:rn(e,t.seed,s,u,l),kind:s.sp.site}}(e,t,n);if(!r)return{exists:!1,covered:!1,look:`quiet`,text:`There is nothing here.`};let i=dt(e,r.pos,ct(e,t.time));if(i&&r.kind===`burrow`)return{exists:!0,covered:i,look:`quiet`,text:`The sea is over it.`};let a=function(e,t,n,r){let i=r;for(let[a,o]of e.taken[t.sp.id]??[])if(a===n){if(o===r)return-1;o<r&&i--}return i<Tt(e,t,n)?i:-1}(t,r.r,r.k,r.unit),o=t.out[r.r.sp.id][r.k],s=a>=0&&a<Math.max(Math.floor(o/100),o%100);return{exists:!0,covered:i,look:s?`fresh`:`quiet`,text:r.kind===`burrow`?s?`Fresh sand is thrown out around the hole.`:`The edges of the hole are smooth.`:s?`Something has been in and out of here.`:`A dark crack. Nothing moves.`}}function ei(e,t,n){let r=[];for(let i of e.plants){let a=i.slot[n],o=i.sp.id;if(a<0||!t.ripe[o])continue;let s=Math.round(t.ripe[o][a]*1e3/e.fruitBase[o][a]);if(!(s<100))for(let n=0;n<Math.min(12,wt(t,i,a));n++)r.push({id:St(Ct(e,i,a,n)),plant:o,pos:rn(e,t.seed,i,a,n),ripePm:s})}return r}function ti(e,t,n=!1,r=0){e.survivor=t?{pos:mt(t),inWater:n,scent:Math.min(1e3,Math.max(0,Math.round(r))),since:e.time}:null}var ni=e=>e<=1?`one`:e<=6?`a few`:e<=20?`a dozen or so`:`many`,ri=e=>({x:e[0]/1e3,y:e[1]/1e3});function ii(e,t,n,r){let{map:i}=e,a=Math.min(24,Math.ceil(pt(t,n)/(i.cellSize*1e3))),o=i.elevMm[ve(i,t[0],t[1])]+1600,s=i.elevMm[ve(i,n[0],n[1])]+300+Math.max(0,r*1e3),c=0;for(let e=1;e<=a;e++){let r=e/a,l=ve(i,t[0]+(n[0]-t[0])*r,t[1]+(n[1]-t[1])*r);if(e<a&&i.elevMm[l]>o+(s-o)*r)return{clear:!1,cover:255};c+=i.cover[l]}return{clear:!0,cover:a?c/a:0}}var ai={tracks:`Tracks`,droppings:`Droppings`,remains:`The remains of a meal`,gnawed:`Something has been gnawing here`,scrape:`The leaves are raked back to bare earth`,slough:`A shed snake skin`},oi={monitorLizard:`Clawed prints either side of a dragged tail`,ghostCrab:`Rows of tiny pricks in the sand`,rodent:`Small quick paw prints`,landHermitCrab:`A dragged line with dots beside it`,reefHeron:`Long three-toed prints`,scrubfowl:`Big bird prints`};function si(e,t,n,r=t.time){let i=V.view,a=mt(n),o=ht(e,r),s=ct(e,r),c=(i.nightSight+(1e3-i.nightSight)*o/1e3)/1e3,l=Math.max(200,i.waterClear*(1e3-t.murk)/1e3*c),u=(e,t)=>pt(e,a)<=t*1e3*Math.max(.3,c),d=[];for(let n of pn(e,t,{at:a,radius:i.maxSight*1e3,survivor:a},r)){let{sp:t}=e.byId.get(n.species),r=pt(n.mm,a),o=n.height<0?-n.height*1e3:t.medium===`shore`?ft(e,n.mm,s):0,u=Math.min(i.maxSight*1e3,Math.max(i.minSight*1e3,t.size*Math.max(1,Math.sqrt(n.count)/2)*i.perSize))*c;if(t.id===`cockle`&&(u=3e3),o>0&&(u*=Math.max(0,1-o/l)),r>u)continue;let f=ii(e,a,n.mm,n.height);if(!f.clear||(u*=1-i.coverLoss*(n.height>5?f.cover/2:f.cover)/255e3,r>u))continue;let p=r<=u*i.identify/1e3;d.push({id:n.id,model:n.species,species:p?n.species:null,label:p?t.name:t.vague,amount:ni(n.count),pos:n.pos,height:n.height,heading:n.heading,speed:n.speed,activity:n.activity,count:n.count,spread:n.spread,atCover:n.atCover})}let f=[],p=[];e.map.patches.forEach((n,r)=>{let o=e.box[r],c=i.treeRange*1e3;if(!(a[0]<o[0]-c||a[0]>o[2]+c||a[1]<o[1]-c||a[1]>o[3]+c)){for(let n of Tr(e,t,r)){if(!u(n.pos,i.siteRange)||dt(e,n.pos,s)&&ft(e,n.pos,s)>(n.kind===`burrow`?0:500))continue;let r=Er(e,t,n.id);f.push({id:n.id,kind:n.kind,pos:ri(n.pos),look:r.look,text:r.text})}if(n.layer===`ground`)for(let n of ei(e,t,r))u(n.pos,i.treeRange)&&ii(e,a,n.pos,8).clear&&p.push({id:n.id,plant:n.plant,name:e.byId.get(n.plant).sp.plant.fruit.name,pos:ri(n.pos),laden:n.ripePm>700?`heavy`:`some`})}});let m=[];for(let r of e.animals){let s=r.sp.sound;if(!s||(s.when===`day`?o<500:s.when===`night`?o>500:o===0||o===1e3))continue;let c=0,l=null;if(r.patches.forEach((n,o)=>{let s=r.sp.scope===`whole`?t.whole.filter(e=>e.sp===r.sp.id&&e.patch===n&&e.out).length:t.out[r.sp.id][o]%100;if(!s)return;let u=e.map.patches[n].centre,d=pt(a,[u.x*1e3,u.y*1e3])/1e3,f=Math.min(1,s/6)*i.hearing-d;f>c&&(c=f,l=u)}),l){let e=l.x-n.x,t=l.y-n.y,i=Math.max(Math.abs(e),Math.abs(t),1);m.push({species:r.sp.id,text:s.text,toward:{x:Math.round(e/i),y:Math.round(t/i)}})}}return{animals:d,sites:f,fruit:p,sounds:m,signs:t.signs.filter(e=>!vr(e,r)&&e.t<=r&&u(e.pos,i.signRange)).map(e=>{let t=r-e.t;return{id:St(e.id),kind:e.kind,pos:ri(e.pos),heading:e.to?{x:(e.to[0]-e.pos[0])/1e3,y:(e.to[1]-e.pos[1])/1e3}:null,age:t<3600?`fresh`:t<43200?`hours old`:`old`,text:e.kind===`tracks`?oi[e.sp]??ai.tracks:ai[e.kind]}}),nests:t.nests.filter(e=>u(e.pos,15)).map(t=>({id:t.id,pos:ri(t.pos),kind:e.byId.get(t.sp).sp.nests.kind,wrecked:!t.ok,eggs:pt(t.pos,a)<2500?t.eggs:null})),pools:t.pools.filter(t=>t.open&&s<e.map.reachMm[t.cell]&&u(t.pos,12)).map(t=>({id:t.id,pos:ri(t.pos),holds:pt(t.pos,a)<5e3?Object.keys(t.held).sort().map(n=>({label:e.byId.get(n).sp.name,amount:ni(t.held[n])})):[]})),debris:t.debris.filter(t=>u(t.pos,40)&&ft(e,t.pos,s)<300).map(e=>({id:e.id,kind:e.kind,pos:ri(e.pos)})),fallenTrees:t.trees.filter(e=>u(e.pos,40)).map(e=>({id:e.id,pos:ri(e.pos)})),food:t.waste.filter(e=>e.gone===null&&u(e.pos,20)).map(e=>({id:e.id,pos:ri(e.pos),flies:e.found.includes(`fly`)&&o>300}))}}var ci=class extends Error{constructor(e){super(`The island's wildlife cannot be restored: ${e}.`),this.name=`BadEcology`}},li=(e,t,n=0)=>Array.isArray(e)&&e.length===t&&e.every(e=>Number.isSafeInteger(e)&&e>=n);function ui(e,t){if(typeof t!=`object`||!t)throw new ci(`there is nothing there`);if(t.version!==`eco-0.1`)throw new ci(`it was made by rules ${String(t.version)}, this build has ${pe}`);if(t.map!==e.map.hash)throw new ci(`it belongs to a different map`);if(![t.seed,t.time,t.arrived,t.next,t.soil,t.fresh,t.salt,t.plankton,t.murk].every(Number.isSafeInteger))throw new ci(`a number is damaged`);let n=e.map.patches.length;if(!li(t.wary,n)||!li(t.veg,n))throw new ci(`the patches are damaged`);for(let n of e.ranges)if(n.sp.scope!==`whole`&&(!li(t.stock?.[n.sp.id],n.patches.length)||n.sp.system!==`plant`&&!li(t.out?.[n.sp.id],n.patches.length)||e.fruitBase[n.sp.id]&&(!li(t.ripe?.[n.sp.id],n.patches.length)||!li(t.fallen?.[n.sp.id],n.patches.length))))throw new ci(`${n.sp.id} is damaged`);for(let e of[t.whole,t.waste,t.signs,t.pools,t.nests,t.debris,t.trees,t.events,t.history,t.monitor?.path,t.monitor?.memory])if(!Array.isArray(e))throw new ci(`a list is missing`);if(!t.whole.every(t=>e.byId.get(t.sp)?.slot[t.patch]!==void 0&&e.byId.get(t.sp).slot[t.patch]>=0))throw new ci(`an animal is nowhere`);if(t.monitor.path.length<1)throw new ci(`the monitor is nowhere`);return t}var di=e=>{let t=Math.max(1,Math.round(e/60));return t===1?`1 minute`:`${t} minutes`},fi=e=>{let t=Math.max(0,Math.floor(e[0]/60)),n=Math.max(1,Math.ceil(e[1]/60));return t===n?`${n} min`:`${t} to ${n} min`},pi=e=>[Math.round(e*o.knowledge.etaLow),Math.round(e*o.knowledge.etaHigh)],mi=e=>e.entities.filter(t=>t.id===e.survivor.carrying),hi=e=>e.reduce((e,t)=>e+t.massKg,0),gi=e=>{let t=e.grid,n=e.survivor.pos,r=o.task.measureRange;for(let i=Math.max(0,Math.floor((n.y-r)/t.cellSize));i<=Math.min(t.h-1,Math.floor((n.y+r)/t.cellSize));i++)for(let a=Math.max(0,Math.floor((n.x-r)/t.cellSize));a<=Math.min(t.w-1,Math.floor((n.x+r)/t.cellSize));a++)if(e.sea.wet[i*t.w+a]>=be.Swash&&k(n,{x:(a+.5)*t.cellSize,y:(i+.5)*t.cellSize})<=r)return!0;return!1};function _i(e,t,n){let r=0,i=null;for(let a=1;a<t.length;a++){let o=k(t[a-1],t[a]),s=e.g.elevation[j(e.g,A(t[a-1],t[a],.5))];if(i===null&&r+o>n+.01)i=s;else if(i!==null&&s>i+.15)return r;r+=o}return r}function vi(e,t,n,r,i,a){let o=L(t.g,n.polyline),s=te(t,o,r),c=[...a],l=`open`;for(let e of i){if(e.shut){l=`closed`,c.push({kind:`tide`,at:Math.round(e.at),severity:`danger`,text:`${e.name}: fast water, too deep to stand in safely.`});continue}if(!e.closesIn)continue;let n=pi(z(t,o,r,e.at)),i=pi(z(t,o,r,_i(t,o,e.at))),a=n[0]>e.closesIn[1]?`danger`:i[1]>e.closesIn[0]?`watch`:`info`;l===`open`&&(l=`closing`);let s=a===`danger`?`The water will probably beat you to it.`:a===`watch`?`It could go either way.`:`You should be over in time.`;c.push({kind:`tide`,at:Math.round(e.at),severity:a,text:`${e.name} is ${fi(n)} away and may shut in ${fi(e.closesIn)}. ${s}`})}return c.sort((e,t)=>e.at-t.at),{id:n.id,name:n.name,polyline:n.polyline,length:Math.round(s.length),eta:pi(s.seconds),loaded:r>0,hazards:c,status:l,note:n.note}}var yi={moveTo:`Walk here`,pickUp:`Pick up`,drop:`Drop`,wait:`Wait`,rest:`Rest`,inspect:`Look closely`,measureTide:`Time the tide`,cancel:`Stop`};function bi(e,t){let n=e.survivor,r=mi(e),i=hi(r),a=I(e),s={ok:!0,reason:null,kind:t.type,label:yi[t.type]??t.type,path:null,travel:0,work:0,danger:null,commits:!1,risks:[],cargoAfter:r,hazards:[]},c=e=>({...s,ok:!1,reason:e});if(e.terminal||!n.alive)return c(`It is over.`);let l=n.gait===`swim`;if(l&&t.type!==`drop`)return c(`The water has you. You can only swim.`);if(t.type!==`cancel`&&t.queue&&e.tasks.filter(e=>e.state===`active`||e.state===`queued`).length>=o.task.queueMax)return c(`You can plan ${o.task.queueMax} things at most.`);let u=(e,n)=>{if(!e)return s.ok=!1,s.reason=n,!1;let r=L(a.g,e),c=te(a,r,i);if(s.path=e,s.travel=c.seconds,s.danger=c.danger,c.danger){let e=c.danger.at<=o.knowledge.commitRange;s.commits=e&&!xi(t),s.risks.push(e?`Fast water over your knees. If you lose your footing here you could drown.`:`The sea may cut this way off. You would stop at the edge.`)}return!0},d=t=>{if(!N(a.g,t))return s.ok=!1,s.reason=`That is off the edge of what you know.`,!1;let r=j(a.g,t);return e.grid.known[r]===0?(s.ok=!1,s.reason=`You have not seen that ground yet.`,!1):e.sea.depth[r]>=o.water.closeDepth?(s.ok=!1,s.reason=`The water there is too deep to stand in.`,!1):k(n.pos,t)<.3?(s.path=null,!0):u(ce(a,n.pos,t,i),`You can see no safe way there on foot.`)},f=t=>{let n=e.routes.find(e=>e.id===t);if(!n)return s.ok=!1,s.reason=`You do not know that way.`,!1;if(s.label=n.name,s.hazards=n.hazards,n.length<1)return s.ok=!1,s.reason=`You are already there.`,!1;if(!u(n.polyline,`You do not know that way.`))return!1;for(let e of n.hazards)e.severity!==`info`&&!(s.commits&&e.kind===`tide`)&&s.risks.push(e.text);return!0},p=e=>{let t=k(n.pos,e.pos);return t<=o.task.reach||d(t>1.2?A(e.pos,n.pos,Math.min(1,.8/t)):e.pos)};switch(t.type){case`followRoute`:f(t.routeId);break;case`moveTo`:{if(t.via===void 0){if(d(t.pos),s.ok&&!s.path)return c(`You are already there.`);break}if(!f(t.via))break;let e=s.path,n=e[e.length-1];if(k(n,t.pos)>2){let r=ce(a,n,t.pos,i);if(!r)return c(`You can see no safe way there on foot.`);s.risks=[],u([...e,...r.slice(1)],``)}break}case`pickUp`:{let n=e.entities.find(e=>e.id===t.entityId);if(!n)return c(`There is nothing there to pick up.`);if(s.label=`Pick up ${n.name.toLowerCase()}`,n.state===`carried`)return c(`You already have it.`);if(r.length)return c(`Your hands are full.`);if(n.kind!==`drum`&&n.kind!==`pole`)return c(n.kind===`tarp`?`It is holding your camp together.`:`You could not carry that.`);if(n.state===`lost`)return c(`It has gone out of sight.`);if(!p(n))break;s.work=o.task.lift,s.cargoAfter=[n],s.risks.push(`Walking takes longer with it.`);break}case`drop`:{if(!r.length)return c(`You are not carrying anything.`);s.label=`${l?`Let go of`:`Drop`} ${r[0].name.toLowerCase()}`,s.work=l||e.survivor.waterDepth>o.water.ankleDepth?o.task.letGo:o.task.place,s.cargoAfter=[];let t=j(a.g,n.pos);r[0].traits.includes(`buoyant`)&&(e.sea.depth[t]>0?s.risks.push(`It will float off.`):e.sea.trend>0&&e.grid.elevation[t]<e.sea.level+1&&s.risks.push(`The tide may reach it here and carry it away.`));break}case`wait`:case`rest`:{if(!(t.seconds>0)||!Number.isFinite(t.seconds))return c(`For how long?`);let r=t.type===`wait`?t.at:void 0;if(r&&!d(r))break;s.work=Math.min(o.task.maxWait,Math.max(1,Math.round(t.seconds)));let i=r&&e.places.find(e=>k(e.pos,r)<6);s.label=`${yi[t.type]}${i?` at the ${i.name.toLowerCase()}`:``} for ${di(s.work)}`;let l=e.grid.elevation[j(a.g,r??n.pos)];e.sea.trend>0&&l<e.sea.level+.8&&s.risks.push(`The tide is rising toward this spot.`);break}case`inspect`:{let r=t.target,i=r.entityId?e.entities.find(e=>e.id===r.entityId):void 0;if(s.label=i?`Look closely at ${i.name.toLowerCase()}`:`Look closely`,i){if(i.state!==`carried`&&!p(i))break}else if(r.kind===`cell`&&k(n.pos,r.pos)>o.task.reach&&!d(r.pos))break;s.work=o.task.inspect;break}case`measureTide`:if(e.tide.measured)return c(`You already know when it will shut.`);if(!gi(e))return c(`You need to be nearer the water to mark it.`);s.work=o.task.measure;break;case`cancel`:if(!e.tasks.some(e=>(e.state===`active`||e.state===`queued`)&&(t.taskId===void 0||e.id===t.taskId)))return c(`There is nothing to stop.`)}return s}var xi=e=>e.type!==`cancel`&&e.queue===!0;function Si(e,t,n,r,i=null){let a=bi(e,r),o=a.ok?a.risks[0]??(a.travel>0?`About ${di(a.travel+a.work)}`:null):null;return{id:t,label:n,command:r,enabled:a.ok,reason:a.reason,hint:i??o,danger:a.ok&&a.commits}}var Ci=(e,t)=>{let n=Si(e,`route:${t.id}`,t.name,{type:`followRoute`,routeId:t.id},t.hazards.find(e=>e.severity!==`info`)?.text??fi(t.eta));return n.danger?{...n,label:`Risk the ${t.name.toLowerCase()}`,hint:`Fast water over your knees. You could drown here.`}:n},wi=e=>{let t=Math.floor(e/60)%1440;return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`};function Ti(e,t,n,r={}){let i=`e${++e.counters.event}`,a={id:i,t:e.time,kind:t,entity:r.entity??e.survivor.id,pos:p(e.survivor,e.time),before:r.before??null,after:r.after??null,causes:[...new Set((r.causes??[]).filter(e=>!!e))],text:n,observable:r.observable??n};return r.factor&&(a.factor=r.factor),e.causes.push(a),e.refs[r.ref??t]=i,r.log!==!1&&e.log.push({id:`l${e.log.length+1}`,t:e.time,text:n,eventId:i}),i}function Ei(e,t){let n=new Map(e.causes.map(e=>[e.id,e])),r=[],i=new Set([t]),a=n.get(t)?.causes??[];for(;a.length;){let e=[];for(let t of a){let a=n.get(t);a&&!i.has(t)&&(i.add(t),r.push(a),e.push(...a.causes))}a=e}return r}var ea=new Set([`load`,`dropped`,`pickedUp`,`zoneClosed:channel`,`zoneOpened:channel`,`enteredWater`,`lostFooting`,`regained`,`afloat`,`lost`,`measured`]),ta=(e,t=0)=>e*3600+t*60,na=(e,t)=>({x:e,y:t}),ra={w:96,h:96,cellSize:4,startTime:ta(17,20),tide:{period:89400,turns:[{t:ta(15),um:-1e6},{t:ta(19),um:14e5},{t:ta(25,12),um:-8e5},{t:ta(31,30),um:12e5}]},ankle:.471,drumKg:20,coast:[na(-30,340),na(18,282),na(40,236),na(58,196),na(92,150),na(140,122),na(196,110),na(250,119),na(296,146),na(328,184),na(346,228),na(368,268),na(414,330)],shortcut:[2,10],high:[na(40,236),na(52,262),na(78,284),na(92,256),na(122,266),na(150,236),na(182,260),na(214,238),na(246,264),na(280,244),na(312,262),na(346,228)],highCover:172,highPeak:24,highRise:170,highFall:130,endBeach:2.6,campBeach:2.4,midBeach:.75,beachWidth:11,channel:{at:342,half:7,closes:ta(17,32),flowMmS:900,reach:70},dip:{at:128,half:6,closes:ta(17,44),flowMmS:300,reach:50},shelf:{before:26,inland:11,radius:8,height:2.1},hollow:{at:na(74,344),radius:12,height:-.3},wind:{dir:-.35,speed:5,shelter:.1},swell:{dir:Math.PI/2-.2,height:.45},sun:{rise:ta(6,20),set:ta(18,40),noonHeight:1.2}};function ia(e,t){let n=[e[0]];for(let r=0;r<e.length-1;r++){let i=e[Math.max(0,r-1)],a=e[r],o=e[r+1],s=e[Math.min(e.length-1,r+2)];for(let e=1;e<=t;e++){let r=e/t,c=r*r,l=c*r,u=(e,t,n,i)=>.5*(2*t+(n-e)*r+(2*e-5*t+4*n-i)*c+(3*t-e-3*n+i)*l);n.push(na(u(i.x,a.x,o.x,s.x),u(i.y,a.y,o.y,s.y)))}}return n}var aa=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},oa=(e,t,n)=>e+(t-e)*n;function sa(e,t,n){let r=Math.floor(t),i=Math.floor(n),a=aa(t-r),o=aa(n-i),s=(t,n)=>b(`${e}|terrain|${t}|${n}`)%1e3/1e3;return oa(oa(s(r,i),s(r+1,i),a),oa(s(r,i+1),s(r+1,i+1),a),o)}function ca(e,t=ra){let{w:n,h:r,cellSize:i}=t,a=ia(t.coast,6),s=a.slice(t.shortcut[0]*6,t.shortcut[1]*6+1),c=ia(t.high,6),l=de(a.slice(0,t.shortcut[0]*6+1)),u=de(s),d=de(c),f=e=>T(t.tide,e)/1e6-o.water.closeDepth,p={channel:f(t.channel.closes),dip:f(t.dip.closes)},m=ue(s,t.channel.at-t.channel.half-t.shelf.before+7),h=na(m.pos.x-m.dir.y*t.shelf.inland,m.pos.y+m.dir.x*t.shelf.inland),g=n*r,_={w:n,h:r,cellSize:i,elevation:new Float32Array(g),substrate:new Uint8Array(g),cover:new Uint8Array(g),shade:new Uint8Array(g),known:new Uint8Array(g).fill(1)},v={channel:new Uint8Array(g),dip:new Uint8Array(g)};for(let r=0;r<g;r++){let o=na((r%n+.5)*i,(Math.floor(r/n)+.5)*i),s=le(a,o),f=s.along-l,m=s.side<0,g=oa(t.midBeach,f<u/2?t.endBeach:t.campBeach,f<u/2?1-aa(f/62):aa((f-(u-62))/62)),y,b=U.Sand,x=0;if(m)(y=s.d<28?oa(g,.45,s.d/28):Math.max(-6,.45-(s.d-28)*.04-Math.max(0,s.d-75)*.03))<-.7&&y>-3.2&&sa(e,o.x/22,o.y/22)>.66&&(y+=.5,b=U.Reef);else{let n=le(c,o),r=n.along,i=t.highPeak+1.2*sa(7,r/40,3),a=Math.min(oa(t.endBeach,i,aa(r/t.highRise)),oa(t.campBeach,i,aa((d-r)/t.highFall))),l=oa(a,Math.max(7,a),aa((n.d-8)/12)),p=n.side>=0?l+Math.min(6,Math.max(0,n.d-20)*.06):Math.max(Math.min(l,7),l-Math.max(0,n.d-20)*.03),m=Math.min(aa((f-34)/36),aa((u-36-f)/36)),h=g+s.d*.04,_=aa((s.d-11)/8),v=n.d<9?a:oa(h,p,_);if(y=s.d<t.beachWidth?g+s.d*.012:oa(v,p,m),s.d>=t.beachWidth||n.d<6&&r>14&&r<d-14){let i=sa(e,o.x/14,o.y/14);n.d<7?(b=sa(3,r/25,1)>.5?U.Basalt:U.Soil,x=t.highCover):m>.5&&s.d<46?(b=U.Basalt,x=Math.round(70+60*i)):(b=U.Soil,x=Math.round(225+30*i)),(r<14||r>d-14)&&(b=U.Sand,x=Math.round(x*.3))}Math.sqrt((o.x-t.hollow.at.x)**2+(o.y-t.hollow.at.y)**2)<t.hollow.radius&&(y=t.hollow.height,b=U.Soil)}for(let[e,n]of[[`channel`,t.channel],[`dip`,t.dip]])Math.abs(f-n.at)>=n.half||(m?s.d>n.reach:s.d>=t.beachWidth)||(v[e][r]=1,y=Math.min(y,m?p[e]-Math.max(0,s.d-14)*.025:p[e]),b=U.Sand,x=0);Math.sqrt((o.x-h.x)**2+(o.y-h.y)**2)<t.shelf.radius&&!v.channel[r]&&(y=t.shelf.height,b=U.Rock,x=0),_.elevation[r]=y,_.substrate[r]=b,_.cover[r]=x,_.shade[r]=Math.min(255,Math.round(x*.8))}let y=e=>{let t=ue(s,e).dir;return na(t.y,-t.x)},b=s[s.length-1];return{startTime:t.startTime,tide:t.tide,grid:_,zones:[{id:`channel`,name:`The channel`,flowMmS:t.channel.flowMmS,dir:y(t.channel.at),mask:v.channel,bed:p.channel},{id:`dip`,name:`The low sand`,flowMmS:t.dip.flowMmS,dir:y(t.dip.at),mask:v.dip,bed:p.dip}],routes:[{id:`shortcut`,name:`Sand shortcut`,line:s,note:`Flat sand round the foot of the headland. A channel cuts it.`,climb:!1},{id:`high`,name:`High path`,line:c,note:`Up and over the headland. Slow, but the sea cannot reach it.`,climb:!0}],refuge:{routeId:`high`,behind:`dip`,shelf:`shelf`},crossing:`channel`,goal:{placeId:`camp`,radius:5},places:[{id:`start`,name:`Where the paths split`,pos:s[0],kind:`start`},{id:`channel`,name:`The channel`,pos:ue(s,t.channel.at).pos,kind:`channel`},{id:`shelf`,name:`Rock shelf`,pos:h,kind:`shelf`},{id:`camp`,name:`Camp`,pos:b,kind:`camp`}],entities:[{id:`drum-1`,kind:`drum`,name:`Salvaged drum`,pos:s[0],heading:.4,traits:[`buoyant`,`heavy`,`rolls`],massKg:t.drumKg,note:`Sealed and empty. It would hold a raft up.`},{id:`tarp-1`,kind:`tarp`,name:`Yellow tarp`,pos:na(b.x+7,b.y+5),heading:.3,traits:[`flexible`,`waterproof`],massKg:3,note:`Camp. Strung between two palms.`},{id:`wreck-1`,kind:`wreck`,name:`Broken hull`,pos:na(h.x-60,h.y-74),heading:1.1,traits:[`loadBearing`,`sharp`],massKg:900,note:`Part of the ship, stuck on the reef.`},{id:`debris-1`,kind:`debris`,name:`Weed line`,pos:na(s[4].x+6,s[4].y+7),heading:2,traits:[`porous`],massKg:2,note:`Weed and splinters from the last high tide.`}],survivor:{pos:s[0],ankle:`left`,severity:t.ankle,carrying:`drum-1`},wind:t.wind,swell:t.swell,sun:t.sun}}var la={"narrow-crossing":e=>ca(e),"motion-cove":()=>function(){let e={w:24,h:24,cellSize:2,elevation:new Float32Array(576),substrate:new Uint8Array(576),cover:new Uint8Array(576),shade:new Uint8Array(576),known:new Uint8Array(576).fill(1)};for(let t=0;t<576;t++){let n=Math.floor(t/24);e.elevation[t]=n<5?1-(5-n)*.4:1}return{startTime:ta(16),tide:{period:86400,turns:[{t:ta(4),um:0},{t:ta(16),um:1e5}]},grid:e,zones:[],routes:[],refuge:null,crossing:null,goal:null,places:[{id:`start`,name:`Test cove`,pos:na(24,24),kind:`start`}],entities:[{id:`drum-1`,kind:`drum`,name:`Salvaged drum`,pos:na(28,24),heading:0,traits:[`buoyant`,`heavy`,`rolls`],massKg:20,note:`Sealed and empty.`}],survivor:{pos:na(24,24),ankle:null,severity:0,carrying:null},wind:{dir:0,speed:3,shelter:0},swell:{dir:Math.PI/2,height:.2},sun:{rise:ta(6),set:ta(19),noonHeight:1.2}}}()},ua=new Map,da=0;function fa(e,t){let n=`${e}|${t}`,r=ua.get(n);if(r)return r;let i=la[e](t),{w:a,h:s,elevation:c}=i.grid,l=[];for(let e=0;e<a*s;e++){let t=e%a,n=Math.floor(e/a);(t===0||n===0||t===a-1||n===s-1)&&c[e]<-.2&&l.push(e)}let u=i.zones.map(e=>({...e,closeUm:Math.round((e.bed+o.water.closeDepth)*1e6)})),d=new Int8Array(a*s).fill(-1);u.forEach((e,t)=>e.mask.forEach((e,n)=>{e&&(d[n]=t)}));let f={...i,zones:u,zoneOf:d,key:++da,spill:ie(i.grid,l),fields:new Map,tails:new Map};return ua.size>24&&ua.delete(ua.keys().next().value),ua.set(n,f),f}var pa=new WeakMap,ma=new WeakMap;function ha(e){let t=pa.get(e);return t||(t=function(e){let t=e.tide.turns.map(e=>e.um),n=ge(e.grid,{lowUm:Math.min(...t),highUm:Math.max(...t)},e.tags),{patches:r}=n,i=Ee.map((e,t)=>{let n=new Int32Array(r.length).fill(-1),i=[],a=[];r.forEach((t,r)=>{let o=e.habitats[t.habitat];if(!o)return;let s=e.medium===`sea`&&e.system!==`plant`&&t.habitat!==`tidalPool`?1e3-Math.floor(t.exposedPm*.7):1e3,c=Math.round(o*t.areaM2/1e4*s/1e3*at);c<=0||(n[r]=i.length,i.push(r),a.push(c))});let o=e.speed>0?e.wander*1e3/e.speed:0;return{sp:e,index:t,patches:i,slot:n,base:a,links:[],meals:[],emerge:Math.max(1,Math.min(500,Math.ceil(o*2))),leg:Math.max(20,Math.ceil(o*4.3))}}),a=new Map(i.map(e=>[e.sp.id,e])),o=(e,t)=>Math.sqrt((e.centre.x-t.centre.x)**2+(e.centre.y-t.centre.y)**2);for(let e of i)e.links=e.patches.map(t=>{let n=r[t],i=n.neighbours.filter(t=>e.slot[t]>=0);if(e.sp.range>0)for(let a of e.patches)a!==t&&!i.includes(a)&&o(n,r[a])<=e.sp.range&&i.push(a);return i.map(t=>e.slot[t]).sort((e,t)=>e-t)}),e.meals=e.patches.map(t=>{let n=r[t],o=n.neighbours.filter(e=>ot(r[e])!==ot(n));return Object.entries(e.sp.diet).map(([e,r])=>{let s={food:e,weight:r,prey:[],plants:[]},c=(e,t)=>{let n=[];for(let r of t)e.slot[r]>=0&&n.push(e.slot[r]);return n};if(e===`ripeFruit`||e===`fallenFruit`){for(let e of i)if(e.sp.plant?.fruit)for(let n of[...new Set([...c(e,[t]),...c(e,o)])])s.plants.push({sp:e.index,k:n})}else if(a.has(e)){let r=a.get(e),i=c(r,[t]);i.length||(i=c(r,o)),i.length||(i=c(r,n.neighbours));for(let e of i)s.prey.push({sp:r.index,k:e,pm:Math.max(1,Math.floor(1e3/i.length))})}return s})});let s=[];for(let e of r){if(e.exposure===`dry`||e.habitat!==`tidalPool`&&e.habitat!==`reefFlat`&&e.habitat!==`intertidalRock`)continue;let t=e.cells.filter(e=>n.reachMm[e]>n.range.lowMm+100),r=e.habitat===`tidalPool`?1:Math.min(V.habitat.poolsMax,Math.ceil(t.length*n.cellSize*n.cellSize*V.habitat.poolsPerHa/1e4)),i=new Set;for(let a=0;a<r&&t.length;a++){let r=t[b(`pool|${e.id}|${a}`)%t.length];i.has(r)||(i.add(r),s.push({id:`pool:${e.id}:${a}`,patch:e.index,cell:r,pos:st(n,r,`pool|${e.id}|${a}`)}))}}let c=i.filter(e=>e.sp.system===`plant`),l={};for(let e of c){let t=e.sp.plant.fruit;t&&(l[e.sp.id]=e.base.map(e=>Math.max(1,Math.round(e/1e3*t.yield*V.fruit.normalDays))))}return{map:n,tide:e.tide,sun:e.sun,ranges:i,byId:a,plants:c,animals:i.filter(e=>e.sp.system!==`plant`),pools:s,wooded:r.filter(e=>e.habitat===`forestFloor`||e.habitat===`coastalWoodland`).map(e=>e.index),fruitBase:l,box:r.map(e=>{let t=n.cellSize*1e3,r=[1/0,1/0,0,0];for(let i of e.cells){let e=i%n.w*t,a=Math.floor(i/n.w)*t;r[0]=Math.min(r[0],e),r[1]=Math.min(r[1],a),r[2]=Math.max(r[2],e+t),r[3]=Math.max(r[3],a+t)}return r})}}(e),pa.set(e,t)),t}var ga=e=>({g:e.grid,level:O,trend:0,ankle:0,fatigue:0,landlocked:()=>!1});function _a(e,t,n){let r=e.routes.find(e=>e.id===t),i=le(r.line,n);if(i.d<=3)return[n,...r.line.slice(i.seg+1).filter(e=>k(e,n)>.01)];let a=j(e.grid,n),o=`${t}|${a}`,s=e.tails.get(o);return s===void 0&&(s=function(e,t,n){let r=e.routes.find(e=>e.id===t).line,i=ga(e),a=e.grid,o=e.fields.get(t);if(!o){let n=new Map,s=L(a,r),c=te(i,s,0).seconds;for(let e=1;e<s.length;e++){let t=j(a,{x:(s[e-1].x+s[e].x)/2,y:(s[e-1].y+s[e].y)/2});n.has(t)||n.set(t,c*(1-e/s.length))}let l=e.zones.findIndex(t=>t.id===e.crossing),u=e.zones.length?Math.min(...e.zones.filter((e,t)=>t!==l).map(e=>e.bed))-.05:-1/0;o=function(e,t,n){let r=e.g,i=new Float64Array(r.w*r.h).fill(1/0),a=new Int32Array(r.w*r.h).fill(-1),o=new re;for(let[e,n]of t)i[e]=n,a[e]=e,o.push(n,e);for(;o.size;){let{key:s,val:c}=o.pop();if(s>i[c])continue;let l=c%r.w,u=Math.floor(c/r.w);for(let[d,f]of B){let p=l+d,m=u+f;if(p<0||m<0||p>=r.w||m>=r.h||!ne(r,p,m,l,u))continue;let h=m*r.w+p;if(t.has(h)||n(h))continue;let g=s+ee(e,M(r,h),M(r,c),0,0);g<i[h]&&(i[h]=g,a[h]=c,o.push(g,h))}}return a}(i,n,t=>l>=0&&e.zoneOf[t]===l||a.elevation[t]<u),e.fields.set(t,o)}if(o[n]<0)return null;let s=[M(a,n)],c=n;for(;o[c]!==c;)c=o[c],s.push(M(a,c));let l=le(r,M(a,c));return s[s.length-1]=l.pos,[...oe(i,s,0).slice(1),...r.slice(l.seg+1).filter(e=>k(e,l.pos)>.01)]}(e,t,a),e.tails.set(o,s)),[n,...s??r.line.slice(i.seg+1)]}var va=new WeakMap;function ya(e){let t=va.get(e);if(!t){let n=fa(e.fixture,e.seed),r=n.grid.w*n.grid.h;t={world:n,view:null,life:null,wet:new Uint8Array(r),depth:new Float32Array(r),quantum:NaN,damp:NaN,outbox:[],raised:[]},va.set(e,t)}return t}var ba=e=>{ya(e).view=null},xa=(e,t,n)=>T(e.tide,n)>=t.closeUm;function Sa(e,t){let{world:n}=ya(e),r=T(n.tide,e.time)/1e6;return n.spill[t]<=r?r-n.grid.elevation[t]:0}function Ca(e){let{world:t}=ya(e),n=T(t.tide,e.time)/1e6,{elevation:r}=t.grid;return{g:t.grid,level:n,trend:E(t.tide,e.time),ankle:e.survivor.ankleSeverity/1e3,fatigue:_(e.survivor),landlocked:e=>t.spill[e]>n&&r[e]<n}}function wa(e,t){let n=[],r=0,i=-1;for(let a=1;a<t.length;a++){let o=j(e.grid,A(t[a-1],t[a],.5)),s=e.zoneOf[o],c=s>=0&&e.grid.elevation[o]<=e.zones[s].bed+.05?s:-1;c!==i&&c>=0&&n.push({zone:e.zones[c],at:r,leg:a-1}),i=c,r+=k(t[a-1],t[a])}return n}function Ta(e,t){let n=e.knowledge.beliefs[t.id];return!n||xa(ya(e).world,t,e.time)?null:[Math.max(0,n.lo-e.time),Math.max(0,n.hi-e.time)]}function Ea(e,t,n,r){let i=t.zones.find(e=>e.id===t.crossing),a=e.knowledge.measured;if(!i)return{measured:!1,text:`The sea is calm here.`,closesIn:null,exactClosesAt:null};let o=xa(t,i,e.time),s=Ta(e,i),c=!o&&s&&(a||r)?D(t.tide,i.closeUm,e.time,!0):null;return{measured:a,text:o?n?`The channel is shut and the water is still rising.`:`The channel is shut, but the water is dropping.`:a&&c!==null?`By your mark, the channel shuts at ${wi(c)}.`:s?`Water is coming up the sand. The channel may shut in ${fi(s)}.`:n?`The tide is coming in. The channel is low for now.`:`The tide is going out. The channel is low.`,closesIn:s,exactClosesAt:c}}var eo={pickUp:`crouch`,drop:`crouch`,inspect:`crouch`,measureTide:`kneel`,rest:`sit`},to={pickUp:`lift`,drop:`place`,inspect:`inspect`,measureTide:`work`,rest:`rest`,wait:`wait`},no=(e,t)=>Math.min(e.work,e.workDone+(e.workFrom===null?0:t-e.workFrom)),ro=[`cockatoo`,`imperialPigeon`,`scrubfowl`,`fruitBat`,`treeFrog`,`rodent`,`gecko`,`cricket`],io=e=>e.charAt(0).toLowerCase()+e.slice(1),ao=e=>`${/^[aeiou]/i.test(e)?`An`:`A`} ${io(e)}`;function oo(e,t){let n=ya(e);n.view&&n.view.time===e.time||(n.view=function(e){let t=ya(e),{world:n}=t,r=e.time,i=function(e,t){let{world:n,wet:r,depth:i}=t,a=o.water,s=e.time,c=a.viewQuantum,l=Math.floor(T(n.tide,s)/c),u=Math.floor(function(e,t,n){let r=Math.max(T(e,t),T(e,t-n)),i=w(e,t);for(;i.t0>t-n;)r=Math.max(r,i.u0),i=w(e,i.t0-1);return r}(n.tide,s,a.wetSandMemory)/c);if(l!==t.quantum||u!==t.damp){t.quantum=l,t.damp=u;let e=l*c/1e6,o=e+a.runupPerSwell*n.swell.height,s=Math.max(o,u*c/1e6+a.runupPerSwell*n.swell.height)+a.wetSandAbove,{elevation:d}=n.grid,{spill:f}=n;for(let t=0;t<r.length;t++){let n=f[t]<=e?e-d[t]:0;i[t]=n,r[t]=n>=a.wadingMax?be.Deep:n>=a.ankleDepth?be.Wading:n>.02?be.Shallow:f[t]<=o?be.Swash:f[t]<=s?be.WetSand:be.Dry}}return{level:T(n.tide,s)/1e6,trend:E(n.tide,s),wet:r,depth:i,version:n.key*1e8+(l+5e3)*1e4+(u+5e3),swellDir:n.swell.dir,swellHeight:n.swell.height}}(e,t),a=function(e,t,n){let r=e.survivor,i=e.time,a=t.grid,s=l(p(r,i)),c=j(a,s),u=n.depth[c],d=e.tasks.find(e=>e.state===`active`),f=d&&d.workFrom!==null?d:void 0,v=r.water.swept&&r.alive,y=r.ankleSeverity/1e3,b=_(r),x=g(e),S=r.leg?(r.leg.t1-r.leg.t0)/1e3:0,C=r.leg&&S>0?k(l(r.leg.from),l(r.leg.to))/S:0,w=r.alive?v?`swim`:r.water.stumbleUntil>i?`stumble`:r.leg?u>o.water.ankleDepth?`wade`:y>0?`limp`:`walk`:f?eo[f.kind]??`idle`:`idle`:`collapse`,T=[];v?T.push({id:`swept`,icon:`water`,label:`Off your feet`,level:`danger`}):r.water.strain>=o.footing.warnAt?T.push({id:`footing`,icon:`water`,label:`Losing your footing`,level:`danger`}):u>o.water.ankleDepth&&T.push({id:`wading`,icon:`water`,label:`Wading`,level:`watch`}),r.ankleSide&&T.push({id:`ankle`,icon:`ankle`,label:`${r.ankleSide===`left`?`Left`:`Right`} ankle hurts${r.ledgers.ankle>12e3?` more`:``}`,level:`watch`}),x>0&&T.push({id:`load`,icon:`load`,label:`Both hands on the drum`,level:`info`}),b>=.35&&T.push({id:`breath`,icon:`breath`,label:b>=.7?`Worn out`:`Out of breath`,level:b>=.7?`danger`:`watch`}),r.ledgers.wet>3e4&&!v&&T.push({id:`wet`,icon:`water`,label:`Soaked`,level:`info`}),T.length||T.push({id:`ok`,icon:`ok`,label:`Feeling fine`,level:`info`});let E=[];r.ankleSide&&E.push(`This ankle will not take running.`),x>0&&E.push(`Heavy, but it would keep a raft afloat.`),b>=.35&&E.push(`I need to get my breath.`),u>o.water.ankleDepth&&!v&&E.push(`The water is pulling at my legs.`),v&&E.push(x>0?`The drum is dragging me out.`:`Swim. Get to the sand.`);let D=f&&(f.command.type===`pickUp`||f.command.type===`inspect`),O=f?.command.type===`pickUp`?f.command.entityId:f?.command.type===`inspect`?f.command.target.entityId:void 0,A=O?e.entities.find(e=>e.id===O):void 0;return{id:r.id,pos:s,height:v?n.level:P(a,s),heading:Math.atan2(r.face[1],r.face[0]),gait:w,speed:C,motion:r.leg?{t0:r.leg.t0/1e3,t1:r.leg.t1/1e3,from:l(r.leg.from),to:l(r.leg.to)}:null,odometer:h(r,i)/1e3,carrying:r.carrying,carryStyle:r.carrying?`twoHand`:`none`,injuredAnkle:r.ankleSide,ankleSeverity:y,fatigue:b,heat:0,waterDepth:u,alive:r.alive,conscious:r.alive,action:{kind:f?f.kind===`drop`&&v?`drop`:to[f.kind]??`none`:`none`,phase:f?no(f,i)/Math.max(1,f.work):0,target:D?A?l(m(e,A)):f.command.type===`inspect`?f.command.target.pos:null:null},condition:T,thoughts:E}}(e,n,i),s=i.trend>0,c=g(e),u=(r%86400-n.sun.rise)/(n.sun.set-n.sun.rise),d=Math.sin(Math.PI*Math.min(1.08,Math.max(-.08,u))),f={rulesVersion:e.rulesVersion,seed:e.seed,fixture:e.fixture,time:r,grid:{...n.grid,version:n.key},sea:i,wind:{dir:n.wind.dir,speed:n.wind.speed,gustPhase:r%47/47,shelter:n.wind.shelter},sun:{azimuth:-Math.PI*Math.min(1,Math.max(0,u)),elevation:n.sun.noonHeight*d,daylight:Math.min(1,Math.max(0,d*2.2+.25))},survivor:a,entities:e.entities.map(t=>{let r=l(m(e,t)),o=j(n.grid,r),s=t.state===`afloat`||t.state===`drifting`;return{id:t.id,kind:t.kind,name:t.name,pos:r,height:s?i.level:t.state===`carried`?a.height:P(n.grid,r),heading:t.heading/1e3,state:t.state,traits:t.traits,massKg:t.massG/1e3,note:t.state===`lost`?`Gone out to sea.`:s?`Floating. The water is moving it.`:t.state===`ground`&&t.traits.includes(`buoyant`)&&i.wet[o]>=be.Swash?`${t.note} The wash is reaching it.`:t.note}}),routes:[],tide:Ea(e,n,s,!1),tasks:[],warnings:[],observations:[],life:function(e,t){let n=p(e.survivor,e.time),r=t.life;if(r&&r.t===e.time&&r.at[0]===n[0]&&r.at[1]===n[1])return r.seen;let i=si(ha(t.world),e.ecology,l(n));for(let e of i.sites)e.id=St(e.id);return t.life={t:e.time,at:n,seen:i},i}(e,t),log:e.log.slice(-60),tools:[],places:n.places,terminal:e.terminal,debug:{}},v=I(f);return f.routes=n.routes.map(t=>{let i=_a(n,t.id,a.pos),o=L(n.grid,i),s=[];t.climb&&s.push({kind:`climb`,at:0,severity:`info`,text:`Steep and rough underfoot.`}),u>1&&s.push({kind:`dark`,at:0,severity:`watch`,text:`The light has gone.`});let l=wa(n,o).map(t=>({name:t.zone.name,at:t.at,closesIn:Ta(e,t.zone),shut:xa(n,t.zone,r)}));return vi(f,v,{id:t.id,name:t.name,polyline:i,note:t.note},c,l,s)}),f.tasks=e.tasks.map(t=>function(e,t,n,r){let i=e.time,a=0,s=0;if(r.path&&r.state===`active`){let o=r.path.map(l),c=Math.min(r.leg,o.length-1),u=e.survivor.leg?l(p(e.survivor,i)):o[c];s=te(t,r.workFrom===null?[u,...o.slice(c+1)]:[],n).seconds,a=s+te(t,o.slice(0,c+1),n).seconds}let c=no(r,i),u=r.work-c,d=r.state===`active`||r.state===`queued`,f=a+r.work,m=d?[Math.round(s*o.knowledge.etaLow+u),Math.round(s*o.knowledge.etaHigh+u)]:[0,0];return{id:r.id,kind:r.kind,label:r.label,state:r.state,progress:r.state===`done`?1:f>0?Math.min(1,Math.max(0,(a-s+c)/f)):0,eta:m,stopCondition:d?r.kind===`followRoute`||r.kind===`moveTo`?r.acceptsRisk?null:`Stops before dangerous water`:r.kind===`wait`||r.kind===`rest`?`Stops if the sea reaches you`:null:null}}(e,v,c,t)),f.warnings=function(e,t,n){let r=[],i=t.survivor;if(t.terminal)return r;let a=t.places.find(e=>e.kind===`channel`);if(i.gait===`swim`?r.push({id:`swept`,level:`danger`,text:i.carrying?`You are off your feet and the drum is pulling you out.`:`You are off your feet. Swimming for the sand.`,at:i.pos}):e.survivor.water.strain>=o.footing.warnAt&&r.push({id:`footing`,level:`danger`,text:`Your footing is going.`,at:i.pos}),a){let i=t.tide.closesIn;n.zones.some(t=>t.id===n.crossing&&xa(n,t,e.time))?r.push({id:`channel`,level:`danger`,text:`The channel is shut.`,at:a.pos}):i&&i[0]<1800&&r.push({id:`channel`,level:`watch`,text:t.tide.text,at:a.pos})}for(let e of t.entities)(e.state===`drifting`||e.state===`afloat`)&&r.push({id:`adrift:${e.id}`,level:`watch`,text:`The ${e.name.toLowerCase()} is afloat.`,at:e.pos});return r}(e,f,n),f.observations=function(e,t,n){let r=[],i=t.grid,a=[`dry`,`damp sand`,`awash`,`ankle deep`,`thigh deep`,`deep`];for(let e of t.places){if(e.kind===`start`)continue;let n=e.kind===`channel`?`Water in the channel is ${a[t.sea.wet[j(i,e.pos)]]}${t.sea.trend>0?` and rising`:` and falling`}.`:e.kind===`shelf`?`A flat rock shelf stands above the weed line.`:`A yellow tarp marks your camp.`;r.push({id:`place:${e.id}`,text:n,at:e.pos,age:0})}for(let e of t.entities)e.state!==`carried`&&e.kind!==`tarp`&&r.push({id:`entity:${e.id}`,text:`${e.name}: ${e.note}`,at:e.pos,age:0});return t.sun.daylight<.75&&r.push({id:`light`,text:t.sun.daylight<.3?`It is dark.`:`The light is going.`,at:null,age:0}),t.terminal||r.push(...function(e,t){let n=[],r=(e,n)=>{let r;for(let i of e)k(i.pos,t.pos)<=Math.min(n,r?k(r.pos,t.pos)-1e-9:1/0)&&(r=i);return r},i=(e,t,r)=>{n.push({id:`life:${e}`,text:t,at:r,age:0})};if(t.waterDepth>o.water.ankleDepth||t.gait===`swim`){let t=r(e.animals.filter(e=>tt.includes(e.model)),o.life.sharkNear);t&&i(`shark`,t.species?`${ao(t.label)} is working the water near you.`:`Something is moving in the water near you: ${t.label}.`,t.pos)}let a=e.animals.filter(e=>e.activity===`dive`),s=r(a,1/0);s&&i(`diving`,`${a.length===1&&s.amount===`one`?`A bird is`:`Birds are`} diving at the water. There may be fish under there.`,s.pos);let c=r(e.signs.filter(e=>e.kind===`tracks`&&e.age===`fresh`),o.life.atFeet);c&&i(`tracks`,`Marks at your feet, and they look fresh: ${io(c.text)}.`,c.pos);let l=ro.map(t=>e.sounds.find(e=>e.species===t)).find(e=>e);return l&&i(`sound`,l.text,null),n}(t.life,t.survivor)),r}(e,f,n),f.tools=function(e){let t=mi(e)[0],n=e.entities.find(e=>e.kind===`drum`),r=e.places.find(e=>e.kind===`shelf`),i=e.routes.map(t=>Ci(e,t));if(r){let t=e.survivor.alive&&!e.terminal&&e.survivor.gait!==`swim`;i.push({id:`shelf`,label:`Wait on the rock shelf`,command:{type:`wait`,seconds:16200,at:r.pos},enabled:t,reason:t?null:`You cannot do that now.`,hint:`Above the high water line. A long wait.`,danger:!1})}if(t||!n)i.push(Si(e,`drop`,t?`Drop ${t.kind}`:`Drop`,{type:`drop`}));else{let t=k(e.survivor.pos,n.pos)<=25;i.push(t?Si(e,`pickUp`,`Pick up drum`,{type:`pickUp`,entityId:n.id}):{id:`pickUp`,label:`Pick up drum`,command:{type:`pickUp`,entityId:n.id},enabled:n.state!==`lost`&&e.survivor.alive&&!e.terminal,reason:n.state===`lost`?`It has gone out of sight.`:null,hint:`You left it some way back.`,danger:!1})}return i.push(Si(e,`measureTide`,`Time the tide`,{type:`measureTide`},`2 minutes. Gives you the real time it shuts.`)),i.push(Si(e,`rest`,`Rest 10 minutes`,{type:`rest`,seconds:600})),i.push(Si(e,`cancel`,`Stop`,{type:`cancel`})),i}(f),f}(e));let r=n.view;if(!t?.debug)return r;let i=e.survivor,a=n.world,s={seaLevel:r.sea.level.toFixed(3),strain:i.water.strain,...i.ledgers,events:e.counters.event,draws:e.draws.length,queued:e.queue.length};for(let t of a.zones){let n=xa(a,t,e.time),r=D(a.tide,t.closeUm,e.time,!n);s[`${t.id} ${n?`opens`:`shuts`}`]=r===null?`never`:wi(r)}return{...r,tide:Ea(e,a,r.sea.trend>0,!0),debug:s}}var so=e=>e.tasks.find(e=>e.state===`active`),co={terminal:100,critical:80,unsafeReturn:60,assumptionBroken:50,opportunity:40,planComplete:10};function lo(e,t,n,r){if(e.notified[t]===n)return;e.notified[t]=n;let i=r();ya(e).raised.push({...i,rank:co[i.kind]})}function uo(e){let t=ya(e);if(!t.raised.length)return null;let n=t.raised.slice().sort((e,t)=>t.rank-e.rank);t.raised=[];let r=n[0].kind===`terminal`?n.slice(0,1):n.length>1?n.filter(e=>e.kind!==`planComplete`):n,i=r[0]??n[0],a=[];for(let e of r)for(let t of e.responses)a.some(e=>e.label===t.label||e.command===null&&t.command===null)||a.push(t);return{id:`i${++e.counters.interrupt}`,kind:i.kind,title:i.title,whatChanged:[...new Set(r.map(e=>e.whatChanged))].join(` `),ifContinue:[...new Set(r.map(e=>e.ifContinue))].join(` `),responses:a.slice(0,5),eventId:i.eventId}}function fo(e,t){ba(e);let n=oo(e),r=JSON.stringify(so(e)?.command??null);return t.filter(([,e,t])=>{if(JSON.stringify(e)===r)return!1;let i=bi(n,e);return i.ok&&(t||!i.danger)}).map(([e,t])=>({label:e,command:t}))}function po(e,t={}){let{world:n}=ya(e),r=[];t.drop&&e.survivor.carrying&&r.push([Sa(e,ho(e))>o.water.ankleDepth?`Let go of the drum`:`Drop the drum`,{type:`drop`},!0]);let i=n.places.find(e=>e.kind===`shelf`);if(i&&r.push([`Wait on the rock shelf`,{type:`wait`,seconds:16200,at:i.pos}]),n.refuge&&r.push([`Take the ${n.routes.find(e=>e.id===n.refuge.routeId).name.toLowerCase()}`,{type:`followRoute`,routeId:n.refuge.routeId}]),t.risk)for(let e of n.routes)e.id!==n.refuge?.routeId&&r.push([`Risk the crossing`,{type:`followRoute`,routeId:e.id},!0]);return fo(e,r)}var mo={label:`Carry on`,command:null},ho=e=>j(ya(e).world.grid,l(p(e.survivor,e.time)));function go(e){let t=e.survivor,{world:n}=ya(e),r=e.time;if(e.terminal||!t.alive||t.water.swept)return;let i=so(e),a=Ca(e),s=g(e),c=l(p(t,r)),u=s>0?`loaded`:`free`,d=Sa(e,ho(e)),f=n.zones.find(e=>e.id===n.crossing),m=f&&e.knowledge.beliefs[f.id];if(i?.path&&t.leg&&f&&m&&!xa(n,f,r)){let t=[c,...i.path.slice(i.leg+1).map(l)],d=wa(n,t).find(e=>e.zone.id===f.id);if(d&&d.at>0){let n=_i(a,t,d.at),i=(m.lo+m.hi)/2-r,c=e.refs[`zoneOpened:${f.id}`]??`first`,l=z(a,t,s,n),p=z(a,t,s,d.at),h=z(a,t,0,n)+o.task.place;s>0&&l>i&&h<=i&&h+o.knowledge.opportunityMargin+o.knowledge.judgeEvery>i?lo(e,`lastChance`,c,()=>({kind:`opportunity`,title:`Now or not at all`,eventId:e.refs.load??null,whatChanged:`The water is rising faster than you can carry the drum. At this pace the channel is ${di(p)} away and may shut in ${fi([Math.max(0,m.lo-r),m.hi-r])}.`,ifContinue:`You will probably reach the channel after it shuts. Without the drum you might still get over, but not for much longer.`,responses:[...po(e,{drop:!0}),{label:`Keep the drum and carry on`,command:null}]})):r+p>m.hi&&(s===0||h>i)&&e.notified.lastChance!==c&&lo(e,`tooLate`,`${c}|${u}`,()=>({kind:`assumptionBroken`,title:`The water will beat you`,eventId:e.refs.tide??null,whatChanged:`The channel is ${di(p)} away. The water will shut it before then.`,ifContinue:`You will reach the edge and have to stop there.`,responses:[...po(e),mo]}))}}let h=n.refuge,_=h&&n.zones.find(e=>e.id===h.behind),v=_&&e.knowledge.beliefs[_.id],y=i?.command.type===`followRoute`&&i.command.routeId===h?.routeId;if(h&&_&&v&&!y&&!xa(n,_,r)){let t=L(n.grid,_a(n,h.routeId,c)),i=wa(n,t).find(e=>e.zone.id===_.id);if(i&&i.at>0){let n=z(a,t,s,_i(a,t,i.at));r+n+o.knowledge.turnbackMargin+o.knowledge.judgeEvery>=v.lo&&lo(e,`turnback`,`${e.refs[`zoneOpened:${_.id}`]??`first`}|${u}`,()=>({kind:`unsafeReturn`,title:`Last safe moment to turn back`,eventId:e.refs.tide??null,whatChanged:`The low sand behind you is ${di(n)} back, and the water may cover it in ${fi([Math.max(0,v.lo-r),v.hi-r])}.`,ifContinue:`You may be cut off between the two channels until the tide drops. The rock shelf would stay dry.`,responses:[...po(e),mo]}))}}if(!t.leg&&d>o.hazard.idleWater&&a.trend>0){let t=d>o.hazard.idleDeep;i&&_o(e,i),lo(e,`standingWater`,t?`deep`:`shallow`,()=>({kind:t?`critical`:`assumptionBroken`,title:t?`The water is at your knees`:`The sea has reached your feet`,eventId:e.refs.tide??null,whatChanged:t?`The water where you are standing is up to your knees and still rising.`:`The water has reached the spot where you stopped.`,ifContinue:`It will keep rising. If you stay you will be swept off your feet.`,responses:[...po(e,{drop:t}),{label:`Stay here`,command:null}]}))}else d===0&&delete e.notified.standingWater;i&&i.startedAt!==null&&i.path&&i.spent+r-i.startedAt>i.maxSeconds&&(_o(e,i),lo(e,`overrun`,i.id,()=>({kind:`assumptionBroken`,title:`This is taking too long`,eventId:i.commandEvent,whatChanged:`${i.label} has taken twice as long as it should.`,ifContinue:`You stand where you are.`,responses:po(e)}))),t.ledgers.exertion>=o.hazard.wornOut?lo(e,`wornOut`,`yes`,()=>({kind:`critical`,title:`You are worn out`,eventId:null,whatChanged:`You are gasping and your legs are shaking.`,ifContinue:`You will keep getting slower.`,responses:[...fo(e,[[`Rest 10 minutes`,{type:`rest`,seconds:600}]]),mo]})):t.ledgers.exertion<o.hazard.wornOut/2&&delete e.notified.wornOut}var _o=()=>void 0,vo=e=>{_o=e},yo={environment:0,body:1,hazard:2,loose:3,act:4,review:5};function bo(e,t,n,r){xo(e,r),e.queue.push({t,phase:n,id:r})}function xo(e,t){let n=e.queue.findIndex(e=>e.id===t);n>=0&&e.queue.splice(n,1)}var So=(e,t)=>e.queue.some(e=>e.id===t);function Co(e){let t=e.queue,n=-1;for(let e=0;e<t.length;e++)(n<0||t[e].t<t[n].t||t[e].t===t[n].t&&(t[e].phase<t[n].phase||t[e].phase===t[n].phase&&t[e].id<t[n].id))&&(n=e);return n}function wo(e,t,n){let r=`${t}|${n}`,i=e.ordinals[r]??0;return e.ordinals[r]=i+1,a=>{let o=x(e.seed,t,n,i,a);return e.draws.push({key:r,ordinal:i,purpose:a,result:o}),o}}function To(e,t,n={}){if(!s.includes(t))throw Error(`Rules ${t} are not supported. This build has ${s.join(`, `)}.`);if(!Number.isSafeInteger(e))throw Error(`The seed must be a whole number.`);let r=n.fixture??`narrow-crossing`,a=fa(r,e),c=a.survivor,l={rulesVersion:i,seed:e,fixture:r,time:a.startTime,counters:{event:0,task:0,interrupt:0},survivor:{id:`survivor`,pos:u(c.pos),face:[1e3,-1e3],leg:null,odometer:0,ankleSide:c.ankle,ankleSeverity:Math.round(c.severity*1e3),carrying:c.carrying,alive:!0,activity:`idle`,climbing:!1,settledAt:a.startTime,ledgers:{exertion:1e4,ankle:0,wet:0,airway:o.swim.airway},water:{swept:!1,strain:0,stumbleUntil:0}},entities:a.entities.map(e=>({id:e.id,kind:e.kind,name:e.name,note:e.note,traits:[...e.traits],massG:Math.round(e.massKg*1e3),pos:u(e.pos),heading:Math.round(e.heading*1e3),state:e.id===c.carrying?`carried`:`ground`,drift:null})),tasks:[],queue:[],causes:[],refs:{},ordinals:{},draws:[],knowledge:{beliefs:{},measured:!1},notified:{},log:[],commands:[],terminal:null,ecology:function(e,t){let n=ma.get(e);return n===void 0&&(n=JSON.stringify(function(e,t,n){if(!Number.isSafeInteger(t)||!Number.isSafeInteger(n))throw Error(`The ecology needs a whole-number seed and start time.`);let r=ut(n),i=r-V.history.days*it,a=e.map.patches,o={version:pe,seed:t,map:e.map.hash,time:i,arrived:n,next:1,stock:{},out:{},taken:{},whole:[],birth:{},monitor:null,ripe:{},fallen:{},wary:a.map(()=>0),veg:a.map(e=>850+Math.floor(x(t,`ecology`,e.id,0,`veg`)/70)),soil:350+Math.floor(x(t,`ecology`,`island`,0,`soil`)/25),fresh:500,salt:0,plankton:1e3,murk:0,weather:{external:!1,rainMm:0,dryUntil:_n(i)-1,leanUntil:_n(i)-1},waste:[],signs:[],pools:e.pools.map(e=>({...e,pos:[e.pos[0],e.pos[1]],open:!1,held:{}})),nests:[],debris:[],trees:[],survivor:null,events:[],history:[]};for(let n of e.ranges){let r=n.sp.id,s=e=>n.sp.system===`plant`?1e3:550+Math.floor(x(t,`ecology`,`${r}|${a[n.patches[e]].id}`,0,`start`)/25);if(n.sp.scope===`whole`){if(!n.patches.length||n.sp.visitor)continue;let e=0;for(let t of n.base)e+=t;let a=Math.max(1,Math.round(e/at*.9))-+(r===`monitorLizard`);for(let s=0;s<a;s+=n.sp.groupSize){let c=x(t,`ecology`,r,s,`place`)/1e4*e,l=0;for(;l<n.base.length-1&&c>=n.base[l];)c-=n.base[l++];cr(o,r,n.patches[l],i,null,Math.min(n.sp.groupSize,a-s))}}else o.stock[r]=n.base.map((e,t)=>Math.floor(e*s(t)/1e3)),n.sp.system!==`plant`&&(o.out[r]=n.base.map(()=>0)),e.fruitBase[r]&&(o.ripe[r]=e.fruitBase[r].map((e,o)=>Math.floor(e*En(t,r,n.sp.plant.fruit,a[n.patches[o]].id,i)/1e3)),o.fallen[r]=o.ripe[r].map(e=>Math.floor(e/4)))}return o.monitor=function(e,t,n){let r=e=>x(t.seed,`monitor`,`monitor-1`,0,e),i=e.byId.get(`monitorLizard`),a=i.patches.filter(t=>e.map.patches[t].exposure===`dry`&&e.map.patches[t].habitat!==`sandyBeach`),o=a.length?a:i.patches.length?i.patches:[0],s=e.map.patches[or(o,o.map(t=>(i.base[i.slot[t]]??1)*(e.map.patches[t].habitat===`coastalWoodland`?4:1)),r(`den`))],c=st(e.map,s.cells[r(`cell`)%s.cells.length],`monitor-1|den`);return{id:`monitor-1`,alive:i.patches.length>0,marking:ur[r(`mark`)%ur.length],bold:300+Math.floor(r(`bold`)/20),curious:300+Math.floor(r(`curious`)/20),den:c,hunger:300+Math.floor(r(`hunger`)/30),fear:700-Math.floor(r(`fear`)/40),activity:`sleep`,until:n,path:[{t:n,at:c}],goal:null,memory:[]}}(e,o,i),function(e,t,n){let r=V.history.step*rt;for(;t.time<n;){let i=Math.min(r,n-t.time),a=t.time+i,o=_n(a)!==_n(t.time);if(t.time=a,o){tr(e,t,a);let n=_n(a);x(t.seed,`weather`,`island`,n,`storm`)<V.storm.chance&&ar(e,t,250+Math.floor(x(t.seed,`weather`,`island`,n,`stormSize`)*.075),a),xr(e,t,a)}sr(e,t,wn(e,t,i/rt,a),i/rt,a)}for(let e of t.whole)e.from=e.patch,e.was=e.out=0}(e,o,r-it),o.monitor.path=[{t:o.time,at:o.monitor.den}],o.monitor.until=o.time,tn(e,o,o.time,!0),Cr(e,o,n),o.events=o.events.filter(e=>e.kind!==`storm`&&e.kind!==`fruitDropped`),o}(ha(e),t,e.startTime)),ma.set(e,n)),JSON.parse(n)}(a,e)};Eo(l),c.ankle&&Ti(l,`ankle`,`Your ${c.ankle} ankle is hurt. Everything takes longer.`,{after:l.survivor.ankleSeverity,factor:`A hurt ankle slowed every step.`}),a.zones.length&&Ti(l,`tide`,`The tide is coming in.`,{entity:`sea`,observable:`Foam is running up the sand.`}),c.carrying&&Ti(l,`load`,`You have the drum in both arms.`,{entity:c.carrying,after:`carried`,factor:`Carrying the drum made you slower and less steady.`});for(let e of a.zones)ts(l,e.id);for(let e of l.entities)e.state===`ground`&&e.traits.includes(`buoyant`)&&is(l,e);return bo(l,l.time+o.body.tick,yo.body,`body`),bo(l,l.time+o.knowledge.judgeEvery,yo.review,`judge`),rs(l),l}function Eo(e){let t=e.survivor;ti(e.ecology,l(p(t,e.time)),t.water.swept||Sa(e,ds(e))>o.water.ankleDepth,0)}function es(e,t){let n=ha(ya(e).world),r=o.life.meetEvery;for(let i=(Math.floor(e.time/r)+1)*r;i<=t;i+=r)Cr(n,e.ecology,i-1),e.time=i,Eo(e),Cr(n,e.ecology,i);e.time=t,Cr(n,e.ecology,t)}function ts(e,t){let{world:n}=ya(e),r=n.zones.find(e=>e.id===t),i=D(n.tide,r.closeUm,e.time,!xa(n,r,e.time));i!==null&&bo(e,i,yo.environment,`zone:${t}`)}function ns(e,t){let{world:n}=ya(e),r=n.zones.find(e=>e.id===t),i=xa(n,r,e.time),a=e.survivor,o=l(p(a,e.time)),s=j(n.grid,o),c=r.mask[s]===1,u=t===n.crossing,d=Ti(e,i?`zoneClosed:${t}`:`zoneOpened:${t}`,i?`${r.name} is too deep to cross.`:`${r.name} has dropped enough to cross.`,{entity:t,before:i?`open`:`shut`,after:i?`shut`:`open`,causes:[e.refs.tide],observable:i?`The water is over your knees there and moving fast.`:`You can see the bottom again.`,...i?{factor:`${r.name} had filled with fast water.`}:{}});if(delete e.knowledge.beliefs[t],u&&!i&&(e.knowledge.measured=!1),ts(e,t),a.alive){if(i&&c&&!a.water.swept)lo(e,`caught`,d,()=>({kind:`critical`,title:`Caught in the channel`,eventId:d,whatChanged:`The water is past your knees while you are still crossing.`,ifContinue:`You push on. The longer you are in here, the worse your footing gets.`,responses:[...po(e,{drop:!0}),{label:`Push on`,command:null}]}));else if(i&&u){let r=so(e);r?.path&&a.leg&&wa(n,[o,...r.path.slice(r.leg+1).map(l)]).some(e=>e.zone.id===t)&&lo(e,`shutAhead`,d,()=>({kind:`assumptionBroken`,title:`The channel has shut`,eventId:d,whatChanged:`Ahead of you the channel is running deep and fast.`,ifContinue:`You walk on to the edge and stop there.`,responses:[...po(e),{label:`Walk on to the edge`,command:null}]}))}else!i&&u&&lo(e,`reopened`,d,()=>({kind:`opportunity`,title:`The channel is passable`,eventId:d,whatChanged:`The water in the channel has dropped below your knees.`,ifContinue:`You stay where you are. The tide will come back later.`,responses:[...fo(e,n.routes.filter(e=>e.id!==n.refuge?.routeId).map(e=>[`Take the ${e.name.toLowerCase()}`,{type:`followRoute`,routeId:e.id}])),{label:`Stay here`,command:null}]}))}}function rs(e){let{world:t}=ya(e),n=o.knowledge,r=e.time;for(let i of t.zones){if(xa(t,i,r))continue;let a=D(t.tide,i.closeUm,r,!0,n.horizon);if(a===null||a-r>n.horizon){delete e.knowledge.beliefs[i.id];continue}if(e.knowledge.measured){e.knowledge.beliefs[i.id]={lo:a,hi:a};continue}let o=wo(e,`tideByEye`,i.id)(`error`),s=a-r,c=Math.round(n.errorSpread*o/1e4),l=r+Math.floor(s*(1e3-n.errorBase-c)/1e3),u=r+Math.ceil(s*(1e3+n.errorBase+n.errorSpread-c)/1e3),d=e.knowledge.beliefs[i.id];e.knowledge.beliefs[i.id]=d?{lo:Math.max(l,d.lo),hi:Math.min(u,d.hi)}:{lo:l,hi:u}}t.zones.length&&bo(e,r+n.lookEvery,yo.review,`look`)}function is(e,t){let{world:n}=ya(e),r=j(n.grid,l(t.pos)),i=Math.round(Math.max(n.grid.elevation[r]+o.cargo.draft,n.spill[r])*1e6),a=D(n.tide,i,e.time,!0);a!==null&&bo(e,a,yo.loose,`float:${t.id}`)}function as(e,t,n){let r=e.survivor,i=e.entities.find(e=>e.id===r.carrying);if(!i)return;let{world:a}=ya(e),s=p(r,e.time),c=Math.sqrt(r.face[0]**2+r.face[1]**2)||1,u=[Math.round(s[0]+r.face[1]/c*o.cargo.putDown),Math.round(s[1]-r.face[0]/c*o.cargo.putDown)],d=j(a.grid,l(s)),f=j(a.grid,l(u));i.pos=N(a.grid,l(u))&&Math.abs(a.grid.elevation[d]-a.grid.elevation[f])<.6?u:s,i.drift=null,r.carrying=null,delete e.refs.load,function(e,t){let n=t.traits.includes(`buoyant`)&&Sa(e,j(ya(e).world.grid,l(t.pos)))>=o.cargo.draft;t.state=n?`afloat`:`ground`,n?bo(e,e.time+o.cargo.driftTick,yo.loose,`drift:${t.id}`):t.traits.includes(`buoyant`)&&is(e,t)}(e,i),Ti(e,`dropped`,t,{entity:i.id,before:`carried`,after:i.state,causes:n})}function os(e,t){let n=e.entities.find(e=>e.id===t);n.state===`ground`&&(n.state=`afloat`,bo(e,e.time+o.cargo.driftTick,yo.loose,`drift:${t}`),Ti(e,`afloat`,`The water has lifted the ${n.name.toLowerCase()}.`,{entity:t,before:`ground`,after:`afloat`,causes:[e.refs.dropped,e.refs.tide]}))}var ss=e=>[Math.round(Math.cos(e)*1e3),Math.round(Math.sin(e)*1e3)];function cs(e,t){let{world:n}=ya(e),r=n.zoneOf[t];if(r>=0)return[n.zones[r].dir.x*n.zones[r].flowMmS,n.zones[r].dir.y*n.zones[r].flowMmS];let i=ss(n.swell.dir);return[-i[0]*o.swim.ambientFlow/1e3,-i[1]*o.swim.ambientFlow/1e3]}function ls(e,t){let{world:n}=ya(e),r=e.entities.find(e=>e.id===t),i=n.grid;if(r.drift&&=(r.pos=r.drift.to,null),r.state!==`afloat`&&r.state!==`drifting`)return;let a=j(i,l(r.pos));if(Sa(e,a)<o.cargo.draft)return r.state=`ground`,Ti(e,`aground`,`The ${r.name.toLowerCase()} has grounded.`,{entity:t,before:`drifting`,after:`ground`,causes:[e.refs.afloat]}),is(e,r);let s=cs(e,a),c=ss(n.wind.dir),u=n.wind.speed*o.cargo.windPush/1e3,d=o.cargo.driftTick,f=[Math.round(r.pos[0]+(s[0]+c[0]*u)*d),Math.round(r.pos[1]+(s[1]+c[1]*u)*d)];N(i,l(f))?(Sa(e,j(i,l(f)))<o.cargo.draft?r.state=`afloat`:(r.state===`afloat`&&Ti(e,`drifting`,`The ${r.name.toLowerCase()} is drifting.`,{entity:t,before:`afloat`,after:`drifting`,causes:[e.refs.afloat,e.refs.dropped],log:!us(e,`drifting`,t)}),r.state=`drifting`,r.drift={t0:e.time*1e3,t1:(e.time+d)*1e3,from:r.pos,to:f}),bo(e,e.time+d,yo.loose,`drift:${t}`)):(r.state=`lost`,Ti(e,`lost`,`The ${r.name.toLowerCase()} has gone out to sea.`,{entity:t,before:`drifting`,after:`lost`,causes:[e.refs.afloat,e.refs.dropped]}))}var us=(e,t,n)=>e.causes.some(e=>e.kind===t&&e.entity===n),ds=e=>j(ya(e).world.grid,l(p(e.survivor,e.time))),fs=e=>(Math.floor(e.time/o.footing.tick)+1)*o.footing.tick;function ps(e){!So(e,`hazard`)&&e.survivor.alive&&Sa(e,ds(e))>o.water.ankleDepth&&bo(e,fs(e),yo.hazard,`hazard`)}function ms(e){let t=e.survivor,n=o.footing;if(!t.alive)return;if(t.water.swept)return gs(e);let{world:r}=ya(e),i=ds(e),a=Sa(e,i),s=g(e),c=r.zoneOf[i],l=c>=0?r.zones[c].flowMmS:o.hazard.wadeFlow;if(a<=o.water.ankleDepth)t.water.strain=Math.max(0,t.water.strain-n.recover);else{let r=a*(1e3+l)-(n.limitFree-n.limitPerKg*s);if(r<=0&&a<o.water.floatDepth)t.water.strain=Math.max(0,t.water.strain-n.recover);else{let i=wo(e,`footing`,t.id),c=t.water.strain,l=1e3-n.spread+2*n.spread*i(`slip`)/1e4;if(t.water.strain=Math.min(n.loseAt,c+Math.round(Math.max(0,r)*n.gain/1e3*l/1e3)),t.water.strain>=n.stumbleFrom&&t.water.strain<n.loseAt&&i(`stumble`)<n.stumbleChance&&(t.water.strain=Math.min(n.loseAt-1,t.water.strain+n.stumbleStrain),t.water.stumbleUntil=e.time+n.tick,Ti(e,`stumble`,`You stumble in the current.`,{before:c,after:t.water.strain,causes:[e.refs.enteredWater,e.refs.load]})),t.water.strain>=n.loseAt||a>=o.water.floatDepth)return function(e){let t=e.survivor,n=[e.refs.slipping,e.refs.enteredWater,e.refs.load,...hs(e),e.refs.ankle];xs(e);for(let t of e.tasks)(t.state===`active`||t.state===`queued`)&&(t.state=`interrupted`);xo(e,`work`),bs(e,`swim`),t.water.swept=!0,t.water.strain=o.footing.loseAt;let r=Ti(e,`lostFooting`,`The current takes your feet.`,{before:`standing`,after:`swept`,causes:n});lo(e,`swept`,r,()=>({kind:`critical`,title:`Off your feet`,eventId:r,whatChanged:t.carrying?`You are in the current, still gripping the drum. It is pulling you out to sea.`:`You are in the current and it is carrying you out.`,ifContinue:t.carrying?`You hold on. The drum drags you further from the sand and you are swallowing water.`:`You swim for the nearest sand.`,responses:[...po(e,{drop:!0}),{label:t.carrying?`Hold on to it`:`Swim`,command:null}]})),gs(e)}(e);if(t.water.strain>=n.warnAt&&c<n.warnAt){let n=Ti(e,`slipping`,`Your feet are sliding.`,{before:c,after:t.water.strain,causes:[e.refs.enteredWater,e.refs.load,...hs(e)]});lo(e,`slipping`,n,()=>({kind:`critical`,title:`Your footing is going`,eventId:n,whatChanged:s>0?`The current is shoving at the drum and your feet are sliding.`:`The current is shoving at your legs and your feet are sliding.`,ifContinue:`If you go over here the water will take you out.`,responses:[...po(e,{drop:!0}),{label:`Push on`,command:null}]}))}}}(a>o.water.ankleDepth||t.water.strain>0)&&bo(e,e.time+n.tick,yo.hazard,`hazard`)}function hs(e){let{world:t}=ya(e),n=t.zoneOf[ds(e)];return[(n>=0?e.refs[`zoneClosed:${t.zones[n].id}`]:void 0)??e.refs.tide].filter(e=>!!e)}function gs(e){let t=e.survivor,{world:n}=ya(e),r=n.grid,i=o.swim,a=o.hazard,s=o.footing.tick;xs(e);let c=t.pos,u=j(r,l(c)),d=o.water.closeDepth*a.standAgain;if(Sa(e,u)<d)return function(e){let t=e.survivor;bs(e,`idle`),t.water.swept=!1,t.water.strain=o.hazard.strainAfter,v(t,`exertion`,o.swim.ordealExertion),xo(e,`airway`),e.notified.standingWater=`deep`;let n=Ti(e,`regained`,`Your feet find the bottom. You crawl clear of the current.`,{before:`swept`,after:`standing`,causes:[e.refs.lostFooting]});lo(e,`regained`,n,()=>({kind:`assumptionBroken`,title:`On your feet again`,eventId:n,whatChanged:`You are out of the current, coughing and worn out.`,ifContinue:`The water here is still rising.`,responses:[...po(e),...fo(e,[[`Walk to camp`,{type:`moveTo`,pos:_s(e)}]]),{label:`Catch your breath`,command:null}]})),bo(e,e.time+o.footing.tick,yo.hazard,`hazard`)}(e);let f=t.carrying!==null,p=Math.round((f?i.drainCargo:i.drainFree)*(100+i.drainFatigue*_(t))/100);t.ledgers.airway<=p*s?bo(e,e.time+Math.max(1,Math.ceil(t.ledgers.airway/p)),yo.hazard,`airway`):(v(t,`airway`,-p*s),bo(e,e.time+s,yo.hazard,`hazard`));let m=Sa(e,u)+r.elevation[u],h=u%r.w,g=Math.floor(u/r.w),y=null;for(let t=Math.max(0,g-a.searchCells);t<=Math.min(r.h-1,g+a.searchCells);t++)for(let n=Math.max(0,h-a.searchCells);n<=Math.min(r.w-1,h+a.searchCells);n++){let i=t*r.w+n;if(r.elevation[i]>m+a.maxClimbOut||Sa(e,i)>=d)continue;let o=M(r,i),s=k(o,l(c));(!y||s<y.d-1e-9)&&(y={d:s,p:o})}let b=cs(e,u),x=b[0],S=b[1];if(y&&y.d>0){let e=(f?i.withCargo:i.free)*(.5+.5*t.ledgers.airway/o.body.full);x+=(y.p.x-c[0]/1e3)/y.d*e,S+=(y.p.y-c[1]/1e3)/y.d*e}let C=r.w*r.cellSize*1e3-1,w=r.h*r.cellSize*1e3-1,T=[Math.min(C,Math.max(0,Math.round(c[0]+x*s))),Math.min(w,Math.max(0,Math.round(c[1]+S*s)))];(T[0]!==c[0]||T[1]!==c[1])&&(t.leg={t0:e.time*1e3,t1:(e.time+s)*1e3,from:c,to:T},t.face=[T[0]-c[0],T[1]-c[1]])}var _s=e=>{let t=ya(e).world;return(t.places.find(e=>e.kind===`camp`)??t.places[0]).pos};function vs(e){let t=e.survivor;if(!t.water.swept)return;xs(e),bs(e,`idle`),t.ledgers.airway=0,t.alive=!1;let n=t.carrying!==null,r=Ti(e,`drowned`,`You go under and do not come up.`,{before:`swimming`,after:`dead`,causes:[e.refs.lostFooting,e.refs.load],observable:`Your strokes grew shorter as the sand got further away.`});n&&as(e,`The drum floats free.`,[r]),ys(e,r,`drowning`,`dead`,n?`Drowned, swept out holding the drum.`:`Drowned, swept out of the channel.`)}function ys(e,t,n,r,i){xs(e);for(let t of e.tasks)(t.state===`active`||t.state===`queued`)&&(t.state=r===`alive`&&t.state===`active`?`done`:`cancelled`);e.queue=[],function(e,t,n,r,i,a){let o=Ei(e,t),s=e.causes.find(e=>e.id===t),c=r===`dead`?[...o,s]:e.causes.filter(e=>ea.has(e.kind)||e.id===t);e.terminal={kind:n,outcome:r,timeLived:e.time-a,immediateCause:i,contributors:[...new Set(o.flatMap(e=>e.factor?[e.factor]:[]))].slice(0,3),timeline:c.sort((e,t)=>e.t-t.t||Number(e.id.slice(1))-Number(t.id.slice(1))).slice(-8).map(e=>({t:e.t,text:e.text,eventId:e.id}))}}(e,t,n,r,i,ya(e).world.startTime),ya(e).raised=[],lo(e,`terminal`,n,()=>({kind:`terminal`,title:r===`dead`?`You drowned`:`You made it to camp`,whatChanged:i,ifContinue:`This run is over.`,responses:[],eventId:t}))}function bs(e,t){y(e,Sa(e,ds(e))),e.survivor.activity=t}function xs(e){let t=e.survivor;if(!t.leg)return;y(e,Sa(e,ds(e)));let n=p(t,e.time);t.odometer+=Math.round(d(t.leg.from,n)),t.pos=n,t.leg=null,xo(e,`leg`)}function Ss(e,t,n){xs(e),t.state===`active`&&(t.workDone=no(t,e.time),t.workFrom=null,t.startedAt!==null&&(t.spent+=e.time-t.startedAt),t.startedAt=null,xo(e,`work`),bs(e,`idle`)),t.state=n}function Cs(e,t){Ss(e,t,`interrupted`);for(let t of e.tasks)t.state===`queued`&&(t.state=`cancelled`)}vo(Cs);function ws(e,t){ba(e);let n=bi(oo(e),{...t.command,queue:!1});if(t.state=`active`,t.startedAt=e.time,!n.ok){Cs(e,t),lo(e,`cannot`,t.id,()=>({kind:`assumptionBroken`,title:`That will not work now`,eventId:t.commandEvent,whatChanged:`${t.label}: ${n.reason}`,ifContinue:`You stand where you are.`,responses:[...po(e),{label:`Think again`,command:null}]}));return}let{world:r}=ya(e);t.workDone===0&&(t.work=n.work),t.path=n.path?L(r.grid,n.path).map(u).filter((e,t,n)=>t===0||e[0]!==n[t-1][0]||e[1]!==n[t-1][1]):null,t.leg=0,t.cleared=0,t.maxSeconds=t.spent+Math.round(n.travel*o.task.travelSlack+o.task.travelSlackFixed+n.work),t.path&&t.path.length>1?(bs(e,`walk`),Ts(e,t,e.time*1e3)):rc(e,t)}function Ts(e,t,n){let r=e.survivor,{world:i}=ya(e),a=i.grid,s=t.path,c=t.leg,d=Ca(e),f=g(e),p=l(s[c]),m=l(s[c+1]);if(c>=t.cleared){let n=0,h=c,g=!1;for(;h<s.length-1;){let e=l(s[h]),t=l(s[h+1]),r=j(a,A(e,t,.5));if(F(d,r,n)<=o.water.ankleDepth)break;n+=ee(d,e,t,f,n),R(d,r,n)>=o.water.closeDepth&&(g=!0),h++}let _=k(p,m),v=j(a,_>0?A(p,m,-.2/_):p),y=c===0&&F(d,v,0)>o.water.ankleDepth&&(i.zoneOf[v]>=0||F(d,v,0)>=o.water.closeDepth);if(g&&!y&&!t.acceptsRisk){if(c>0){let e=l(s[c-1]),t=k(e,p);r.pos=u(A(p,e,t>0?Math.min(.5,.4/t):0))}return function(e,t){let{world:n}=ya(e),r=n.zones.find(e=>e.id===n.crossing),i=r&&xa(n,r,e.time);Cs(e,t);let a=Ti(e,`stoppedAtEdge`,`You stop at the edge of the water.`,{causes:[t.commandEvent,i?e.refs[`zoneClosed:${r.id}`]:e.refs.tide]});lo(e,`edge`,t.id,()=>({kind:`assumptionBroken`,title:i?`The channel has shut`:`Too tight to call`,eventId:a,whatChanged:i?`You are at the edge. The water is over your knees and fast.`:`You are at the edge. It is still passable, but it is filling and you may be in it when it shuts.`,ifContinue:`You stand at the edge while the water rises.`,responses:po(e,{drop:!0,risk:!0})}))}(e,t)}if(g&&!y){let n=i.zones.find(e=>e.id===i.crossing),r=n&&xa(i,n,e.time);Ti(e,`enteredWater`,r?`You step into the channel, knowing it is running deep.`:`You step into the channel as it fills.`,{causes:[t.commandEvent,r?e.refs[`zoneClosed:${n.id}`]:e.refs.tide,e.refs.load],factor:`You went in after seeing how deep and fast it was.`})}else h>c&&!y&&i.zoneOf[j(a,A(p,m,.5))]>=0&&Ti(e,`enteredWater`,`You wade in.`,{causes:[t.commandEvent],log:!us(e,`enteredWater`,r.id)});t.cleared=Math.max(h,c+1)}let h=n+Math.max(1,Math.round(ee(d,p,m,f,0)*1e3)),_=k(p,m);r.face=[s[c+1][0]-s[c][0],s[c+1][1]-s[c][1]],r.climbing=_>0&&Math.abs(Es(a,p,m))>o.body.climbSlope,r.leg={t0:n,t1:h,from:s[c],to:s[c+1]},bo(e,Math.ceil(h/1e3),yo.act,`leg`),ps(e)}var Es=(e,t,n)=>(e.elevation[j(e,n)]-e.elevation[j(e,t)])/e.cellSize;function ec(e){let t=e.survivor,n=so(e);if(t.leg&&n?.path)for(;t.leg&&t.leg.t1<=e.time*1e3;){let{t1:r,to:i,from:a}=t.leg;if(y(e,Sa(e,j(ya(e).world.grid,l(a)))),t.odometer+=Math.round(d(a,i)),t.pos=i,t.leg=null,n.leg++,tc(e))return nc(e);if(n.leg>=n.path.length-1){rc(e,n);return}Ts(e,n,r)}}function tc(e){let{world:t}=ya(e);return t.goal!==null&&k(l(e.survivor.pos),t.places.find(e=>e.id===t.goal.placeId).pos)<=t.goal.radius}function nc(e){let t=e.survivor.carrying!==null;bs(e,`idle`);let n=`Reached camp at ${wi(e.time)} ${t?`with the drum`:`without the drum`}.`;ys(e,Ti(e,`reachedCamp`,n,{after:t?`with the drum`:`without the drum`,causes:[so(e)?.commandEvent,e.refs.dropped,e.refs.enteredWater]}),`reachedCamp`,`alive`,n)}function rc(e,t){if(xo(e,`leg`),t.command.type===`pickUp`&&!e.survivor.leg){let n=t.command.entityId,r=e.entities.find(e=>e.id===n),i=r.drift?p({...e.survivor,leg:r.drift},e.time):r.pos;if(d(e.survivor.pos,i)>o.task.reach*1e3){if(t.chases++<o.task.chaseLimit)return ws(e,t);Cs(e,t),lo(e,`chase`,t.id,()=>({kind:`assumptionBroken`,title:`It keeps drifting away`,eventId:e.refs.drifting??t.commandEvent,whatChanged:`You cannot get hold of the ${r.name.toLowerCase()}.`,ifContinue:`You stand where you are.`,responses:po(e)}));return}}if(t.work<=t.workDone)return ic(e,t);t.workFrom=e.time,bs(e,t.kind===`rest`?`rest`:t.kind===`wait`?`idle`:`work`),bo(e,e.time+t.work-t.workDone,yo.act,`work`),ps(e)}function ic(e,t){let n=t.command,r=e.survivor;if(Ss(e,t,`done`),n.type===`drop`)as(e,`You put the drum down.`,[t.commandEvent]);else if(n.type===`pickUp`){let i=e.entities.find(e=>e.id===n.entityId);i.drift=null,i.state=`carried`,i.pos=r.pos,xo(e,`drift:${i.id}`),xo(e,`float:${i.id}`),r.carrying=i.id;let a=Ti(e,`pickedUp`,`You have the ${i.name.toLowerCase()} again.`,{entity:i.id,before:`ground`,after:`carried`,causes:[t.commandEvent],factor:`Carrying the drum made you slower and less steady.`});e.refs.load=a}else if(n.type===`measureTide`){e.knowledge.measured=!0,rs(e);let n=e.knowledge.beliefs[ya(e).world.crossing??``];n||(e.knowledge.measured=!1),Ti(e,`measured`,n?`Your mark says the channel shuts at ${wi(n.lo)}.`:`The mark tells you nothing useful yet.`,{causes:[t.commandEvent,e.refs.tide]})}else if(n.type===`inspect`){let r=n.target.entityId?e.entities.find(e=>e.id===n.target.entityId):void 0;Ti(e,`inspected`,r?`${r.name}: ${r.note}`:`Nothing here you had not seen.`,{entity:r?.id,causes:[t.commandEvent]})}let i=e.tasks.find(e=>e.state===`queued`);if(i)return ws(e,i);lo(e,`planComplete`,t.id,()=>({kind:`planComplete`,title:`Done`,eventId:t.commandEvent,whatChanged:`${t.label}: finished.`,ifContinue:`You stand where you are. Time passes.`,responses:[{label:`Choose what is next`,command:null}]}))}function ac(e,t){let n=JSON.parse(JSON.stringify(t)),r=bi(oo(e),n);if(!r.ok)return{ok:!1,reason:r.reason,taskId:null};e.commands.push({t:e.time,command:n});let i=()=>e.tasks.filter(e=>e.state===`active`||e.state===`queued`),a=null;if(n.type===`cancel`){let t=so(e);for(let t of i())(n.taskId===void 0||t.id===n.taskId)&&Ss(e,t,`cancelled`);let r=e.tasks.find(e=>e.state===`queued`);r&&t?.state===`cancelled`&&ws(e,r)}else{let t=e.survivor.water.swept,o=so(e),s=Ti(e,`command`,`You decide: ${r.label.charAt(0).toLowerCase()}${r.label.slice(1)}.`,{log:!1,after:n.type});if(t)as(e,`You let go of the drum.`,[s]);else{let t={id:`t${++e.counters.task}`,command:n,kind:n.type,label:r.label,state:`queued`,acceptsRisk:r.commits,maxSeconds:0,spent:0,startedAt:null,path:null,leg:0,cleared:0,work:0,workDone:0,workFrom:null,chases:0,commandEvent:s};if(a=t.id,!n.queue&&o&&(n.type===`drop`||n.type===`measureTide`))Ss(e,o,`queued`),e.tasks.splice(e.tasks.indexOf(o),0,t);else{if(!n.queue)for(let t of i())Ss(e,t,`cancelled`);e.tasks.push(t)}so(e)||ws(e,e.tasks.find(e=>e.state===`queued`))}}let s=e.tasks.filter(e=>e.state!==`active`&&e.state!==`queued`);if(s.length>o.task.keepFinished){let t=new Set(s.slice(0,s.length-o.task.keepFinished));e.tasks=e.tasks.filter(e=>!t.has(e))}return function(e){let t=uo(e);t&&ya(e).outbox.push(t)}(e),ba(e),{ok:!0,reason:null,taskId:a}}function oc(e,t){let[n,r]=t.split(`:`);switch(n){case`zone`:return ns(e,r);case`body`:return y(e,Sa(e,ds(e))),bo(e,e.time+o.body.tick,yo.body,`body`);case`hazard`:return ms(e);case`airway`:return vs(e);case`float`:return os(e,r);case`drift`:return ls(e,r);case`leg`:return ec(e);case`work`:{let t=so(e);return t?ic(e,t):void 0}case`look`:return rs(e);case`judge`:return ps(e),go(e),e.terminal?void 0:bo(e,e.time+o.knowledge.judgeEvery,yo.review,`judge`)}}function sc(e,t,n={}){let r=ya(e).outbox.splice(0),i=n.maxWallMs?performance.now():0,a=0,o=t=>(ba(e),{reason:t,interrupts:r,steps:a});if(e.terminal)return o(`terminal`);if(t.nextDecision&&r.length)return o(`decision`);if(t.nextDecision&&t.untilTime===void 0){let t=function(e){return e.survivor.water.swept||so(e)?null:{id:`idle:${e.time}`,kind:`planComplete`,title:`Nothing planned`,whatChanged:`You have not chosen what to do.`,ifContinue:`You stand where you are while the light goes.`,responses:po(e).concat({label:`Think`,command:null}),eventId:null}}(e);if(t)return r.push(t),o(`decision`)}if(t.untilTime===void 0&&!t.nextDecision)return o(`time`);let s=t.untilTime===void 0?1/0:Math.floor(t.untilTime);for(;;){let c=Co(e),l=c<0?1/0:e.queue[c].t;if(l>s||l===1/0)return s!==1/0&&s>e.time&&es(e,s),o(`time`);if(n.maxSteps!==void 0&&a>=n.maxSteps||n.maxWallMs&&a>0&&performance.now()-i>n.maxWallMs)return o(`budget`);for(es(e,l);c>=0&&e.queue[c].t<=l;){let[t]=e.queue.splice(c,1);ba(e),oc(e,t.id),c=Co(e)}a++;let u=uo(e);if(u&&r.push(u),e.terminal)return o(`terminal`);if(u&&t.nextDecision)return o(`decision`)}}var cc=e=>JSON.parse(JSON.stringify(e.commands)),lc=`cast-adrift-save`,uc=e=>C(S(e)),dc=e=>S({format:lc,schema:2,hash:uc(e),state:e}),fc=class extends Error{constructor(e){super(`This save cannot be opened: ${e}.`),this.name=`CorruptSave`}},pc=Number.isSafeInteger,mc=e=>typeof e==`string`,hc=e=>typeof e==`boolean`,gc=e=>typeof e==`object`&&!!e&&!Array.isArray(e),_c=e=>t=>Array.isArray(t)&&t.every(e),vc=e=>t=>t===null||e(t),yc=e=>t=>gc(t)&&Object.entries(e).every(([e,n])=>n(t[e])),bc=e=>Array.isArray(e)&&e.length===2&&e.every(pc),xc=vc(yc({t0:pc,t1:pc,from:bc,to:bc})),Sc=(...e)=>t=>e.includes(t),Cc={rulesVersion:e=>s.includes(e),seed:pc,fixture:e=>mc(e)&&Object.hasOwn(la,e),time:pc,counters:yc({event:pc,task:pc,interrupt:pc}),survivor:yc({id:mc,pos:bc,face:bc,leg:xc,odometer:pc,ankleSeverity:pc,carrying:vc(mc),alive:hc,activity:mc,climbing:hc,settledAt:pc,ledgers:yc({exertion:pc,ankle:pc,wet:pc,airway:pc}),water:yc({swept:hc,strain:pc,stumbleUntil:pc})}),entities:_c(yc({id:mc,kind:mc,name:mc,massG:pc,pos:bc,heading:pc,state:Sc(`ground`,`carried`,`afloat`,`drifting`,`lost`),drift:xc})),tasks:_c(yc({id:mc,command:gc,kind:mc,label:mc,state:Sc(`active`,`queued`,`done`,`cancelled`,`interrupted`),path:vc(_c(bc)),leg:pc,cleared:pc,work:pc,workDone:pc,workFrom:vc(pc),commandEvent:mc})),queue:_c(yc({t:pc,phase:pc,id:mc})),causes:_c(yc({id:mc,t:pc,kind:mc,causes:_c(mc),text:mc})),refs:gc,ordinals:gc,draws:_c(gc),knowledge:yc({beliefs:gc,measured:hc}),notified:gc,log:_c(yc({id:mc,t:pc,text:mc})),commands:_c(yc({t:pc,command:gc})),terminal:vc(gc),ecology:gc},wc={createWorld:To,observe:oo,preview:function(e,t){let n=bi(e,t),r=n.ok&&(t.type===`drop`||t.type===`pickUp`),i=n.travel+n.work,a=hi(mi(e));return{ok:n.ok,reason:n.reason,label:n.label,eta:n.ok&&t.type!==`cancel`?[Math.round(n.travel*o.knowledge.etaLow+n.work),Math.round(n.travel*o.knowledge.etaHigh+n.work)]:null,path:n.ok?n.path:null,risks:n.ok?[...new Set(n.risks)]:[],cargoAfter:n.cargoAfter.map(e=>e.name),routesAfter:r?function(e,t){let n=I(e),r=e.places.find(e=>e.kind===`channel`);return e.routes.map(i=>{let a=[],o=[];for(let t of i.hazards)t.kind===`tide`&&r!==void 0&&k(ue(i.polyline,t.at).pos,r.pos)<20?a.push({name:r.name,at:t.at,closesIn:e.tide.closesIn,shut:e.tide.closesIn===null}):o.push(t);let s=vi(e,n,i,t,a,o);return o.some(e=>e.kind===`tide`&&e.severity===`danger`)?{...s,status:`closed`}:s.status===`open`&&o.some(e=>e.kind===`tide`)?{...s,status:`closing`}:s})}(e,hi(n.cargoAfter)):null,effort:!n.ok||i===0?null:n.travel===0?t.type===`rest`?`Gets your breath back`:`Little effort`:a>0?`Heavy going`:n.travel>1200?`A long walk on that ankle`:`Steady going`}},actionsAt:function(e,t){let n=[],r=e.survivor,i=mi(e)[0],a=e=>{n.some(t=>t.id===e.id)||n.push(e)},o=()=>{i&&a(Si(e,`drop`,`Drop ${i.name.toLowerCase().replace(`salvaged `,``)}`,{type:`drop`}))};if(t.kind===`route`&&t.routeId){let r=e.routes.find(e=>e.id===t.routeId);return r&&a(Ci(e,r)),o(),n}if(t.kind===`survivor`)return o(),a(Si(e,`rest`,`Rest for 10 minutes`,{type:`rest`,seconds:600})),a(Si(e,`wait`,`Wait 5 minutes`,{type:`wait`,seconds:300})),a(Si(e,`measureTide`,`Time the tide`,{type:`measureTide`})),a(Si(e,`cancel`,`Stop`,{type:`cancel`})),n;if(t.kind===`entity`&&t.entityId){let r=e.entities.find(e=>e.id===t.entityId);return r&&(r.state===`carried`?o():a(Si(e,`pickUp`,`Pick up ${r.name.toLowerCase()}`,{type:`pickUp`,entityId:r.id})),a(Si(e,`inspect`,`Look closely`,{type:`inspect`,target:t})),r.state!==`carried`&&a(Si(e,`moveTo`,`Walk here`,{type:`moveTo`,pos:r.pos}))),n}let s=e.places.filter(e=>e.kind!==`start`).map(e=>({p:e,d:k(e.pos,t.pos)})).filter(e=>e.d<10).sort((e,t)=>e.d-t.d)[0]?.p;for(let n of e.routes)(s?.kind===`camp`||s?.kind===`channel`&&n.hazards.some(e=>e.kind===`tide`&&k(ue(n.polyline,e.at).pos,s.pos)<20)||le(n.polyline,t.pos).d<4&&de(n.polyline)>1)&&a(Ci(e,n));return s?.kind===`shelf`&&a(Si(e,`shelf`,`Wait on the rock shelf`,{type:`wait`,seconds:16200,at:s.pos},`Above the high water line. A long wait.`)),a(Si(e,`moveTo`,`Walk here`,{type:`moveTo`,pos:t.pos})),a(Si(e,`waitHere`,`Wait here 5 minutes`,{type:`wait`,seconds:300,at:t.pos})),e.sea.wet[j(e.grid,t.pos)]>be.Dry&&a(Si(e,`measureTide`,`Time the tide`,{type:`measureTide`})),k(t.pos,r.pos)<4&&o(),n},dispatch:ac,advanceUntil:sc,serialise:dc,restore:function(e){let t;try{t=JSON.parse(e)}catch{throw new fc(`it is not readable`)}if(!gc(t)||t.format!==`cast-adrift-save`)throw new fc(`it is not a Cast Adrift save`);let{schema:n,hash:r,state:i}=t;if(n!==2)throw new fc(`it uses save layout ${String(n)}, this build reads 2`);if(!gc(i))throw new fc(`it has no game in it`);for(let[e,t]of Object.entries(Cc))if(!t(i[e]))throw new fc(`"${e}" is missing or damaged`);let a=i,o=a.entities.filter(e=>e.state===`carried`);if(new Set(a.entities.map(e=>e.id)).size!==a.entities.length||o.length>1||(o[0]?.id??null)!==a.survivor.carrying)throw new fc(`the cargo does not add up`);try{ui(ha(fa(a.fixture,a.seed)),a.ecology)}catch{throw new fc(`the island's wildlife is damaged or from another version`)}if(a.ecology.seed!==a.seed||a.ecology.time!==a.time)throw new fc(`the island's wildlife belongs to another moment`);if(uc(a)!==r)throw new fc(`its contents have changed since it was written`);return ya(a),a},replay:function(e,t,n,r,i){let a=To(e,t,n?{fixture:n}:{});for(let{t:e,command:t}of r){if(e>i)break;e>a.time&&sc(a,{untilTime:e});let n=ac(a,t);if(!n.ok)throw Error(`Replay broke at ${wi(e)}: ${n.reason}`)}return sc(a,{untilTime:i}),a},commandLog:cc,explain:function(e,t){let n=e.causes.find(e=>e.id===t);return n?{eventId:t,text:n.text,causes:Ei(e,t).map(e=>({eventId:e.id,t:e.t,text:e.text}))}:{eventId:t,text:`Nothing is recorded under that name.`,causes:[]}},stateHash:uc},Tc=1e3,Ec=1001,el=1002,tl=1003,nl=1004,rl=1005,il=1006,al=1007,ol=1008,sl=1009,cl=1010,ll=1011,ul=1012,dl=1013,fl=1014,pl=1015,ml=1016,hl=1017,gl=1018,_l=1020,vl=35902,yl=35899,bl=1021,xl=1022,Sl=1023,Cl=1026,wl=1027,Tl=1028,El=1029,eu=1030,tu=1031,nu=1033,ru=33776,iu=33777,au=33778,ou=33779,su=35840,cu=35841,lu=35842,uu=35843,du=36196,fu=37492,pu=37496,mu=37488,hu=37489,gu=37490,_u=37491,vu=37808,yu=37809,bu=37810,xu=37811,Su=37812,Cu=37813,wu=37814,Tu=37815,Eu=37816,ed=37817,td=37818,nd=37819,rd=37820,id=37821,ad=36492,od=36494,sd=36495,cd=36283,ld=36284,ud=36285,dd=36286,fd=2300,pd=2301,md=2302,hd=2303,gd=2400,_d=2401,vd=2402,yd=3200,bd=`srgb`,xd=`srgb-linear`,Sd=`linear`,Cd=`srgb`,wd=7680,Td=35044,Ed=35048,ef=2e3;function tf(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var nf={};function rf(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function af(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function of(...e){e=af(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function sf(...e){e=af(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function cf(...e){let t=e.join(` `);t in nf||(nf[t]=!0,of(...e))}var lf={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},uf=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},df=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ff=Math.PI/180,pf=180/Math.PI;function mf(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(df[e&255]+df[e>>8&255]+df[e>>16&255]+df[e>>24&255]+`-`+df[t&255]+df[t>>8&255]+`-`+df[t>>16&15|64]+df[t>>24&255]+`-`+df[n&63|128]+df[n>>8&255]+`-`+df[n>>16&255]+df[n>>24&255]+df[r&255]+df[r>>8&255]+df[r>>16&255]+df[r>>24&255]).toLowerCase()}function hf(e,t,n){return Math.max(t,Math.min(n,e))}function gf(e,t,n){return(1-n)*e+n*t}function _f(e){return 2**Math.floor(Math.log2(e))}function vf(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var yf=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hf(this.x,e.x,t.x),this.y=hf(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hf(this.x,e,t),this.y=hf(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hf(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hf(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bf=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:of(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hf(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hf(this.x,e.x,t.x),this.y=hf(this.y,e.y,t.y),this.z=hf(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hf(this.x,e,t),this.y=hf(this.y,e,t),this.z=hf(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hf(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xf.copy(this).projectOnVector(e),this.sub(xf)}reflect(e){return this.sub(xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hf(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xf=new G,Sf=new bf,Cf=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return cf(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wf.makeScale(e,t)),this}rotate(e){return cf(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wf.makeRotation(-e)),this}translate(e,t){return cf(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wf=new Cf,Tf=new Cf().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new Cf().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ep=function(){let e={enabled:!0,workingColorSpace:xd,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tp(e.r),e.g=tp(e.g),e.b=tp(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=np(e.r),e.g=np(e.g),e.b=np(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Sd:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xd]:{primaries:t,whitePoint:r,transfer:Sd,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bd},outputColorSpaceConfig:{drawingBufferColorSpace:bd}},[bd]:{primaries:t,whitePoint:r,transfer:Cd,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bd}}}),e}();function tp(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function np(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rp,ip=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rp===void 0&&(rp=tf(`canvas`)),rp.width=e.width,rp.height=e.height;let t=rp.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rp}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tf(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tp(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tp(t[e]/255)*255):t[e]=tp(t[e]);return{data:t,width:e.width,height:e.height}}return of(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ap=0,op=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=mf(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sp(r[t].image)):e.push(sp(r[t]))}else e=sp(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sp(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ip.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(of(`Texture: Unable to serialize Texture.`),{})}var cp=0,lp=new G,up=class e extends uf{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ec,i=Ec,a=il,o=ol,s=Sl,c=sl,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=mf(),this.name=``,this.source=new op(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new yf(0,0),this.repeat=new yf(1,1),this.center=new yf(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cf,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lp).x}get height(){return this.source.getSize(lp).y}get depth(){return this.source.getSize(lp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){of(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?of(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tc:e.x-=Math.floor(e.x);break;case Ec:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Tc:e.y-=Math.floor(e.y);break;case Ec:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};up.DEFAULT_IMAGE=null,up.DEFAULT_MAPPING=300,up.DEFAULT_ANISOTROPY=1;var dp=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=hf(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hf(this.x,e.x,t.x),this.y=hf(this.y,e.y,t.y),this.z=hf(this.z,e.z,t.z),this.w=hf(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hf(this.x,e,t),this.y=hf(this.y,e,t),this.z=hf(this.z,e,t),this.w=hf(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hf(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fp=class extends uf{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:il,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dp(0,0,e,t),this.scissorTest=!1,this.viewport=new dp(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new up({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:il,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new op(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pp=class extends fp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mp=class extends up{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tl,this.minFilter=tl,this.wrapR=Ec,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hp=class extends up{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tl,this.minFilter=tl,this.wrapR=Ec,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gp=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_p.setFromMatrixColumn(e,0).length(),i=1/_p.setFromMatrixColumn(e,1).length(),a=1/_p.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,bp)}lookAt(e,t,n){let r=this.elements;return Cp.subVectors(e,t),Cp.lengthSq()===0&&(Cp.z=1),Cp.normalize(),xp.crossVectors(n,Cp),xp.lengthSq()===0&&(Math.abs(n.z)===1?Cp.x+=1e-4:Cp.z+=1e-4,Cp.normalize(),xp.crossVectors(n,Cp)),xp.normalize(),Sp.crossVectors(Cp,xp),r[0]=xp.x,r[4]=Sp.x,r[8]=Cp.x,r[1]=xp.y,r[5]=Sp.y,r[9]=Cp.y,r[2]=xp.z,r[6]=Sp.z,r[10]=Cp.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_p.set(r[0],r[1],r[2]).length(),o=_p.set(r[4],r[5],r[6]).length(),s=_p.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vp.copy(this);let c=1/a,l=1/o,u=1/s;return vp.elements[0]*=c,vp.elements[1]*=c,vp.elements[2]*=c,vp.elements[4]*=l,vp.elements[5]*=l,vp.elements[6]*=l,vp.elements[8]*=u,vp.elements[9]*=u,vp.elements[10]*=u,t.setFromRotationMatrix(vp),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ef,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ef,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_p=new G,vp=new gp,yp=new G(0,0,0),bp=new G(1,1,1),xp=new G,Sp=new G,Cp=new G,wp=new gp,Tp=new bf,Ep=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(hf(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-hf(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(hf(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-hf(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(hf(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-hf(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:of(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ep.DEFAULT_ORDER=`XYZ`;var em=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tm=0,nm=new G,rm=new bf,im=new gp,am=new G,om=new G,sm=new G,cm=new bf,lm=new G(1,0,0),um=new G(0,1,0),dm=new G(0,0,1),fm={type:`added`},pm={type:`removed`},mm={type:`childadded`,child:null},hm={type:`childremoved`,child:null},gm=!0,_m=!0,vm=class e extends uf{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=mf(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Ep,r=new bf,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gp},normalMatrix:{value:new Cf}}),this.matrix=new gp,this.matrixWorld=new gp,this.matrixAutoUpdate=gm,this.matrixWorldAutoUpdate=_m,this.matrixWorldNeedsUpdate=!1,this.layers=new em,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rm.setFromAxisAngle(e,t),this.quaternion.multiply(rm),this}rotateOnWorldAxis(e,t){return rm.setFromAxisAngle(e,t),this.quaternion.premultiply(rm),this}rotateX(e){return this.rotateOnAxis(lm,e)}rotateY(e){return this.rotateOnAxis(um,e)}rotateZ(e){return this.rotateOnAxis(dm,e)}translateOnAxis(e,t){return nm.copy(e).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lm,e)}translateY(e){return this.translateOnAxis(um,e)}translateZ(e){return this.translateOnAxis(dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(im.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?am.copy(e):am.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),om.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?im.lookAt(om,am,this.up):im.lookAt(am,om,this.up),this.quaternion.setFromRotationMatrix(im),r&&(im.extractRotation(r.matrixWorld),rm.setFromRotationMatrix(im),this.quaternion.premultiply(rm.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?sf(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fm),mm.child=e,this.dispatchEvent(mm),mm.child=null):sf(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),hm.child=e,this.dispatchEvent(hm),hm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),im.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),im.multiply(e.parent.matrixWorld)),e.applyMatrix4(im),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fm),mm.child=e,this.dispatchEvent(mm),mm.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(om,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(om,cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cf(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cf(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cf(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_m}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cf(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_m=e}};vm.DEFAULT_UP=new G(0,1,0);var ym=class extends vm{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bm={type:`move`},xm=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ym,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ym,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ym,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ym;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sm={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Cm={h:0,s:0,l:0},wm={h:0,s:0,l:0};function Tm(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bd){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ep.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ep.workingColorSpace){return this.r=e,this.g=t,this.b=n,ep.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ep.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=hf(t,0,1),n=hf(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Tm(i,r,e+1/3),this.g=Tm(i,r,e),this.b=Tm(i,r,e-1/3)}return ep.colorSpaceToWorking(this,r),this}setStyle(e,t=bd){function n(t){t!==void 0&&parseFloat(t)<1&&of(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:of(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);of(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bd){let n=Sm[e.toLowerCase()];return n===void 0?of(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tp(e.r),this.g=tp(e.g),this.b=tp(e.b),this}copyLinearToSRGB(e){return this.r=np(e.r),this.g=np(e.g),this.b=np(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bd){return ep.workingToColorSpace(Em.copy(this),e),Math.round(hf(Em.r*255,0,255))*65536+Math.round(hf(Em.g*255,0,255))*256+Math.round(hf(Em.b*255,0,255))}getHexString(e=bd){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ep.workingColorSpace){ep.workingToColorSpace(Em.copy(this),t);let n=Em.r,r=Em.g,i=Em.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ep.workingColorSpace){return ep.workingToColorSpace(Em.copy(this),t),e.r=Em.r,e.g=Em.g,e.b=Em.b,e}getStyle(e=bd){ep.workingToColorSpace(Em.copy(this),e);let t=Em.r,n=Em.g,r=Em.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Cm),this.setHSL(Cm.h+e,Cm.s+t,Cm.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cm),e.getHSL(wm),Cm.s===0&&(Cm.h=wm.h),wm.s===0&&(wm.h=Cm.h);let n=gf(Cm.h,wm.h,t),r=gf(Cm.s,wm.s,t),i=gf(Cm.l,wm.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Em=new K;K.NAMES=Sm;var eh=class extends vm{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ep,this.environmentIntensity=1,this.environmentRotation=new Ep,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},th=new G,nh=new G,rh=new G,ih=new G,ah=new G,oh=new G,sh=new G,ch=new G,lh=new G,uh=new G,dh=new dp,fh=new dp,ph=new dp,mh=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),th.subVectors(e,t),r.cross(th);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){th.subVectors(r,t),nh.subVectors(n,t),rh.subVectors(e,t);let a=th.dot(th),o=th.dot(nh),s=th.dot(rh),c=nh.dot(nh),l=nh.dot(rh),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ih)!==null&&ih.x>=0&&ih.y>=0&&ih.x+ih.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ih)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ih.x),s.addScaledVector(a,ih.y),s.addScaledVector(o,ih.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dh,i.x),a.addScaledVector(fh,i.y),a.addScaledVector(ph,i.z),a}static isFrontFacing(e,t,n,r){return th.subVectors(n,t),nh.subVectors(e,t),th.cross(nh).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return th.subVectors(this.c,this.b),nh.subVectors(this.a,this.b),th.cross(nh).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ah.subVectors(r,n),oh.subVectors(i,n),ch.subVectors(e,n);let s=ah.dot(ch),c=oh.dot(ch);if(s<=0&&c<=0)return t.copy(n);lh.subVectors(e,r);let l=ah.dot(lh),u=oh.dot(lh);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ah,a);uh.subVectors(e,i);let f=ah.dot(uh),p=oh.dot(uh);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oh,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sh.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sh,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ah,a).addScaledVector(oh,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hh=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_h.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_h.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_h.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_h):_h.fromBufferAttribute(r,t),_h.applyMatrix4(e.matrixWorld),this.expandByPoint(_h);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vh.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vh.copy(e.boundingBox)),vh.applyMatrix4(e.matrixWorld),this.union(vh)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_h),_h.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Th),Eh.subVectors(this.max,Th),yh.subVectors(e.a,Th),bh.subVectors(e.b,Th),xh.subVectors(e.c,Th),!rg(ng,yh,bh,xh,Eh)))return!1;Sh.subVectors(bh,yh),Ch.subVectors(xh,bh),wh.subVectors(yh,xh);let t=[0,-Sh.z,Sh.y,0,-Ch.z,Ch.y,0,-wh.z,wh.y,Sh.z,0,-Sh.x,Ch.z,0,-Ch.x,wh.z,0,-wh.x,-Sh.y,Sh.x,0,-Ch.y,Ch.x,0,-wh.y,wh.x,0];return rg(t,yh,bh,xh,Eh)?(eg.crossVectors(Sh,Ch),t=[eg.x,eg.y,eg.z],rg(t,yh,bh,xh,Eh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_h).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_h).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gh[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gh[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gh[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gh[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gh[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gh[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gh[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gh[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gh)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gh=[new G,new G,new G,new G,new G,new G,new G,new G],_h=new G,vh=new hh,yh=new G,bh=new G,xh=new G,Sh=new G,Ch=new G,wh=new G,Th=new G,Eh=new G,eg=new G,tg=new G,ng=[1,0,0,0,1,0,0,0,1];function rg(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tg.fromArray(e,a);let o=i.x*Math.abs(tg.x)+i.y*Math.abs(tg.y)+i.z*Math.abs(tg.z),s=t.dot(tg),c=n.dot(tg),l=r.dot(tg);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ig=new G,ag=new yf,og=0,sg=class extends uf{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=pl,this.version=0,this._normalizationScale=e===void 0?void 0:vf(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ag.fromBufferAttribute(this,t),ag.applyMatrix3(e),this.setXY(t,ag.x,ag.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ig.fromBufferAttribute(this,t),ig.applyMatrix3(e),this.setXYZ(t,ig.x,ig.y,ig.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ig.fromBufferAttribute(this,t),ig.applyMatrix4(e),this.setXYZ(t,ig.x,ig.y,ig.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ig.fromBufferAttribute(this,t),ig.applyNormalMatrix(e),this.setXYZ(t,ig.x,ig.y,ig.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ig.fromBufferAttribute(this,t),ig.transformDirection(e),this.setXYZ(t,ig.x,ig.y,ig.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},cg=class extends sg{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lg=class extends sg{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ug=class extends sg{constructor(e,t,n){super(new Float32Array(e),t,n)}},dg=new hh,fg=new G,pg=new G,mg=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?dg.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fg.subVectors(e,this.center);let t=fg.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fg,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fg.copy(e.center).add(pg)),this.expandByPoint(fg.copy(e.center).sub(pg)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hg=0,gg=new gp,_g=new vm,vg=new G,yg=new hh,bg=new hh,xg=new G,Sg=new G,Cg=new G,wg=class e extends uf{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=mf(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?lg:cg)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Cf().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gg.makeRotationFromQuaternion(e),this.applyMatrix4(gg),this}rotateX(e){return gg.makeRotationX(e),this.applyMatrix4(gg),this}rotateY(e){return gg.makeRotationY(e),this.applyMatrix4(gg),this}rotateZ(e){return gg.makeRotationZ(e),this.applyMatrix4(gg),this}translate(e,t,n){return gg.makeTranslation(e,t,n),this.applyMatrix4(gg),this}scale(e,t,n){return gg.makeScale(e,t,n),this.applyMatrix4(gg),this}lookAt(e){return _g.lookAt(e),_g.updateMatrix(),this.applyMatrix4(_g.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vg).negate(),this.translate(vg.x,vg.y,vg.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ug(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&of(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)sf(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yg.setFromBufferAttribute(n),this.morphTargetsRelative?(Sg.addVectors(this.boundingBox.min,yg.min),Cg.addVectors(this.boundingBox.max,yg.max),this.boundingBox.expandByPoint(Sg),this.boundingBox.expandByPoint(Cg)):(this.boundingBox.expandByPoint(yg.min),this.boundingBox.expandByPoint(yg.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sf(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mg);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)sf(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(yg.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bg.setFromBufferAttribute(n),this.morphTargetsRelative?(Sg.addVectors(yg.min,bg.min),Cg.addVectors(yg.max,bg.max),yg.expandByPoint(Sg),yg.expandByPoint(Cg)):(yg.expandByPoint(bg.min),yg.expandByPoint(bg.max))}yg.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xg.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xg));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xg.fromBufferAttribute(a,t),o&&(vg.fromBufferAttribute(e,t),xg.add(vg)),r=Math.max(r,n.distanceToSquared(xg))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&sf(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){sf(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new sg(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new yf,p=new yf,m=new yf,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new sg(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xg.fromBufferAttribute(e,t),xg.normalize(),e.setXYZ(t,xg.x,xg.y,xg.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sg(a,r,i)}if(this.index===null)return of(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tg=new G,Eg=new G,e_=new Cf,t_=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Tg.subVectors(n,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Tg),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e_.getNormalMatrix(e),r=this.coplanarPoint(Tg).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n_=0,r_=class extends uf{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=mf(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wd,this.stencilZFail=wd,this.stencilZPass=wd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){of(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?of(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new t_().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new yf().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yf().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},i_=new G,a_=new G,o_=new G,s_=new G,c_=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,i_)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=i_.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(i_.copy(this.origin).addScaledVector(this.direction,t),i_.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){a_.copy(e).add(t).multiplyScalar(.5),o_.copy(t).sub(e).normalize(),s_.copy(this.origin).sub(a_);let i=e.distanceTo(t)*.5,a=-this.direction.dot(o_),o=s_.dot(this.direction),s=-s_.dot(o_),c=s_.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(a_).addScaledVector(o_,d),f}intersectSphere(e,t){if(e.radius<0)return null;i_.subVectors(e.center,this.origin);let n=i_.dot(this.direction),r=i_.dot(i_)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,i_)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,R=O-P*A,te=k-F*A,z=j-P*N,B=M-F*N,ne=z*te-B*R,re=L*B-ee*z,ie=R*ee-te*L;if(r){if(ne<0||re<0||ie<0)return null}else if((ne<0||re<0||ie<0)&&(ne>0||re>0||ie>0))return null;let ae=ne+re+ie;if(ae===0)return null;let oe=I*(ne*D+re*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},l_=class extends r_{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ep,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},u_=new gp,d_=new c_,f_=new mg,p_=new G,m_=new G,h_=new G,g_=new G,__=new G,v_=new G,y_=new G,b_=new yf,x_=new yf,S_=new yf,C_=new dp,w_=new dp,T_=new G,E_=new G,e1=class extends vm{constructor(e=new wg,t=new l_){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){w_.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(C_.fromBufferAttribute(a[e],t),o?w_.addScaledVector(C_,r):w_.addScaledVector(C_.sub(n),r))}n.add(w_)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),f_.copy(n.boundingSphere),f_.applyMatrix4(i),d_.copy(e.ray).recast(e.near),f_.containsPoint(d_.origin)===!1&&(d_.intersectSphere(f_,p_)===null||d_.origin.distanceToSquared(p_)>(e.far-e.near)**2)||(u_.copy(i).invert(),d_.copy(e.ray).applyMatrix4(u_),(n.boundingBox===null||d_.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,d_)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=t1(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=t1(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=t1(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=t1(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function t1(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,m_),e.getVertexAttribute(`position`,c,h_),e.getVertexAttribute(`position`,l,g_);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;E_.copy(s),E_.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(E_);return c<n.near||c>n.far?null:{distance:c,point:E_.clone(),object:e}}(e,t,n,r,m_,h_,g_,T_);if(u){let t=new G;mh.getBarycoord(T_,m_,h_,g_,t),i&&(e.getVertexAttribute(`uv`,s,b_),e.getVertexAttribute(`uv`,c,x_),e.getVertexAttribute(`uv`,l,S_),u.uv=new yf().addScaledVector(b_,t.x).addScaledVector(x_,t.y).addScaledVector(S_,t.z)),a&&(e.getVertexAttribute(`uv1`,s,b_),e.getVertexAttribute(`uv1`,c,x_),e.getVertexAttribute(`uv1`,l,S_),u.uv1=new yf().addScaledVector(b_,t.x).addScaledVector(x_,t.y).addScaledVector(S_,t.z)),o&&(e.getVertexAttribute(`normal`,s,__),e.getVertexAttribute(`normal`,c,v_),e.getVertexAttribute(`normal`,l,y_),u.normal=new G().addScaledVector(__,t.x).addScaledVector(v_,t.y).addScaledVector(y_,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};mh.getNormal(m_,h_,g_,n.normal),u.face=n,u.barycoord=t}return u}var n1=class extends up{constructor(e=null,t=1,n=1,r,i,a,o,s,c=tl,l=tl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},r1=class extends sg{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},i1=new gp,a1=new gp,o1=[],s1=new hh,c1=new gp,l1=new e1,u1=new mg,d1=class extends e1{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new r1(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,c1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hh),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,i1),s1.copy(e.boundingBox).applyMatrix4(i1),this.boundingBox.union(s1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mg),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,i1),u1.copy(e.boundingSphere).applyMatrix4(i1),this.boundingSphere.union(u1)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(l1.geometry=this.geometry,l1.material=this.material,l1.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),u1.copy(this.boundingSphere),u1.applyMatrix4(n),e.ray.intersectsSphere(u1)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,i1),a1.multiplyMatrices(n,i1),l1.matrixWorld=a1,l1.raycast(e,o1);for(let e=0,n=o1.length;e<n;e++){let n=o1[e];n.instanceId=i,n.object=this,t.push(n)}o1.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new r1(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new n1(new Float32Array(r*this.count),r,this.count,Tl,pl));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},f1=new mg,p1=new yf(.5,.5),m1=new G,h1=class{constructor(e=new t_,t=new t_,n=new t_,r=new t_,i=new t_,a=new t_){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ef,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),f1.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),f1.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(f1)}intersectsSprite(e){return f1.center.set(0,0,0),f1.radius=.7071067811865476+p1.distanceTo(e.center),f1.applyMatrix4(e.matrixWorld),this.intersectsSphere(f1)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(m1.x=r.normal.x>0?e.max.x:e.min.x,m1.y=r.normal.y>0?e.max.y:e.min.y,m1.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(m1)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},g1=new gp,_1=class e{constructor(){this.coordinateSystem=ef,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];g1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new h1),n[e].setFromProjectionMatrix(g1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new h1),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},v1=class extends up{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},y1=class extends up{constructor(e,t,n=fl,r,i,a,o=tl,s=tl,c,l=Cl,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new op(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},b1=class extends y1{constructor(e,t=fl,n=301,r,i,a=tl,o=tl,s,c=Cl){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},x1=class extends up{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},S1=class e extends wg{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ug(c,3)),this.setAttribute(`normal`,new ug(l,3)),this.setAttribute(`uv`,new ug(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},C1=class e extends wg{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new yf;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ug(a,3)),this.setAttribute(`normal`,new ug(o,3)),this.setAttribute(`uv`,new ug(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},w1=class e extends wg{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ug(u,3)),this.setAttribute(`normal`,new ug(d,3)),this.setAttribute(`uv`,new ug(f,2));function _(n){let i=p,a=new yf,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},T1=class e extends w1{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},E1=class e extends wg{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new yf,s=new yf,c=new yf;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ug(i,3)),this.setAttribute(`normal`,new ug(i.slice(),3)),this.setAttribute(`uv`,new ug(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},e0=class e extends E1{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},t0=class e extends E1{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},n0=class e extends E1{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},r0=class e extends wg{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ug(p,3)),this.setAttribute(`normal`,new ug(m,3)),this.setAttribute(`uv`,new ug(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},i0=class e extends wg{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new yf;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ug(s,3)),this.setAttribute(`normal`,new ug(c,3)),this.setAttribute(`uv`,new ug(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},a0=class e extends E1{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},o0=class e extends wg{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ug(c,3)),this.setAttribute(`normal`,new ug(l,3)),this.setAttribute(`uv`,new ug(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function s0(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(l0(i))i.isRenderTargetTexture?(of(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(l0(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function c0(e){let t={};for(let n=0;n<e.length;n++){let r=s0(e[n]);for(let e in r)t[e]=r[e]}return t}function l0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function u0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ep.workingColorSpace}var d0={clone:s0,merge:c0},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,m0=class extends r_{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=s0(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new yf().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dp().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Cf().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gp().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},h0=class extends m0{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},g0=class extends r_{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new yf(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ep,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_0=class extends r_{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},v0=class extends r_{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function y0(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function b0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var x0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},S0=class extends x0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _d:i=e,o=2*t-n;break;case vd:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _d:a=e,s=2*n-t;break;case vd:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},C0=class extends x0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},w0=class extends x0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},T0=class extends x0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tv(n,t,g,y,r);i[p]=E0(x,o,_,b,m)}return i}};function E0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ev(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tv(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=E0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ev(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nv=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=y0(t,this.TimeBufferType),this.values=y0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:y0(e.times,Array),values:y0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),b0(e.settings)&&(n.settings={inTangents:y0(e.settings.inTangents,Array),outTangents:y0(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new w0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new C0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new S0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new T0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fd:t=this.InterpolantFactoryMethodDiscrete;break;case pd:t=this.InterpolantFactoryMethodLinear;break;case md:t=this.InterpolantFactoryMethodSmooth;break;case hd:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return of(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fd;case this.InterpolantFactoryMethodLinear:return pd;case this.InterpolantFactoryMethodSmooth:return md;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;b0(this.settings)&&(rv(this.settings.inTangents,e),rv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;b0(this.settings)&&(iv(this.settings.inTangents,e),iv(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(sf(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(sf(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){sf(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){sf(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){sf(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===md,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,b0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rv(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function iv(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nv.prototype.ValueTypeName=``,nv.prototype.TimeBufferType=Float32Array,nv.prototype.ValueBufferType=Float32Array,nv.prototype.DefaultInterpolation=pd;var av=class extends nv{constructor(e,t,n){super(e,t,n)}};av.prototype.ValueTypeName=`bool`,av.prototype.ValueBufferType=Array,av.prototype.DefaultInterpolation=fd,av.prototype.InterpolantFactoryMethodLinear=void 0,av.prototype.InterpolantFactoryMethodSmooth=void 0;var ov=class extends nv{constructor(e,t,n,r){super(e,t,n,r)}};ov.prototype.ValueTypeName=`color`;var sv=class extends nv{constructor(e,t,n,r){super(e,t,n,r)}};sv.prototype.ValueTypeName=`number`;var cv=class extends x0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bf.slerpFlat(i,0,a,c-o,a,c,s);return i}},lv=class extends nv{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cv(this.times,this.values,this.getValueSize(),e)}};lv.prototype.ValueTypeName=`quaternion`,lv.prototype.InterpolantFactoryMethodSmooth=void 0;var uv=class extends nv{constructor(e,t,n){super(e,t,n)}};uv.prototype.ValueTypeName=`string`,uv.prototype.ValueBufferType=Array,uv.prototype.DefaultInterpolation=fd,uv.prototype.InterpolantFactoryMethodLinear=void 0,uv.prototype.InterpolantFactoryMethodSmooth=void 0;var dv=class extends nv{constructor(e,t,n,r){super(e,t,n,r)}};dv.prototype.ValueTypeName=`vector`;var fv=class extends vm{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pv=class extends fv{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vm.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mv=new gp,hv=new G,gv=new G,_v=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yf(512,512),this.mapType=sl,this.map=null,this.mapPass=null,this.matrix=new gp,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new h1,this._frameExtents=new yf(1,1),this._viewportCount=1,this._viewports=[new dp(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hv.setFromMatrixPosition(e.matrixWorld),t.position.copy(hv),gv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mv,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vv=new G,yv=new bf,bv=new G,xv=class extends vm{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gp,this.projectionMatrix=new gp,this.projectionMatrixInverse=new gp,this.coordinateSystem=ef,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vv,yv,bv),bv.x===1&&bv.y===1&&bv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vv,yv,bv.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vv,yv,bv),bv.x===1&&bv.y===1&&bv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vv,yv,bv.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sv=new G,Cv=new yf,wv=new yf,Tv=class extends xv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pf*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sv.x,Sv.y).multiplyScalar(-e/Sv.z),Sv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sv.x,Sv.y).multiplyScalar(-e/Sv.z)}getViewSize(e,t){return this.getViewBounds(e,Cv,wv),t.subVectors(wv,Cv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ff*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ev=class extends xv{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ey=class extends _v{constructor(){super(new Ev(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ty=class extends fv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vm.DEFAULT_UP),this.updateMatrix(),this.target=new vm,this.shadow=new ey}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ny=-90,ry=1,iy=class extends vm{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tv(ny,ry,e,t);r.layers=this.layers,this.add(r);let i=new Tv(ny,ry,e,t);i.layers=this.layers,this.add(i);let a=new Tv(ny,ry,e,t);a.layers=this.layers,this.add(a);let o=new Tv(ny,ry,e,t);o.layers=this.layers,this.add(o);let s=new Tv(ny,ry,e,t);s.layers=this.layers,this.add(s);let c=new Tv(ny,ry,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ay=class extends Tv{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oy=RegExp(`[\\[\\]\\.:\\/]`,`g`),sy=`[^\\[\\]\\.:\\/]`,cy=`((?:WC+[\\/:])*)`.replace(`WC`,sy),ly=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sy),uy=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sy),dy=RegExp(`^`+cy+`([^\\[\\]:\\/]+)?`+ly+uy+`$`),fy=[`material`,`materials`,`bones`,`map`],py=[`__proto__`,`constructor`,`prototype`],my=class{constructor(e,t,n){let r=n||hy.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hy=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(oy,``)}static parseTrackName(e){let t=dy.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fy.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){of(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(py.includes(r)||py.includes(n.objectIndex)||py.includes(i)||py.includes(a)){sf(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){sf(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){sf(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){sf(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){sf(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){sf(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){sf(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){sf(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){sf(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){sf(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){sf(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){sf(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hy.Composite=my,hy.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hy.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hy.prototype.GetterByBindingType=[hy.prototype._getValue_direct,hy.prototype._getValue_array,hy.prototype._getValue_arrayElement,hy.prototype._getValue_toArray],hy.prototype.SetterByBindingTypeAndVersioning=[[hy.prototype._setValue_direct,hy.prototype._setValue_direct_setNeedsUpdate,hy.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hy.prototype._setValue_array,hy.prototype._setValue_array_setNeedsUpdate,hy.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hy.prototype._setValue_arrayElement,hy.prototype._setValue_arrayElement_setNeedsUpdate,hy.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hy.prototype._setValue_fromArray,hy.prototype._setValue_fromArray_setNeedsUpdate,hy.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gy=new gp,_y=class{constructor(e,t,n=0,r=1/0){this.ray=new c_(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new em,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):sf(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return gy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gy),this}intersectObject(e,t=!0,n=[]){return yy(e,this,n,t),n.sort(vy),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)yy(e[r],this,n,t);return n.sort(vy),n}};function vy(e,t){return e.distance-t.distance}function yy(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)yy(r[e],t,n,!0)}}function by(e,t,n,r){let i=function(e){switch(e){case sl:case cl:return{byteLength:1,components:1};case ul:case ll:case ml:return{byteLength:2,components:1};case hl:case gl:return{byteLength:2,components:4};case fl:case dl:case pl:return{byteLength:4,components:1};case vl:case yl:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case bl:return e*t;case Tl:case El:return e*t/i.components*i.byteLength;case eu:case tu:return e*t*2/i.components*i.byteLength;case xl:return e*t*3/i.components*i.byteLength;case Sl:case nu:return e*t*4/i.components*i.byteLength;case ru:case iu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case au:case ou:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cu:case uu:return Math.max(e,16)*Math.max(t,8)/4;case su:case lu:return Math.max(e,8)*Math.max(t,8)/2;case du:case fu:case mu:case hu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pu:case gu:case _u:case vu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case bu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Su:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Cu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Eu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ed:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case td:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case id:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ad:case od:case sd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cd:case ld:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ud:case dd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?of(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function xy(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sy(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Cy={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},wy=class extends pp{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new v1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new S1(5,5,5),i=new m0({name:`CubemapFromEquirect`,uniforms:s0(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new e1(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=il),new iy(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ty=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new iy(1,10,null),this._boxMesh=new e1(new S1(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=n2(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t2(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n2(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t2(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ey(e,t,n){return new wy(e,{minFilter:ol,generateMipmaps:t,type:ml,colorSpace:xd,depthBuffer:n})}function e2(e,t,n){return new m0({name:e,uniforms:t,vertexShader:Cy.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t2(e){return e2(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function n2(e){return e2(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r2=256,i2=256,a2=512,o2=class{constructor(e){this._cubeMapGenerator=new Ty(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_f(6/i),16),r2),o=Math.min(2*a,i2),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ey(a,!1,!1),n.texture.minFilter=il);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=e2(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_f(n),i2),a2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ey(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cf},alphaMap:{value:null},alphaMapTransform:{value:new Cf},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cf}},envmap:{envMap:{value:null},envMapRotation:{value:new Cf},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cf}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cf}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cf},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cf},normalScale:{value:new yf(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cf},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cf}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cf}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cf}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cf},alphaTest:{value:0},uvTransform:{value:new Cf}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new yf(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cf},alphaMap:{value:null},alphaMapTransform:{value:new Cf},alphaTest:{value:0}}},s2={basic:{uniforms:c0([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:Cy.meshbasic_vert,fragmentShader:Cy.meshbasic_frag},lambert:{uniforms:c0([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Cy.meshlambert_vert,fragmentShader:Cy.meshlambert_frag},phong:{uniforms:c0([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cy.meshphong_vert,fragmentShader:Cy.meshphong_frag},standard:{uniforms:c0([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cy.meshphysical_vert,fragmentShader:Cy.meshphysical_frag},toon:{uniforms:c0([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new K(0)}}]),vertexShader:Cy.meshtoon_vert,fragmentShader:Cy.meshtoon_frag},matcap:{uniforms:c0([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:Cy.meshmatcap_vert,fragmentShader:Cy.meshmatcap_frag},points:{uniforms:c0([q.points,q.fog]),vertexShader:Cy.points_vert,fragmentShader:Cy.points_frag},dashed:{uniforms:c0([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cy.linedashed_vert,fragmentShader:Cy.linedashed_frag},depth:{uniforms:c0([q.common,q.displacementmap]),vertexShader:Cy.depth_vert,fragmentShader:Cy.depth_frag},normal:{uniforms:c0([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:Cy.meshnormal_vert,fragmentShader:Cy.meshnormal_frag},sprite:{uniforms:c0([q.sprite,q.fog]),vertexShader:Cy.sprite_vert,fragmentShader:Cy.sprite_frag},background:{uniforms:{uvTransform:{value:new Cf},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cy.background_vert,fragmentShader:Cy.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cf}},vertexShader:Cy.backgroundCube_vert,fragmentShader:Cy.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cy.cube_vert,fragmentShader:Cy.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cy.equirect_vert,fragmentShader:Cy.equirect_frag},distance:{uniforms:c0([q.common,q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cy.distance_vert,fragmentShader:Cy.distance_frag},shadow:{uniforms:c0([q.lights,q.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Cy.shadow_vert,fragmentShader:Cy.shadow_frag}};s2.physical={uniforms:c0([s2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cf},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cf},clearcoatNormalScale:{value:new yf(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cf},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Cf},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cf},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cf},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cf},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cf},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cf},transmissionSamplerSize:{value:new yf},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cf},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cf},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cf},anisotropyVector:{value:new yf},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cf}}]),vertexShader:Cy.meshphysical_vert,fragmentShader:Cy.meshphysical_frag};var c2={r:0,b:0,g:0},l2=new gp,u2=new Cf;u2.set(-1,0,0,0,1,0,0,0,1);function d2(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new o2(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(c2,u0(e)),n.buffers.color.setClear(c2.r,c2.g,c2.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new e1(new S1(1,1,1),new m0({name:`BackgroundCubeMaterial`,uniforms:s0(s2.backgroundCube.uniforms),vertexShader:s2.backgroundCube.vertexShader,fragmentShader:s2.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(u2),l.material.toneMapped=ep.getTransfer(i.colorSpace)!==Cd,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new e1(new r0(2,2),new m0({name:`BackgroundMaterial`,uniforms:s0(s2.background.uniforms),vertexShader:s2.background.vertexShader,fragmentShader:s2.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ep.getTransfer(i.colorSpace)!==Cd,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function f2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function p2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function m2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(of(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&of(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&of(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function h2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new t_,s=new Cf,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var g2=256,_2=3,v2=20,y2=256,b2=16,x2=3,S2=new G,C2=new K,w2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ty(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=S2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(C2));let h=new iy(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g2,_f(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?g2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ey(e,!1,!1),n=Math.log2(e)-_2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ey(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e2(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=e2(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/b2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-x2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(y2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e2(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function T2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new w2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new w2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new wy(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function E2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cf(`WebGLRenderer: `+e+` extension not supported.`),t}}}function e4(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lg:cg)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function t4(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function n4(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:sf(`WebGLInfo: Unknown draw mode:`,r)}}}}function r4(e,t,n){let r=new WeakMap,i=new dp;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mp(h,p,m,u);g.type=pl,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new yf(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function i4(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var a4={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function o4(e,t,n,r,i,a){let o=new pp(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wg;u.setAttribute(`position`,new ug([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ug([0,2,0,0,2,0],2));let d=new h0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new e1(u,d),p=new Ev(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pp(t,n,{type:ml,depthBuffer:!1,stencilBuffer:!1}),c=new pp(t,n,{type:ml,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new y1(t,n),a===!0&&(l.format=wl,l.type=_l)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ep.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=a4[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var s4=new up,c4=new y1(1,1),l4=new b1(1),u4=new mp,d4=new hp,f4=new v1,p4=[],m4=[],h4=new Float32Array(16),g4=new Float32Array(9),_4=new Float32Array(4);function v4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=p4[i];if(a===void 0&&(a=new Float32Array(i),p4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function y4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function b4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function x4(e,t){let n=m4[t];n===void 0&&(n=new Int32Array(t),m4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function S4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function C4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(y4(n,t))return;e.uniform2fv(this.addr,t),b4(n,t)}}function w4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(y4(n,t))return;e.uniform3fv(this.addr,t),b4(n,t)}}function T4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(y4(n,t))return;e.uniform4fv(this.addr,t),b4(n,t)}}function E4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(y4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),b4(n,t)}else{if(y4(n,r))return;_4.set(r),e.uniformMatrix2fv(this.addr,!1,_4),b4(n,r)}}function e3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(y4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),b4(n,t)}else{if(y4(n,r))return;g4.set(r),e.uniformMatrix3fv(this.addr,!1,g4),b4(n,r)}}function t3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(y4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),b4(n,t)}else{if(y4(n,r))return;h4.set(r),e.uniformMatrix4fv(this.addr,!1,h4),b4(n,r)}}function n3(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function r3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(y4(n,t))return;e.uniform2iv(this.addr,t),b4(n,t)}}function i3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(y4(n,t))return;e.uniform3iv(this.addr,t),b4(n,t)}}function a3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(y4(n,t))return;e.uniform4iv(this.addr,t),b4(n,t)}}function o3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function s3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(y4(n,t))return;e.uniform2uiv(this.addr,t),b4(n,t)}}function c3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(y4(n,t))return;e.uniform3uiv(this.addr,t),b4(n,t)}}function l3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(y4(n,t))return;e.uniform4uiv(this.addr,t),b4(n,t)}}function u3(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function d3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?u3(c4):s4,n.setTexture2D(t||a,i)}function f3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||d4,i)}function p3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?u3(l4):f4,n.setTextureCube(t||a,i)}function m3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||u4,i)}function h3(e,t){e.uniform1fv(this.addr,t)}function g3(e,t){let n=v4(t,this.size,2);e.uniform2fv(this.addr,n)}function _3(e,t){let n=v4(t,this.size,3);e.uniform3fv(this.addr,n)}function v3(e,t){let n=v4(t,this.size,4);e.uniform4fv(this.addr,n)}function y3(e,t){let n=v4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function b3(e,t){let n=v4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function x3(e,t){let n=v4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function S3(e,t){e.uniform1iv(this.addr,t)}function C3(e,t){e.uniform2iv(this.addr,t)}function w3(e,t){e.uniform3iv(this.addr,t)}function T3(e,t){e.uniform4iv(this.addr,t)}function E3(e,t){e.uniform1uiv(this.addr,t)}function e6(e,t){e.uniform2uiv(this.addr,t)}function t6(e,t){e.uniform3uiv(this.addr,t)}function n6(e,t){e.uniform4uiv(this.addr,t)}function r6(e,t,n){let r=this.cache,i=t.length,a=x4(n,i),o;y4(r,a)||(e.uniform1iv(this.addr,a),b4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?u3(c4):s4;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function i6(e,t,n){let r=this.cache,i=t.length,a=x4(n,i);y4(r,a)||(e.uniform1iv(this.addr,a),b4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||d4,a[e])}function a6(e,t,n){let r=this.cache,i=t.length,a=x4(n,i),o;y4(r,a)||(e.uniform1iv(this.addr,a),b4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?u3(l4):f4;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function o6(e,t,n){let r=this.cache,i=t.length,a=x4(n,i);y4(r,a)||(e.uniform1iv(this.addr,a),b4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||u4,a[e])}var s6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return S4;case 35664:return C4;case 35665:return w4;case 35666:return T4;case 35674:return E4;case 35675:return e3;case 35676:return t3;case 5124:case 35670:return n3;case 35667:case 35671:return r3;case 35668:case 35672:return i3;case 35669:case 35673:return a3;case 5125:return o3;case 36294:return s3;case 36295:return c3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return d3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}(t.type)}},c6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return h3;case 35664:return g3;case 35665:return _3;case 35666:return v3;case 35674:return y3;case 35675:return b3;case 35676:return x3;case 5124:case 35670:return S3;case 35667:case 35671:return C3;case 35668:case 35672:return w3;case 35669:case 35673:return T3;case 5125:return E3;case 36294:return e6;case 36295:return t6;case 36296:return n6;case 35678:case 36198:case 36298:case 36306:case 35682:return r6;case 35679:case 36299:case 36307:return i6;case 35680:case 36300:case 36308:case 36293:return a6;case 36289:case 36303:case 36311:case 36292:return o6}}(t.type)}},l6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u6=/(\w+)(\])?(\[|\.)?/g;function d6(e,t){e.seq.push(t),e.map[t.id]=t}function f6(e,t,n){let r=e.name,i=r.length;for(u6.lastIndex=0;;){let a=u6.exec(r),o=u6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d6(n,l===void 0?new s6(s,e,t):new c6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l6(s),d6(n,e)),n=e}}}var p6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h6=37297,g6=0,_6=new Cf;function v6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var y6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},b6=new G;function x6(e){return e!==``}function S6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w6=/^[ \t]*#include +<([\w\d./]+)>/gm;function T6(e){return e.replace(w6,E6)}function E6(e,t){let n=Cy[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T6(n)}var eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tb(e){return e.replace(eb,nb)}function nb(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function rb(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ib={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ab={302:`ENVMAP_MODE_REFRACTION`},ob={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ib[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ab[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ob[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x6).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x6).join(`
`)).length>0&&(g+=`
`)):(h=[rb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x6).join(`
`),g=[rb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cy.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=y6[t];return n===void 0?(of(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cy.colorspace_pars_fragment,function(e,t){let n=function(e){ep._getMatrix(_6,ep.workingColorSpace,e);let t=`mat3( ${_6.elements.map(e=>e.toFixed(4))} )`;switch(ep.getTransfer(e)){case Sd:return[t,`LinearTransferOETF`];case Cd:return[t,`sRGBTransferOETF`];default:return of(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ep.getLuminanceCoefficients(b6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b6.x.toFixed(4)}, ${b6.y.toFixed(4)}, ${b6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x6).join(`
`)),o=T6(o),o=S6(o,n),o=C6(o,n),s=T6(s),s=S6(s,n),s=C6(s,n),o=tb(o),s=tb(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=m6(i,i.VERTEX_SHADER,v),x=m6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=v6(i,b,`vertex`),n=v6(i,x,`fragment`);sf(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):of(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new p6(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,h6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cb=0,lb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ub(e),t.set(e,n)),n}},ub=class{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}};function db(e,t,n,r,i,a){let o=new em,s=new lb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&of(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=s2[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,ee=L&&x.isPMREMTexture===!0,R=!!i.aoMap,te=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,ne=!!i.displacementMap,re=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,V=se&&!!i.clearcoatMap,he=se&&!!i.clearcoatNormalMap,ge=se&&!!i.clearcoatRoughnessMap,H=ce&&!!i.diffuseRoughnessMap,_e=de&&!!i.iridescenceMap,ve=de&&!!i.iridescenceThicknessMap,ye=fe&&!!i.sheenColorMap,U=fe&&!!i.sheenRoughnessMap,be=!!i.specularMap,W=!!i.specularColorMap,xe=!!i.specularIntensityMap,Se=pe&&!!i.transmissionMap,Ce=pe&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt=ee?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ep.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:ee,envMapMaxLod:ee?rt.length-1:null,envMapSize:ee?rt[0].width:null,aoMap:R,lightMap:te,bumpMap:z,normalMap:B,displacementMap:ne,emissiveMap:re,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:V,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:ce,diffuseRoughnessMap:H,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:fe,sheenColorMap:ye,sheenRoughnessMap:U,specularMap:be,specularColorMap:W,specularIntensityMap:xe,transmission:pe,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:ne&&p(i.displacementMap.channel),emissiveMapUv:re&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:V&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:W&&p(i.specularColorMap.channel),specularIntensityMapUv:xe&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&ep.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:re&&i.emissiveMap.isVideoTexture===!0&&ep.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=s2[t];n=d0.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new sb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fb(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function pb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pb),r.length>1&&r.sort(t||mb),i.length>1&&i.sort(t||mb)}}}function gb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hb,e.set(t,[i])):n>=r.length?(i=new hb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _b(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var vb=0;function yb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bb(e){let t=new _b,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yf};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yf,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new gp,o=new gp;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(yb);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=vb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function xb(e){let t=new bb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Sb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new xb(e),t.set(n,[a])):r>=i.length?(a=new xb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tb=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Eb=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],e8=new gp,t8=new G,n8=new G;function r8(e,t,n){let r=new h1,i=new yf,a=new yf,o=new dp,s=new _0,c=new v0,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new m0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yf},radius:{value:4}},vertexShader:Cb,fragmentShader:wb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new wg;m.setAttribute(`position`,new sg(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new e1(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(of(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){of(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){of(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pp(i.x,i.y,{format:eu,type:ml,minFilter:il,magFilter:il,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new y1(i.x,i.y,pl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Cl,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tl,d.map.depthTexture.magFilter=tl}else l.isPointLight?(d.map=new wy(i.x),d.map.depthTexture=new b1(i.x,fl)):(d.map=new pp(i.x,i.y),d.map.depthTexture=new y1(i.x,i.y,fl)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Cl,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=il,d.map.depthTexture.magFilter=il):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tl,d.map.depthTexture.magFilter=tl);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t8.setFromMatrixPosition(l.matrixWorld),e.position.copy(t8),n8.copy(e.position),n8.add(Tb[t]),e.up.copy(Eb[t]),e.lookAt(n8),e.updateMatrixWorld(),n.makeTranslation(-t8.x,-t8.y,-t8.z),e8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(e8,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pp(i.x,i.y,{format:eu,type:ml}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i8(e,t){let n=new function(){let t=!1,n=new dp,r=null,i=new dp(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=lf[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new dp().fromArray(F),ee=new dp().fromArray(I);function R(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),z(e.CULL_FACE),ie(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ne={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let re={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:sf(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:sf(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:sf(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:sf(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ne[n],ne[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){sf(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){sf(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){sf(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){sf(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){sf(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){sf(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){sf(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){sf(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){sf(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){sf(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){ee.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ee.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yf,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):tf(`canvas`)}function v(e,t,n){let r=1,i=le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),of(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&of(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];of(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||of(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Sd:ep.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,of(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)of(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)of(`WebGLRenderer: Texture marked for update but image is incomplete`);else{z(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=R(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ep.getPrimaries(ep.workingColorSpace),r=o.colorSpace===``?null:ep.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ee(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===wl,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?of(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=le(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[Tc]:e.REPEAT,[Ec]:e.CLAMP_TO_EDGE,[el]:e.MIRRORED_REPEAT},I={[tl]:e.NEAREST,[nl]:e.NEAREST_MIPMAP_NEAREST,[rl]:e.NEAREST_MIPMAP_LINEAR,[il]:e.LINEAR,[al]:e.LINEAR_MIPMAP_NEAREST,[ol]:e.LINEAR_MIPMAP_LINEAR},L={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ee(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&cf(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=tl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?nl:tl),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,I[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,I[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,L[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function R(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=R(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ep.getPrimaries(ep.workingColorSpace),r=o.colorSpace===``?null:ep.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ee(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===wl,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=te(n.start,r.width,4),c=te(t.start,r.width,4);n.start<=i+1&&a===c&&te(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=by(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else of(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?of(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=by(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=le(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=le(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function B(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ne(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function re(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ie(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)re(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?re(i.__webglFramebuffer[0],t,0):re(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ne(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ne(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ae=[];function oe(e){return Math.min(i.maxSamples,e.samples)}function se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ep.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&of(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):sf(`WebGLTextures: Unsupported texture color space:`,n)),t}function le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&of(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&B(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ie(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ne(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ee(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)B(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ee(c,a),B(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ee(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else B(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ie(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ae.length=0,ae.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ae.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=B,this.useMultisampledRTT=se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function o8(e,t){return{convert:function(n,r=``){let i,a=ep.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,l8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new x1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new m0({vertexShader:s8,fragmentShader:c8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new e1(new r0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u8=class extends uf{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new l8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new yf,C=null,w=null,T=new Tv;T.viewport=new dp;let E=new Tv;E.viewport=new dp;let D=[T,E],O=new ay,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new xm,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new xm,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new xm,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&of(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&of(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?wl:Cl,a=_.stencil?_l:fl);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pp(d.textureWidth,d.textureHeight,{format:Sl,type:sl,depthTexture:new y1(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pp(f.framebufferWidth,f.framebufferHeight,{format:Sl,type:sl,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pf*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new xy;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tv,o.layers.enable(n),o.viewport=new dp,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new x1,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},d8=new gp,f8=new Cf;f8.set(-1,0,0,0,1,0,0,0,1);function p8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,u0(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m8(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?of(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):of(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var h8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g8=null,_8=class{constructor(e={}){let{canvas:t=function(){let e=tf(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sl}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([nu,tu,El]),g=new Set([sl,fl,ul,_l,hl,gl]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=bd;let j=0,M=0,N=null,P=-1,F=null,I=new dp,L=new dp,ee=null,R=new K(0),te=0,z=t.width,B=t.height,ne=1,re=null,ie=null,ae=new dp(0,0,z,B),oe=new dp(0,0,z,B),se=!1,ce=new h1,le=new _1,ue=!1,de=!1,fe=new gp,pe=new G,me=new dp,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return N===null?ne:1}let H=n;function _e(e,n){return t.getContext(e,n)}let ve,ye,U,be,W,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),H===null){let t=`webgl2`;if((H=_e(t,e))===null)throw _e(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),sf(`WebGLRenderer: `+e.message),e}function ft(){ve=new E2(H),ve.init(),lt=new o8(H,ve),ye=new m2(H,ve,e,lt),U=new i8(H,ve),ye.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),O=H.createFramebuffer(),k=H.createFramebuffer(),A=H.createFramebuffer(),be=new n4(H),W=new fb,xe=new a8(H,ve,U,W,ye,lt,be),Se=new T2(T),Ce=new Sy(H),ut=new f2(H,Ce),we=new e4(H,Ce,be,ut),Te=new i4(H,we,Ce,ut,be),ot=new r4(H,ye,xe),rt=new h2(W),Ee=new db(T,Se,ve,ye,ut,rt),et=new p8(T,W),tt=new gb,nt=new Sb(ve),at=new d2(T,Se,U,Te,p,s),it=new r8(T,Te,ye),dt=new m8(H,be,ye,U),st=new p2(H,ve,be),ct=new t4(H,ve,be),be.programs=Ee.programs,T.capabilities=ye,T.extensions=ve,T.properties=W,T.renderLists=tt,T.shadowMap=it,T.state=U,T.info=be}m!==1009&&(w=new o4(m,t.width,t.height,o,r,i));let pt=new u8(T,H);function mt(e){e.preventDefault(),rf(`WebGLRenderer: Context Lost.`),E=!0}function ht(){rf(`WebGLRenderer: Context Restored.`),E=!1;let e=be.autoReset,t=it.enabled,n=it.autoUpdate,r=it.needsUpdate,i=it.type;ft(),be.autoReset=e,it.enabled=t,it.autoUpdate=n,it.needsUpdate=r,it.type=i}function gt(e){sf(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ee.releaseShaderCache(e)})(e),W.remove(e)}(t)}function vt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&rt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nn(e,t,r),e.side=0,e.needsUpdate=!0,nn(e,t,r),e.side=2):nn(e,t,r)}this.xr=pt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(e){e!==void 0&&e!==ne&&(ne=e,this.setSize(z,B,!1))},this.getSize=function(e){return e.set(z,B)},this.setSize=function(e,n,r=!0){pt.isPresenting?of(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,B=n,t.width=Math.floor(e*ne),t.height=Math.floor(n*ne),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*ne,B*ne).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,B=n,ne=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)sf(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){of(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),U.viewport(I.copy(ae).multiplyScalar(ge()).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),U.scissor(L.copy(oe).multiplyScalar(ge()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){U.setScissorTest(se=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=at.getClearColor(),r=at.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),w!==null&&w.dispose(),at.dispose(),tt.dispose(),nt.dispose(),xe.dispose(),W.dispose(),Se.dispose(),Te.dispose(),we.dispose(),ut.dispose(),dt.dispose(),Ee.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,bt),pt.removeEventListener(`sessionend`,xt),St.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=V);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=V),xe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ep.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;rt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rt.numPlanes||v.numIntersection!==rt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):nn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(U.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,pe.setFromMatrixPosition(e.matrixWorld)),ye.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,b.state.sunShadowMap,xe),b.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,xe),b.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,b.state.spotShadowMap,xe),b.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,b.state.pointShadowMap,xe)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,xe))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,xe),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,xe),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,xe));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ot.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(g8===null&&(g8=new n1(h8,16,16,eu,ml),g8.name=`DFG_LUT`,g8.minFilter=il,g8.magFilter=il,g8.wrapS=Ec,g8.wrapT=Ec,g8.generateMipmaps=!1,g8.needsUpdate=!0),g8)),O){if(A.setValue(H,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&et.refreshFogUniforms(j,a),et.refreshMaterialUniforms(j,r,ne,B,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}p6.upload(H,rn(v),j,xe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p6.upload(H,rn(v),j,xe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,w),dt.bind(n,w)}}return w}(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=we.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=Ce.get(c),(g=ct).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*ge()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*ge()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=nt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,(ue=rt.init(this.clippingPlanes,de))===!0&&rt.setGlobalState(this.clippingPlanes,t),D!==null&&it.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(){St.stop()}function xt(){St.start()}let St=new xy;function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,me.z,s,t)}}else a.visible&&b.push(e,i,a,n,me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&rt.setGlobalState(T.clippingPlanes,n),r&&U.viewport(I.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ve.has(`EXT_color_buffer_half_float`)||ve.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new pp(1,1,{generateMipmaps:!0,type:e?ml:sl,minFilter:ol,samples:Math.max(4,ye.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ep.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(R),(te=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),he&&at.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&rt.setGlobalState(T.clippingPlanes,r),Et(e,n,r),xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a),ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,en(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(R,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&en(o,t,n,s,l,c)}}function en(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nn(e,t,n){t.isScene!==!0&&(t=V);let r=W.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return an(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rt.uniform),an(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function an(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function on(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ye.textureFormatReadable(e.format),t.__typeReadable=ye.textureTypeReadable(e.type)),t}St.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){yt=e,pt.setAnimationLoop(e),e===null?St.stop():St.start()},pt.addEventListener(`sessionstart`,bt),pt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){sf(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=nt.get(e,C.length),x.init(t),x.state.textureUnits=xe.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?le.setFromArrayCamera(t):ce.setFromProjectionMatrix(fe,ef,t.reversedDepth),de=this.localClippingEnabled,ue=rt.init(this.clippingPlanes,de),b=tt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,T.sortObjects)}Ct(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(re,ie),(he=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1)&&at.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&rt.beginShadows();let i=x.state.shadowsArray;if(it.render(i,e,t),ue===!0&&rt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);he&&at.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(b,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),he&&at.render(e),wt(b,e,t)}N!==null&&M===0&&(xe.updateMultisampleRenderTarget(N),xe.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ut.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],xe.setTextureUnits(x.state.textureUnits),ue===!0&&rt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest,U.viewport(I),U.scissor(L),U.setScissorTest(ee),P=-1;return}if(o.__webglFramebuffer===void 0)xe.setupRenderTarget(e);else if(o.__hasExternalTextures)xe.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);xe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&xe.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest}else I.copy(ae).multiplyScalar(ne).round(),L.copy(oe).multiplyScalar(ne).round(),ee=se;if(n!==0&&(r=O),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(I),U.scissor(L),U.setScissorTest(ee),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=W.get(e.textures[r]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){sf(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=on(o);if(u.__formatReadable===!1){sf(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){sf(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=on(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,lt.convert(u),lt.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xe.setTexture2D(e,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(xe.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xe.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(xe.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,k),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&xe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xe.setTextureCube(e,0):e.isData3DTexture?xe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xe.setTexture2DArray(e,0):xe.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,U.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ef}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ep._getDrawingBufferColorSpace(e),t.unpackColorSpace=ep._getUnpackColorSpace()}};function J(e,t=0){let n=Math.imul(e|0,374761393)^Math.imul((t|0)+1,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}var Y=(e,t,n)=>e<t?t:e>n?n:e;function v8(e){let t=[],n=[],r=new K;for(let i of e){let e=i.geo.index?i.geo.toNonIndexed():i.geo,a=e.getAttribute(`position`);r.set(i.color);for(let e=0;e<a.count;e++)t.push(a.getX(e),a.getY(e),a.getZ(e)),n.push(r.r,r.g,r.b);e!==i.geo&&e.dispose(),i.geo.dispose()}let i=new wg;return i.setAttribute(`position`,new ug(t,3)),i.setAttribute(`color`,new ug(n,3)),i.computeVertexNormals(),i}function y8(e){e.traverse(e=>{e.geometry&&e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material&&e.material.dispose(),e.customDepthMaterial&&e.customDepthMaterial.dispose(),e.isInstancedMesh&&e.dispose()})}var b8=.38,x8=Math.PI/4,S8=.86,C8=4.2,w8=class{camera=new Ev(-1,1,1,-1,.1,10);target=new yf(0,0);viewHeight=200;reducedMotion=!1;toCamera=new G(Math.sin(b8)*Math.cos(S8),Math.sin(S8),Math.cos(b8)*Math.cos(S8));right=new G(Math.cos(b8),0,-Math.sin(b8));up=new G().crossVectors(this.toCamera,this.right);azimuth=b8;goalAzimuth=b8;goal=new yf(0,0);goalHeight=200;worldW=100;worldD=100;width=16;height=9;keys=new Set;dragging=!1;held=-1;startX=0;startY=0;swallowClick=!1;lastX=0;lastY=0;el;constructor(e){this.el=e,e.addEventListener(`wheel`,this.onWheel,{passive:!1}),e.addEventListener(`pointerdown`,this.onDown),e.addEventListener(`click`,this.onClick,!0),window.addEventListener(`pointermove`,this.onMove),window.addEventListener(`pointerup`,this.onUp),window.addEventListener(`keydown`,this.onKey),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur)}get maxHeight(){let e=this.width/this.height,t=Math.hypot(this.worldW,this.worldD);return Math.max(C8*2,Math.min(t*.85,Math.max(this.worldD,this.worldW/e)*1.2))}zoom(){return Y(Math.log(this.maxHeight/this.viewHeight)/Math.log(this.maxHeight/C8),0,1)}heightForZoom(e){return this.maxHeight*(C8/this.maxHeight)**+Y(e,0,1)}setSize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.apply()}setWorld(e,t){this.worldW=e,this.worldD=t}rotateBy(e){this.goalAzimuth+=e*x8}turned(){return this.azimuth-b8}setBasis(){let e=this.azimuth;this.toCamera.set(Math.sin(e)*Math.cos(S8),Math.sin(S8),Math.cos(e)*Math.cos(S8)),this.right.set(Math.cos(e),0,-Math.sin(e)),this.up.crossVectors(this.toCamera,this.right)}snap(e,t,n){this.goal.set(e,t),this.goalHeight=Y(n,C8,this.maxHeight),this.target.copy(this.goal),this.viewHeight=this.goalHeight,this.apply()}focus(e,t){this.goal.set(Y(e.x,0,this.worldW),Y(e.y,0,this.worldD)),t!==void 0&&(this.goalHeight=this.heightForZoom(t))}panPixels(e,t){let n=this.goalHeight/this.height,r=t*n/Math.sin(S8);this.goal.x+=this.right.x*e*n+Math.sin(this.azimuth)*r,this.goal.y+=this.right.z*e*n+Math.cos(this.azimuth)*r,this.clampGoal()}clampGoal(){this.goal.x=Y(this.goal.x,0,this.worldW),this.goal.y=Y(this.goal.y,0,this.worldD)}update(e){let t=0,n=0;this.keys.has(`a`)&&--t,this.keys.has(`d`)&&(t+=1),this.keys.has(`w`)&&--n,this.keys.has(`s`)&&(n+=1),(t||n)&&this.panPixels(t*this.height*.8*e,n*this.height*.8*e);let r=this.reducedMotion?1:1-Math.exp(-e*10);if(this.target.lerp(this.goal,r),this.viewHeight+=(this.goalHeight-this.viewHeight)*r,this.azimuth!==this.goalAzimuth){let t=this.goalAzimuth-this.azimuth;this.azimuth=Math.abs(t)<.002?this.goalAzimuth:this.azimuth+t*(this.reducedMotion?1:1-Math.exp(-e*7)),this.azimuth===this.goalAzimuth&&Math.abs(this.azimuth)>Math.PI*2&&(this.azimuth=this.goalAzimuth=this.azimuth%(Math.PI*2)),this.setBasis()}this.apply()}apply(){let e=this.camera,t=this.viewHeight/2,n=t*this.width/this.height,r=Math.hypot(this.worldW,this.worldD)+200;e.left=-n,e.right=n,e.top=t,e.bottom=-t,e.near=1,e.far=r*2.5,e.position.set(this.target.x,0,this.target.y).addScaledVector(this.toCamera,r),e.up.set(0,1,0),e.lookAt(this.target.x,0,this.target.y),e.updateProjectionMatrix(),e.updateMatrixWorld()}onWheel=e=>{e.preventDefault();let t=this.el.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2,i=e.deltaMode===1?e.deltaY*30:e.deltaY,a=Y(this.goalHeight*Math.exp(Y(i,-240,240)*.0016),C8,this.maxHeight),o=(this.goalHeight-a)/this.height,s=r*o/Math.sin(S8);this.goal.x+=this.right.x*n*o+Math.sin(this.azimuth)*s,this.goal.y+=this.right.z*n*o+Math.cos(this.azimuth)*s,this.goalHeight=a,this.clampGoal()};onDown=e=>{(e.button===1||e.button===0)&&(e.button===1&&e.preventDefault(),this.held=e.button,this.dragging=e.button===1,this.swallowClick=!1,this.startX=this.lastX=e.clientX,this.startY=this.lastY=e.clientY)};onClick=e=>{this.swallowClick&&(this.swallowClick=!1,e.stopImmediatePropagation(),e.preventDefault())};onMove=e=>{if(this.held===0&&!this.dragging){if(!(e.buttons&1)){this.held=-1;return}if(Math.hypot(e.clientX-this.startX,e.clientY-this.startY)<6)return;this.dragging=!0}this.dragging&&(this.panPixels(this.lastX-e.clientX,this.lastY-e.clientY),this.lastX=e.clientX,this.lastY=e.clientY,this.target.copy(this.goal))};onUp=e=>{e.button===this.held&&(this.dragging&&this.held===0&&(this.swallowClick=!0),this.dragging=!1,this.held=-1)};onKey=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=document.activeElement;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;let n=e.key.toLowerCase();n===`w`||n===`a`||n===`s`||n===`d`?this.keys.add(n):e.repeat||n!==`q`&&n!==`e`||this.rotateBy(n===`q`?-1:1)};onKeyUp=e=>{this.keys.delete(e.key.toLowerCase())};onBlur=()=>{this.keys.clear(),this.dragging=!1,this.held=-1};dispose(){this.el.removeEventListener(`wheel`,this.onWheel),this.el.removeEventListener(`pointerdown`,this.onDown),this.el.removeEventListener(`click`,this.onClick,!0),window.removeEventListener(`pointermove`,this.onMove),window.removeEventListener(`pointerup`,this.onUp),window.removeEventListener(`keydown`,this.onKey),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`blur`,this.onBlur)}};function T8(e,t,n,r,i,a){let o=new G(...e),s=new G(...t).sub(o),c=s.length(),l=new w1(r,n,c,i,1,!0);return l.translate(0,c/2,0),l.applyQuaternion(new bf().setFromUnitVectors(new G(0,1,0),s.normalize())),l.translate(o.x,o.y,o.z),{geo:l,color:a}}function E8(e,t){let n=new wg;return n.setAttribute(`position`,new ug(e,3)),{geo:n,color:t}}function ex(e,t,n,r,i,a,o,s=!0){let c=s?new t0(1,0):new n0(1,0);return c.scale(r,i,a),c.rotateY((e+n)*2.1),c.translate(e,t,n),{geo:c,color:o}}function tx(e,t,n,r,i,a,o,s=!0){let c=e*.55,l=E8(s?[0,0,0,c*.9,t*.75,r,c,t,0,0,0,0,c,t,0,c*.9,t*.75,-r,c,t,0,c*.9,t*.75,r,e,n,0,c,t,0,e,n,0,c*.9,t*.75,-r]:[0,0,0,c,t,r,e,n,0,0,0,0,e,n,0,c,t,-r],o);return l.geo.rotateY(i),l.geo.translate(...a),l}function nx(e,t,n,r,i,a,o,s=.25){let c=i.index?i.toNonIndexed():i,l=c.getAttribute(`position`);for(let i=0;i<l.count;i++){let a=l.getX(i),o=l.getY(i),s=l.getZ(i),c=.7+J(Math.round(a*50)+Math.round(o*50)*101,Math.round(s*50)+e)*.55;l.setXYZ(i,a*c*t,o*c*n,s*c*r)}let u=new Float32Array(l.count*3),d=new K;for(let t=0;t<l.count;t+=3){let n=(l.getY(t)+l.getY(t+1)+l.getY(t+2))/3;d.setHex(o!==void 0&&n>s?o:a).multiplyScalar(.92+J(t,e+3)*.16);for(let e=0;e<3;e++)d.toArray(u,(t+e)*3)}return c.setAttribute(`color`,new sg(u,3)),c.deleteAttribute(`uv`),c.computeVertexNormals(),c}var rx={palm:{geometry:function(){let e=[],t=e=>[.5*e*e,e*5.2,0];for(let n=0;n<4;n++)e.push(T8(t(n/4),t((n+1)/4),.2-n*.022,.18-n*.022,5,n%2?9073495:8218703));for(let n=0;n<7;n++)e.push(tx(2.3+J(n,5)*.6,.62,-.25,.42,n/7*Math.PI*2,t(1),n%2?6258522:7178848));return e.push(ex(.55,.12,.3,.14,.13,.17,7824458,!1),ex(-.2,.1,-.65,.13,.12,.15,7035717,!1)),v8(e)},height:5.2,max:900,sway:1,shadow:!0,tall:{radius:2.3,from:.85},floor:1.9},tallPalm:{geometry:function(){let e=[T8([0,0,0],[.05,3.6,0],.15,.11,5,9669240),T8([.05,3.6,0],[.12,7.2,0],.11,.09,5,9011567)];e.push(T8([.12,7.1000000000000005,0],[.13,7.75,0],.13,.07,5,7439962));for(let t=0;t<6;t++)e.push(tx(1.6+J(t,6)*.4,.75,.05,.3,t/6*Math.PI*2,[.13,7.6000000000000005,0],t%2?6849889:7704678));return v8(e)},height:7.8,max:350,sway:1.1,shadow:!0,tall:{radius:1.6,from:.85},floor:1.6},fanPalm:{geometry:function(){let e=[T8([0,0,0],[0,1.5,0],.17,.13,5,8088146)];for(let t=0;t<8;t++){let n=t%2?1:.45,r=E8([0,0,0,1.25,.75*n,.5,1.45,.62*n,.14,0,0,0,1.55,.85*n,0,1.45,.62*n,-.14,0,0,0,1.45,.62*n,-.14,1.2,.7*n,-.5],t%2?8229224:6980188);r.geo.rotateY(t/8*Math.PI*2),r.geo.translate(0,1.45,0),e.push(r)}return v8(e)},height:2.8,max:350,sway:.4,shadow:!0,tall:{radius:1.5,from:.6},floor:1.6},broadleaf:{geometry:function(){return v8([T8([0,0,0],[.15,2.1,.05],.3,.2,5,7299150),T8([.15,2,.05],[1.3,3.4,.5],.17,.08,4,7299150),T8([.15,2,.05],[-1,3.3,-.7],.16,.08,4,6707271),ex(.1,4.25,0,2,.95,1.9,7506524),ex(1.55,3.55,.65,1.55,.65,1.45,6585682),ex(-1.4,3.65,-.8,1.6,.7,1.5,7046230),ex(-.65,3.35,1.3,1.25,.55,1.2,6256463),ex(.8,3.9,-1.3,1.2,.55,1.15,8098402)])},height:5.2,max:1300,sway:.3,shadow:!0,tall:{radius:3,from:.6},floor:1.6},pandanus:{geometry:function(){let e=[];for(let t=0;t<4;t++){let n=t*1.57+.4;e.push(T8([Math.cos(n)*.62,0,Math.sin(n)*.62],[0,1.15,0],.07,.09,3,9206366))}return e.push(T8([0,1,0],[0,1.7,0],.15,.13,4,8745816)),[[.85,2.55,.15],[-.65,2.9,.45],[-.15,2.35,-.85]].forEach((t,n)=>{e.push(T8([0,1.6,0],t,.11,.08,3,8745816));for(let r=0;r<6;r++)e.push(tx(.95+J(r,n+20)*.35,.5,.1+J(r,n+30)*.3,.13,r*1.047+n,t,r%2?7638106:8886886,!1))}),v8(e)},height:3.3,max:300,sway:.3,shadow:!0,tall:{radius:1.6,from:.65},floor:1.6},ironwood:{geometry:function(){let e=[T8([0,0,0],[.1,4.6,0],.17,.05,5,7037270)];for(let t=0;t<6;t++){let n=1.7-t*.07,r=new T1(1.05-t*.13,n,5,1,!0);r.rotateY(t*1.3),r.translate((J(t,41)-.5)*.55,1.9+t*.7,(J(t,42)-.5)*.55),e.push({geo:r,color:t%2?7636598:6847339})}return v8(e)},height:6.2,max:400,sway:.75,shadow:!0,tall:{radius:1.1,from:.3},floor:1.6},snag:{geometry:function(){let e=0x99958c;return v8([T8([0,0,0],[.2,2.6,0],.22,.13,5,e),T8([.2,2.6,0],[.05,3.9,.15],.13,.03,4,e),T8([.12,1.8,0],[1.2,3.1,.2],.09,.02,3,9144191),T8([.2,2.5,0],[-.8,3.4,-.5],.08,.02,3,9144191),T8([.75,2.55,.1],[1.15,2.7,.75],.04,.01,3,e)])},height:3.9,max:40,sway:.08,shadow:!0,tall:{radius:1.2,from:.6},floor:1.6},bush:{geometry:function(){return v8([ex(0,.52,0,.8,.62,.75,7243095),ex(.6,.35,.25,.55,.42,.52,6388046,!1),ex(-.45,.38,-.4,.58,.45,.55,8032096,!1)])},height:1.15,max:1500,sway:.12,shadow:!0,floor:1.6},flowerBush:{geometry:function(){let e=[ex(0,.45,0,.72,.52,.68,7440987),ex(.5,.3,-.3,.45,.36,.45,6651474,!1),ex(-.45,.32,.3,.48,.38,.45,8163939,!1)],t=[0xe9e6da,0xded9a0,0xd3a9b4,0xa797bd];for(let n=0;n<12;n++){let r=n*2.4,i=.18+.5*J(n,51),a=Math.cos(r)*i,o=Math.sin(r)*i,s=.47+.52*Math.sqrt(Math.max(0,1-(i/.75)**2))+.03;e.push(E8([a-.09,s,o-.06,a,s+.02,o+.1,a+.09,s,o-.06],t[(n>>1)%4]))}return v8(e)},height:1.05,max:450,sway:.14,shadow:!0,floor:1.6},fern:{geometry:function(){let e=[];for(let t=0;t<7;t++)e.push(tx(.75+J(t,61)*.3,.55,.15,.2,t/7*Math.PI*2,[0,.05,0],t%2?6851160:7837026,!1));return v8(e)},height:.6,max:1500,sway:.18,shadow:!1,floor:1.6},grass:{geometry:function(){let e=[];for(let t=0;t<7;t++){let n=t*.9,r=Math.cos(n*2.6)*.24,i=Math.sin(n*2.6)*.24,a=.48+J(t,8)*.32,o=E8([-.09,0,0,.09,0,0,(J(t,9)-.5)*.45,a,(J(t,10)-.5)*.3],t%2?8229216:9149545);o.geo.rotateY(n),o.geo.translate(r,0,i),e.push(o)}return v8(e)},height:.75,max:6e3,sway:.45,shadow:!1,floor:1.6},creeper:{geometry:function(){let e=[];[[0,0,.62],[.75,.2,.45],[-.55,.55,.42],[-.3,-.68,.46],[.55,-.6,.3]].forEach(([t,n,r],i)=>{let a=new C1(r,5);a.rotateX(-Math.PI/2),a.rotateY(i*.8),a.translate(t,.1+i*.012,n),e.push({geo:a,color:i%2?7506782:8558696})});for(let[t,n]of[[.2,.25],[-.5,.45],[.65,-.05]])e.push(E8([t-.1,.19,n-.07,t,.2,n+.11,t+.1,.19,n-.07],0xb3a3c4));return v8(e)},height:.2,max:400,sway:0,shadow:!1,floor:1.6},drift:{geometry:function(){let e=new w1(.13,.19,2.2,5);return e.rotateZ(Math.PI/2-.04),e.translate(0,.14,0),v8([{geo:e,color:0xaca392},T8([.25,.16,0],[.85,.42,.55],.07,.03,3,0x9d9484)])},height:.4,max:600,sway:0,shadow:!1,floor:1.9},boulder:{geometry:()=>nx(1,1,.65,1,new t0(1,0),5264479),height:.9,max:600,sway:0,shadow:!0},slab:{geometry:()=>nx(2,1.35,.5,.85,new e0(1,0),6184549,7632749,.35),height:.6,max:400,sway:0,shadow:!0},weedRock:{geometry:()=>nx(3,1,.6,1,new t0(1,0),5592922,6583118,.2),height:.8,max:300,sway:0,shadow:!1}};function ix(e,t,n,r){let i=e/n,a=t/n,o=Math.floor(i),s=Math.floor(a),c=e=>e*e*(3-2*e),l=c(i-o),u=c(a-s),d=(e,t)=>J(e+t*4099,r);return(d(o,s)*(1-l)+d(o+1,s)*l)*(1-u)+(d(o,s+1)*(1-l)+d(o+1,s+1)*l)*u}function ax(e,t){return ix(e,t,34,31)>.66?`clearing`:ix(e,t,62,11)>.55?`broad`:ix(e,t,54,23)>.56?`palms`:ix(e,t,58,37)>.54?`scrub`:`mixed`}var ox=[1,1,1],sx=[ox,[1.16,1.1,.86],[.86,.96,1.04]],cx=[.94,1.02,.94],lx=[1.45,1.18,.9],ux=[1.55,1.38,1.25],dx=[.3,.27,.2],fx=2,px=.3,mx=[0,-1,1,0,0,-1,1,-1,1],hx=[0,0,0,-1,1,-1,-1,1,1],gx={[U.Sand]:0xe4d6b4,[U.Shingle]:0xbdb29c,[U.Rock]:8223348,[U.Basalt]:5725028,[U.Soil]:9205076,[U.Reef]:0xcbc3a4},_x=e=>new K(e),vx=[[-2,0],[2,0],[0,-2],[0,2],[-1,-1],[1,-1],[-1,1],[1,1]],yx=_x(0xe8ddc0),bx=_x(0xe2cd9d),xx=_x(8033631),Sx=_x(0xa39a6a),Cx=_x(8812111),wx=_x(0xa18a66),Tx=_x(6709599),Ex=_x(5265258),e5=_x(9538688),t5=_x(9673342),n5=(e,t,n)=>{let r=Y((n-e)/(t-e),0,1);return r*r*(3-2*r)},r5=new K;function i5(e,t,n,r,i,a){if(e.setHex(gx[t]??0xe4d6b4),t===U.Basalt||t===U.Rock){let n=.5+.5*Math.sin(i*1.5+ix(r,a,24,201)*5);t===U.Basalt?e.copy(Ex).lerp(Tx,n5(.25,.75,n)):e.lerp(e5,n*.6)}else if(t===U.Sand&&e.copy(bx).lerp(yx,n5(1,2.8,i+(ix(r,a,20,205)-.5)*.8)),n>.08){if(r5.copy(xx).lerp(Sx,n5(.42,.66,ix(r,a,46,71))),r5.lerp(wx,n5(.64,.8,ix(r,a,19,207))),t===U.Soil&&n>.75){let e=n5(.58,.72,ix(r,a,34,31));r5.lerp(Cx,n5(.46,.64,ix(r,a,62,11))*(1-e)*.75)}e.lerp(r5,Math.min(.92,n*(t===U.Sand?.8:1.05)))}}var a5=256;function o5(){return{uNoise:{value:function(){let e=new Uint8Array(a5*a5);for(let t=0;t<e.length;t++)e[t]=Math.floor(J(t,977)*256);let t=new n1(e,a5,a5,Tl,sl);return t.wrapS=t.wrapT=Tc,t.magFilter=t.minFilter=il,t.generateMipmaps=!1,t.needsUpdate=!0,t}()},uSea:{value:null},uWorld:{value:new yf(1,1)},uLevel:{value:0},uTime:{value:0},uSwellDir:{value:new yf(1,0)},uSwell:{value:0},uRising:{value:0},uDebug:{value:0},uCalm:{value:1},uHalf:{value:new G(0,1,0)},uKeyCol:{value:new G},uKeySum:{value:1},uFillSum:{value:0},uSparkle:{value:0}}}var s5=class{group=new ym;mesh=null;w=0;h=0;cell=1;cx=new Float32Array;cy=new Float32Array;cz=new Float32Array;tex=null;bytes=new Uint8Array(4);cur=new Float32Array;target=new Float32Array;easing=!1;fresh=!0;ocean;terrainMat;waterMat;uniforms;constructor(e){this.uniforms=e,this.terrainMat=function(e){let t=new g0({vertexColors:!0,flatShading:!0});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWorld = position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+c5).replace(`#include <color_fragment>`,`
        #include <color_fragment>
        {
          vec4 t = texture2D(uSea, vWorld.xz / uWorld);
          float flood = (t.r - 0.5) * ${4 .toFixed(1)};
          float damp = max(t.b, smoothstep(-0.14, -0.01, flood));
          damp *= step(0.5, t.a);
          // Wet sand is dark at the waterline, but a sunlit seabed seen through clear water is bright.
          damp *= 1.0 - 0.8 * smoothstep(0.12, 0.8, t.g * ${10 .toFixed(1)});
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.56, 0.55, 0.57), damp);

          // Light through the ripples: a moving net of bright lines on a shallow seabed.
          float under = t.g * ${10 .toFixed(1)};
          gShine = 0.0;
          if (flood > 0.0 && t.a > 0.5) {
            float seen = smoothstep(0.04, 0.45, under) * (1.0 - smoothstep(2.6, 6.0, under));
            seen *= 1.0 - smoothstep(0.3, 1.0, fwidth(vWorld.x) + fwidth(vWorld.z));   // gone once a pixel is wider than a ripple
            if (seen * uSparkle > 0.001) {
              vec2 q = vWorld.xz * 0.92 + (noise(vWorld.xz * 0.45 + uTime * 0.17) - 0.5) * 1.7;
              float r1 = 1.0 - abs(2.0 * noise(q + vec2(uTime * 0.31, uTime * 0.17)) - 1.0);
              float r2 = 1.0 - abs(2.0 * noise(q * 1.73 - vec2(uTime * 0.23, -uTime * 0.21)) - 1.0);
              float net = pow(r1, 7.0) * 0.5 + pow(r2, 7.0) * 0.4 + pow(r1 * r2, 3.0) * 0.9;
              diffuseColor.rgb *= 1.0 + (net * 0.85 - 0.07) * seen * uSparkle;
            }
          } else {
            // Wet sand above the water holds a sheet of light.
            gShine = damp;
          }
          if (uDebug > 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(flood > 0.0 ? 0.0 : 0.8, t.b, flood > 0.0 ? 0.9 : 0.1), 0.45);
        }
      `).replace(`#include <opaque_fragment>`,`
        if (gShine > 0.01) {
          // The facet's own normal in world space, turned to face up.
          vec3 fn = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
          if (fn.y < 0.0) fn = -fn;
          vec3 dd = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.001));
          float lit = clamp((dd.r + dd.g + dd.b - uFillSum) / max(uKeySum, 0.001), 0.0, 1.0);
          outgoingLight += uKeyCol * pow(max(dot(fn, uHalf), 0.0), 22.0) * gShine * lit * 0.5;
        }
        #include <opaque_fragment>
      `)},t}(e),this.waterMat=function(e){let t=new g0({transparent:!0,depthWrite:!1});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+c5).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        {
          float d = texture2D(uSea, position.xz / uWorld).g * ${10 .toFixed(1)};
          float wave = sin(dot(position.xz, uSwellDir) * 0.32 - uTime * 1.5);
          transformed.y = max(position.y + 0.035, uLevel) + wave * uSwell * uCalm * clamp(d, 0.0, 1.0);
          vWorld = transformed;
        }
      `),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+c5).replace(`#include <color_fragment>`,`
        {
          vec2 xz = vWorld.xz;
          vec4 t = texture2D(uSea, xz / uWorld);
          float flood = (t.r - 0.5) * ${4 .toFixed(1)};
          float depth = t.g * ${10 .toFixed(1)};
          float wob = noise(xz * 0.7 + vec2(uTime * 0.5, -uTime * 0.37)) - 0.5;
          float edge = flood + wob * 0.022 * uCalm;
          if (edge <= 0.0 || t.a < 0.5) discard;

          vec3 jade = vec3(0.150, 0.600, 0.520);   // #6bccbe in linear light: pale aqua over the shallowest sand
          vec3 teal = vec3(0.050, 0.468, 0.527);   // #3fb6c0, bright turquoise over sunlit sand
          vec3 azure = vec3(0.014, 0.238, 0.479);  // #1f86b8
          vec3 deep = vec3(0.006, 0.068, 0.188);   // #124a78, the drop-off
          vec3 abyss = vec3(0.0033, 0.0284, 0.0844); // #0b2f52, open sea
          // Clear and bright over the sand, bluer with every metre, then dark: the deep should look like somewhere not to be.
          vec3 col = mix(jade, teal, smoothstep(0.4, 2.0, depth));
          col = mix(col, azure, smoothstep(2.0, 4.2, depth));
          col = mix(col, deep, smoothstep(4.0, 6.6, depth));
          col = mix(col, abyss, smoothstep(6.4, 9.5, depth));
          // About half opaque at 2 m, 70% at 4 m, 85% at 7 m: the seabed stays readable a long way down.
          float alpha = 0.27 + 0.69 * (1.0 - exp(-0.29 * depth));

          float border = min(min(xz.x, uWorld.x - xz.x), min(xz.y, uWorld.y - xz.y));
          float open = 1.0 - smoothstep(0.0, 0.07 * min(uWorld.x, uWorld.y), border);
          col = mix(col, abyss, open);
          alpha = mix(alpha, 1.0, open);

          // Leading foam: a line of fairly constant width on screen, broken and lapping.
          float fw = max(fwidth(flood), 0.004);
          float grain = noise(xz * 1.9 + uSwellDir * -uTime * 0.9);
          float lead = 1.0 - smoothstep(fw * 2.0, fw * 4.5 + 0.015, edge);
          float wash = (1.0 - smoothstep(0.03, 0.16 + 0.05 * uRising, edge)) * smoothstep(0.45, 0.75, grain);
          // Following lines that run towards the shore.
          float run = fract(flood * 4.0 + uTime * 0.22 * uCalm + wob * 0.6);
          float lines = smoothstep(0.82, 0.95, run) * (1.0 - smoothstep(0.1, 0.55, flood)) * smoothstep(0.35, 0.7, grain);
          // Swell streaks on open water, aligned across the swell direction.
          float crest = sin(dot(xz, uSwellDir) * 0.32 - uTime * 1.5 + noise(xz * 0.08) * 5.0);
          float streak = smoothstep(0.9, 1.0, crest) * smoothstep(0.5, 0.8, noise(xz * 0.35)) * smoothstep(0.6, 1.4, depth) * (1.0 - open);

          float foam = clamp(max(lead, max(wash * 0.85, lines * 0.6)), 0.0, 1.0);
          vec3 white = vec3(0.86, 0.87, 0.80);
          col = mix(col, white, foam);
          col = mix(col, white, streak * 0.22);
          diffuseColor = vec4(col, mix(alpha, 0.97, foam));

          // Sun (or moon) on the water: small moving facets, each of which flashes when it tips the light at the eye.
          gShine = 0.0; gFlash = 0.0;
          if (uSparkle > 0.001) {
            vec2 g1 = xz * 3.6 + uSwellDir * uTime * 0.6 + vec2(uTime * 0.19, -uTime * 0.13);
            vec2 g2 = xz * 0.62 - vec2(uTime * 0.12, uTime * 0.07);
            float a1 = noise(g1), a2 = noise(g2);
            float fine = 1.0 - smoothstep(0.3, 1.0, fwidth(g1.x) + fwidth(g1.y));   // no shimmer when facets are smaller than a pixel
            vec2 tilt = vec2(a1 - noise(g1 + vec2(0.8, 0.0)), a1 - noise(g1 + vec2(0.0, 0.8))) * 0.62 * fine
                      + vec2(a2 - noise(g2 + vec2(0.7, 0.0)), a2 - noise(g2 + vec2(0.0, 0.7))) * 0.5;
            float sp = max(dot(normalize(vec3(tilt.x, 1.0, tilt.y)), uHalf), 0.0);
            float flash = smoothstep(0.9978, 0.9990, sp) * fine;
            float sheen = pow(sp, 42.0);
            gFlash = flash * (1.0 - foam) * smoothstep(0.03, 0.3, depth);
            gShine = gFlash + sheen * (0.14 + 0.4 * (1.0 - fine)) * (1.0 - foam) * smoothstep(0.03, 0.3, depth);
          }
        }
      `).replace(`#include <opaque_fragment>`,`
        {
          // Sea colour comes from the water and the whole sky more than from the sun's tint: keep the
          // brightness of the light on it, but only part of its colour, so a gold evening leaves the shallows blue-green.
          vec3 lw = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(0.001));
          float lum = dot(lw, vec3(0.2126, 0.7152, 0.0722));
          outgoingLight = diffuseColor.rgb * mix(lw, vec3(lum) * vec3(0.93, 1.0, 1.07), 0.62) + totalEmissiveRadiance;
        }
        if (gShine > 0.002) {
          // Only where the key light actually reaches the water (not in a cliff's or a cloud's shadow).
          vec3 dd = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.001));
          float lit = clamp((dd.r + dd.g + dd.b - uFillSum) / max(uKeySum, 0.001), 0.0, 1.0);
          float g = gShine * lit;
          // A flash is the lamp itself seen in a facet: far brighter than the lit water, and nearly white.
          float peak = max(uKeyCol.r, max(uKeyCol.g, uKeyCol.b));
          outgoingLight += uKeyCol * (g - gFlash * lit) + mix(uKeyCol, vec3(peak), 0.7) * gFlash * lit * 3.2;
          diffuseColor.a = max(diffuseColor.a, min(1.0, g * 1.4));
        }
        #include <opaque_fragment>
      `)},t}(e),this.ocean=new e1(new wg,new g0({color:733010})),this.ocean.receiveShadow=!0}get sizeX(){return this.w*this.cell}get sizeZ(){return this.h*this.cell}rebuild(e){let{w:t,h:n,cellSize:r}=e;(t!==this.w||n!==this.h)&&(this.tex?.dispose(),this.bytes=new Uint8Array(t*n*4),this.tex=new n1(this.bytes,t,n,Sl,sl),this.tex.magFilter=il,this.tex.minFilter=il,this.uniforms.uSea.value=this.tex,this.cur=new Float32Array(t*n*3),this.target=new Float32Array(t*n*3),this.fresh=!0),this.w=t,this.h=n,this.cell=r,this.uniforms.uWorld.value.set(t*r,n*r);let i=(t+1)*(n+1);this.cx=new Float32Array(i),this.cy=new Float32Array(i),this.cz=new Float32Array(i);for(let i=0;i<=n;i++)for(let a=0;a<=t;a++){let o=i*(t+1)+a,s=0,c=0,l=0;for(let r=-1;r<=0;r++)for(let o=-1;o<=0;o++){let u=a+o,d=i+r;if(u<0||d<0||u>=t||d>=n)continue;let f=d*t+u,p=e.known[f]!==0;s+=p?e.elevation[f]:px,p&&e.substrate[f]===U.Basalt&&l++,c++}let u=a===0||i===0||a===t||i===n?0:r*.24;this.cx[o]=a*r+(J(o,1)-.5)*u,this.cz[o]=i*r+(J(o,2)-.5)*u,this.cy[o]=s/Math.max(1,c)+(l?(J(o,3)-.4)*.12*l:0)}let a=new Float32Array(t*n*18),o=new Float32Array(t*n*18),s=new K,c=new K(9144965),l=(t+1)*(n+1),u=new Float32Array(l),d=new Float32Array(l),f=new Float32Array(l);for(let r=0;r<=n;r++)for(let i=0;i<=t;i++){let a=r*(t+1)+i,o=0,l=0,p=0,m=0;for(let u=-1;u<=0;u++)for(let d=-1;d<=0;d++){let f=i+d,h=r+u;if(f<0||h<0||f>=t||h>=n)continue;let g=h*t+f;e.known[g]===0?s.copy(c):i5(s,e.substrate[g],e.cover[g]/255,this.cx[a],this.cy[a],this.cz[a]),o+=s.r,l+=s.g,p+=s.b,m++}let h=0,g=0;for(let[e,a]of vx){let o=i+e,s=r+a;o<0||s<0||o>t||s>n||(h+=this.cy[s*(t+1)+o],g++)}let _=1-Y((g?h/g-this.cy[a]:0)*.085,-.07,.3);u[a]=o/Math.max(1,m)*_,d[a]=l/Math.max(1,m)*_,f[a]=p/Math.max(1,m)*_}let p=0;for(let r=0;r<n;r++)for(let n=0;n<t;n++){let i=r*t+n,c=r*(t+1)+n,l=c+1,m=c+t+1,h=m+1,g=(n+r)%2==0?[c,m,h,c,h,l]:[c,m,l,l,m,h],_=e.substrate[i],v=_===U.Basalt||_===U.Rock;for(let t=0;t<2;t++){let n=J(i,10+t),r=e.known[i]===0?.98+J(i,t)*.04:1+(n-.5)*(v?.22:.06),c=!1;if(v&&e.known[i]!==0&&n<.14){let e=0,n=0;for(let r=0;r<3;r++){let i=g[t*3+r];e+=this.cx[i]/3,n+=this.cz[i]/3}c=ix(e,n,18,203)>.45}for(let e=0;e<3;e++){let n=g[t*3+e];s.setRGB(u[n],d[n],f[n]),c&&s.lerp(t5,.55),s.multiplyScalar(r),a[p]=this.cx[n],o[p++]=s.r,a[p]=this.cy[n],o[p++]=s.g,a[p]=this.cz[n],o[p++]=s.b}}}this.clearMeshes();let m=new wg;m.setAttribute(`position`,new sg(a,3)),m.setAttribute(`color`,new sg(o,3)),m.computeVertexNormals(),m.computeBoundingSphere(),this.mesh=new e1(m,this.terrainMat),this.mesh.receiveShadow=!0,this.mesh.castShadow=!0;let h=new wg;h.setAttribute(`position`,m.getAttribute(`position`));let g=new Float32Array(a.length);for(let e=1;e<g.length;e+=3)g[e]=1;h.setAttribute(`normal`,new sg(g,3));let _=new e1(h,this.waterMat);_.receiveShadow=!0,_.renderOrder=1,_.frustumCulled=!1,this.buildOcean(),this.group.add(this.mesh,_,this.ocean)}buildOcean(){let e=this.sizeX,t=this.sizeZ,n=Math.max(e,t)*4,r=[],i=(e,t,n,i)=>r.push(e,0,t,e,0,i,n,0,i,e,0,t,n,0,i,n,0,t);i(-n,-n,e+n,0),i(-n,t,e+n,t+n),i(-n,0,0,t),i(e,0,e+n,t);let a=new wg;a.setAttribute(`position`,new ug(r,3)),a.computeVertexNormals(),this.ocean.geometry.dispose(),this.ocean.geometry=a}setSea(e,t){let n=this.w*this.h;for(let r=0;r<n;r++){let n=t.wet[r],i;if(n>=be.Swash)i=Math.max(t.depth[r],.025);else{let n=t.level-e.elevation[r];i=n>.05?-.3:Math.min(n,-.025)}this.target[r*3]=Y(i,-2,fx),this.target[r*3+1]=t.depth[r],this.target[r*3+2]=+(n>=be.WetSand),this.bytes[r*4+3]=e.known[r]?255:0}this.fresh&&this.cur.set(this.target),this.fresh=!1,this.easing=!0}resetSea(){this.fresh=!0}update(e){if(this.ocean.position.y=this.uniforms.uLevel.value-.01,!this.easing||!this.tex)return;let t=1-Math.exp(-Math.max(e,1/120)*2.5),n=this.cur,r=0;for(let e=0;e<n.length;e++){let i=this.target[e]-n[e];n[e]=n[e]+i*t;let a=i<0?-i:i;a>r&&(r=a)}r<.004&&(n.set(this.target),this.easing=!1);let i=this.w*this.h;for(let e=0;e<i;e++)this.bytes[e*4]=(.5+n[e*3]/4)*255+.5,this.bytes[e*4+1]=Math.min(255,n[e*3+1]/10*255),this.bytes[e*4+2]=n[e*3+2]*255;this.tex.needsUpdate=!0}heightAt(e,t){let{w:n,h:r,cell:i}=this;if(!n)return 0;let a=Y(Math.floor(e/i),0,n-1),o=Y(Math.floor(t/i),0,r-1);for(let i=0;i<9;i++){let s=a+mx[i],c=o+hx[i];if(s<0||c<0||s>=n||c>=r)continue;let l=c*(n+1)+s,u=l+1,d=l+n+1,f=d+1,p=(s+c)%2==0,m=p?this.tri(e,t,l,d,f):this.tri(e,t,l,d,u);if(m===m||(m=p?this.tri(e,t,l,f,u):this.tri(e,t,u,d,f))===m)return m}return this.cy[o*(n+1)+a]}tri(e,t,n,r,i){let a=this.cx[n],o=this.cz[n],s=this.cx[r],c=this.cz[r],l=this.cx[i],u=this.cz[i],d=(c-u)*(a-l)+(l-s)*(o-u),f=((c-u)*(e-l)+(l-s)*(t-u))/d,p=((u-o)*(e-l)+(a-l)*(t-u))/d,m=1-f-p;return f<-1e-4||p<-1e-4||m<-1e-4?NaN:f*this.cy[n]+p*this.cy[r]+m*this.cy[i]}clearMeshes(){for(let e of[...this.group.children])this.group.remove(e),e!==this.ocean&&e.geometry.dispose();this.mesh=null}dispose(){this.clearMeshes(),this.ocean.geometry.dispose(),this.ocean.material.dispose(),this.terrainMat.dispose(),this.waterMat.dispose(),this.tex?.dispose()}},c5=`
uniform sampler2D uSea;
uniform vec2 uWorld;
uniform float uLevel, uTime, uSwell, uRising, uDebug, uCalm, uKeySum, uFillSum, uSparkle;
uniform vec2 uSwellDir;
uniform vec3 uHalf, uKeyCol;
float gShine, gFlash;   // carried from the colour step to after the lighting
varying vec3 vWorld;
uniform sampler2D uNoise;
// Smooth value noise from one texture read: the card blends the four corners, we only shape the blend.
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return texture2D(uNoise, (i + f + 0.5) / ${a5.toFixed(1)}).r;
}
`,l5=Math.PI*2,u5=230,d5=-1.05,f5=[0xf0d272,0xb9a2e4,0xf2b49c,8834544,0xe9d98a],p5=[0xcfdcda,0xc2d3d6,0xd8dccb],m5=class{pos=[];col=[];limb=[];idx=[];c=new K;vert(e,t,n=0){return this.pos.push(e[0],e[1],e[2]),this.c.setHex(t),this.col.push(this.c.r,this.c.g,this.c.b),this.limb.push(n),this.limb.length-1}loft(e,t,n=()=>0){let r=e[0].length,i=this.idx.length,a=e.map((e,r)=>e.map((e,i)=>this.vert(e,t(r,i,e),n(r))));for(let t=0;t+1<e.length;t++)for(let e=0;e<r;e++){let n=a[t][e],i=a[t][(e+1)%r],o=a[t+1][e],s=a[t+1][(e+1)%r];this.idx.push(n,o,i,i,o,s)}for(let i of[0,e.length-1]){let o=e[i],s=[0,0,0];for(let e of o)for(let t=0;t<3;t++)s[t]+=e[t]/r;let c=this.vert(s,t(i,0,s),n(i));for(let e=0;e<r;e++){let t=a[i][e],n=a[i][(e+1)%r];i===0?this.idx.push(c,t,n):this.idx.push(c,n,t)}}let o=0,s=this.pos;for(let e=i;e<this.idx.length;e+=3){let t=this.idx[e]*3,n=this.idx[e+1]*3,r=this.idx[e+2]*3;o+=s[t]*(s[n+1]*s[r+2]-s[n+2]*s[r+1])+s[t+1]*(s[n+2]*s[r]-s[n]*s[r+2])+s[t+2]*(s[n]*s[r+1]-s[n+1]*s[r])}if(o<0)for(let e=i;e<this.idx.length;e+=3){let t=this.idx[e+1];this.idx[e+1]=this.idx[e+2],this.idx[e+2]=t}}fin(e,t){this.loft(e.map(({le:e,te:n,thick:r})=>{let i=i=>[0,1,2].map(a=>e[a]*.62+n[a]*.38+t[a]*r*i);return[e,i(1),n,i(-1)]}),t=>e[t].colour,t=>e[t].limb??0)}geometry(){let e=new wg;return e.setAttribute(`position`,new ug(this.pos,3)),e.setAttribute(`color`,new ug(this.col,3)),e.setAttribute(`aLimb`,new ug(this.limb,1)),e.setIndex(this.idx),e.computeVertexNormals(),e}},h5=(e,t,n)=>{let r=Y(n,0,1),i=n=>Math.round((e>>n&255)*(1-r)+(t>>n&255)*r)<<n;return i(16)|i(8)|i(0)},g5=(e,t,n)=>{let r=Y((n-e)/(t-e),0,1);return r*r*(3-2*r)};function _5(e,t,n,r){return r.map(([r,i,a,o])=>Array.from({length:n},(s,c)=>{let l=c/n*l5,u=Math.sin(l);return[Math.cos(l)*i*t,u*(u>0?a:o)*t,e-r*t]}))}function v5(e){let t=new m5,n=e.len,r=n/2;t.loft(_5(r,n,10,e.rows),(t,n)=>{let r=Math.sin(n/10*l5);return r>.5?e.back:r>-.2?h5(e.flank,e.back,(r+.2)/1.2):e.belly});let i=(e,t,i)=>[e*n,t*n,r-i*n],a=t=>t>=e.tipFrom?e.tip:h5(e.back,e.flank,t*.35),o=(e,r,o,s,c,l,u)=>t.fin(u.map(t=>{let u=e+(s-e)*(1-(1-t)**1.35),d=(r-e)*(1-t)**.8+.012,f=o+(c-o)*t;return{le:i(0,f,u),te:i(0,f,u+d),thick:l*n*(1-t*.8),colour:a(t)}}),[1,0,0]);o(...e.dorsal,.011,[0,.4,.68,.72,1]),o(.675,.72,.022,.735,.07,.006,[0,.6,1]);let[s,c,l]=e.tail;t.fin([0,.35,.7,.75,1].map(e=>({le:i(0,s*e,.8+(c-.8)*e),te:i(0,.004+s*e*.94,.875+(c+.012-.875)*e**.8),thick:n*.009*(1-e*.8),colour:a(e)})),[1,0,0]),t.fin([0,.5,.75,1].map(e=>({le:i(0,-.005-l*e,.8+.085*e),te:i(0,.004-l*e,.872+.022*e),thick:n*.008*(1-e*.8),colour:a(e)})),[1,0,0]);let[u,d,f,p,m]=e.pec;for(let r of[-1,1]){t.fin([0,.35,.72,.78,1].map(e=>{let t=u+(m-u)*e**1.15;return{le:i(r*(f+(p-f)*e),-.024-.035*e,t),te:i(r*(f+(p-f)*e*.96),-.028-.035*e,t+(d-u)*(1-e)**.75+.01),thick:n*.009*(1-e*.8),colour:a(e)}}),[0,1,0]),t.fin([0,1].map(t=>({le:i(r*(.025+.055*t),-.02-.018*t,.57+.045*t),te:i(r*(.022+.05*t),-.022-.018*t,.62+.008*t),thick:n*.005*(1-t*.7),colour:e.flank})),[0,1,0]);let o=e.rows[3],s=i(r*o[1]*.93,.012,o[0]-.012),c=.0075*n;t.loft([[1,0],[.2,1]].map(([e,t])=>[0,1,2,3].map(n=>[s[0]+r*t*c*.6,s[1]+Math.sin(n/4*l5)*c*e,s[2]+Math.cos(n/4*l5)*c*e])),()=>658446)}return t.geometry()}function y5(e,t,n,r,i){let a=new m5,o=e/2;a.loft(_5(o,e,6,[[0,.012,.015,.015],[.12,t*.68,n*.62,n*.55],[r,t,n,n*.9],[.6,t*.62,n*.62,n*.55],[.79,.014,.032,.03]]),(e,t)=>{let n=Math.sin(t/6*l5);return h5(0xffffff,i,n>.5?.55:n>-.2?.12:0)});let s=(t,n)=>[0,t*e,o-n*e],c=(t,n,r)=>{let o=e*.006;for(let e of[1,-1]){let s=[t,n,r].map(t=>a.vert([t[0]+o*e,t[1],t[2]],h5(0xffffff,i,.3)));e>0?a.idx.push(s[0],s[1],s[2]):a.idx.push(s[0],s[2],s[1])}};return c(s(.03,.77),s(0,.88),s(.17,1)),c(s(-.03,.77),s(-.16,1),s(0,.88)),c(s(n*.85,.28),s(n*.55,.64),s(n*1.45,.52)),c(s(-n*.5,.52),s(-n*1.05,.66),s(-n*.5,.68)),a.geometry()}var b5={blacktip:[.75,1.5,.085,5.2],bull:[1.3,2.6,.07,4.6],turtle:[.6,1.2,0,1],ray:[.4,1.5,.03,3],fish:[.15,.3,.085,4],jelly:[.2,.4,0,1]},x5=[`blacktip`,`bull`,`turtle`,`ray`,`fish`,`jelly`],S5=64,C5=3,w5={blacktip:[.62,1.12],bull:[1.2,1.95],turtle:[1.25,1.15],ray:[.95,1.4],fish:[.13,.27],jelly:[.36,.36]};function T5(e,t,n){let r=new Float32Array(4096);for(let i=0;i<r.length;i++){let a=n===1?i%S5:i/S5|0,o=0;for(let r=-t;r<=t;r++)a+r>=0&&a+r<S5&&(o+=e[i+r*n]);r[i]=o/(2*t+1)}return r}var E5=`
// swim: phase, strength of the beat, curve of the path. shape: nose, length, swing, waves.
float sway(float z, vec4 swim, vec4 shape, float stiff) {
  float s = clamp((shape.x - z) / shape.y, 0.0, 1.15);
  float e = smoothstep(stiff, 1.05, s);
  return shape.y * shape.z * swim.y * (e * sin(swim.x - s * shape.w) + 0.07 * (1.0 - s) * sin(swim.x + 0.6)) + 0.5 * swim.z * z * z;
}
`,e7=`
uniform sampler2D uSea;
uniform vec2 uWorld, uSwellDir;
uniform float uLevel, uTime, uSwell, uCalm;
float seaDepth(vec2 xz) { return texture2D(uSea, xz / uWorld).g * ${10 .toFixed(1)}; }
float surfaceAt(vec2 xz) { return uLevel + sin(dot(xz, uSwellDir) * 0.32 - uTime * 1.5) * uSwell * uCalm * clamp(seaDepth(xz), 0.0, 1.0); }
`,t7=`
float caustic(vec2 xz, float time) {
  vec2 p = mod(mat2(0.8, 0.6, -0.6, 0.8) * xz * 1.5, 6.28318) - 250.0;
  vec2 i = p;
  float c = 1.0;
  for (int n = 0; n < 4; n++) {
    float t = time * 0.55 * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + t) / 0.005), p.y / (cos(i.y + t) / 0.005)));
  }
  return clamp(pow(abs(1.17 - pow(c / 4.0, 1.4)), 8.0), 0.0, 1.4);
}
`;function n7(e,t,n,r,i){let a=t===6,o=new g0({vertexColors:!0,transparent:!0,depthWrite:!a,side:a?2:0});return o.defines={SKIN:t},o.onBeforeCompile=t=>{Object.assign(t.uniforms,e,{uShape:{value:new dp(...n)},uFade:r,uDapple:i}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`
        #include <common>
        attribute vec4 aSwim;
        attribute float aLimb;
        uniform vec4 uShape;
        varying vec3 vAt, vLocal;
        varying float vSurface, vShow, vLimb;
        ${e7}
        ${E5}`).replace(`#include <beginnormal_vertex>`,`
        #include <beginnormal_vertex>
        vec3 shaped = position;
        #if SKIN == 4
          // Flippers row: a strong flat sweep back, an easy lifted return.
          float reach = abs(aLimb);
          float beat = sin(aSwim.x - reach * 1.4);
          shaped.y += reach * beat * 0.55 * aSwim.y;
          shaped.z += reach * cos(aSwim.x - reach * 1.4) * 0.5 * aSwim.y;
          shaped.x -= aLimb * 0.22 * beat * beat * aSwim.y;
          objectNormal.x -= sign(aLimb) * step(0.02, reach) * beat * 0.5 * aSwim.y;
        #elif SKIN == 5
          float edge = pow(aLimb, 1.6);
          float ripple = aSwim.x + position.z * 4.5 - aLimb * 0.7;
          shaped.y += edge * (0.035 + sin(ripple) * 0.15 * aSwim.y);
          objectNormal.z -= edge * cos(ripple) * 0.55 * aSwim.y;
        #elif SKIN == 6
          // Quick squeeze, slow opening. The ribbons follow late.
          float bell = min(aLimb, 1.0), hang = max(aLimb - 1.0, 0.0);
          float cyc = fract(aSwim.x - hang * 0.12);
          float squeeze = (cyc < 0.22 ? smoothstep(0.0, 0.22, cyc) : 1.0 - smoothstep(0.22, 0.95, cyc)) * aSwim.y;
          shaped.xz *= 1.0 - squeeze * 0.34 * bell * step(hang, 0.0);
          shaped.y += squeeze * (0.035 - 0.06 * bell) * step(hang, 0.0) + hang * squeeze * 0.05;
          shaped.xz += hang * vec2(sin(uTime * 0.9 + hang * 3.0 + position.x * 30.0), cos(uTime * 0.7 + hang * 2.6 + position.z * 30.0)) * 0.05;
          shaped.xz += hang * hang * aSwim.z * vec2(-0.16, -0.22);
        #endif
        #if SKIN != 6
        {
          float stiff = SKIN == 0 ? 0.2 : 0.42;
          float cx = sway(shaped.z, aSwim, uShape, stiff);
          float slope = (sway(shaped.z + 0.02, aSwim, uShape, stiff) - cx) / 0.02;
          vec2 across = normalize(vec2(1.0, -slope));
          shaped.xz = vec2(cx, shaped.z) + shaped.x * across;
          objectNormal.xz = objectNormal.x * across + objectNormal.z * vec2(-across.y, across.x);
        }
        #endif`).replace(`#include <begin_vertex>`,`vec3 transformed = shaped;`).replace(`#include <project_vertex>`,`
        vec4 seaAt = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        vAt = seaAt.xyz;
        vLocal = position;
        vLimb = aLimb;
        vShow = aSwim.w;
        vSurface = surfaceAt(seaAt.xz);
        // The moving surface bends the picture a little, more the deeper it is.
        float under = clamp(vSurface - seaAt.y, 0.0, 3.0);
        seaAt.xz += under * 0.022 * uCalm * vec2(sin(seaAt.z * 3.1 + uTime * 1.9), cos(seaAt.x * 2.7 - uTime * 1.6));
        vec4 mvPosition = viewMatrix * seaAt;
        gl_Position = projectionMatrix * mvPosition;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`
        #include <common>
        uniform vec4 uShape;
        uniform float uFade, uDapple;
        varying vec3 vAt, vLocal;
        varying float vSurface, vShow, vLimb;
        ${e7}
        ${t7}`).replace(`#include <color_fragment>`,`
        #include <color_fragment>
        {
          float s = (uShape.x - vLocal.z) / uShape.y;
          #if SKIN == 0
            // Gill slits, and a faint unevenness in the skin.
            float flank = smoothstep(0.55, 0.95, abs(vLocal.x) / (uShape.y * 0.075)) * step(abs(vLocal.y), uShape.y * 0.04);
            float slit = smoothstep(0.35, 0.1, abs(fract((s - 0.185) / 0.015) - 0.5)) * step(0.185, s) * step(s, 0.26);
            diffuseColor.rgb *= 1.0 - 0.45 * slit * flank;
            vec2 q = vLocal.xz * 9.0;
            diffuseColor.rgb *= 0.97 + 0.05 * sin(q.x * 2.3 + sin(q.y * 1.7)) * sin(q.y * 1.3 + 1.0);
          #elif SKIN == 1
            float band = smoothstep(0.022, 0.006, abs(vLocal.y - 0.008)) * smoothstep(0.02, 0.1, s);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.02, 0.045, 0.06), band * 0.65);
          #elif SKIN == 2
            diffuseColor.rgb *= 1.0 - 0.45 * smoothstep(0.74, 0.8, s);
          #elif SKIN == 3
            float bar = smoothstep(0.72, 0.86, 0.5 + 0.5 * cos((s - 0.27) * 45.0)) * step(0.18, s) * step(s, 0.75);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.025, 0.04, 0.06), bar * 0.85);
          #elif SKIN == 4
            if (vLocal.y > 0.05 && abs(vLimb) < 0.01 && vLocal.z < 0.5) {
              // Plates of the shell, joined by paler seams.
              float mid = step(abs(vLocal.x), 0.13);
              float seam = min(abs(abs(vLocal.x) - 0.13), abs(fract(vLocal.z * 5.0 + (1.0 - mid) * 0.5) - 0.5) * 0.2);
              diffuseColor.rgb *= mix(1.65, 0.92 + 0.2 * sin(vLocal.z * 40.0) * sin(vLocal.x * 47.0), smoothstep(0.004, 0.018, seam));
            }
          #elif SKIN == 5
            float spot = sin(vLocal.x * 41.0 + sin(vLocal.z * 23.0)) * sin(vLocal.z * 37.0 + sin(vLocal.x * 19.0));
            diffuseColor.rgb *= 1.0 + 0.28 * smoothstep(0.45, 0.8, spot) * step(0.004, vLocal.y);
          #endif
          #if SKIN >= 1 && SKIN <= 3
            float eye = length(vec2(s - 0.1, (vLocal.y - uShape.y * 0.02) / uShape.y));
            diffuseColor.rgb *= smoothstep(0.018, 0.028, eye);
          #endif
        }`).replace(`#include <opaque_fragment>`,`
        float below = vSurface - vAt.y;             // water above this point of the animal
        float d = max(below, 0.0);
        float bed = seaDepth(vAt.xz);
        vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        float facing = dot(normal, upV);
        vec3 skyLight = ambientLightColor;
        #if NUM_HEMI_LIGHTS > 0
          skyLight += getHemisphereLightIrradiance(hemisphereLights[0], upV);
        #endif
        skyLight *= RECIPROCAL_PI;
        vec3 sunLight = vec3(0.0), toSun = upV;
        #if NUM_DIR_LIGHTS > 0
          toSun = directionalLights[0].direction;          // the shadow caster is always first
          sunLight = directionalLights[0].color * RECIPROCAL_PI;
        #endif
        vec3 onWater = skyLight;
        #if NUM_DIR_LIGHTS > 0
        #pragma unroll_loop_start
        for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
          onWater += directionalLights[i].color * RECIPROCAL_PI * max(dot(upV, directionalLights[i].direction), 0.0);
        }
        #pragma unroll_loop_end
        #endif

        // The colour of the water here, exactly as terrain.ts paints it.
        vec3 tone = mix(vec3(0.202, 0.578, 0.456), vec3(0.050, 0.468, 0.527), smoothstep(0.4, 2.0, bed));
        tone = mix(tone, vec3(0.014, 0.238, 0.479), smoothstep(2.0, 4.2, bed));
        tone = mix(tone, vec3(0.006, 0.068, 0.188), smoothstep(4.0, 6.6, bed));
        tone = mix(tone, vec3(0.0033, 0.0284, 0.0844), smoothstep(6.4, 9.5, bed));
        float border = min(min(vAt.x, uWorld.x - vAt.x), min(vAt.z, uWorld.y - vAt.z));
        float open = 1.0 - smoothstep(0.0, 0.07 * min(uWorld.x, uWorld.y), border);
        tone = mix(tone, vec3(0.0033, 0.0284, 0.0844), open);

        float edgeOn = 1.0 - abs(normal.z);         // the camera is orthographic: it looks along view z
        float show = vShow * uFade;
        #if SKIN == 6
          float r = length(vLocal.xz);
          float a = atan(vLocal.z, vLocal.x);
          // Four pale rings inside a glassy bell.
          float lobe = r * acos(clamp(cos(a * 4.0), -1.0, 1.0)) / 4.0;
          float ring = smoothstep(0.014, 0.004, abs(length(vec2(r - 0.075, lobe)) - 0.03));
          float ribbon = step(1.0001, vLimb);
          float rim = smoothstep(0.7, 1.0, vLimb) * (1.0 - ribbon);
          vec3 lit = diffuseColor.rgb * (onWater * 1.05 + sunLight * 0.15);
          float solid = 0.32 + 0.45 * pow(edgeOn, 1.4) + 0.35 * rim + 0.55 * ring * (1.0 - ribbon);
          solid = mix(solid, 0.55 * (1.0 - (vLimb - 1.0) * 0.8), ribbon);
          lit += vec3(0.5, 0.42, 0.62) * onWater * ring * 0.25;
        #else
          vec3 lit = outgoingLight;
          // Pale sand below and bright water all round throw light back up under it in the shallows.
          lit += diffuseColor.rgb * onWater * mix(vec3(0.42, 0.44, 0.36), vec3(0.16, 0.3, 0.32), smoothstep(0.4, 2.5, bed)) * (0.75 - 0.35 * facing) * exp(-bed * 0.22);
          // Light from all round finds the edge of the back; a wet back catches the sun.
          lit += skyLight * vec3(0.34, 0.5, 0.52) * pow(edgeOn, 2.5) * 0.5 * (0.5 + 0.5 * facing);
          vec3 halfway = normalize(toSun + vec3(0.0, 0.0, 1.0));
          lit += sunLight * pow(max(dot(normal, halfway), 0.0), 28.0) * 0.16 * exp(-d * 1.2);
          // Sunlight focused by the ripples slides over the back.
          float web = caustic(vAt.xz, uTime * uCalm);
          lit += diffuseColor.rgb * sunLight * (web * 1.7 - 0.2) * max(facing, 0.0) * uDapple * exp(-d * 0.85) * smoothstep(0.0, 0.06, below);
          // Bright line where a fin or shell cuts the surface.
          lit = mix(lit, vec3(0.8, 0.85, 0.8) * onWater, smoothstep(0.022, 0.004, abs(below)) * 0.4);
          float solid = 1.0;
        #endif

        // Water between the animal and the air: red goes first, then contrast (the water's own curve), then the shape itself.
        lit *= mix(vec3(1.0), vec3(0.42, 0.86, 0.94), smoothstep(0.0, 2.4, d));
        float veil = 0.05 * step(0.0, below) + 0.82 * (1.0 - exp(-0.27 * d));
        veil = max(veil, open * 0.97);
        outgoingLight = mix(lit, tone * onWater, veil);
        diffuseColor.a = solid * show * (1.0 - 0.5 * smoothstep(1.8, 5.0, d));
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>`sea-animal-${t}`,o}var r7={blacktip:{cruise:.85,flee:3.6,top:5,rate:.9,hurry:3.4,radius:.8,keep:8,alarm:14,min:.34,max:1.5,lo:.4,hi:.95,range:34,look:5,stride:1,back:.11,belly:.1,rise:.35},bullShark:{cruise:.95,flee:2.6,top:4,rate:.26,hurry:.9,radius:3.4,keep:12,alarm:21,min:1.9,max:6.5,lo:2.7,hi:5.2,range:46,look:12,stride:1.75,back:.28,belly:.25,rise:.22},turtle:{cruise:.42,flee:1.5,top:2,rate:.45,hurry:1.6,radius:.7,keep:5,alarm:9,min:.75,max:3.4,lo:1.3,hi:2.5,range:26,look:5,stride:.95,back:.19,belly:.1,rise:.22},ray:{cruise:.5,flee:2,top:2.6,rate:.6,hurry:2.4,radius:.7,keep:6,alarm:10,min:.3,max:1.7,lo:.45,hi:1.2,range:22,look:4,stride:.8,back:.07,belly:.05,rise:.3}},i7=5,a7=e=>Math.atan2(Math.sin(e),Math.cos(e)),o7=(e,t,n)=>{let r=J(t,n)*40;return Math.sin(e+r)*.5+Math.sin(e*.43+r*1.7)*.32+Math.sin(e*1.73+r*2.3)*.18},s7=(e,t,n)=>e+Y(t-e,-n,n),c7=class{mesh;swim;n=0;constructor(e,t,n,r,i){this.swim=new r1(new Float32Array(Math.max(1,r)*4),4),this.swim.setUsage(Ed),t.setAttribute(`aSwim`,this.swim),this.mesh=new d1(t,n,Math.max(1,r)),this.mesh.name=e,this.mesh.frustumCulled=!1,this.mesh.renderOrder=i,this.mesh.instanceMatrix.setUsage(Ed),this.mesh.count=0,this.mesh.visible=!1}done(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n&&(this.mesh.instanceMatrix.needsUpdate=!0,this.swim.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}},l7=class{swimmers=[];schools=[];jellies;fx;fy;fz;fyaw;fspeed;fphase;fbend;fshow;jl;herd;herds;shadows;cast;wakes;wakeShow;map;fadeSmall={value:1};fadeBig={value:1};glint={value:0};f;dt=0;started=!1;sunK=0;slantX=0;slantZ=0;d=new vm;tilt=new gp;colour=new K;constructor(e,t,n){this.d.rotation.order=`YXZ`;let r=t=>e.filter(e=>e.kind===t);for(let e of[`blacktip`,`bullShark`,`turtle`,`ray`])for(let t of r(e)){let n=r7[e];this.swimmers.push({r:t,kind:e,h:n,x:t.x,y:0,z:t.z,yaw:J(t.id,1)*l5,turn:0,speed:n.cruise*.8,phase:J(t.id,2)*l5,beat:.8,bend:0,roll:0,pitch:0,vy:0,fear:0,side:J(t.id,3)<.5?-1:1,show:1,gx:t.x,gz:t.z,wait:0,lost:!1})}let i=0,a=(e,t,n)=>{this.schools.push({r:e,reef:t,first:i,n,x:e.x,z:e.z,gx:e.x,gz:e.z,wait:0,alarm:0,tx:0,tz:0}),i+=n};for(let e of r(`fishSchool`))a(e,-1,12);let o=i;r(`reefSchool`).forEach((e,t)=>a(e,t%f5.length,(e=>7+Math.floor(J(e.id,9)*7))(e)));let s=()=>new Float32Array(i);this.fx=s(),this.fy=s(),this.fz=s(),this.fyaw=s(),this.fspeed=s(),this.fphase=s(),this.fbend=s(),this.fshow=s();for(let e of this.schools)for(let t=0;t<e.n;t++){let n=e.r.id*16+t,r=e.first+t;this.fx[r]=e.x+(J(n,1)-.5)*2.4,this.fz[r]=e.z+(J(n,2)-.5)*2.4,this.fyaw[r]=J(e.r.id,5)*l5,this.fspeed[r]=.3,this.fphase[r]=J(n,6)*l5,this.fshow[r]=1}this.jellies=r(`jellyfish`),this.jl=new Float32Array(this.jellies.length*5),this.jellies.forEach((e,t)=>{this.jl[t*5]=e.x+(J(e.id,3)-.5)*11,this.jl[t*5+2]=e.z+(J(e.id,4)-.5)*11,this.jl[t*5+3]=J(e.id,1)*10,this.jl[t*5+4]=1});let c={blacktip:v5({len:1.5,back:0xa09277,flank:0xc4b798,belly:0xefeade,tip:1184533,tipFrom:.7,rows:[[0,.008,.006,.006],[.025,.026,.017,.016],[.07,.043,.032,.03],[.13,.057,.047,.044],[.22,.069,.062,.058],[.34,.073,.071,.065],[.47,.063,.063,.058],[.6,.045,.045,.043],[.72,.026,.028,.027],[.81,.014,.018,.018],[.86,.006,.013,.012]],dorsal:[.36,.475,.055,.485,.178],pec:[.235,.335,.05,.245,.4],tail:[.155,1,.085]}),bull:v5({len:2.6,back:5924202,flank:9279902,belly:0xe4e4dc,tip:3949897,tipFrom:.9,rows:[[0,.03,.014,.014],[.018,.058,.034,.03],[.055,.082,.056,.052],[.11,.1,.076,.072],[.2,.115,.096,.088],[.32,.118,.106,.094],[.46,.1,.094,.082],[.6,.068,.066,.06],[.72,.038,.04,.037],[.81,.02,.024,.023],[.86,.008,.016,.015]],dorsal:[.31,.45,.085,.455,.215],pec:[.215,.345,.085,.3,.385],tail:[.17,1,.095]}),turtle:function(){let e=new m5,t=(e,t)=>Array.from({length:12},(n,r)=>{let i=r/12*l5,a=Math.sin(i);return[Math.cos(i)*.4*e*(a<0?1+a*.16:1),t,a*.5*e]});e.loft([t(.7,-.09),t(1,0),t(.9,.055),t(.62,.14),t(.24,.185)],e=>[0xd6cba0,0xcdbd84,9074758,7299896,8088640][e]),e.loft([[.4,.05,.05],[.52,.085,.07],[.63,.08,.065],[.73,.03,.03]].map(([e,t,n])=>Array.from({length:6},(r,i)=>[Math.cos(i/6*l5)*t,.02+Math.sin(i/6*l5)*n,e])),(e,t,n)=>n[1]>.04?8354382:0xc9c092);for(let t of[-1,1])e.fin([0,.5,1].map(e=>({le:[t*(.27+.62*e),0,.34+.1*Math.sin(e*2.4)-.24*e*e],te:[t*(.31+.5*e),0,.16-.16*e],thick:.022*(1-e*.7),colour:e<.4?9340502:8025160,limb:.62*e*t})),[0,1,0]),e.fin([0,1].map(e=>({le:[t*(.2+.2*e),-.01,-.36-.14*e],te:[t*(.12+.18*e),-.01,-.46-.18*e],thick:.018*(1-e*.6),colour:9077330,limb:.09*e*t})),[0,1,0]);return e.geometry()}(),ray:function(){let e=new m5,t=[-1,-.8,-.52,-.24,0,.24,.52,.8,1];e.loft(t.map(e=>{let t=Math.abs(e),n=.4*(1-t**1.35)-.02*t,r=-.34*(1-t**1.6)-.05*t,i=.085*(1-t)**1.3+.006,a=e=>n+(r-n)*e;return[[e*.56,0,a(0)],[e*.56,i*.8,a(.28)],[e*.56,i*.62,a(.62)],[e*.56,0,a(1)],[e*.56,-i*.3,a(.6)],[e*.56,-i*.3,a(.3)]]}),(e,n)=>n>3?0xe6dcc4:n===0||n===3?0xb39d78:Math.abs(t[e])>.6?0xa08a66:9205590,e=>Math.abs(t[e])),e.loft([[-.28,.035],[-.42,.019],[-.72,.011],[-1.08,.004]].map(([e,t])=>[0,1,2].map(n=>[Math.cos(n/3*l5)*t,.018+Math.sin(n/3*l5)*t,e])),()=>7101250);for(let t of[-1,1])e.loft([[.05,.028],[.085,.016]].map(([e,n])=>[0,1,2,3].map(r=>[t*.062+Math.cos(r/4*l5)*n,e,.2+Math.sin(r/4*l5)*n*1.4])),e=>e?2761756:8153160);return e.geometry()}(),jelly:function(){let e=new m5,t=[[.07,.095],[.15,.07],[.205,.02],[.215,-.035]].map(([t,n],r)=>Array.from({length:12},(i,a)=>e.vert([Math.cos(a/12*l5)*t,n,Math.sin(a/12*l5)*t],0xffffff,[.05,.3,.75,1][r]))),n=e.vert([0,.105,0],0xffffff);for(let r=0;r<12;r++){let i=(r+1)%12;e.idx.push(n,t[0][i],t[0][r]);for(let n=0;n<3;n++){let a=t[n][r],o=t[n][i],s=t[n+1][r],c=t[n+1][i];e.idx.push(a,o,s,o,c,s)}}for(let t=0;t<5;t++){let n=t/5*l5+.3,r=t%2?.07:.035,i=Math.cos(n)*r,a=Math.sin(n)*r,o=-Math.sin(n),s=Math.cos(n),c=null;for(let n=0;n<=4;n++){let r=.02*(1-n/4.6),l=-.01-n*(t%2?.085:.12),u=[-1,1].map(t=>e.vert([i+o*r*t,l,a+s*r*t],0xffffff,1+n/4));c&&e.idx.push(c[0],u[0],c[1],c[1],u[0],u[1]),c=u}}return e.geometry()}(),fish:y5(.3,.075,.1,.34,8230552),reefDeep:y5(.26,.085,.21,.38,0xb3a27c),reefBars:y5(.27,.085,.18,.36,0xc2bf76)};this.map=function(e){let t=S5*x5.length,n=new Uint8Array(t*192);x5.forEach((r,i)=>{let[a,o]=w5[r],s=e[r].getAttribute(`position`),c=e[r].index,l=new Float32Array(4096),u=e=>(s.getX(e)/a*.5+.5)*S5,d=e=>(s.getZ(e)/o*.5+.5)*S5;for(let e=0;e<c.count;e+=3){let t=c.getX(e),n=c.getX(e+1),r=c.getX(e+2),i=u(t),a=d(t),o=u(n),s=d(n),f=u(r),p=d(r),m=(o-i)*(p-a)-(f-i)*(s-a);if(!(Math.abs(m)<1e-4))for(let e=Math.max(0,Math.floor(Math.min(a,s,p)));e<=Math.min(63,Math.max(a,s,p));e++)for(let t=Math.max(0,Math.floor(Math.min(i,o,f)));t<=Math.min(63,Math.max(i,o,f));t++){let n=t+.5,r=e+.5,c=((o-n)*(p-r)-(f-n)*(s-r))/m,u=((f-n)*(a-r)-(i-n)*(p-r))/m;c>=-.02&&u>=-.02&&c+u<=1.02&&(l[e*S5+t]=1)}}for(let e=0;e<C5;e++){let s=[.045,.1,.17][e]*(r===`fish`?.35:r===`jelly`?.6:1),c=Math.max(1,Math.round(s/a*S5*.5)),u=Math.max(1,Math.round(s/o*S5*.5));for(let e=0;e<2;e++)l=T5(T5(l,c,1),u,S5);for(let r=0;r<S5;r++)for(let a=0;a<S5;a++){let o=Math.min(a,r,63-a,63-r);n[(e*S5+r)*t+i*S5+a]=Math.min(1,l[r*S5+a])*255*Y(o/3,0,1)}}});let r=new n1(n,t,192,Tl,sl);return r.magFilter=r.minFilter=il,r.needsUpdate=!0,r}({blacktip:c.blacktip,bull:c.bull,turtle:c.turtle,ray:c.ray,fish:c.fish,jelly:c.jelly});let l=this.fadeSmall,u=this.fadeBig,d=this.glint,f=(e,n,r,i,a=1.4)=>{let o=new c7(e,n,r,i,a);return t.add(o.mesh),o},p=e=>this.swimmers.filter(t=>t.kind===e).length;this.herd={blacktip:f(`blacktips`,c.blacktip,n7(n,0,b5.blacktip,u,d),p(`blacktip`)),bullShark:f(`bullshark`,c.bull,n7(n,0,b5.bull,{value:1},d),1),turtle:f(`turtles`,c.turtle,n7(n,4,b5.turtle,u,d),p(`turtle`)),ray:f(`rays`,c.ray,n7(n,5,b5.ray,u,d),p(`ray`)),fish:f(`fish`,c.fish,n7(n,1,b5.fish,l,d),o),reefDeep:f(`reeffish`,c.reefDeep,n7(n,2,[.13,.26,.085,3.6],l,d),i-o),reefBars:f(`reefstriped`,c.reefBars,n7(n,3,[.135,.27,.085,3.6],l,d),i-o),jelly:f(`jellyfish`,c.jelly,n7(n,6,b5.jelly,l,d),this.jellies.length,1.5)};for(let e of[`fish`,`reefDeep`,`reefBars`,`jelly`]){let t=this.herd[e].mesh;for(let e=0;e<t.instanceMatrix.count;e++)t.setColorAt(e,this.colour.setHex(0xffffff))}let m=this.swimmers.length+i+this.jellies.length,h=new r0(2,2,1,7).rotateX(-Math.PI/2);this.cast=new r1(new Float32Array(Math.max(1,m)*3),3),this.cast.setUsage(Ed),h.setAttribute(`aCast`,this.cast),this.shadows=f(`seashadows`,h,function(e,t){return new m0({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2500,uniforms:{uMap:{value:t},uShapes:{value:x5.map(e=>new dp(...b5[e]))},uSpread:{value:x5.map(e=>new yf(...w5[e]))}},vertexShader:`
      attribute vec4 aSwim;
      attribute vec3 aCast; // shape, softness, strength
      uniform vec4 uShapes[6];
      uniform vec2 uSpread[6];
      varying vec2 vUv2;
      varying vec3 vCast;
      ${E5}
      void main() {
        int k = int(aCast.x + 0.5);
        vec3 p = vec3(position.x * uSpread[k].x, 0.0, position.z * uSpread[k].y);
        p.x += sway(p.z, aSwim, uShapes[k], k < 2 ? 0.2 : 0.42);
        vUv2 = position.xz * 0.5 + 0.5;
        vCast = aCast;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv2;
      varying vec3 vCast;
      float look(float level) {
        vec2 q = clamp(vUv2, 0.01, 0.99);
        return texture2D(uMap, vec2((floor(vCast.x + 0.5) + q.x) / 6.0, (level + q.y) / 3.0)).r;
      }
      void main() {
        float l = clamp(vCast.y, 0.0, 1.0) * 2.0;
        float a = l < 1.0 ? mix(look(0.0), look(1.0), l) : mix(look(1.0), look(2.0), l - 1.0);
        gl_FragColor = vec4(0.012, 0.04, 0.045, a * vCast.z);
        #include <colorspace_fragment>
      }`})}(n,this.map),m,.5);let g=new r0(.7,1.15).rotateX(-Math.PI/2).translate(0,0,-.45),_=p(`blacktip`)+p(`turtle`);this.wakeShow=new r1(new Float32Array(Math.max(1,_)),1),this.wakeShow.setUsage(Ed),g.setAttribute(`aWake`,this.wakeShow),this.wakes=f(`wakes`,g,function(e){let t=new g0({transparent:!0,depthWrite:!1,color:0xe6eee6});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:e.uTime}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aWake;
varying vec3 vWake;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWake = vec3(position.x, -position.z, aWake);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
varying vec3 vWake;`).replace(`#include <color_fragment>`,`
        {
          // Two soft lines opening from the fin, and a broken trail between them.
          float back = vWake.y;
          float line = smoothstep(0.045, 0.0, abs(abs(vWake.x) - 0.02 - back * 0.2)) * smoothstep(1.0, 0.1, back) * step(0.0, back);
          float nose = smoothstep(0.07, 0.02, length(vec2(vWake.x * 1.6, back)));
          float trail = smoothstep(0.05, 0.0, abs(vWake.x + sin(back * 14.0 - uTime * 3.0) * 0.012)) * smoothstep(0.7, 0.0, back) * step(0.0, back);
          diffuseColor.a = clamp(line * 0.5 + nose * 0.3 + trail * 0.3, 0.0, 1.0) * vWake.z;
        }`)},t}(n),_,1.6),this.herds=[...Object.values(this.herd),this.shadows,this.wakes]}update(e,t){this.f=e,this.dt=t;let n=e.viewHeight;this.fadeSmall.value=1-g5(105,130.5,n),this.fadeBig.value=1-g5(190,u5,n);let{light:r,view:{sun:i}}=e,a=r?.night??0,o=r?Math.asin(Y(r.dir.y,-1,1)):i.elevation,s=r?Math.atan2(r.dir.z,r.dir.x):i.azimuth;this.sunK=r?Y(r.keyIntensity/2,0,1)*(1-.6*a):g5(.06,.4,o)*Y(i.daylight,0,1),this.glint.value=r?r.sparkle*(1-a)*g5(.1,.4,o):this.sunK;let c=Math.cos(o)/1.33,l=c/Math.sqrt(Math.max(.1,1-c*c));this.slantX=-Math.cos(s)*l,this.slantZ=-Math.sin(s)*l;for(let e=0;e<this.herds.length;e++)this.herds[e].n=0;this.started||this.settle();for(let e=0;e<this.swimmers.length;e++)this.swim(this.swimmers[e]);this.updateFish(),this.updateJellies();for(let e=0;e<this.herds.length;e++)this.herds[e].done();this.cast.needsUpdate=this.wakeShow.needsUpdate=!0}where(e){let[t=``,n=`0`]=e.toLowerCase().split(`:`),r=Number(n)||0,i=t.startsWith(`bull`)?`bullShark`:t.startsWith(`blacktip`)?`blacktip`:t.startsWith(`turtle`)?`turtle`:t.startsWith(`ray`)?`ray`:null;if(i){let e=this.swimmers.filter(e=>e.kind===i)[r];return e?{x:e.x,y:e.z}:null}if(t.startsWith(`jelly`))return r<this.jellies.length?{x:this.jl[r*5],y:this.jl[r*5+2]}:null;if(t.startsWith(`fish`)||t.startsWith(`reef`)){let e=this.schools.filter(e=>e.reef>=0===t.startsWith(`reef`))[r];if(!e)return null;let n=0,i=0;for(let t=0;t<e.n;t++)n+=this.fx[e.first+t]/e.n,i+=this.fz[e.first+t]/e.n;return{x:n,y:i}}return null}eachFish(e){for(let t=0;t<this.fx.length;t++)e(this.fx[t],this.fy[t],this.fz[t],t)}dispose(){this.map.dispose()}cellAt(e,t){let n=this.f.view.grid,r=Math.floor(e/n.cellSize),i=Math.floor(t/n.cellSize);return r<0||i<0||r>=n.w||i>=n.h?-1:i*n.w+r}may(e,t,n){let r=this.cellAt(t,n);if(r<0)return!1;let i=this.f.view;return i.grid.known[r]?(i.sea.wet[r]??0)>=(e===`bullShark`?be.Deep:e===`turtle`?be.Wading:be.Shallow):!1}depth(e,t){return this.f.view.sea.level-this.f.heightAt(e,t)}surface(e,t,n){let{view:{sea:r},time:i}=this.f,a=(e*Math.cos(r.swellDir)+t*Math.sin(r.swellDir))*.32-i*1.5;return r.level+Math.sin(a)*this.swell()*Y(n,0,1)}swell(){return Math.min(.25,this.f.view.sea.swellHeight*.25)*(this.f.reducedMotion?.3:1)}roof(e){return this.f.view.sea.level-this.swell()*Y(e,0,1)}onScreen(e,t,n,r){let{focus:i,right:a,up:o,viewHeight:s,aspect:c}=this.f,l=e-i.x,u=n-i.y;return Math.abs(l*o.x+t*o.y+u*o.z)<s/2+r&&Math.abs(l*a.x+t*a.y+u*a.z)<s/2*c+r}find(e,t,n,r,i,a){let{view:{grid:o,sea:s},survivor:c}=this.f,l=o.cellSize,u=Math.floor(t/l),d=Math.floor(n/l);for(let t=1;t<=24;t++){let n=1/0;for(let o=-t;o<=t;o++)for(let f=-t;f<=t;f+=Math.abs(o)===t?1:2*t){let t=f*f+o*o,p=(u+f+.5)*l,m=(d+o+.5)*l;t>=n||!this.may(e,p,m)||s.depth[this.cellAt(p,m)]<i||Math.hypot(p-c.x,m-c.z)<a+3||(n=t,r.gx=p,r.gz=m)}if(n<1/0)return}}settle(){this.started=!0;for(let e of this.swimmers)e.y=this.restingY(e,this.depth(e.x,e.z));for(let e of this.schools)for(let t=0;t<e.n;t++)this.fy[e.first+t]=this.fishY(e,t,this.depth(this.fx[e.first+t],this.fz[e.first+t]));for(let e=0;e<this.jellies.length;e++)this.jl[e*5+1]=this.f.view.sea.level-.5}size(e,t){let n=.9+J(e.r.id,6)*.2,r=(t-.05)/(e.h.back+e.h.belly+.03);return Y(Math.min(Y(this.f.figure,1,1.5)*n,r),.6,1.65)}restingY(e,t){let{time:n}=this.f,r=e.h,i=this.size(e,t),a=this.surface(e.x,e.z,t),o=this.f.view.sea.level-t+r.belly*i+.03,s=.5+.5*o7(n*.09,e.r.id,21);if(e.kind===`ray`)return o+.05+.12*s+e.fear*.1;if(e.kind===`turtle`){let r=g5(.72,.95,Math.sin(n*.11+J(e.r.id,22)*l5))*(1-e.fear),s=Math.min(a-.35,Math.max(o,-.9,a-Y(t*.5,.35,1.6)));return s+(a-.13*i-s)*r}let c=a-r.back*i;if(e.kind===`bullShark`){let n=Math.max(o,c-Math.min(t*.66,3.4)),r=g5(.62,.92,s)*(1-e.fear);return n+(c-.3-n)*r}let l=c-.06*i,u=Math.max(o,c-Y(t*.5,.12,1.2)),d=1-g5(.8,1.5,t);return u+(l-u)*Y(d*(.55+.9*s),0,1)*(1-e.fear*.8)}unhappy(e,t,n){if(!this.may(e.kind,t,n))return 1.6;let r=this.f.view.grid,i=this.depth(t,n),a=0;i<e.h.min?a=Y((e.h.min-i)/(e.h.min*.4),0,1.3):i>e.h.max&&(a=Y((i-e.h.max)/2,0,.8)),e.kind===`ray`&&r.substrate[this.cellAt(t,n)]!==U.Sand&&(a=Math.max(a,.5));let o=Math.min(t,n,r.w*r.cellSize-t,r.h*r.cellSize-n);return e.kind===`bullShark`&&o<24&&(a=Math.max(a,(24-o)/24)),a}swim(e){let{time:t,survivor:n}=this.f,{h:r,r:i}=e,a=this.dt;if(!this.may(e.kind,e.x,e.z)){e.wait-=a,(!e.lost||e.wait<=0)&&(e.gx=e.x,e.gz=e.z,this.find(e.kind,e.x,e.z,e,r.min,r.keep),e.wait=1),e.lost=!0,e.show=0;let t=e.gx-e.x,n=e.gz-e.z,i=Math.hypot(t,n);if(i>.01){let o=Math.min(i,a*r.flee);e.x+=t/i*o,e.z+=n/i*o,e.yaw=Math.atan2(t,n)}e.y=this.restingY(e,this.depth(e.x,e.z));return}e.lost&&(e.lost=!1,e.turn=e.bend=e.vy=0,e.speed=r.cruise);let o=this.depth(e.x,e.z),s=e.x-n.x,c=e.z-n.z,l=Math.hypot(s,c)||.001,u=Y((r.alarm-l)/(r.alarm-r.keep-1.5),0,1);e.fear+=(u-e.fear)*(1-Math.exp(-a/(u>e.fear?.22:2.2)));let d=this.depth(e.x+3,e.z)-this.depth(e.x-3,e.z),f=this.depth(e.x,e.z+3)-this.depth(e.x,e.z-3),p=Math.hypot(d,f);p>.02?(d/=p,f/=p):d=f=0;let m=i.x-e.x,h=i.z-e.z,g=Math.hypot(m,h);g>r.range&&(-f*m+d*h)*e.side<0&&(e.side=-e.side);let _=Y((r.lo+(r.hi-r.lo)*(.5+.5*o7(t*.045,i.id,31))-o)/.6,-1,1),v=e.yaw+o7(t*.24,i.id,32)*1.1,y=g5(r.range*.7,r.range*1.4,g)*1.6/(g||1),b=1-e.fear,x=(-f*e.side*.8+d*_*.9+Math.sin(v)*.8+m*y)*b+s/l*2.4*e.fear,S=(d*e.side*.8+f*_*.9+Math.cos(v)*.8+h*y)*b+c/l*2.4*e.fear,C=Math.atan2(x,S),w=-1/0,T=C,E=0;for(let t=-8;t<=8;t++){let i=e.yaw+t*.36,a=Math.sin(i),o=Math.cos(i),s=this.unhappy(e,e.x+a*r.look*.45,e.z+o*r.look*.45),c=this.unhappy(e,e.x+a*r.look,e.z+o*r.look),l=Math.cos(i-C)-s*3-c*1.4-Math.abs(t)*.035;for(let t=.5;t<=1;t+=.5){let i=Math.hypot(e.x+a*r.look*t-n.x,e.z+o*r.look*t-n.z);i<r.keep+3&&(l-=(1-i/(r.keep+3))*5)}for(let t=0;t<this.swimmers.length;t++){let n=this.swimmers[t];if(n===e)continue;let r=Math.hypot(e.x+a*3-n.x,e.z+o*3-n.z);r<5&&(l-=(1-r/5)*1.5)}t===0&&(E=s),l>w&&(w=l,T=i)}let D=t/19+J(i.id,33),O=Math.floor(D),k=e.kind===`blacktip`&&J(i.id,O+60)<.4?g5(0,.03,D-O)*(1-g5(.05,.12,D-O)):0,A=g5(.25,.6,o7(t*.5,i.id,34))*(1-e.fear)*(1-k),j=r.cruise*(1+.22*o7(t*.2,i.id,35))*(1-A*.4)*(1+k*1.4)*(1-.45*Y(E,0,1));j+=(r.flee-j)*e.fear,l<r.keep+1.5&&(j=r.top);let M=.35+e.fear*6+k*2;e.speed=Y(s7(e.speed,j,a*(j>e.speed?M:.5+e.fear)),.12,r.top),e.turn=function(e,t,n,r,i,a){let o=Math.min(r.rate+(r.hurry-r.rate)*i,n/r.radius);return Y(e+(Y(t*(1.4+i*3),-o,o)-e)*(1-Math.exp(-a/(.5-.42*i))),-o,o)}(e.turn,a7(T-e.yaw),e.speed,r,Math.max(e.fear,E>.9?.5:0),a),e.yaw=a7(e.yaw+e.turn*a);let N=e.x+Math.sin(e.yaw)*e.speed*a,P=e.z+Math.cos(e.yaw)*e.speed*a,F=0;this.may(e.kind,N,P)?(e.x=N,e.z=P,F=e.speed*a):(e.speed=Math.max(.3,e.speed*(1-a*4)),e.yaw=a7(e.yaw+(a7(T-e.yaw)<0?-1:1)*Math.min(r.rate,.8)*a));let I=this.depth(e.x,e.z),L=this.size(e,I),ee=this.surface(e.x,e.z,I),R=this.restingY(e,I);e.vy+=(Y((R-e.y)*.9,-r.rise*(1+e.fear*2),r.rise)-e.vy)*(1-Math.exp(-a/.35)),e.y+=e.vy*a;let te=e.kind===`turtle`?.1:r.back+.02;e.y=Math.max(Math.min(e.y,ee-te*L),this.f.view.sea.level-I+r.belly*L*.8),e.show=Math.min(1,e.show+a/1.5),e.phase=(e.phase+F/(r.stride*L)*l5+a*.25)%(l5*100);let z=(.35+.65*Y(e.speed/r.cruise,0,1.5))*(1-A*.75);e.beat+=(Math.min(1.25,z)-e.beat)*(1-Math.exp(-a/.5));let B=b5[e.kind===`bullShark`?`bull`:e.kind][1],ne=Y(e.turn/Math.max(.4,e.speed),-.95/B,.95/B);e.bend+=(ne-e.bend)*(1-Math.exp(-a/.3)),e.roll+=(Y(-e.turn*.32,-.4,.4)-e.roll)*(1-Math.exp(-a/.4)),e.pitch+=(-Math.atan2(e.vy,Math.max(.4,e.speed))*.7-e.pitch)*(1-Math.exp(-a/.4));let re=e.kind===`bullShark`?1:this.fadeBig.value;if(re<=0||I<(r.back+r.belly)*L*.8||!this.onScreen(e.x,e.y,e.z,5)||(this.put(this.herd[e.kind],e.x,e.y,e.z,e.yaw,L,e.pitch,e.kind===`ray`?e.roll*.5:e.roll,e.phase,e.beat,e.kind===`turtle`?e.bend*.3:e.bend,e.show),this.shade(x5.indexOf(e.kind===`bullShark`?`bull`:e.kind),e.x,e.y-r.belly*L*.5,e.z,e.yaw,L,e.phase,e.beat,e.bend,e.show*re),e.kind!==`blacktip`&&e.kind!==`turtle`))return;let ie=e.y+(e.kind===`blacktip`?.265:.18)*L-ee;if(ie<=.005)return;let ae=this.wakes,oe=ae.n++,se=e.kind===`blacktip`?.06*L:.2*L;this.d.position.set(e.x+Math.sin(e.yaw)*se,ee+.012,e.z+Math.cos(e.yaw)*se),this.d.rotation.set(0,e.yaw,0),this.d.scale.setScalar(L*(e.kind===`turtle`?1.3:1)),this.d.updateMatrix(),ae.mesh.setMatrixAt(oe,this.d.matrix),this.wakeShow.setX(oe,Y(ie/.04,0,1)*Y(e.speed/r.cruise,.2,1.3)*e.show*re)}put(e,t,n,r,i,a,o,s,c,l,u,d){let f=e.n++,p=this.d;p.position.set(t,n,r),p.rotation.set(o,i,s),p.scale.setScalar(a),p.updateMatrix(),e.mesh.setMatrixAt(f,p.matrix),e.swim.setXYZW(f,c,l,u*a,d)}shade(e,t,n,r,i,a,o,s,c,l){if(this.sunK<=.02)return;let{heightAt:u,view:d}=this.f,f=Math.max(0,n-u(t,r)),p=t+this.slantX*f,m=r+this.slantZ*f,h=u(p,m),g=d.sea.level-h;if(g<.02)return;f=Math.max(0,n-h);let _=.9*this.sunK*Math.exp(-f*.42)*Math.exp(-g*.16)*l;if(_<.02)return;let v=0,y=0;e<4&&(v=(u(p+.9,m)-u(p-.9,m))/1.8,y=(u(p,m+.9)-u(p,m-.9))/1.8);let b=this.shadows.n++,x=Math.cos(i)*a,S=Math.sin(i)*a;this.tilt.set(x,0,S,p,v*x-y*S,1,v*S+y*x,h+.03,-S,0,x,m,0,0,0,1),this.shadows.mesh.setMatrixAt(b,this.tilt),this.shadows.swim.setXYZW(b,o,s,c*a,1),this.cast.setXYZ(b,e,Y(f/2,0,1),_)}fishY(e,t,n){let r=J(e.r.id*16+t,3),i=this.roof(n)-.14,a=this.f.view.sea.level-n+.09,o=e.reef>=0?Math.max(a+.15,Math.min(d5,i-.2)):Math.max(a+.1,i-.8),s=o+((e.reef>=0?Math.min(i,o+.9):i)-o)*(.15+.7*r)+Math.sin(this.f.time*.5+t*1.7)*.05;return Math.max(a,Math.min(i,s))}gather(e){let{time:t,survivor:n}=this.f,r=this.dt,i=e.r.id,a=t*(.07+J(i,1)*.05)+J(i,2)*7,o=e.r.x+Math.cos(a)*4.5+Math.cos(a*2.3)*2,s=e.r.z+Math.sin(a)*4+Math.sin(a*1.7)*2,c=.55;(!this.may(`small`,o,s)||this.depth(o,s)<.42)&&(e.wait-=r,e.wait<=0&&(this.find(`small`,o,s,e,.42,2),e.wait=2+J(i,8)),o=e.gx,s=e.gz,c=1);let l=e.x-n.x,u=e.z-n.z,d=Math.hypot(l,u)||1,f=o-e.x,p=s-e.z,m=Math.hypot(f,p),h=m>.3?Math.min(1,m)/m:0;f*=h,p*=h,d<7&&(f+=l/d*(7-d)*.6,p+=u/d*(7-d)*.6);let g=Math.hypot(f,p),_=g>1?1/g:1;e.x+=f*_*c*r,e.z+=p*_*c*r,e.alarm=Math.max(0,e.alarm-r/1.6)}updateFish(){let{survivor:e,view:t,time:n,figure:r}=this.f,i=this.dt,a=this.fadeSmall.value>0,o=Y(r,1,2.2),s=.3+.16*o;for(let r=0;r<this.schools.length;r++){let c=this.schools[r];this.gather(c);for(let t=0;t<c.n;t++)if(Math.hypot(this.fx[c.first+t]-e.x,this.fz[c.first+t]-e.z)<4){c.alarm=1,c.tx=e.x,c.tz=e.z;break}for(let e=0;e<this.swimmers.length;e++){let t=this.swimmers[e];t.lost||t.kind!==`blacktip`&&t.kind!==`bullShark`||Math.hypot(t.x-c.x,t.z-c.z)<5&&(c.alarm=Math.max(c.alarm,.85),c.tx=t.x,c.tz=t.z)}let l=c.reef<0?this.herd.fish:c.reef>=3?this.herd.reefBars:this.herd.reefDeep,u=a&&this.onScreen(c.x,t.sea.level,c.z,9);for(let e=0;e<c.n;e++){let a=c.first+e,d=c.r.id*16+e,f=this.fx[a],p=this.fz[a],m=this.fyaw[a],h=this.fspeed[a];if(!this.may(`small`,f,p)){this.fshow[a]=0;let t=c.x-f,n=c.z-p,r=Math.hypot(t,n)||1,o=Math.min(r,3*.8*i);this.fx[a]=f+t/r*o,this.fz[a]=p+n/r*o,this.fyaw[a]=Math.atan2(t,n),this.fy[a]=this.fishY(c,e,this.depth(this.fx[a],this.fz[a]));continue}let g=0,_=0,v=0,y=0;for(let t=0;t<c.n;t++){if(t===e)continue;let n=c.first+t,r=f-this.fx[n],i=p-this.fz[n],a=r*r+i*i;if(!(a>4)&&(g+=Math.sin(this.fyaw[n]),_+=Math.cos(this.fyaw[n]),a<s*s)){let e=Math.sqrt(a)||.01;v+=r/e*(1-e/s),y+=i/e*(1-e/s)}}let b=Math.hypot(g,_)||1,x=c.x-f,S=c.z-p,C=Math.hypot(x,S)||1,w=g5(.5,2.8,C)*1.5,T=m+o7(n*.9,d,41)*1.3,E=g/b*.55+v*1.9+x/C*w+Math.sin(T)*.6,D=_/b*.55+y*1.9+S/C*w+Math.cos(T)*.6,O=c.alarm>.25?c.alarm:0;if(O){let e=f-c.tx,t=p-c.tz,n=Math.hypot(e,t)||1;E+=e/n*4*O,D+=t/n*4*O}let k=f+Math.sin(m)*1.1,A=p+Math.cos(m)*1.1,j=this.may(`small`,k,A)?g5(.36,.16,t.sea.depth[this.cellAt(k,A)]):1;j>0&&(E+=x/C*3*j,D+=S/C*3*j);let M=i7+8*O,N=Y(a7(Math.atan2(E,D)-m)*(3+6*O),-M,M),P=.75+.5*o7(n*1.3,d,42),F=Math.min(3,(.22+.3*g5(.8,3,C))*(1+.5*P)+2.4*O);h=s7(h,F,i*(F>h?1+14*O:1.6));let I=a7(m+N*i),L=f+Math.sin(I)*h*i,ee=p+Math.cos(I)*h*i;this.fyaw[a]=I,this.may(`small`,L,ee)?(this.fx[a]=L,this.fz[a]=ee):h*=1-Math.min(1,i*5),this.fspeed[a]=h,this.fphase[a]=(this.fphase[a]+h/.25*l5*i+i*2)%(l5*100),this.fbend[a]+=(Y(N*.5,-3,3)-this.fbend[a])*(1-Math.exp(-i/.12));let R=this.depth(this.fx[a],this.fz[a]),te=this.roof(R)-.08,z=t.sea.level-R+.05,B=this.fy[a]=Math.max(z,Math.min(te,s7(this.fy[a],this.fishY(c,e,R),i*(.3+O)))),ne=te>z;if(this.fshow[a]=ne?Math.min(1,this.fshow[a]+i*1.2):0,!u||!ne)continue;let re=Math.min(o*(.8+J(d,7)*.45),.5+R*2),ie=Y(.3+h*1.3,0,1.5),ae=this.fbend[a]/re;this.colour.setHex(c.reef<0?p5[r%p5.length]:f5[c.reef]).multiplyScalar(.88+J(d,10)*.2),l.mesh.setColorAt(l.n,this.colour),this.put(l,this.fx[a],B,this.fz[a],I,re,0,Y(-N*.08,-.5,.5),this.fphase[a],ie,ae,this.fshow[a]),this.shade(4,this.fx[a],B,this.fz[a],I,re,this.fphase[a],ie,ae,this.fshow[a]*.8*this.fadeSmall.value)}}}updateJellies(){let{time:e,view:t,figure:n}=this.f,r=this.dt,i=this.jl,a=Math.cos(t.sea.swellDir),o=Math.sin(t.sea.swellDir),s=Y(n,1,2.2);for(let n=0;n<this.jellies.length;n++){let c=this.jellies[n],l=n*5,u=J(c.id,1)*20,d=Math.sin(e*.04+J(c.id,2)*1.5)*6,f=c.x+(J(c.id,3)-.5)*11+a*d,p=c.z+(J(c.id,4)-.5)*11+o*d,m=i[l],h=i[l+2];i[l+3]=(i[l+3]+r*(.34+J(c.id,6)*.14))%1e3;let g=i[l+3]%1,_=g<.3?Math.sin(g/.3*Math.PI):0,v=this.depth(m,h),y=Y((f-m)*.1,-.1,.1)+a*.02+Math.sin(e*.13+u)*.05*(.4+2*_),b=Y((p-h)*.1,-.1,.1)+o*.02+Math.cos(e*.11+u)*.05*(.4+2*_);if(v<.8){let e=this.depth(m+3,h)-this.depth(m-3,h),t=this.depth(m,h+3)-this.depth(m,h-3),n=Math.hypot(e,t)||1,r=Y((.8-v)*1.2,0,.45);y+=e/n*r,b+=t/n*r}i[l]=m+y*r,i[l+2]=h+b*r;let x=Math.min(s*(.75+J(c.id,5)*.55),.4+Math.max(0,v)),S=this.roof(v)-.13*x,C=t.sea.level-v+.06*x,w=t.sea.level-Y(v*(.22+.3*J(c.id,7)),.2,1.5)+o7(e*.12,c.id,44)*.2,T=i[l+1];T+=(Y((w-T)*.35,-.06,.06)+(_-.19)*.16)*r,T=Math.max(C,Math.min(S,T)),i[l+1]=T;let E=this.may(`small`,i[l],i[l+2])&&S>C,D=i[l+4]=E?Math.min(1,i[l+4]+r*.5):0;if(!E||this.fadeSmall.value<=0||!this.onScreen(i[l],T,i[l+2],3))continue;let O=this.herd.jelly;O.mesh.setColorAt(O.n,this.colour.setHex(n%3?0xe6e4f4:0xf4dfe6)),this.put(O,i[l],T,i[l+2],u,x,Math.sin(e*.17+u)*.3,Math.cos(e*.14+u)*.3,i[l+3],1,.6,D),this.shade(5,i[l],T,i[l+2],u,x*(1-_*.12),0,0,0,D*.4*this.fadeSmall.value)}}},u7=6,d7=130;function f7(e,t,n=[],r=[]){let{w:i,h:a,cellSize:o,elevation:s,substrate:c,cover:l,known:u}=e,d=Math.imul(t|0,0x61c8864f),f=[],p=e=>s[e]>1.2&&u[e]!==0,m=new Uint8Array(i*a),h=[],g=e=>{!m[e]&&s[e]<.2&&(m[e]=1,h.push(e))};for(let e=0;e<i;e++)g(e),g((a-1)*i+e);for(let e=0;e<a;e++)g(e*i),g(e*i+i-1);for(;h.length;){let e=h.pop(),t=e%i;t>0&&g(e-1),t<i-1&&g(e+1),e>=i&&g(e-i),e<(a-1)*i&&g(e+i)}let _=(e,t,n,r,s,c)=>{let l=[];for(let e=0;e<i*a;e++)u[e]&&s(e)&&l.push({c:e,k:c?c(e):J(e+d,n)});l.sort((e,t)=>e.k-t.k);let p=[];for(let{c:a}of l){if(p.length>=t)break;let s=(a%i+.2+J(a+d,n+1)*.6)*o,c=((a/i|0)+.2+J(a+d,n+2)*.6)*o;p.some(e=>(e.x-s)**2+(e.z-c)**2<r*r)||p.push({kind:e,id:a*16+n,x:s,z:c})}return f.push(...p),p},v=(e,t,n)=>{let r=e%i,o=e/i|0;for(let e=-t;e<=t;e++)for(let s=-t;s<=t;s++){let t=r+s,c=o+e;if(t>=0&&c>=0&&t<i&&c<a&&n(c*i+t))return!0}return!1},y=(e,t)=>v(e,t,e=>s[e]<.2),b=(e,t)=>v(e,t,e=>s[e]>.8);_(`sandCrab`,48,11,4,e=>c[e]===U.Sand&&s[e]>.45&&s[e]<1.8&&y(e,5)),_(`rockCrab`,30,23,4,e=>(c[e]===U.Basalt||c[e]===U.Rock||c[e]===U.Reef)&&s[e]>-.6&&s[e]<2.6&&y(e,4)),_(`lizard`,36,37,6,e=>(c[e]===U.Rock||c[e]===U.Basalt)&&s[e]>1.8);let x=e=>c[e]===U.Sand&&s[e]>.75&&s[e]<2&&l[e]<40&&y(e,5),S=_(`birdGroup`,6,41,45,x);for(let e of S){let t=[e.x,e.z],n=[];for(let t=0;t<i*a;t++){if(!u[t]||!x(t))continue;let r=Math.hypot((t%i+.5)*o-e.x,((t/i|0)+.5)*o-e.z);r>18&&r<75&&n.push({c:t,k:J(t+d,e.id)})}n.sort((e,t)=>e.k-t.k);for(let{c:e}of n){if(t.length>=6)break;let n=(e%i+.5)*o,r=((e/i|0)+.5)*o;t.length===4&&Math.hypot(n-t[2],r-t[3])<18||t.push(n,r)}e.spots=t}_(`glider`,5,53,60,p),_(`fishSchool`,14,61,14,e=>m[e]===1&&s[e]>-1.4&&s[e]<.15);let C=_(`butterfly`,9,71,16,e=>p(e)&&l[e]>35&&l[e]<170);for(let e of C)f.push({...e,id:e.id+1});_(`dragonfly`,12,83,12,e=>s[e]>-.1&&s[e]<1.1&&c[e]!==U.Basalt);let w=_(`firefly`,16,97,9,e=>p(e)&&l[e]>130);for(let e of w)for(let t=1;t<5;t++)f.push({...e,id:e.id+t*100003});let T=(e,t)=>e%i>=t&&e%i<i-t&&(e/i|0)>=t&&(e/i|0)<a-t;_(`blacktip`,4,103,40,e=>T(e,3)&&m[e]===1&&c[e]===U.Sand&&s[e]>-1.2&&s[e]<-.15&&b(e,10));let E=n.find(e=>e.kind===`channel`)?.pos;_(`bullShark`,1,109,0,e=>T(e,8)&&m[e]===1&&s[e]<-2&&!v(e,1,e=>s[e]>-1.8),E&&(e=>Math.hypot((e%i+.5)*o-E.x,((e/i|0)+.5)*o-E.y)));let D=_(`jellyfish`,3,113,60,e=>m[e]===1&&T(e,3)&&s[e]<-.6&&b(e,14));for(let e of D)for(let t=1;t<8;t++)f.push({...e,id:e.id+t*100003});let O=e=>c[e]===U.Reef&&s[e]<-.4,k=r.find(e=>e.kind===`wreck`)?.pos;return _(`reefSchool`,9-(k?_(`reefSchool`,2,127,7,e=>s[e]<-.4&&Math.hypot((e%i+.5)*o-k.x,((e/i|0)+.5)*o-k.y)<22):[]).length,131,11,O),_(`turtle`,2,137,50,e=>T(e,6)&&O(e)&&s[e]<-1),_(`ray`,3,149,40,e=>T(e,4)&&m[e]===1&&c[e]===U.Sand&&s[e]>-1.1&&s[e]<-.2),f}var p7=e=>{let t=new wg;return t.setAttribute(`position`,new ug(e,3)),t},m7=e=>{let t=[...e];for(let n=0;n<e.length;n+=9)for(let r of[0,2,1])t.push(-e[n+r*3],e[n+r*3+1],e[n+r*3+2]);return t},h7=(e,t,n,r,i,a)=>{let o=new n0(1,0);return o.scale(e,t,n),o.translate(0,r,i),{geo:o,color:a}},g7=e=>e*e*(3-2*e),_7=class{flee;safe;scared;away;constructor(e){this.flee=new Float32Array(e),this.safe=new Float32Array(e),this.scared=new Uint8Array(e),this.away=new Float32Array(e*2)}},v7=class{seaUniforms;group=new ym;residents=[];key=``;crabs=[];lizards=[];birdGroups=[];gliders=[];butterflies=[];dragonflies=[];fireflies=[];sea=null;crabShy=new _7(0);lizardShy=new _7(0);spot=new Uint8Array;from=new Uint8Array;flight=new Float32Array;crabMesh=null;clawMesh;birdMesh;wingMesh;gliderMesh;lizardMesh;butterflyMesh;dragonflyMesh;fireflyMesh;f;step=0;last=NaN;small=1;d=new vm;colour=new K;constructor(e=o5()){this.seaUniforms=e,this.d.rotation.order=`YXZ`}rebuild(e,t,n=[],r=[]){let i=0;for(let t=0;t<e.w*e.h;t+=37)i+=e.elevation[t]*(t%101+1);let a=`${t}:${e.w}x${e.h}:${e.cellSize}:${i.toFixed(2)}`;if(a===this.key)return;this.clear(),this.key=a,this.residents=f7(e,t,n,r);let o=e=>this.residents.filter(t=>t.kind===e);this.crabs=[...o(`sandCrab`),...o(`rockCrab`)],this.lizards=o(`lizard`),this.birdGroups=o(`birdGroup`),this.gliders=o(`glider`),this.butterflies=o(`butterfly`),this.dragonflies=o(`dragonfly`),this.fireflies=o(`firefly`),this.crabShy=new _7(this.crabs.length),this.lizardShy=new _7(this.lizards.length),this.spot=new Uint8Array(this.birdGroups.length),this.from=new Uint8Array(this.birdGroups.length),this.flight=new Float32Array(this.birdGroups.length).fill(1),this.last=NaN;let s=function(){let e=0xffffff;return{crab:v8([h7(.19,.075,.13,.09,0,e),{geo:p7(m7([.1,.09,.05,.3,.005,.11,.13,.08,0,.12,.09,0,.33,.005,-.01,.12,.08,-.05,.1,.09,-.05,.28,.005,-.13,.08,.08,-.08])),color:0xd8d8d8}]),claws:v8([{geo:p7(m7([.09,0,0,.21,.01,.13,.13,0,.01,.21,.01,.13,.11,.02,.19,.15,.01,.09])),color:e}]),bird:v8([h7(.09,.09,.19,.23,-.02,0xe8e8e3),h7(.075,.04,.17,.3,-.06,9410460),h7(.058,.058,.065,.35,.14,0xe8e8e3),{geo:p7([-.018,.35,.19,0,.34,.3,.018,.35,.19]),color:3815992},{geo:p7(m7([.025,.17,0,.05,0,.02,.045,.17,-.02])),color:4868164}]),wings:v8([{geo:p7(m7([.05,0,.09,.34,.14,.03,.05,0,-.09])),color:0xb9c0c4},{geo:p7(m7([.34,.14,.03,.68,.2,-.13,.05,0,-.09])),color:7831429}]),glider:v8([h7(.11,.09,.45,0,0,2500652),{geo:p7(m7([.05,0,.17,.75,.13,.2,.05,0,-.1,.75,.13,.2,.74,.12,0,.05,0,-.1,.75,.13,.2,1.65,.04,-.28,.74,.12,0,.02,0,-.35,.24,0,-.88,.02,0,-.5])),color:3092790}]),lizard:v8([h7(.075,.05,.17,.055,0,e),h7(.05,.04,.075,.065,.2,e),{geo:p7([-.045,.045,-.13,.045,.045,-.13,.07,.01,-.52]),color:0xcccccc},{geo:p7(m7([.05,.05,.11,.17,.005,.16,.06,.05,.05,.05,.05,-.06,.17,.005,-.13,.06,.05,-.11])),color:0xcccccc}]),butterfly:v8([{geo:p7(m7([.01,0,.03,.17,0,.11,.13,0,-.01,.01,0,0,.13,0,-.01,.09,0,-.1])),color:e},h7(.015,.015,.08,0,0,5591886)]),dragonfly:v8([h7(.022,.022,.19,0,-.04,3103326),h7(.038,.034,.045,0,.15,3959912),{geo:p7(m7([.02,.01,.09,.23,.02,.1,.22,.02,.05,.02,.01,.03,.2,.02,-.01,.19,.02,-.06])),color:0xc3d2d6}]),fire:new n0(.055,0)}}(),c=()=>new g0({vertexColors:!0,flatShading:!0,side:2}),l=(e,t,n,r)=>{let i=new d1(t,n,Math.max(1,r));return i.name=e,i.count=0,i.visible=!1,i.frustumCulled=!1,i.instanceMatrix.setUsage(Ed),n.transparent&&(i.renderOrder=2),this.group.add(i),i},u=this.birdGroups.length*u7;this.crabMesh=l(`crabs`,s.crab,c(),this.crabs.length),this.clawMesh=l(`claws`,s.claws,c(),this.crabs.length),this.birdMesh=l(`birds`,s.bird,c(),u),this.wingMesh=l(`wings`,s.wings,c(),u),this.gliderMesh=l(`gliders`,s.glider,c(),this.gliders.length),this.gliderMesh.castShadow=!0,this.lizardMesh=l(`lizards`,s.lizard,c(),this.lizards.length),this.butterflyMesh=l(`butterflies`,s.butterfly,new g0({vertexColors:!0,side:2,emissive:2236960}),this.butterflies.length),this.dragonflyMesh=l(`dragonflies`,s.dragonfly,c(),this.dragonflies.length),this.fireflyMesh=l(`fireflies`,s.fire,new l_({transparent:!0,blending:2,depthWrite:!1}),this.fireflies.length),this.sea=new l7(this.residents,this.group,this.seaUniforms);let d=this.colour;for(let e=0;e<this.crabMesh.instanceMatrix.count;e++)this.crabMesh.setColorAt(e,d.setHex(0xffffff)),this.clawMesh.setColorAt(e,d);for(let e=0;e<this.lizards.length;e++)this.lizardMesh.setColorAt(e,d.setHex(e%3?6971975:5660746));for(let e=0;e<this.butterflyMesh.instanceMatrix.count;e++)this.butterflyMesh.setColorAt(e,d.setHex(0xf0ecd8));for(let e=0;e<this.fireflyMesh.instanceMatrix.count;e++)this.fireflyMesh.setColorAt(e,d.setHex(0))}update(e){if(!this.crabMesh)return;this.f=e,this.step=this.last===this.last?Y(e.time-this.last,0,.1):0,this.last=e.time,this.small=Y(e.figure,1,2.2);let t=e.viewHeight<=d7,n=e.view.sun.daylight,r=t?this.updateCrabs():0;this.done(this.crabMesh,r),this.done(this.clawMesh,r),this.updateBirds(t),this.done(this.gliderMesh,n>.3?this.updateGliders():0),this.done(this.lizardMesh,t&&n>.25?this.updateLizards():0),this.done(this.butterflyMesh,t&&n>.4?this.updateButterflies():0),this.done(this.dragonflyMesh,t&&n>.4?this.updateDragonflies():0),this.done(this.fireflyMesh,t&&n<.45?this.updateFireflies(1-n/.45):0),this.sea.update(e,this.step)}done(e,t){e.count=t,e.visible=t>0,t&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}cellAt(e,t){let n=this.f.view.grid;return Y(Math.floor(t/n.cellSize),0,n.h-1)*n.w+Y(Math.floor(e/n.cellSize),0,n.w-1)}wet(e,t){return this.f.view.sea.wet[this.cellAt(e,t)]??0}dry(e,t){let n=this.cellAt(e,t);return this.f.view.grid.known[n]!==0&&(this.f.view.sea.wet[n]??0)<be.Swash}top(e,t){let n=this.f.heightAt(e,t);return this.wet(e,t)>=be.Swash?Math.max(n,this.f.view.sea.level):n}onScreen(e,t,n,r){let{focus:i,right:a,up:o,viewHeight:s,aspect:c}=this.f,l=e-i.x,u=n-i.y,d=l*a.x+t*a.y+u*a.z,f=l*o.x+t*o.y+u*o.z,p=s/2+r;return Math.abs(f)<p&&Math.abs(d)<s/2*c+r}put(e,t,n,r,i,a,o,s=o,c=o,l=0,u=0){let d=this.d;d.position.set(n,r,i),d.rotation.set(l,a,u),d.scale.set(o,s,c),d.updateMatrix(),e.setMatrixAt(t,d.matrix)}shy(e,t,n,r,i){n<r?(e.scared[t]=1,e.safe[t]=0):e.scared[t]&&(e.safe[t]=e.safe[t]+this.step,e.safe[t]>i&&n>r+2&&(e.scared[t]=0));let a=Y(e.flee[t]+this.step/(e.scared[t]?.4:-.9),0,1);return e.flee[t]=a,a}updateCrabs(){let{time:e,survivor:t,heightAt:n}=this.f,r=0;for(let i=0;i<this.crabs.length;i++){let a=this.crabs[i];if(!this.onScreen(a.x,1,a.z,6))continue;let o=4+J(a.id,1)*6,s=e/o+J(a.id,2),c=Math.floor(s),l=g7(Y((s-c)*o/.6,0,1)),u=(J(a.id,c+10)-.5)*2.4,d=u+((J(a.id,c+11)-.5)*2.4-u)*l,f=J(a.id,3)*Math.PI*2,p=a.x+Math.cos(f)*d,m=a.z-Math.sin(f)*d,h=Math.min(Math.hypot(p-t.x,m-t.z),Math.hypot(a.x-t.x,a.z-t.z)),g=this.shy(this.crabShy,i,h,5,5+J(a.id,4)*8);if(g>=1)continue;let _=Math.min(1,g*1.6);if(p+=(a.x-p)*_,m+=(a.z-m)*_,!this.dry(p,m))continue;let v=this.small*(.8+J(a.id,5)*.4)*(1-Y((g-.6)/.4,0,1)),y=n(p,m),b=l>0&&l<1?Math.abs(Math.sin(e*34))*.025:0;this.put(this.crabMesh,r,p,y+b,m,f,v);let x=(s-c)*o,S=J(a.id,c+40)<.25&&x>1.6&&x<3?Math.sin((x-1.6)/1.4*Math.PI):0;this.put(this.clawMesh,r,p+Math.sin(f)*.07*v,y+b+.09*v,m+Math.cos(f)*.07*v,f,v,v,v,-S*1.1),this.colour.setHex(a.kind===`sandCrab`?0xab9874:3420207),this.crabMesh.setColorAt(r,this.colour),this.clawMesh.setColorAt(r,this.colour),r++}return r}updateLizards(){let{time:e,survivor:t,heightAt:n}=this.f,r=this.lizardShy,i=0;for(let a=0;a<this.lizards.length;a++){let o=this.lizards[a];if(!this.onScreen(o.x,3,o.z,6))continue;let s=7+J(o.id,1)*9,c=e/s+J(o.id,2),l=Math.floor(c),u=g7(Y((c-l)*s/.35,0,1)),d=(J(o.id,l+10)-.5)*2.2,f=(J(o.id,l+500)-.5)*2.2,p=(J(o.id,l+11)-.5)*2.2,m=(J(o.id,l+501)-.5)*2.2,h=o.x+d+(p-d)*u,g=o.z+f+(m-f)*u,_=Math.atan2(p-d,m-f),v=Math.min(Math.hypot(h-t.x,g-t.z),Math.hypot(o.x-t.x,o.z-t.z));if(v<4&&!r.scared[a]){let e=Math.hypot(h-t.x,g-t.z)||1;r.away[a*2]=(h-t.x)/e*2,r.away[a*2+1]=(g-t.z)/e*2}let y=this.shy(r,a,v,4,6+J(o.id,4)*8);if(y>=1||(y>0&&(h+=r.away[a*2]*y,g+=r.away[a*2+1]*y,r.scared[a]&&(_=Math.atan2(r.away[a*2],r.away[a*2+1]))),!this.dry(h,g)))continue;let b=this.small*(.8+J(o.id,5)*.45)*(1-Y((y-.7)/.3,0,1));this.put(this.lizardMesh,i++,h,n(h,g)+.01,g,_,b)}return i}updateBirds(e){let{time:t,survivor:n,reducedMotion:r,heightAt:i}=this.f,a=0,o=0;for(let s=0;s<this.birdGroups.length;s++){let c=this.birdGroups[s],l=c.spots,u=this.spot[s],d=this.flight[s];if(d>=1){let e=l[u*2],t=l[u*2+1];if(!this.dry(e,t)||Math.hypot(e-n.x,t-n.z)<10){let e=-1,t=-1;for(let r=0;r<l.length/2;r++){if(!this.dry(l[r*2],l[r*2+1]))continue;let i=Math.hypot(l[r*2]-n.x,l[r*2+1]-n.z);i>t&&(t=i,e=r)}e>=0&&(this.from[s]=u,this.spot[s]=u=e,d=0)}}else d=Math.min(1,d+this.step/(r?3:8));if(this.flight[s]=d,!e)continue;let f=l[u*2],p=l[u*2+1],m=l[this.from[s]*2],h=l[this.from[s]*2+1],g=d<1;if(g&&r)continue;let _=f,v=p,y=0,b=0,x=0;if(g){let e=this.f.view.grid,t=f-e.w*e.cellSize/2,n=p-e.h*e.cellSize/2,r=Math.hypot(t,n)||1,i=g7(d),a=Math.sin(Math.PI*i),o=i*Math.PI*4;_=m+(f-m)*i+t/r*18*a+Math.cos(o)*6*a,v=h+(p-h)*i+n/r*18*a+Math.sin(o)*6*a,y=f-m+t/r*56*Math.cos(Math.PI*i)-Math.sin(o)*75*a,b=p-h+n/r*56*Math.cos(Math.PI*i)+Math.cos(o)*75*a,x=.8+5*a}else if(!this.dry(_,v))continue;if(this.onScreen(_,2,v,10))for(let e=0;e<u7;e+=r?2:1){let n=c.id*8+e,r=_+(J(n,1)-.5)*4.4,s=v+(J(n,2)-.5)*4.4,l=this.small*(.85+J(n,3)*.3);if(g){let i=Math.atan2(y,b);r+=Math.sin(t*1.3+e*2.1)*.8,s+=Math.cos(t*1.1+e*1.7)*.8;let c=this.top(r,s)+x+(J(n,4)-.5)*.3;this.put(this.birdMesh,a++,r,c,s,i,l),this.put(this.wingMesh,o++,r,c+.27*l,s,i,l,l*Math.sin(t*9+e*1.3)*1.4,l);continue}let u=t/(3+J(n,5)*3)+J(n,6),d=Math.floor(u),f=g7(Y((u-d)*3,0,1)),p=(J(n,d+10)-.5)*1.1,m=(J(n,d+11)-.5)*1.1;if(r+=p+(m-p)*f,!this.dry(r,s))continue;let h=(m>p?1:-1)*Math.PI*.5+(J(n,d+20)-.5)*1.8,S=J(n,d+30)<.6?Math.max(0,Math.sin((u-d)*25))*+(u-d>.45):0;this.put(this.birdMesh,a++,r,i(r,s),s,h,l,l,l,S*.55)}}this.done(this.birdMesh,a),this.done(this.wingMesh,o)}updateGliders(){let{time:e,reducedMotion:t}=this.f,n=0;for(let r=0;r<this.gliders.length;r+=t?2:1){let t=this.gliders[r],i=22+J(t.id,1)*38,a=J(t.id,2)<.5?-1:1,o=J(t.id,3)*Math.PI*2+a*e*5.5/i,s=t.x+Math.cos(o)*i+Math.sin(e*.05+r)*14,c=t.z+Math.sin(o)*i+Math.cos(e*.04+r*2)*14,l=24+J(t.id,4)*14+Math.sin(e*.21+r*1.9)*2,u=Y(this.f.figure,1,2)*(.85+J(t.id,5)*.3);this.put(this.gliderMesh,n++,s,l,c,Math.atan2(-Math.sin(o)*a,Math.cos(o)*a),u,u,u,0,-a*.22)}return n}updateButterflies(){let{time:e,view:t,reducedMotion:n}=this.f,r=t.wind.speed*(1-Y(t.wind.shelter,0,1)*.6)>8,i=0;for(let a=0;a<this.butterflies.length;a+=n?2:1){let o=this.butterflies[a];if(!this.onScreen(o.x,3,o.z,8))continue;let s=J(o.id,1)*7,c=e*.35+s,l=o.x+(J(o.id,2)-.5)*1.5,u=o.z+(J(o.id,3)-.5)*1.5,d,f,p;r?(d=this.top(l,u)+.05,f=s,p=.3):(l+=Math.sin(c)*2.4+Math.sin(c*2.7)*.8,u+=Math.cos(c*.8)*2.4+Math.cos(c*3.1)*.8,d=this.top(l,u)+.7+Math.sin(c*4.3)*.3,f=Math.atan2(Math.cos(c)*2.4,-Math.sin(c*.8)*1.9),p=n?.9:.25+.75*Math.abs(Math.sin(e*11+s))),t.grid.known[this.cellAt(l,u)]&&(this.colour.setHex(a%9<4?0xece3a6:a%9<7?0xf2f0e6:0xabc3de),this.butterflyMesh.setColorAt(i,this.colour),this.put(this.butterflyMesh,i++,l,d,u,f,this.small*p,this.small,this.small))}return i}updateDragonflies(){let{time:e,reducedMotion:t}=this.f,n=0;for(let r=0;r<this.dragonflies.length;r+=t?2:1){let i=this.dragonflies[r];if(!this.onScreen(i.x,1,i.z,8))continue;let a=1.4+J(i.id,1)*1.6,o=e/a+J(i.id,2),s=Math.floor(o),c=g7(Y((o-s)*a/(t?1:.28),0,1)),l=(J(i.id,s+10)-.5)*5,u=(J(i.id,s+700)-.5)*5,d=(J(i.id,s+11)-.5)*5,f=(J(i.id,s+701)-.5)*5,p=i.x+l+(d-l)*c,m=i.z+u+(f-u)*c,h=this.cellAt(p,m);if(!this.f.view.grid.known[h]||(this.f.view.sea.wet[h]??0)>=be.Deep)continue;let g=this.top(p,m)+.45+J(i.id,3)*.35+Math.sin(e*5+r)*.04;this.put(this.dragonflyMesh,n++,p,g,m,Math.atan2(d-l,f-u),this.small)}return n}updateFireflies(e){let{time:t,reducedMotion:n}=this.f,r=0;for(let i=0;i<this.fireflies.length;i+=n?2:1){let a=this.fireflies[i];if(!this.onScreen(a.x,3,a.z,8))continue;let o=J(a.id,1)*30,s=a.x+(J(a.id,2)-.5)*7+Math.sin(t*.23+o)*1.4,c=a.z+(J(a.id,3)-.5)*7+Math.cos(t*.19+o*2)*1.4;if(!this.dry(s,c))continue;let l=this.f.heightAt(s,c)+.6+J(a.id,4)*1.6+Math.sin(t*.6+o)*.25,u=n?.55:Math.max(0,Math.sin(t*(1.1+J(a.id,5))+o))**3;this.colour.setHex(0xb9e87a).multiplyScalar(e*(.12+.75*u)),this.fireflyMesh.setColorAt(r,this.colour),this.put(this.fireflyMesh,r++,s,l,c,0,this.small)}return r}clear(){y8(this.group),this.group.clear(),this.crabMesh=null,this.residents=[],this.sea?.dispose(),this.sea=null,this.key=``}dispose(){this.clear()}},y7=`
varying vec2 vXZ;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vXZ = w.xz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,b7=`
precision highp float;
varying vec2 vXZ;
uniform vec2 uDrift;
uniform float uStrength, uMorph;
uniform sampler2D uNoise;
float n(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return texture2D(uNoise, (i + f + 0.5) / 256.0).r;
}
void main() {
  // Big slow shapes with soft, slightly ragged edges. One cloud is roughly 60 to 120 m across.
  vec2 p = (vXZ + uDrift) / 95.0;
  float f = n(p) * 0.56 + n(p * 2.07 + vec2(uMorph, -uMorph)) * 0.28 + n(p * 4.3 - vec2(uMorph * 1.7, 0.0)) * 0.16;
  float cloud = smoothstep(0.54, 0.70, f);
  gl_FragColor = vec4(0.02, 0.05, 0.09, cloud * uStrength);
}`,x7=class{mesh;uniforms={uDrift:{value:new yf},uStrength:{value:0},uMorph:{value:0},uNoise:{value:null}};last=-1;constructor(e){this.uniforms.uNoise.value=e;let t=new r0(1,1);t.rotateX(-Math.PI/2);let n=new m0({vertexShader:y7,fragmentShader:b7,uniforms:this.uniforms,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new e1(t,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2.5}setWorld(e,t){let n=Math.max(e,t)*4;this.mesh.scale.set(n,1,n),this.mesh.position.set(e/2,2,t/2)}update(e,t,n,r){let i=this.last<0?0:Math.min(.1,Math.max(0,e-this.last));this.last=e;let a=(1.2+Math.min(12,t.speed)*.35)*r;this.uniforms.uDrift.value.x-=Math.cos(t.dir)*a*i,this.uniforms.uDrift.value.y-=Math.sin(t.dir)*a*i,this.uniforms.uMorph.value+=i*.012*r,this.uniforms.uStrength.value=.2*Math.min(1,Math.max(0,(n-.25)/.5))}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},S7=.12,C7=-.3*Math.PI,w7=.85,T7=e=>new K(e),E7=[[0,T7(0xff7d42)],[.1,T7(0xff9a56)],[.22,T7(0xffbd80)],[.42,T7(0xffdcae)],[.75,T7(0xfff2de)]],e9=T7(0xb7caf6),t9=T7(8166626),n9=T7(0xb39fd6),r9=T7(0xa3baf0),i9=T7(0xc2d8ef),a9=T7(3951212),o9=T7(0xd9a877),s9=T7(0xdccb9f),c9=(e,t,n)=>{let r=Y((n-e)/(t-e),0,1);return r*r*(3-2*r)},l9=(e,t,n)=>{let r=Math.cos(n);return e.set(Math.cos(t)*r,Math.sin(n),Math.sin(t)*r)};function u9(){return{dir:new G(.4,.7,.3).normalize(),key:new K,keyIntensity:0,sky:new K,ground:new K,ambient:1,fillDir:new G(-.4,.7,-.3).normalize(),fillIntensity:0,exposure:1,night:0,sparkle:0}}function d9(e,t=u9()){let n=e.elevation,r=Y(e.daylight,0,1),i=n>0,a=i?0:1-c9(0,.25,r);if(t.night=a,i){let r=Math.max(n,S7);l9(t.dir,e.azimuth,r),function(e,t){let n=E7;if(t<=n[0][0])return e.copy(n[0][1]);for(let r=1;r<n.length;r++)if(t<=n[r][0])return e.copy(n[r-1][1]).lerp(n[r][1],(t-n[r-1][0])/(n[r][0]-n[r-1][0]));return e.copy(n[n.length-1][1])}(t.key,n);let i=.66*(1-Math.exp(-n/.3));t.keyIntensity=Math.min(4.4,i*Math.PI/Math.sin(r))}else l9(t.dir,C7,w7),t.key.copy(e9),t.keyIntensity=1.05*a;let o=c9(.2,.8,n);t.sky.copy(r9).lerp(i9,o),t.ground.copy(o9).lerp(s9,o);let s=1-c9(.25,.62,r);t.sky.lerp(n9,s);let c=1-c9(0,.25,r);t.sky.lerp(t9,c),t.ground.lerp(a9,Math.max(c,s*.6));let l=1.12+.2*o;return t.ambient=l+(1.85-l)*s+-1.07*c,l9(t.fillDir,Math.atan2(t.dir.z,t.dir.x)+Math.PI,.9),t.fillIntensity=.3-.12*c,t.exposure=1+.14*(1-o)*(1-s)+.12*s*(1-c)+.06*c,t.sparkle=i?c9(.01,.12,n):.3*a,t}function f9(e){return e.keyIntensity*Math.max(0,e.dir.y)/Math.PI}var p9=class{mapSize;hemi=new pv(0xffffff,0xffffff,1);sun=new ty(0xffffff,1);fill=new ty(0xffffff,.3);state=u9();half=0;constructor(e=2048){this.mapSize=e,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(e,e),this.sun.shadow.bias=-4e-4}addTo(e){e.add(this.hemi,this.sun,this.sun.target,this.fill,this.fill.target)}update(e,t,n,r,i){let a=d9(e,this.state);this.sun.color.copy(a.key),this.sun.intensity=a.keyIntensity,this.hemi.color.copy(a.sky),this.hemi.groundColor.copy(a.ground),this.hemi.intensity=a.ambient,this.fill.color.copy(a.sky),this.fill.intensity=a.fillIntensity;let o=Y(r*1.15,12,Math.max(i,30)*.8),s=o*2/this.mapSize,c=Math.round(t/s)*s,l=Math.round(n/s)*s,u=this.sun.shadow;if(this.half!==o){this.half=o;let e=u.camera;e.left=-o,e.right=o,e.top=o,e.bottom=-o,e.near=1,e.far=o*6+100,e.updateProjectionMatrix(),u.normalBias=s*1.5,u.radius=Y(.14/s,1.1,3.2)}return this.sun.target.position.set(c,0,l),this.sun.position.set(c,0,l).addScaledVector(a.dir,o*3+50),this.fill.target.position.set(c,0,l),this.fill.position.set(c,0,l).addScaledVector(a.fillDir,100),a}dispose(){this.sun.dispose(),this.fill.dispose(),this.hemi.dispose()}},m9={open:3100483,closing:0xe0902a,closed:0xa2524a,unknown:7305844};function h9(e,t){return new l_({color:e,transparent:!0,opacity:t,depthWrite:!1,side:2})}function g9(e,t,n,r,i,a){let o=0;for(let s=1;s<e.length;s++){let c=e[s-1],l=e[s],u=Math.hypot(l.x-c.x,l.y-c.y);if(u<1e-4)continue;let d=-(l.y-c.y)/u*t*.5,f=(l.x-c.x)/u*t*.5,p=Math.ceil(u/(i>0?Math.min(1.5,i/2):1.5));for(let e=0;e<p;e++){let t=e/p,s=(e+1)/p;if(i>0&&(o+u*t)%(i*2)>=i)continue;let m=c.x+(l.x-c.x)*t,h=c.y+(l.y-c.y)*t,g=c.x+(l.x-c.x)*s,_=c.y+(l.y-c.y)*s,v=n(m,h)+r,y=n(g,_)+r;a.push(m+d,v,h+f,g+d,y,_+f,g-d,y,_-f),a.push(m+d,v,h+f,g-d,y,_-f,m-d,v,h-f)}o+=u}}function _9(e,t,n,r,i,a){let o=t,s=0;for(let c=1;c<e.length;c++){let l=e[c-1],u=e[c],d=Math.hypot(u.x-l.x,u.y-l.y);if(d<1e-4)continue;let f=(u.x-l.x)/d,p=(u.y-l.y)/d;for(;o<=s+d;){let e=l.x+f*(o-s),c=l.y+p*(o-s);g9([{x:e+p*n,y:c-f*n},{x:e-p*n,y:c+f*n}],n*.45,r,i,0,a),o+=t}s+=d}}function v9(e,t,n){let r=new wg;r.setAttribute(`position`,new ug(e,3));let i=new e1(r,t);return i.renderOrder=n,i}var y9=class{group=new ym;routeGroup=new ym;previewGroup=new ym;routes=[];highlight=null;preview=null;routeKey=NaN;previewKey=NaN;dirty=!1;width=1;ground;ring;constructor(e){this.ground=e;let t=new i0(.82,1,32);t.rotateX(-Math.PI/2);let n=h9(0xfff8e6,.95);n.depthTest=!1,this.ring=new e1(t,n),this.ring.renderOrder=6,this.ring.visible=!1,this.group.add(this.routeGroup,this.previewGroup,this.ring)}hashLine(e,t){for(let n of e)t=Math.imul(t,31)+Math.round(n.x*4)*7+Math.round(n.y*4)|0;return Math.imul(t,31)+e.length|0}setRoutes(e,t){let n=e.length;for(let r of e)n=this.hashLine(r.polyline,n),n=Math.imul(n,31)+r.status.length*3+r.status.charCodeAt(2)+(r.id===t?1009:0)|0;(n!==this.routeKey||t!==this.highlight)&&(this.routeKey=n,this.routes=e,this.highlight=t,this.dirty=!0)}setPreview(e){let t=e&&e.length>1?this.hashLine(e,7):0;t!==this.previewKey&&(this.previewKey=t,this.preview=e&&e.length>1?e:null,this.dirty=!0)}invalidate(){this.dirty=!0}update(e){let t=Math.max(.18,e*.0055);if((t>this.width*1.25||t<this.width*.8)&&(this.width=t,this.dirty=!0),!this.dirty)return;this.dirty=!1;let n=this.width;y8(this.routeGroup),this.routeGroup.clear();for(let e of this.routes){let t=e.id===this.highlight,r=t?.2:.14;if(t){let t=[];g9(e.polyline,n*2.6,this.ground,r-.03,0,t),this.routeGroup.add(v9(t,h9(0xf6efdc,.85),2))}let i=[];g9(e.polyline,t?n*1.5:n,this.ground,r,e.status===`closed`?n*3:0,i),_9(e.polyline,e.length>400?100:50,n*(t?1.8:1.2),this.ground,r+.01,i),this.routeGroup.add(v9(i,h9(m9[e.status],t?1:.65),t?3:2))}if(y8(this.previewGroup),this.previewGroup.clear(),this.preview){let e=[];g9(this.preview,n*1.1,this.ground,.28,n*3,e),this.previewGroup.add(v9(e,h9(0xfff8e6,.95),4));let t=this.preview[this.preview.length-1],r=new T1(n*1.6,n*4,4);r.rotateX(Math.PI);let i=new e1(r,h9(0xfff8e6,.95));i.position.set(t.x,this.ground(t.x,t.y)+n*2.6,t.y),i.renderOrder=5,this.previewGroup.add(i)}}dispose(){y8(this.group)}},b9=64,x9=24,S9=class{group=new ym;prints=[];ripples=[];printAge=new Float32Array(b9).fill(1e9);rippleAge=new Float32Array(x9).fill(1e9);nextPrint=0;nextRipple=0;printGeo=new C1(1,8);ringGeo=new i0(.8,1,24);constructor(){this.printGeo.rotateX(-Math.PI/2),this.printGeo.scale(.07,1,.14),this.ringGeo.rotateX(-Math.PI/2);for(let e=0;e<b9;e++)this.prints.push(this.make(this.printGeo,5917752,2));for(let e=0;e<x9;e++)this.ripples.push(this.make(this.ringGeo,0xf1f3ea,3))}make(e,t,n){let r=new e1(e,h9(t,0));return r.visible=!1,r.renderOrder=n,this.group.add(r),r}print(e,t,n,r){let i=this.nextPrint;this.nextPrint=(i+1)%b9,this.printAge[i]=0;let a=this.prints[i];a.position.set(e,t+.02,n),a.rotation.y=r,a.visible=!0}ripple(e,t,n){let r=this.nextRipple;this.nextRipple=(r+1)%x9,this.rippleAge[r]=0;let i=this.ripples[r];i.position.set(e,t+.03,n),i.visible=!0}clear(){this.printAge.fill(1e9),this.rippleAge.fill(1e9);for(let e of this.prints)e.visible=!1;for(let e of this.ripples)e.visible=!1}update(e){for(let t=0;t<b9;t++){let n=this.prints[t];if(!n.visible)continue;let r=this.printAge[t]=this.printAge[t]+e;n.material.opacity=.5*Math.max(0,1-r/30),r>30&&(n.visible=!1)}for(let t=0;t<x9;t++){let n=this.ripples[t];if(!n.visible)continue;let r=this.rippleAge[t]=this.rippleAge[t]+e;n.scale.setScalar(.15+r*.7),n.material.opacity=.7*Math.max(0,1-r/1.4),r>1.4&&(n.visible=!1)}}dispose(){this.printGeo.dispose(),this.ringGeo.dispose();for(let e of[...this.prints,...this.ripples])e.material.dispose()}},C9=(e,t,n,r,i,a,o=0)=>{let s=new S1(e,t,n);return s.rotateY(o),s.translate(r,i,a),s},w9=(e,t,n=8)=>new w1(e,e,t,n),T9=()=>new g0({vertexColors:!0,flatShading:!0}),E9=class{group=new ym;items=new Map;templates=function(){let e=[{geo:w9(.31,.9,10),color:6258585}];for(let t of[-.2,.2]){let n=w9(.335,.06,10);n.translate(0,t,0),e.push({geo:n,color:4151406})}let t=w9(.28,.03,10);t.translate(0,.46,0),e.push({geo:t,color:0xa9bccb});let n=w9(.07,2.6,6);n.rotateZ(Math.PI/2);let r=new e0(.45,0),i=w9(.06,1.2,5),a=[{geo:C9(6,.3,1.8,0,-.4,0),color:7034692}];for(let e=0;e<6;e++)a.push({geo:C9(.18,1.4-e%3*.35,.18,-2.5+e,.3,.9),color:8218448}),e%2==0&&a.push({geo:C9(.18,1,.18,-2.5+e,.1,-.9),color:6048314});a.push({geo:C9(4,.5,.15,-.8,-.05,.95),color:9073495});let o=[];for(let e=0;e<4;e++)o.push({geo:C9(1+J(e,1)*.6,.07,.18,(J(e,2)-.5)*.9,e*.03-.05,(J(e,3)-.5)*.9,J(e,4)*3),color:e%2?9073495:0xa08b6a});return{drum:{geo:v8(e),lift:.45},tarp:{geo:v8([{geo:C9(1.2,.18,.8,0,0,0,.3),color:0xe8b82e}]),lift:.09},pole:{geo:v8([{geo:n,color:0x9c8560}]),lift:.08},rock:{geo:v8([{geo:r,color:4672343}]),lift:.3},wreck:{geo:v8(a),lift:.5},marker:{geo:v8([{geo:i,color:8218448},{geo:C9(.34,.22,.05,.17,.45,0),color:0xf1ead8}]),lift:.6},debris:{geo:v8(o),lift:.08}}}();material=T9();sync(e){for(let e of this.items.values())e.seen=!1;for(let t of e.entities){let e=this.items.get(t.id);if(e&&e.kind!==t.kind&&(e.mesh.removeFromParent(),e=void 0),!e){let n=new e1(this.templates[t.kind].geo,this.material);n.castShadow=!0,n.receiveShadow=!0,this.group.add(n),e={mesh:n,kind:t.kind,baseY:0,seen:!0},this.items.set(t.id,e)}e.seen=!0}for(let[e,t]of this.items)t.seen||(t.mesh.removeFromParent(),this.items.delete(e))}lift(e){return this.templates[e].lift}dispose(){for(let e of this.items.values())e.mesh.removeFromParent();this.items.clear();for(let e of Object.values(this.templates))e.geo.dispose();this.material.dispose()}},eS=class{group=new ym;geo=new r0(3.4,2.6,6,6);base;constructor(){this.geo.rotateX(-Math.PI/2),this.base=this.geo.getAttribute(`position`).array.slice();let e=new e1(this.geo,new g0({color:0xe8b82e,side:2,flatShading:!0}));e.castShadow=!0,e.receiveShadow=!0,this.group.add(e);let t=new g0({color:8218448});for(let e=0;e<4;e++){let n=e<2?1.75:1.1,r=new e1(w9(.06,n,5),t);r.position.set(e%2?1.7:-1.7,n/2,e<2?-1.3:1.3),r.castShadow=!0,this.group.add(r)}this.update(0,0),this.group.visible=!1}update(e,t){let n=this.geo.getAttribute(`position`),r=n.array;for(let n=0;n<r.length;n+=3){let i=this.base[n]/3.4+.5,a=this.base[n+2]/2.6+.5,o=Math.sin(i*Math.PI)*Math.sin(a*Math.PI);r[n+1]=1.75-a*.65-o*.22+o*Math.sin(e*5+i*7+a*4)*t*.14}n.needsUpdate=!0,this.geo.computeVertexNormals()}},tS=class{group=new ym;geo;material=T9();constructor(){let e=w9(.05,2,5);e.translate(0,1,0);let t=new wg;t.setAttribute(`position`,new ug([0,2,0,0,1.55,0,.7,1.78,0,0,1.55,0,0,2,0,.7,1.78,0],3)),this.geo=v8([{geo:e,color:3100483},{geo:t,color:0xf1ead8}])}sync(e,t){for(;this.group.children.length<e.places.length;){let e=new e1(this.geo,this.material);e.castShadow=!0,this.group.add(e)}this.group.children.forEach((n,r)=>{let i=e.places[r];if(n.visible=!!i,!i)return;let a=i.pos.x+(i.kind===`camp`?2.6:.8);n.position.set(a,t(a,i.pos.y),i.pos.y)})}setScale(e){for(let t of this.group.children)t.scale.setScalar(e)}dispose(){this.geo.dispose(),this.material.dispose()}},nS=-1.15;function rS(e,t){let n=new wg;return n.setAttribute(`position`,new ug(e,3)),{geo:n,color:t}}function iS(e,t,n,r,i,a){let o=new G(...e),s=new G(...t).sub(o),c=s.length(),l=new w1(r,n,c,i,1,!0);return l.translate(0,c/2,0),l.applyQuaternion(new bf().setFromUnitVectors(new G(0,1,0),s.normalize())),l.translate(o.x,o.y,o.z),{geo:l,color:a}}function aS(e,t,n,r){let i=[];for(let n=0;n+1<e.length;n++){let[r,a,o]=e[n],[s,c,l]=e[n+1],u=t[n]/2,d=t[n+1]/2;i.push(r,a,o-u,r,a,o+u,s,c,l+d),d>0&&i.push(r,a,o-u,s,c,l+d,s,c,l-d)}let a=rS(i,r);return a.geo.rotateY(n),a}function oS(e){let t=[],n=[],r=(e,t)=>[-.6+t*.2,.34+(t%2?.09:-.05)-Math.abs(t-3)*.04,e*(.3-Math.abs(t-3)*.07+(t%2?.07:0))];for(let e of[-1,1])for(let i=0;i<6;i++){let a=r(e,i),o=r(e,i+1),s=[a[0],0,e*.1],c=[o[0],0,e*.1];t.push(...s,...c,...o,...s,...o,...a),n.push(...a,...o,o[0],.24,0,...a,o[0],.24,0,a[0],.24,0)}return v8([rS(t,0xd9d0bc),rS(n,e)])}var sS={seagrass:{geometry:function(){let e=[];for(let t=0;t<8;t++){let n=.1+J(t,301)*.3,r=.55+J(t,302)*.45,i=.5+J(t,303)*.45;e.push(aS([[n*.4,0,0],[n+i*.45,r*.75,.04],[n+i,r,(J(t,304)-.5)*.3]],[.1,.13,0],t*.82+J(t,305),t%2?0xffffff:0xd2d8cc))}return v8(e)},max:2900,surge:.22},kelp:{geometry:function(){let e=[];for(let t=0;t<4;t++){let n=1-t*.14,r=[],i=[.1,.3,.26,.3,0];for(let e=0;e<=4;e++)r.push([.12+e*.14+(e%2?.1:-.04),e/4*1.9*n,(e%2?.1:-.1)*(e/4)]);e.push(aS(r,i,t*1.7+.3,t%2?0xffffff:0xcfd2c2))}return v8(e)},max:350,surge:.4},brainCoral:{geometry:function(){let e=new t0(1,1),t=e.getAttribute(`position`),n=[],r=[];for(let e=0;e<t.count;e+=3){if(t.getY(e)+t.getY(e+1)+t.getY(e+2)<-.2)continue;let i=J(e,311)<.35?r:n;for(let n=0;n<3;n++){let r=t.getX(e+n),a=t.getY(e+n),o=t.getZ(e+n),s=.86+J(Math.round(r*40)+Math.round(a*40)*97,Math.round(o*40))*.28;i.push(r*s,Math.max(-.1,a)*s*.75,o*s)}}return e.dispose(),v8([rS(n,0xffffff),rS(r,0xc4bdb8)])},max:450,surge:0},branchCoral:{geometry:function(){let e=[];for(let t=0;t<5;t++){let n=t*1.26+.3,r=t===0?.1:.5+J(t,321)*.25,i=.55+J(t,322)*.35,a=[Math.cos(n)*r*.7,i*.55,Math.sin(n)*r*.7];e.push(iS([0,0,0],a,.13,.085,3,0xcbc3c0)),e.push(iS(a,[Math.cos(n)*r,i,Math.sin(n)*r],.085,.04,3,0xffffff)),t%2==0&&e.push(iS(a,[Math.cos(n+.9)*r,i*.85,Math.sin(n+.9)*r],.065,.03,3,0xf0ebe6))}return v8(e)},max:420,surge:0},tableCoral:{geometry:function(){let e=[],t=[],n=e=>{let t=e%8*(Math.PI/4),n=.8+J(e%8,331)*.4;return[Math.cos(t)*n,Math.sin(t)*n]};for(let r=0;r<8;r++){let[i,a]=n(r),[o,s]=n(r+1);e.push(0,.6,0,o,.52,s,i,.52,a),t.push(i,.52,a,o,.52,s,o*.7,.4,s*.7,i,.52,a,o*.7,.4,s*.7,i*.7,.4,a*.7)}return v8([iS([0,0,0],[0,.46,0],.26,.16,5,0xbcb3ae),rS(e,0xffffff),rS(t,0xd5cec9)])},max:220,surge:0},seaFan:{geometry:function(){let e=[iS([0,0,0],[0,.25,-.05],.07,.05,3,0xbdb2ae)];for(let t=0;t<9;t++){let n=-1.25+t*.3125,r=n+.25,i=(e,t)=>[Math.sin(e)*t,.18+Math.cos(e)*t,-.45*Math.cos(e)*t],a=.75+J(t,341)*.25,o=.85+J(t,342)*.2;e.push(rS([0,.18,0,...i(n,a),...i((n+r)/2,o),0,.18,0,...i((n+r)/2,o),...i(r,a*.9)],t%2?0xffffff:0xdcd4d0))}return v8(e)},max:280,surge:.16},sponge:{geometry:function(){let e=[];return[[0,0,.24,.9],[.38,.14,.17,.6],[-.2,.34,.14,.45]].forEach(([t,n,r,i])=>{e.push(iS([t,0,n],[t*1.25,i,n*1.25],r*.8,r,6,0xffffff));let a=new C1(r*.85,6);a.rotateX(-Math.PI/2),a.translate(t*1.25,i-.05,n*1.25),e.push({geo:a,color:7301746})}),v8(e)},max:260,surge:0},softCoral:{geometry:function(){let e=[iS([0,0,0],[0,.35,0],.14,.1,3,0xcfc6c2)];return[[0,.66,0],[.32,.46,.08],[-.24,.5,.22],[-.08,.44,-.33]].forEach(([t,n,r],i)=>{let a=new n0(.24-i*.012,0);a.scale(1,.85,1),a.rotateY(i*.7),a.translate(t,n,r),e.push({geo:a,color:i%2?0xe6dfda:0xffffff})}),v8(e)},max:320,surge:.11}},cS={clam:{geometry:()=>oS(4176044),max:30},starfish:{geometry:function(){let e=[],t=(e,t,n)=>[Math.cos(e)*t,n,Math.sin(e)*t];for(let n=0;n<5;n++){let r=n/5*Math.PI*2;e.push(0,.12,0,...t(r,.34,.04),...t(r-.63,.1,.05),0,.12,0,...t(r+.63,.1,.05),...t(r,.34,.04))}return v8([rS(e,0xffffff)])},max:170},urchin:{geometry:function(){let e=new n0(.13,0);e.translate(0,.11,0);let t=[];for(let e=0;e<8;e++){let n=e*.785,r=Math.cos(n),i=Math.sin(n),a=.16+e%3*.07;t.push(r*.08-i*.025,.11,i*.08+r*.025,r*.08+i*.025,.11,i*.08-r*.025,r*.28,a,i*.28)}return v8([{geo:e,color:0xffffff},rS(t,0xd8d0dc)])},max:170},scallop:{geometry:function(){let e=[],t=[];for(let n=0;n<5;n++){let r=-1.2+n*.48,i=r+.48;(n%2?t:e).push(-.08,.02,0,-.08+Math.cos(r)*.17,.035,Math.sin(r)*.17,-.08+Math.cos(i)*.17,.055,Math.sin(i)*.17)}return v8([rS(e,0xffffff),rS(t,0xddd6d0)])},max:150},snail:{geometry:function(){let e=new T1(.075,.24,6,1,!0);return e.rotateZ(Math.PI/2-.12),e.translate(0,.07,0),v8([{geo:e,color:0xffffff}])},max:130},fragment:{geometry:function(){return v8([iS([-.18,.04,0],[.16,.07,.04],.05,.035,3,0xffffff),iS([0,.05,.01],[.08,.12,-.14],.035,.02,3,0xece8e0),iS([.12,.03,.18],[.3,.05,.1],.04,.025,3,0xf4f1ea)])},max:45},plank:{geometry:function(){let e=new S1(1.9,.09,.28);e.translate(0,.07,0);let t=new S1(.7,.08,.2);return t.rotateY(.9),t.translate(.4,.05,.55),v8([{geo:e,color:9271132},{geo:t,color:8087634}])},max:6},rope:{geometry:function(){let e=[],t=new o0(.34,.045,3,9);t.rotateX(Math.PI/2),t.translate(0,.07,0),e.push({geo:t,color:0xb4a380}),e.push(iS([.3,.06,.1],[.9,.05,.35],.04,.04,3,0xa89775));for(let t=0;t<4;t++)e.push(iS([-.3-t*.14,.04,-.35],[-.5-t*.14,.04,.45],.02,.02,3,9407088)),e.push(iS([-.3,.05,-.3+t*.2],[-.95,.05,-.2+t*.2],.02,.02,3,9407088));return v8(e)},max:4},float:{geometry:function(){let e=new t0(.24,1);return e.translate(0,.2,0),v8([{geo:e,color:7311737}])},max:3}},lS=(...e)=>e.map(e=>new K(e).toArray()),uS=[{brain:lS(0xf2a7a0,0xf6c3b4,0xf0dcc0),branch:lS(0xf59aa6,0xf7b3a8,0xf3cdd2,0xf0e2cc),table:lS(0xeeb3a6,0xf2d8c2),fan:lS(0xe98fa8,0xf4a899),sponge:lS(0xe9a27e,0xd8a6c8),soft:lS(0xf8b6c4,0xf6d0d6,0xf2a39a),weights:[.9,1.7,.2,.7,.5,1.3]},{brain:lS(0xd9bf78,0xead9ac,0xb9c88a),branch:lS(0xe6c98a,0xf2e4c4),table:lS(0xd8c48a,0xc9d49c,0xf0e1bc,0xb6d4b8,0xe0b594),fan:lS(0xd8b26c),sponge:lS(0xcdb26a,0xe6d3a4),soft:lS(0xcfe0a8,0xf0e6c0),weights:[.7,.6,1.8,.2,.3,.4]},{brain:lS(0xb9a3d6,0xd2c2e6,0x9fb3d8),branch:lS(0xaf9bdc,0xcbbcec,9417942),table:lS(0xb7b0dc,0xd6cfe8),fan:lS(0xa983d0,0xc59bda,9408470,0xd68fbc),sponge:lS(0x9a86c8,0xc7a0d4,8369860),soft:lS(0xc3a8e4,0xe0cdf0),weights:[.6,.6,.3,1.8,1.1,.7]},{brain:lS(8832672,0xb4d69a,7323568,0xdccf9a,0xe8b0a0),branch:lS(8177844,0xb0d8b0,0xe6dcc0),table:lS(0x9ccfa8,0xd4e0b0),fan:lS(6469800,0xd9a0a8),sponge:lS(6271140,0xb8c470,0xe0a488),soft:lS(9426112,0xc4e6a8,0xf4b8a8),weights:[2,.5,.4,.4,.8,.8]}],dS=lS(6066512,7644501,5212770,9087836),fS=lS(0x9a8440,0xae9a4e,7312452,8747580),pS=lS(0xa89a45,9280584,7314518,0xb08c48),mS=lS(0xe79a86,0xc7a0d8,0xe6d3a0,9418968),hS=lS(4996966,3489884,6965874),gS=lS(0xf2e8d2,0xefd3d0,0xbdbab4,0xfaf4e8),_S=lS(0xf1ece0,0xe6dccb,0xf4e2da),vS=[1,1,1];function yS(e,t){return e.length<=t?e:e.filter((n,r)=>Math.floor(r*t/e.length)!==Math.floor((r-1)*t/e.length))}function bS(e,t,n,r){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aYaw;
        uniform float uSurge, uSurgeTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec2 at = instanceMatrix[3].xz;
          float k = clamp(position.y / ${n.toFixed(2)}, 0.0, 1.0);
          float swing = sin(uSurgeTime * 1.05 - at.x * 0.19 - at.y * 0.13) * uSurge * k * k * ${r.toFixed(2)};
          vec2 w = vec2(0.8, 0.6) * swing;
          float c = cos(aYaw), sn = sin(aYaw);
          transformed.x += c * w.x - sn * w.y;
          transformed.z += sn * w.x + c * w.y;
        }`)},e.customProgramCacheKey=()=>`surge-${n}-${r}`,e}function xS(e,t){e.position.set(t.x,t.y,t.z),e.rotation.set(0,t.yaw,0),e.scale.set(t.scale,t.scale*t.squash,t.scale),e.updateMatrix()}var SS=()=>new g0({vertexColors:!0,side:2,flatShading:!0});function CS(e,t,n){let{spots:r,pieces:i}=function(e,t){let{w:n,h:r,cellSize:i}=e,a={},o={};for(let e of Object.keys(sS)){a[e]=[];let t=sS[e].geometry();t.computeBoundingBox(),o[e]=t.boundingBox.max.y,t.dispose()}let s={},c={};for(let e of Object.keys(cS)){s[e]=[];let t=cS[e].geometry();t.computeBoundingBox(),c[e]=t.boundingBox.max.y,t.dispose()}let l=function(e,t,n,r){let i=new Int16Array(e*t).fill(99),a=[];for(let r=0;r<e*t;r++)n(r)&&(i[r]=0,a.push(r));for(let n=1;n<=r&&a.length;n++){let r=[];for(let o of a){let a=o%e,s=o/e|0;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let u=o+c*e+l;a+l>=0&&a+l<e&&s+c>=0&&s+c<t&&i[u]>n&&(i[u]=n,r.push(u))}}a=r}return i}(n,r,t=>e.known[t]!==0&&e.substrate[t]===U.Reef,96),u=(e,t,r,a)=>{let o=Math.floor(r+J(e,t));for(let r=0;r<o;r++){let o=t+r*8;a((e%n+.08+J(e,o+1)*.84)*i,((e/n|0)+.08+J(e,o+2)*.84)*i,o)}},d=(e,t,n)=>e[Math.floor(J(t,n)*e.length)],f=(e,n,r,i,a,o,s)=>{let c=t(n,r),l=o*(.75+J(e,i+4)*.5),u=Math.min(l,(nS-c-.005)/a);return u<l*.45?null:{x:n,y:c,z:r,yaw:J(e,i+3)*Math.PI*2,scale:u,squash:1,tint:s}},p=(e,t,n,r,i,s,c)=>{let l=f(t,n,r,i,o[e],s,c);l&&a[e].push(l)},m=(e,t,n,r,i,a,o)=>{let l=f(t,n,r,i,c[e],a,o);l&&s[e].push({name:e,spot:l,top:l.y+c[e]*l.scale,underwater:!0})},h=(e,n,r,i,a,o,l)=>{let u=t(r,i);if(u<1.95)return;let d=o*(.75+J(n,a+4)*.5);s[e].push({name:e,spot:{x:r,y:u,z:i,yaw:J(n,a+3)*Math.PI*2,scale:d,squash:1,tint:l},top:u+c[e]*d,underwater:!1})},g=[];for(let t=0;t<n*r;t++){if(!e.known[t])continue;let r=e.substrate[t],a=e.elevation[t],o=(t%n+.5)*i,s=((t/n|0)+.5)*i;if(a>=1.9){if(r!==U.Sand)continue;g.push(t);let e=ix(o,s,26,401)>.56?1:.12;u(t,2e4,.55*e,(e,n,r)=>h(`scallop`,t,e,n,r,1,d(gS,t,r+5))),u(t,20200,.45*e,(e,n,r)=>h(`snail`,t,e,n,r,1,d(gS,t,r+5))),u(t,20400,.06,(e,n,r)=>h(`fragment`,t,e,n,r,1,d(_S,t,r+5)));continue}if(a>=-1.15)continue;let c=l[t],f=c===0?1:c===1?.42:c===2?.15:0;if(f>0){let e=uS[Math.max(0,Math.min(3,Math.floor(ix(o,s,30,403)*6-1)))],[n,r,i,a,l,h]=e.weights,g=(e,n,r)=>u(t,e,n*f*2,(e,t,n)=>{ix(e,t,9,405)>.34&&r(e,t,n)});g(21e3,n*.8,(n,r,i)=>p(`brainCoral`,t,n,r,i,.55,d(e.brain,t,i+5))),g(21200,n*.45,(n,r,i)=>p(`brainCoral`,t,n,r,i,1.15,d(e.brain,t,i+5))),g(21400,r*1.5,(n,r,i)=>p(`branchCoral`,t,n,r,i,1.05,d(e.branch,t,i+5))),g(21600,i*.7,(n,r,i)=>p(`tableCoral`,t,n,r,i,1.1,d(e.table,t,i+5))),g(21800,a*.85,(n,r,i)=>p(`seaFan`,t,n,r,i,1,d(e.fan,t,i+5))),g(22e3,l*.85,(n,r,i)=>p(`sponge`,t,n,r,i,.95,d(e.sponge,t,i+5))),g(22200,h,(n,r,i)=>p(`softCoral`,t,n,r,i,.95,d(e.soft,t,i+5))),u(t,22400,+(c===0&&J(t,407)<.16),(e,n,r)=>m(`clam`,t,e,n,r,1,vS)),u(t,22600,.5*Math.max(f,.3),(e,n,r)=>m(`starfish`,t,e,n,r,1.1,d(mS,t,r+5))),u(t,22800,.6*f,(e,n,r)=>m(`urchin`,t,e,n,r,1,d(hS,t,r+5)))}if(a>-2.2&&(c<=1||r===U.Rock||r===U.Basalt)&&ix(o,s,17,409)>.5&&u(t,23e3,1.6,(e,n,r)=>p(`seagrass`,t,e,n,r,.45,d(fS,t,r+5))),a<-1.9&&a>-3.8&&(c<=2||r===U.Rock||r===U.Basalt)&&ix(o,s,21,411)>.56&&u(t,23400,c===0?2.2:1.6,(e,n,r)=>p(`kelp`,t,e,n,r,1.05,d(pS,t,r+5))),r===U.Sand&&c>1&&a<-1.55&&a>-4){let e=a>-2.8?1:.7;u(t,24e3,ix(o,s,34,413)>.45?14*e:0,(e,n,r)=>{let i=ix(e,n,34,413)+(ix(e,n,9,415)-.5)*.22;if(i<.52||J(t,r+6)>(i-.5)*12)return;let a=J(t,r+7)<.2?d(dS,t,r+5):dS[Math.floor(ix(e,n,23,417)*3.99)];p(`seagrass`,t,e,n,r,1,a)}),u(t,25200,.025,(e,n,r)=>m(`starfish`,t,e,n,r,1,d(mS,t,r+5)))}}g.sort((e,t)=>l[e]-l[t]||J(e,419)-J(t,419));let _=g.slice(0,Math.ceil(g.length*.25)).sort((e,t)=>J(e,421)-J(t,421)),v=[`plank`,`rope`,`float`,`plank`,`fragment`,`plank`,`rope`,`float`,`plank`,`float`,`plank`,`rope`,`plank`],y=0;for(let e of _){if(y>=v.length)break;let t=s[v[y]].length;u(e,26e3,1,(t,n,r)=>h(v[y],e,t,n,r,1,vS)),s[v[y]].length>t&&y++}for(let e of Object.keys(a))a[e]=yS(a[e],sS[e].max);return{spots:a,pieces:Object.keys(cS).flatMap(e=>yS(s[e],cS[e].max))}}(e,t),a=[],o=new vm,s=new K;for(let e of Object.keys(sS)){let t=r[e];if(!t.length)continue;let i=sS[e],c=i.geometry(),l=SS();i.surge>0&&(c.setAttribute(`aYaw`,new r1(Float32Array.from(t,e=>e.yaw),1)),c.computeBoundingBox(),l=bS(l,n,c.boundingBox.max.y,i.surge));let u=new d1(c,l,t.length);t.forEach((e,t)=>{xS(o,e),u.setMatrixAt(t,o.matrix),u.setColorAt(t,s.setRGB(...e.tint))}),a.push([e,u])}if(i.length){let e=new d1(function(e){let t=new Map,n=(e,n)=>{let r=e.name===`clam`&&n%2==1,i=r?`clamViolet`:e.name,a=t.get(i);return a||t.set(i,a=r?oS(0x9b7fd4):cS[e.name].geometry()),a},r=e.reduce((e,t,r)=>e+n(t,r).getAttribute(`position`).count,0),i=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*3),s=new vm,c=new G,l=new Cf,u=0;e.forEach((e,t)=>{let r=n(e,t),d=r.getAttribute(`position`),f=r.getAttribute(`color`),p=r.getAttribute(`normal`);xS(s,e.spot),l.getNormalMatrix(s.matrix);for(let t=0;t<d.count;t++,u+=3)c.fromBufferAttribute(d,t).applyMatrix4(s.matrix).toArray(i,u),c.fromBufferAttribute(p,t).applyMatrix3(l).normalize().toArray(o,u),a[u]=f.getX(t)*e.spot.tint[0],a[u+1]=f.getY(t)*e.spot.tint[1],a[u+2]=f.getZ(t)*e.spot.tint[2]}),t.forEach(e=>e.dispose());let d=new wg;return d.setAttribute(`position`,new sg(i,3)),d.setAttribute(`color`,new sg(a,3)),d.setAttribute(`normal`,new sg(o,3)),d}(i),SS(),1);e.setMatrixAt(0,new gp),e.userData.pieces=i,a.push([`shoreBits`,e])}for(let[e,t]of a)t.name=e;return a}function wS(e,t,n,r){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aYaw; attribute float aFade;
        uniform vec2 uBend; uniform float uFlutter, uTime;
        varying float vFade;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR )
          vColor.rgb *= mix(0.6, 1.06, smoothstep(0.0, 0.7, position.y / ${n.toFixed(2)}));
        #endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vFade = aFade;
          vec2 at = instanceMatrix[3].xz;
          float phase = at.x * 0.11 + at.y * 0.07;
          float gust = 0.72 + 0.28 * sin(uTime * 1.3 - phase) + 0.1 * sin(uTime * 3.1 + at.x * 1.7);
          float k = clamp(position.y / ${n.toFixed(2)}, 0.0, 1.3);
          vec2 w = uBend * gust * k * k * ${r.toFixed(2)};
          float c = cos(aYaw), sn = sin(aYaw);
          transformed.x += c * w.x - sn * w.y;
          transformed.z += sn * w.x + c * w.y;
          float tip = length(position.xz);
          transformed.y += sin(uTime * 6.0 + tip * 3.0 + phase * 9.0) * uFlutter * tip * 0.05 * ${Math.min(1,r).toFixed(2)} * step(${(n*.55).toFixed(2)}, position.y);
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFade;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        // screen-door fade so no sorting is needed
        if (vFade < 0.999 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > vFade) discard;`)},e.customProgramCacheKey=()=>`sway-${n}-${r}-${e.type}`,e}var TS=class{group=new ym;meshes=new Map;surge={uSurge:{value:1},uSurgeTime:{value:0}};tall=[];uniforms;constructor(e){this.uniforms=e}rebuild(e,t){this.clear();let n=function(e,t){let{w:n,h:r,cellSize:i}=e,a={};for(let e of Object.keys(rx))a[e]=[];let o=new Int16Array(n*r).fill(99),s=[];for(let t=0;t<n*r;t++)e.known[t]&&e.elevation[t]<1.4&&(o[t]=0,s.push(t));for(let e=1;e<=10&&s.length;e++){let t=[];for(let i of s){let a=i%n,s=i/n|0;for(let c of[a>0?i-1:-1,a<n-1?i+1:-1,s>0?i-n:-1,s<r-1?i+n:-1])c>=0&&o[c]>e&&(o[c]=e,t.push(c))}s=t}let c=(t,i,...a)=>{let o=t%n,s=t/n|0;for(let c=-i;c<=i;c++)for(let l=-i;l<=i;l++)if(!(o+l<0||o+l>=n||s+c<0||s+c>=r)&&a.includes(e.substrate[t+c*n+l]))return!0;return!1},l=e=>c(e,1,U.Soil,U.Basalt),u=(e,r,o,s,c=1,l=ox,u=1)=>{let d=Math.floor(s+J(r,o)),f=rx[e].floor;for(let s=0;s<d;s++){let d=o+s*8,p=(r%n+.08+J(r,d+1)*.84)*i,m=((r/n|0)+.08+J(r,d+2)*.84)*i,h=t(p,m);if(f!==void 0&&h<f+.08)continue;let g=typeof l[0]==`number`?l:l[Math.floor(J(r,d+5)*l.length)];a[e].push({x:p,y:h,z:m,yaw:J(r,d+3)*Math.PI*2,scale:c*(.72+J(r,d+4)*.52),squash:u,tint:g})}};for(let t=0;t<n*r;t++){if(!e.known[t])continue;let r=e.substrate[t],a=e.cover[t]/255,s=e.elevation[t],d=(t%n+.5)*i,f=((t/n|0)+.5)*i,p=o[t]*i,m=ix(d,f,46,71)>.52?lx:cx;if(s>-.4&&s<1.25&&r!==U.Soil&&ix(d,f,30,47)>.5&&c(t,5,U.Basalt,U.Rock)&&u(`weedRock`,t,900,.7,.55),r===U.Basalt){let e=ix(d,f,26,81);u(`boulder`,t,1e3,e>.45?.65:.1,.85),u(`slab`,t,1100,e<.6?.35:.08,.95),u(`bush`,t,1200,ix(d,f,36,83)>.55?a*.55:.02,.7,sx),u(`grass`,t,1300,a*.5,.7,lx),u(`snag`,t,1400,.012)}else if(r===U.Rock)u(`boulder`,t,1500,.5,.55),u(`slab`,t,1600,.3,.6);else if(r===U.Shingle)u(`boulder`,t,1700,.4,.2);else if(r===U.Sand){if(s<1.4)continue;if(l(t)){let e=ix(d,f,48,91)>.5;u(`palm`,t,2e3,e?.3:.05,1),u(`pandanus`,t,2100,e?.08:.35),u(`grass`,t,2200,2,1.15,ux),u(`creeper`,t,2300,ix(d,f,22,93)>.45?1.4:.25),u(`drift`,t,2400,.16,.95),u(`drift`,t,2500,1.5,.3,dx,.5)}else u(`grass`,t,2600,ix(d,f,24,95)>.6?.8:.04,.75,ux),u(`creeper`,t,2700,a>.1?.2:.02,.8),u(`drift`,t,2800,.02,.8)}else if(r===U.Soil){if(p<=12)u(`palm`,t,3e3,ix(d,f,48,91)>.45?.55:.08),u(`pandanus`,t,3100,ix(d,f,40,97)>.5?.6:.08),u(`fanPalm`,t,3200,.06),u(`bush`,t,3300,.25,.85,sx),u(`grass`,t,3400,1.2,1.2,ux),u(`creeper`,t,3500,.12);else if(p<=28)u(`ironwood`,t,4e3,ix(d,f,52,101)>.45?.75:.1),u(`bush`,t,4100,.45,1,sx),u(`flowerBush`,t,4200,ix(d,f,32,103)>.55?.35:.03),u(`fanPalm`,t,4300,.08),u(`palm`,t,4400,.06),u(`grass`,t,4500,1.2,1.2,m);else{let e=a<.75?`clearing`:ax(d,f);u(`snag`,t,4900,e===`clearing`?.014:.003),e===`clearing`?(u(`grass`,t,5e3,3,1.3,m),u(`flowerBush`,t,5100,ix(d,f,20,105)>.55?.2:.01,.8),u(`bush`,t,5200,.08,.9,sx),u(`broadleaf`,t,5300,.012,1.05,sx)):e===`broad`?(u(`broadleaf`,t,5400,.8,1,sx),u(`fern`,t,5500,1),u(`bush`,t,5600,.08,.8,sx[2]),u(`palm`,t,5700,.02)):e===`palms`?(u(`palm`,t,5800,.5),u(`tallPalm`,t,5900,.34),u(`fanPalm`,t,6e3,.14),u(`broadleaf`,t,6100,.04,.85,sx),u(`fern`,t,6200,.3),u(`grass`,t,6300,.6,.9,cx)):e===`scrub`?(u(`bush`,t,6400,.75,1.05,sx),u(`flowerBush`,t,6500,.14),u(`ironwood`,t,6600,.04,.85),u(`pandanus`,t,6700,.05),u(`grass`,t,6800,.9,1.2,lx)):(u(`broadleaf`,t,6900,.38,.95,sx),u(`palm`,t,7e3,.12),u(`tallPalm`,t,7100,.04),u(`fanPalm`,t,7200,.06),u(`fern`,t,7300,.35),u(`bush`,t,7400,.18,.9,sx),u(`grass`,t,7500,.3,.9,cx))}}}for(let e of Object.keys(rx)){let t=a[e],n=rx[e].max;t.length>n&&(a[e]=t.filter((e,r)=>Math.floor(r*n/t.length)!==Math.floor((r-1)*n/t.length)))}return a}(e,t);for(let e of Object.keys(rx)){let t=n[e];if(!t.length)continue;let r=rx[e],i=this.instanced(r,t);i.name=e,this.meshes.set(e,i),r.tall&&this.tall.push({mesh:i,spots:t,height:r.height,...r.tall})}for(let[n,r]of CS(e,t,this.surge))this.group.add(r),this.meshes.set(n,r)}instanced(e,t){let n=e.geometry(),r=new g0({vertexColors:!0,side:2,flatShading:!0}),i;if(e.sway>0||e.tall){let a=new Float32Array(t.length),o=new Float32Array(t.length).fill(1);t.forEach((e,t)=>a[t]=e.yaw),n.setAttribute(`aYaw`,new r1(a,1)),n.setAttribute(`aFade`,new r1(o,1)),r=wS(r,this.uniforms,e.height,e.sway),e.shadow&&(i=wS(new _0({side:2}),this.uniforms,e.height,e.sway))}let a=new d1(n,r,t.length);i&&(a.customDepthMaterial=i);let o=new vm,s=new K;return t.forEach((e,t)=>{o.position.set(e.x,e.y-.05,e.z),o.rotation.set(0,e.yaw,0),o.scale.set(e.scale,e.scale*e.squash,e.scale),o.updateMatrix(),a.setMatrixAt(t,o.matrix),a.setColorAt(t,s.setRGB(...e.tint))}),a.castShadow=e.shadow,a.receiveShadow=!0,this.group.add(a),a}setWind(e,t,n){let r=Math.min(1,e.speed/16)*(1-Math.min(1,e.shelter)*.6),i=r*.9*n;this.uniforms.uBend.value.set(Math.cos(e.dir)*i,Math.sin(e.dir)*i),this.uniforms.uFlutter.value=r*n,this.uniforms.uTime.value=t,this.surge.uSurge.value=n*(.8+.2*r),this.surge.uSurgeTime.value=t}fadeAround(e,t,n,r,i){let a=Math.min(1,i*8);for(let i of this.tall){let o=i.mesh.geometry.getAttribute(`aFade`),s=o.array,c=!1;for(let o=0;o<i.spots.length;o++){let l=i.spots[o],u=1,d=l.x-e.x,f=l.z-e.z;if(d*d+f*f<196){let a=l.y-(e.y+1);for(let e=1;e<=4;e++){let o=a+i.height*l.scale*e/4;if(d*r.x+o*r.y+f*r.z<=.3)continue;let s=d*t.x+f*t.z,c=d*n.x+o*n.y+f*n.z,p=e/4>=i.from?i.radius*l.scale:.8;if(s*s+c*c<p*p){u=.22;break}}}let p=s[o];if(p!==u){let e=p+(u-p)*a;s[o]=Math.abs(u-e)<.02?u:e,c=!0}}c&&(o.needsUpdate=!0)}}clear(){y8(this.group),this.group.clear(),this.meshes.clear(),this.tall=[]}dispose(){this.clear()}};function X(e,t=``,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function ES(e,t=``){let n=X(`button`,e,t);return n.type=`button`,n}function eC(e,t){e.textContent!==t&&(e.textContent=t)}function tC(e,t,n,r,i){let a=new Map;for(let t of Array.from(e.children))a.set(t.dataset.key??``,t);t.forEach((t,o)=>{let s=n(t),c=a.get(s);c?a.delete(s):(c=r(t),c.dataset.key=s),i(c,t),e.children[o]!==c&&e.insertBefore(c,e.children[o]??null)});for(let e of a.values())e.remove()}function nC(e){let t=(e%86400+86400)%86400,n=e=>String(e).padStart(2,`0`);return{day:`Day ${Math.floor(e/86400)+1}`,time:`${n(Math.floor(t/3600))}:${n(Math.floor(t%3600/60))}`}}function rC(e){let t=Math.round(e[0]/60),n=Math.round(e[1]/60);return n<1?`under 1 min`:t===n?`${t} min`:`${t}–${n} min`}function iC(e){let t=Math.floor(e/60),n=Math.floor(t/1440),r=Math.floor(t%1440/60);return[n?`${n} d`:``,r?`${r} h`:``,`${t%60} min`].filter(Boolean).join(` `)}var aC=e=>`<svg viewBox="0 0 24 24" width="1.25em" height="1.25em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${e}</svg>`,oC={ankle:aC(`<path d="M8 2v10c0 2-1.5 3-3 4.5-1 1.2-.6 3.5 1.5 3.5H18c2.5 0 2.8-3 .5-3.6L14 15c-1-.5-1-1.5-1-3V2"/><circle cx="10.5" cy="13.5" r="4.2" stroke-dasharray="2.2 2.4"/><path d="M9.5 11.5l2 2-1.5 1 1.5 2"/>`),breath:aC(`<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 13h15a3 3 0 1 1-3 3"/><path d="M3 17h7"/>`),water:aC(`<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>`),cold:aC(`<path d="M12 2v20M3.5 7l17 10M3.5 17l17-10"/>`),heat:aC(`<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>`),wound:aC(`<path d="M5 19L19 5"/><path d="M7 13l4 4M10 10l4 4M13 7l4 4"/>`),load:aC(`<path d="M9 8a3 3 0 1 1 6 0"/><path d="M6 9h12l2 11H4z"/>`),ok:aC(`<path d="M4 13l5 5L20 6"/>`),danger:aC(`<path d="M12 3L22 20H2z"/><path d="M12 10v4M12 17v.5"/>`),watch:aC(`<path d="M12 3l9 9-9 9-9-9z"/>`),info:aC(`<circle cx="12" cy="12" r="4"/>`),pause:aC(`<path d="M8 5v14M16 5v14"/>`)},sC={pause:`Pause or resume`,decision:`Next decision`,cancel:`Cancel or close`,speed1:`Speed 1×`,speed2:`Speed 8×`,speed3:`Speed 60×`,debug:`Debug overlay`},cC=[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyQ`,`KeyE`,`KeyC`,`Tab`,`ShiftLeft`,`ShiftRight`,`AltLeft`,`AltRight`,`ControlLeft`,`ControlRight`,`MetaLeft`,`MetaRight`],lC=`castadrift.keys`,uC=()=>({keys:{pause:`Space`,decision:`Enter`,cancel:`Escape`,speed1:`Digit1`,speed2:`Digit2`,speed3:`Digit3`,debug:`Backquote`},queue:`shift`});function dC(e){try{localStorage.setItem(lC,JSON.stringify(e))}catch{}}var fC=()=>{let e=uC();return dC(e),e},pC=e=>e===`Backquote`?"`":e===`Escape`?`Esc`:e.replace(/^(Key|Digit)/,``).replace(/^Numpad/,`Num `),mC=[1,1.15,1.3];function hC(e){let t=X(`span`);return t.innerHTML=oC[e]??oC.info,t}var gC=(e,t)=>JSON.stringify({...e,queue:void 0})===JSON.stringify({...t,queue:void 0});function _C(e,t,n){let r=new AbortController,i={signal:r.signal},a=function(){let e=new Map;return(t,n,r)=>{e.get(t)!==n&&(e.set(t,n),r())}}(),o=function(){let e=uC();try{let t=JSON.parse(localStorage.getItem(lC)??`null`);for(let n of Object.keys(e.keys)){let r=t?.keys?.[n];typeof r==`string`&&(e.keys[n]=r)}(t?.queue===`alt`||t?.queue===`ctrl`)&&(e.queue=t.queue)}catch{}return e}(),s=null,c=1,l=X(`div`,`ca-hud`);e.appendChild(l);let u=(e,t)=>{let n=X(`section`,`ca-panel ${e}`);return n.setAttribute(`aria-label`,t),l.appendChild(n),n};l.addEventListener(`click`,e=>{e.detail>0&&e.target.closest(`button`)?.blur()},i);let d=X(`div`);d.setAttribute(`aria-hidden`,`true`),l.appendChild(d);let f=u(`ca-clock`,`Clock and playback`),p=X(`span`,`ca-muted`),m=X(`span`,`ca-time`),h=X(`div`,`ca-row`);h.setAttribute(`role`,`group`),h.setAttribute(`aria-label`,`Playback speed`);let g=[[`paused`,`Pause`,`pause`],[1,`1×`,`speed1`],[8,`8×`,`speed2`],[60,`60×`,`speed3`]].map(([e,t,r])=>{let i=ES(``,t);return i.addEventListener(`click`,()=>n.setPlayback(e)),h.appendChild(i),[e,i,r]}),_=ES(``,`Next decision`);_.addEventListener(`click`,()=>n.advanceToDecision()),h.appendChild(_);let v=X(`div`,`ca-row`),y=new Map;for(let[e,t]of[[`plan`,`Plan`],[`seen`,`What I see`],[`log`,`Log`],[`menu`,`Menu`]]){let n=ES(``,t);n.addEventListener(`click`,()=>W(I===e?null:e)),y.set(e,n),v.appendChild(n)}f.append(m,p,h,v);let b=u(`ca-condition`,`How I am`),x=X(`div`,`ca-chips`),S=X(`p`,`ca-thought`);b.append(x,S);let C=X(`div`,`ca-warnings`);C.setAttribute(`role`,`status`),l.appendChild(C);let w=u(`ca-tools`,`Actions`),T=u(`ca-routes`,`Routes and tide`),E=X(`div`,`ca-tide`),D=X(`p`),O=X(`p`,`ca-muted`),k=X(`p`);E.append(D,O,k);let A=X(`div`);T.append(E,A);let j=u(`ca-side`,`Details`),M=X(`div`,`ca-side-head`),N=X(`h2`),P=ES(``,`Close`);P.addEventListener(`click`,()=>Se()),M.append(N,P);let F=X(`div`,`ca-scroll`);F.tabIndex=0,j.append(M,F),j.hidden=!0;let I=null,L=``,ee=!0,R=0,te=X(`div`),z=X(`div`,`ca-actions`),B=X(`details`),ne=X(`div`),re=X(`ul`,`ca-list`),ie=``,ae=u(`ca-context`,`Actions here`);ae.setAttribute(`role`,`menu`),ae.hidden=!0;let oe=u(`ca-tooltip`,`What this is`);oe.setAttribute(`role`,`tooltip`),oe.hidden=!0;let se=u(`ca-pop`,`Preview`);se.hidden=!0;let ce=u(`ca-interrupt`,`Time has stopped`);ce.setAttribute(`role`,`alertdialog`),ce.hidden=!0;let le=u(`ca-end`,`The end`);le.setAttribute(`role`,`dialog`),le.hidden=!0;let ue=u(`ca-debug`,`Debug`);ue.hidden=!0;let de=X(`div`,`ca-sr`);de.setAttribute(`aria-live`,`polite`),l.appendChild(de);let fe=null,pe=null;function me(e,t){fe={act:e,anchor:t},n.hoverCommand(e.enabled?e.command:null)}function V(){fe&&(fe=null,se.hidden=!0,n.hoverCommand(null))}function he(){let e=pe?.node;pe=null,e?.classList.remove(`is-armed`),e?.dispatchEvent(new Event(`ca-disarm`))}function ge(e,t,n,r){return n?pe?.key===t&&pe.node===e&&r.detail<2&&performance.now()-pe.at>350?(he(),!0):((pe?.key!==t||pe.node!==e)&&(he(),pe={key:t,at:performance.now(),node:e},e.classList.add(`is-armed`)),!1):!0}function H(e){let t=ES(`ca-act`),r=X(`span`),i=X(`span`,`ca-act-sub`);t.append(r,i);let a,s=``,c=()=>me(a,t),l=()=>{fe?.anchor===t&&V(),pe?.node===t&&he()};t.addEventListener(`mouseenter`,c),t.addEventListener(`focus`,c),t.addEventListener(`mouseleave`,l),t.addEventListener(`blur`,()=>{t.matches(`:hover`)||l()}),t.addEventListener(`click`,r=>{a.enabled&&(ge(t,a.id,a.danger,r)?(function(e,t){let r=o.queue===`alt`?t.altKey:o.queue===`ctrl`?t.ctrlKey||t.metaKey:t.shiftKey;n.command(r&&e.type!==`cancel`?{...e,queue:!0}:e)}(a.command,r),V(),e?.()):(me(a,t),u(a)))}),t.addEventListener(`ca-disarm`,()=>u(a));function u(e){a=e;let n=pe?.node===t,o=JSON.stringify([e.label,e.enabled,e.reason,e.hint,e.danger,n]);o!==s&&(s=o,eC(r,n?`Press again: ${e.label}`:e.danger?`⚠ ${e.label}`:e.label),eC(i,e.enabled?e.danger?e.hint??`Risk of death`:e.hint??``:e.reason??`Not possible now`),i.hidden=!i.textContent,t.setAttribute(`aria-disabled`,String(!e.enabled)),t.classList.toggle(`is-danger`,e.danger&&e.enabled))}return{node:t,set:u}}let _e=new WeakMap;function ve(e,t,n){tC(e,t,e=>e.id,()=>{let e=H(n);return _e.set(e.node,e.set),e.node},(e,t)=>_e.get(e)(t))}let ye={open:`Open`,closing:`Closing`,closed:`Shut`,unknown:`Not sure`};function U(e){let t=X(`div`,`ca-route`),r=ES(`ca-route-pick`);r.append(X(`span`),X(`span`,`ca-eta`)),r.addEventListener(`click`,()=>function(e){let t=s?.view.routes.find(t=>t.id===e);if(!t)return;let r=t.polyline[Math.floor(t.polyline.length/2)]??s.view.survivor.pos;xe(),n.select({kind:`route`,routeId:e,pos:r})}(e.id));let i=H();return _e.set(i.node,i.set),t.append(r,X(`div`,`ca-muted`),X(`div`),i.node),t}function be(e,t){let[n,r,i,o]=Array.from(e.children),c=s.selection?.routeId===t.id;eC(n.children[0],t.name),eC(n.children[1],rC(t.eta)),n.setAttribute(`aria-pressed`,String(c)),eC(r,`${ye[t.status]} · ${t.loaded?`loaded`:`unloaded`}`),a(`haz:${t.id}:${i.dataset.uid??=String(Math.random())}`,JSON.stringify(t.hazards),()=>{i.replaceChildren(...t.hazards.map(e=>{let t=X(`div`,`ca-hazard`);return t.dataset.level=e.severity,t.append(hC(e.severity),X(`span`,``,e.text)),t}))}),_e.get(o)(function(e,t){let n={type:`followRoute`,routeId:t.id},r=e.tools.find(e=>gC(e.command,n)),i=t.hazards.find(e=>e.severity===`danger`);return{id:`go:${t.id}`,label:`Go this way`,command:n,enabled:r?r.enabled:t.status!==`closed`,reason:r?.reason??(t.status===`closed`?`The way is shut`:null),hint:i?.text??r?.hint??(t.status===`closing`?`This way is closing`:null),danger:r?.danger===!0||!!i||t.status===`closing`}}(s.view,t)),o.hidden=!(c||fe?.anchor===o||pe?.node===o)}function W(e){I=e,ie=``,j.hidden=e===null;for(let[t,n]of y)n.setAttribute(`aria-expanded`,String(t===e));V(),he(),s&&Te(s)}function xe(){I!==`inspect`&&(L=``)}function Se(){I===`inspect`&&n.select(null),W(null)}function Ce(){B=X(`details`),B.open=ee;let e=X(`summary`,``,`Itinerary`);B.addEventListener(`toggle`,()=>ee=B.open),ne=X(`div`),B.append(e,ne)}function we(e,t){let n=e.grid.cellSize*3;return e.places.find(e=>Math.hypot(e.pos.x-t.x,e.pos.y-t.y)<=n)?.name??null}function Te(e){if(!I)return;let t=e.selection,r=`${I}|${I===`inspect`?L:``}|${I===`menu`?JSON.stringify([e.options,e.view.fixture]):``}`;if(r!==ie){let t=document.activeElement?.dataset.focusKey;ie=r,function(e){F.replaceChildren(),I===`inspect`?(te=X(`div`),z=X(`div`,`ca-actions`),R=0,Ce(),F.append(te,z,B)):I===`plan`?(eC(N,`Plan`),Ce(),B.open=!0,F.append(B)):I===`seen`||I===`log`?(eC(N,I===`seen`?`What I can see`:`Log`),re=X(`ul`,`ca-list`),F.append(re)):I===`menu`&&(eC(N,`Menu`),function(e){let t=(t,r)=>{let i=X(`label`,`ca-keyrow`),a=X(`input`);return a.type=`checkbox`,a.checked=e.options[t],a.dataset.focusKey=t,a.addEventListener(`change`,()=>n.setOption(t,a.checked)),i.append(X(`span`,``,r),a),i},r=X(`div`,`ca-keyrow`),i=X(`div`,`ca-row`);mC.forEach((t,r)=>{let a=[`Normal`,`Large`,`Larger`][r],o=ES(``,a);o.setAttribute(`aria-pressed`,String(Math.abs(e.options.typeScale-t)<.01)),o.setAttribute(`aria-label`,`${a} text`),o.dataset.focusKey=`scale${r}`,o.addEventListener(`click`,()=>n.setOption(`typeScale`,t)),i.append(o)}),r.append(X(`span`,``,`Text`),i);let a=Object.keys(sC).map(e=>{let t=X(`div`,`ca-keyrow`),n=ES(``,Ee===e?`Press a key…`:pC(o.keys[e]));return n.dataset.focusKey=`key-${e}`,n.setAttribute(`aria-label`,`Change key for ${sC[e]}, now ${pC(o.keys[e])}`),n.addEventListener(`click`,()=>{Ee=e,ie=``}),t.append(X(`span`,``,sC[e]),n),t}),s=X(`label`,`ca-keyrow`),c=X(`select`);c.dataset.focusKey=`queue`;for(let[e,t]of[[`shift`,`Shift`],[`alt`,`Alt / Option`],[`ctrl`,`Ctrl / Cmd`]]){let n=X(`option`,``,t);n.value=e,c.append(n)}c.value=o.queue,c.addEventListener(`change`,()=>{o.queue=c.value,dC(o)}),s.append(X(`span`,``,`Hold to add to the queue`),c);let l=ES(``,`Reset keys`);l.dataset.focusKey=`reset`,l.addEventListener(`click`,()=>{o=fC(),Ee=null,ie=``});let u=e.view.fixture===`motion-cove`,d=ES(``,u?`Back to the crossing`:`Motion cove`);d.addEventListener(`click`,()=>{W(null),n.openScene(u?`crossing`:`cove`)}),F.append(t(`reducedMotion`,`Reduced motion`),t(`sound`,`Sound`),r,X(`h3`,``,`Keys`),...a,s,l,X(`h3`,``,`Scenes`),d,X(`h3`,``,`Please note`),X(`p`,`ca-muted`,`The body model in Cast Adrift is a game abstraction with invented numbers. It does not predict human survival and it is not survival, first aid or medical advice. In a real emergency contact the emergency services.`))}(e))}(e),t&&F.querySelector(`[data-focus-key="${t}"]`)?.focus()}let i=e.view;if(I===`inspect`&&t){let r=function(e){let t=e.selection,n=e.view;if(t.kind===`entity`){let e=n.entities.find(e=>e.id===t.entityId);return e?{title:e.name,lines:[e.note,e.traits.length?`Traits: ${e.traits.join(`, `)}`:``,`About ${Math.round(e.massKg)} kg · ${e.state}`]}:{title:`Gone from sight`,lines:[]}}if(t.kind===`survivor`)return{title:`Me`,lines:[...n.survivor.condition.map(e=>e.label),...n.survivor.thoughts.slice(-3)]};if(t.kind===`route`){let e=n.routes.find(e=>e.id===t.routeId);return e?{title:e.name,lines:[`${rC(e.eta)} · ${ye[e.status]} · ${e.loaded?`loaded`:`unloaded`}`,`About ${Math.round(e.length)} m`,e.note,...e.hazards.map(e=>e.text)]}:{title:`Route`,lines:[]}}let r=n.grid,i=Math.floor(t.pos.x/r.cellSize),a=Math.floor(t.pos.y/r.cellSize),o=a*r.w+i;if(i<0||a<0||i>=r.w||a>=r.h||!r.known[o])return{title:`Unseen ground`,lines:[`I have not seen this yet.`]};let s=[`Sand`,`Shingle`,`Rock`,`Basalt`,`Soil`,`Reef`][r.substrate[o]]??`Ground`,c=[`Dry`,`Wet sand`,`Surf washing over it`,`Shallow water`,`Wading depth`,`Deep water`][n.sea.wet[o]]??``,l=we(n,t.pos);return{title:l??s,lines:[l?s:``,c,r.shade[o]>127?`Shaded`:``,r.cover[o]>127?`Thick growth`:``]}}(e);eC(N,r.title);let i=r.lines.filter(Boolean);a(`facts`,`${ie}|${i.join(`|`)}`,()=>te.replaceChildren(...i.map(e=>X(`p`,``,e))));let o=performance.now();o-R>500&&(R=o,ve(z,n.actionsAt(t)))}if((I===`inspect`||I===`plan`)&&function(e){eC(B.firstElementChild,e.tasks.length?`Itinerary (${e.tasks.length})`:`Itinerary (nothing planned)`),tC(ne,e.tasks,e=>e.id,e=>{let t=X(`div`,`ca-task`),r=X(`progress`);r.max=1;let i=ES(``,`Cancel`);return i.addEventListener(`click`,()=>n.command({type:`cancel`,taskId:e.id})),t.append(X(`strong`),X(`div`,`ca-muted`),r,i),t},(e,t)=>{let[n,r,i,a]=Array.from(e.children),o=t.state===`active`||t.state===`queued`;eC(n,t.label);let s=o?` · ${rC(t.eta)} left`:``;eC(r,`${t.state} · ${Math.round(t.progress*100)}%${s}${t.stopCondition?` · stops: ${t.stopCondition}`:``}`);let c=Math.round(t.progress*100)/100;i.value!==c&&(i.value=c),i.setAttribute(`aria-label`,`${t.label} progress`),a.hidden=!o,a.setAttribute(`aria-label`,`Cancel ${t.label}`)})}(i),I===`seen`&&a(`seen`,`${ie}|${i.observations.map(e=>`${e.id}:${e.text}:${Math.floor(e.age/60)}`).join(`|`)}`,()=>{tC(re,i.observations,e=>e.id,e=>{let t=X(`li`),r=ES(``);return r.addEventListener(`click`,()=>{let t=s?.view.observations.find(t=>t.id===e.id);t?.at&&(xe(),n.select({kind:`cell`,pos:t.at}))}),t.append(r),t},(e,t)=>eC(e.firstElementChild,t.age>=60?`${t.text} (${iC(t.age)} ago)`:t.text))}),I===`log`){let e=i.log.slice(-60).reverse();a(`log`,`${ie}|${e.length}|${e[0]?.id}`,()=>{re.replaceChildren(...e.map(e=>X(`li`,``,`${nC(e.t).time}  ${e.text}`)))})}}let Ee=null,et=null,tt=0,nt=e=>e.onSurvivor?{kind:`survivor`,pos:e.pos}:e.entityId?{kind:`entity`,pos:e.pos,entityId:e.entityId}:{kind:`cell`,pos:e.pos},rt=(e,t)=>{let n=l.getBoundingClientRect();return{x:e-n.left,y:t-n.top,w:n.width,h:n.height}};function it(e,t,n){let r=rt(t,n);e.style.left=`${Math.max(8,Math.min(r.x+14,r.w-e.offsetWidth-8))}px`,e.style.top=`${Math.max(8,Math.min(r.y+10,r.h-e.offsetHeight-8))}px`}function at(){ae.hidden||(ae.hidden=!0,V(),he())}t.addEventListener(`click`,e=>{if(e.button!==0)return;at();let t=n.pick(e.clientX,e.clientY);t&&xe(),n.select(t?nt(t):null)},i),t.addEventListener(`contextmenu`,e=>{e.preventDefault(),at(),oe.hidden=!0;let t=n.pick(e.clientX,e.clientY);if(!t)return;let r=n.actionsAt(nt(t));ae.replaceChildren(),r.length?ve(ae,r,at):ae.append(X(`span`,`ca-muted`,`Nothing to do here`)),ae.hidden=!1,it(ae,e.clientX,e.clientY)},i),t.addEventListener(`mousemove`,e=>{et=e.buttons?null:{x:e.clientX,y:e.clientY},e.buttons&&(oe.hidden=!0)},i),t.addEventListener(`mouseleave`,()=>{et=null,oe.hidden=!0},i),window.addEventListener(`pointerdown`,e=>{!ae.hidden&&!ae.contains(e.target)&&at(),pe&&!pe.node.contains(e.target)&&he()},{capture:!0,signal:r.signal}),window.addEventListener(`keydown`,e=>{let t=e.target;if(Ee){if(e.preventDefault(),e.stopPropagation(),cC.includes(e.code))return;let t=Object.keys(o.keys).find(t=>o.keys[t]===e.code);t&&(o.keys[t]=o.keys[Ee]),o.keys[Ee]=e.code,Ee=null,ie=``,dC(o);return}if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))&&e.code!==o.keys.cancel||e.ctrlKey&&o.queue!==`ctrl`||e.metaKey&&o.queue!==`ctrl`)return;let r=Object.keys(o.keys).find(t=>o.keys[t]===e.code);if(t?.closest(`button, summary`)&&(e.code===`Enter`||e.code===`Space`)){e.repeat&&e.preventDefault();return}if(!r||!s||(e.preventDefault(),e.repeat))return;let i=!!s.view.terminal;r===`cancel`?ae.hidden?pe||fe?(he(),V()):I?Se():s.selection&&n.select(null):at():r===`debug`?n.toggleDebug():i||(r===`pause`?n.setPlayback(s.playback===`paused`?c:`paused`):r===`decision`?n.advanceToDecision():n.setPlayback(r===`speed1`?1:r===`speed2`?8:60))},i),window.addEventListener(`blur`,()=>{et=null,n.setPlayback(`paused`)},i);let ot=`right`,st=new Map,ct=new Set,lt=!1;return{update(e){s=e;let t=e.view;e.playback!==`paused`&&(c=e.playback),a(`options`,`${e.options.reducedMotion}|${e.options.typeScale}`,()=>{l.classList.toggle(`is-reduced`,e.options.reducedMotion);let t=e.options.typeScale;l.style.setProperty(`--ca-scale`,String(t>=.8&&t<=1.6?t:1))});let r=nC(t.time);eC(m,r.time),eC(p,r.day),a(`playback`,`${e.playback}|${!!t.terminal}|${JSON.stringify(o.keys)}`,()=>{for(let[t,n,r]of g)n.setAttribute(`aria-pressed`,String(t===e.playback)),n.title=pC(o.keys[r]);_.title=pC(o.keys.decision)});let i=t.survivor;if(a(`condition`,i.condition.map(e=>`${e.id}:${e.icon}:${e.level}:${e.label}`).join(`|`),()=>{x.replaceChildren(...i.condition.map(e=>{let t=X(`span`,`ca-chip`);return t.dataset.level=e.level,t.append(hC(e.icon),X(`span`,``,e.label)),e.level!==`info`&&t.append(X(`span`,`ca-sr`,e.level===`danger`?`(danger)`:`(watch)`)),t}))}),eC(S,i.thoughts.at(-1)??``),a(`warnings`,t.warnings.map(e=>`${e.level}:${e.text}`).join(`|`),()=>{let e={info:0,watch:1,danger:2},n=new Map;for(let r of t.warnings)(!n.has(r.text)||e[r.level]>e[n.get(r.text)])&&n.set(r.text,r.level);C.replaceChildren(...[...n].sort((t,n)=>e[n[1]]-e[t[1]]).slice(0,4).map(([e,t])=>{let n=X(`span`,`ca-chip`);return n.dataset.level=t,n.append(hC(t),X(`span`,``,e)),n}))}),w.hidden=t.tools.length===0||!!t.terminal,ve(w,t.tools),T.hidden=t.routes.length===0||!!t.terminal,!T.hidden){let e=t.tide;eC(D,e.text),eC(O,e.closesIn?`Crossing may shut in ${rC(e.closesIn)}`:``),eC(k,e.exactClosesAt===null?``:`Shuts at ${nC(e.exactClosesAt).time}${e.measured?` (measured)`:``}`),E.hidden=!e.text&&!e.closesIn&&e.exactClosesAt===null,tC(A,t.routes,e=>e.id,U,be)}let u=e.selection,f=u?`${u.kind}:${u.entityId??u.routeId??(u.kind===`survivor`?``:`${Math.round(u.pos.x)},${Math.round(u.pos.y)}`)}`:``;f!==L&&(L=f,f&&!t.terminal?W(`inspect`):I===`inspect`&&W(null)),Te(e),function(e){if(T.hidden)return;let t=e.selection&&e.selection.kind!==`route`?n.screenOf(e.selection.pos):null,r=!1;if(t){let e=rt(t.x,t.y);r=e.x<T.offsetWidth+40&&e.y>90&&e.y<T.offsetTop+T.offsetHeight+30}T.classList.toggle(`is-right`,r)}(e),function(e){if(j.hidden)return;let t=l.clientWidth,r=e.options.typeScale||1,i=j.offsetWidth,a=[t-i-10,284*r,10],o=a[0],s=e.selection?n.screenOf(e.selection.pos):null;if(s){let e=rt(s.x,s.y).x;o=a.find(t=>e<t-40||e>t+i+40)??o}let c=`${Math.round(o)}px`;j.style.left!==c&&(j.style.left=c)}(e),function(e){let t=e.view.terminal?null:e.interrupt;if(a(`interrupt`,t?JSON.stringify(t):``,()=>{if(ce.hidden=!t,ce.replaceChildren(),!t)return;at();let r=n.screenOf(e.view.survivor.pos);ot=r&&rt(r.x,r.y).x>l.clientWidth-380?`left`:`right`,ce.append(X(`h2`,``,t.title),X(`h3`,``,`What changed`),X(`p`,``,t.whatChanged),X(`h3`,``,`If you carry on`),X(`p`,``,t.ifContinue)),t.responses.forEach((e,r)=>{let i=ES(`ca-act`,e.label),a=e.command?s.view.tools.find(t=>gC(t.command,e.command)):void 0,o=e.command?{id:`int:${t.id}:${r}`,label:e.label,command:e.command,enabled:!0,reason:null,hint:a?.hint??null,danger:a?.danger??!1}:null;o&&(i.classList.toggle(`is-danger`,o.danger),o.danger&&(i.textContent=`⚠ ${e.label}`),i.addEventListener(`mouseenter`,()=>me(o,i)),i.addEventListener(`focus`,()=>me(o,i)),i.addEventListener(`mouseleave`,()=>{V(),pe?.node===i&&he()}),i.addEventListener(`ca-disarm`,()=>i.textContent=`⚠ ${e.label}`)),i.addEventListener(`click`,r=>{o?.danger&&!ge(i,o.id,!0,r)?i.textContent=`Press again: ${e.label}`:(V(),n.answerInterrupt(t.id,e))}),ce.append(i)})}),!t)return;let r=n.screenOf(e.view.survivor.pos);if(r){let e=rt(r.x,r.y).x,t=ce.offsetWidth+30;ot===`right`&&e>l.clientWidth-t?ot=`left`:ot===`left`&&e<t&&(ot=`right`)}ce.style.left=ot===`left`?`14px`:`auto`,ce.style.right=ot===`right`?`14px`:`auto`}(e),function(e){let t=e.view.terminal;a(`end`,t?JSON.stringify(t):``,()=>{if(le.hidden=!t,le.replaceChildren(),!t)return;at(),W(null),V();let e=ES(``,`Try the same seed`);e.addEventListener(`click`,()=>n.restart(!0));let r=ES(``,`Fresh seed`);r.addEventListener(`click`,()=>n.restart(!1));let i=X(`div`,`ca-row`);if(i.append(e,r),n.watchReplay){let e=ES(``,`Watch it again`);e.addEventListener(`click`,()=>n.watchReplay?.()),i.append(e)}let a=e=>{let t=X(`ul`);return t.append(...e.map(e=>X(`li`,``,e))),t};le.append(X(`h2`,``,t.outcome===`alive`?`I am still alive`:`I did not survive`),X(`p`,``,`Time lived: ${iC(t.timeLived)}`),X(`h3`,``,t.outcome===`alive`?`How it ended`:`What killed me`),X(`p`,``,t.immediateCause)),t.contributors.length&&le.append(X(`h3`,``,`What led to it`),a(t.contributors.slice(0,3))),t.timeline.length&&le.append(X(`h3`,``,`How it went`),a(t.timeline.slice(-10).map(e=>`${nC(e.t).time}  ${e.text}`))),le.append(i),e.focus()})}(e),function(e){let t=l.getBoundingClientRect(),r=new Set,i=n.screenOf(e.survivor.pos);for(let a of e.places){r.add(a.id);let e=st.get(a.id);e||(e=X(`div`,`ca-place`),d.append(e),st.set(a.id,e)),eC(e,a.name);let o=n.screenOf(a.pos);if(e.hidden!==!o&&(e.hidden=!o),!o)continue;let s=i&&Math.hypot(o.x-i.x,o.y-i.y)<90?`0.12`:``;e.style.opacity!==s&&(e.style.opacity=s);let c=`translate(${Math.round(o.x-t.left)}px, ${Math.round(o.y-t.top)}px) translate(-50%, -190%)`;e.dataset.t!==c&&(e.style.transform=e.dataset.t=c)}for(let[e,t]of st)r.has(e)||(t.remove(),st.delete(e))}(t),function(e){if(!et||!ae.hidden){oe.hidden=!0;return}let t=performance.now();if(t-tt<80)return;tt=t;let r=n.pick(et.x,et.y),i=null,o=``;if(r?.onSurvivor)i=`Me`;else if(r?.entityId){let t=e.view.entities.find(e=>e.id===r.entityId);t&&(i=t.name,o=t.note)}else r&&(i=we(e.view,r.pos));i?(a(`tooltip`,`${i}|${o}`,()=>oe.replaceChildren(X(`strong`,``,i),...o?[X(`div`,``,o)]:[])),oe.hidden=!1,it(oe,et.x,et.y)):oe.hidden=!0}(e),function(e){if(!fe)return;let{act:t,anchor:n}=fe;if(!n.isConnected||n.offsetParent===null){V();return}let r=t.enabled?e.preview:null,i=e.view.routes;a(`pop`,JSON.stringify([t,r&&{...r,path:null},r?.routesAfter&&i.map(e=>[e.id,e.eta])]),()=>{se.replaceChildren(X(`h2`,``,r?.label??t.label));let e=(e,t=``)=>se.append(X(`p`,t,e));if(t.enabled||e(t.reason??`Not possible now`),t.danger&&t.enabled){let e=X(`div`,`ca-hazard`);e.dataset.level=`danger`,e.append(hC(`danger`),X(`strong`,``,`This could kill me. ${t.hint??``} Press twice to go ahead.`)),se.append(e)}else t.hint&&e(t.hint,`ca-muted`);if(r){!r.ok&&r.reason&&e(r.reason),r.eta&&e(`Takes ${rC(r.eta)}`),r.effort&&e(`Effort: ${r.effort}`);for(let t of r.risks)e(`Risk: ${t}`);if(e(`Carrying: ${r.cargoAfter.length?r.cargoAfter.join(`, `):`nothing`}`),r.routesAfter?.length){let e=X(`table`),t=e.insertRow();for(let e of[`Route`,`Now`,`After`])t.append(X(`th`,``,e));for(let t of r.routesAfter){let n=i.find(e=>e.id===t.id),r=e.insertRow(),a=n?rC(n.eta):`—`,o=rC(t.eta)+(n&&n.status!==t.status?`, ${ye[t.status].toLowerCase()}`:``);r.insertCell().textContent=t.name,r.insertCell().textContent=a;let s=r.insertCell();s.textContent=o,a!==o&&(s.className=`is-changed`)}se.append(e)}}}),se.hidden=!1;let o=n.getBoundingClientRect(),s=rt(o.left,o.top),c=se.offsetWidth,l=se.offsetHeight,u=s.x,d=s.y-l-14;if(!w.contains(n)){let e=n.closest(`.ca-panel`).getBoundingClientRect(),t=rt(e.left,e.top).x;u=t+e.width+8+c<=s.w?t+e.width+8:t-c-8,d=s.y}se.style.left=`${Math.max(8,Math.min(u,s.w-c-8))}px`,se.style.top=`${Math.max(8,Math.min(d,s.h-l-8))}px`}(e);let h=[];for(let e of t.observations){let t=`${e.id}|${e.text}`;ct.has(t)||(ct.add(t),h.push(e.text))}if(h.length&&lt&&eC(de,h.join(`. `)),lt||=t.observations.length>0,ue.hidden=!e.debug,e.debug){let e=t.tide.exactClosesAt,n=[`tide closes: ${e===null?`unknown`:`${nC(e).time} (t=${e})`}`,`seed: ${t.seed}  rules: ${t.rulesVersion}`,...Object.entries(t.debug).map(([e,t])=>`${e}: ${t}`)].join(`
`);eC(ue,n)}},dispose(){r.abort(),V(),l.remove()}}}var vC=document.getElementById(`app`),yC=document.getElementById(`hud`),bC=document.getElementById(`boot`),xC=new URLSearchParams(location.search),SC=xC.get(`scene`)===`cove`?`cove`:`crossing`,CC=e=>{let t=new URL(location.href);e===`cove`?t.searchParams.set(`scene`,`cove`):t.searchParams.delete(`scene`),location.href=t.toString()};function wC(e){bC.hidden=!1,bC.textContent=`Cast Adrift could not start: `+(e instanceof Error?e.message:String(e)),console.error(e)}var TC=`narrow-crossing`,EC=`castadrift.save.`+TC,ew=EC+`.prev`,tw=`castadrift.options`,nw=!1;function rw(e){try{let t=localStorage.getItem(EC);t&&localStorage.setItem(ew,t),localStorage.setItem(EC,wc.serialise(e))}catch(e){console.warn(`Autosave failed`,e)}}function iw(e){let t={reducedMotion:!1,typeScale:1,sound:!0};try{Object.assign(t,JSON.parse(localStorage.getItem(tw)||`{}`))}catch{}matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(t.reducedMotion=!0);let n=Number(xC.get(`seed`)),r=Number.isFinite(n)&&n>0?Math.floor(n):1720,a=xC.has(`fresh`)?null:function(){for(let e of[EC,ew])try{let t=localStorage.getItem(e);if(!t)continue;let n=wc.restore(t);if(n.rulesVersion!==`ca-0.1`)continue;return n}catch(t){console.warn(`Save in`,e,`could not be read; trying the older one.`,t),nw=!0}return null}(),o=a||wc.createWorld(r,`ca-0.1`,{fixture:TC});r=o.seed;let s=function(e,t){let n=new _8({antialias:!0,powerPreference:`high-performance`});n.shadowMap.enabled=!0,n.shadowMap.type=1,n.toneMapping=7;let r=n.domElement;r.style.display=`block`,r.style.width=`100%`,r.style.height=`100%`,r.style.touchAction=`none`,e.appendChild(r);let i=document.createElement(`div`);i.style.cssText=`position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 78% 78% at 50% 46%, rgba(6,18,34,0) 58%, rgba(6,18,34,0.34) 100%)`,e.appendChild(i);let a=new eh;a.background=new K(733010);let o=new w8(r),s=new p9;s.addTo(a);let c=null,l=new K(733010),u=new G,d=o5(),f=new s5(d),p=(e,t)=>f.heightAt(e,t),m=(e,t)=>{let n=f.heightAt(e,t);return le(e,t)>=be.Swash?Math.max(n,D.sea.level):n},h=new TS({uBend:{value:new yf},uFlutter:{value:0},uTime:{value:0}}),g=new v7(d),_=new x7(d.uNoise.value),v=new E9,y=new eS,b=new tS,x=new y9(m),S=new S9,C=t.createCharacter(),w=C.object;w.visible=!1;let T=new i0(.75,1,28);T.rotateX(-Math.PI/2);let E=new e1(T,new l_({color:0xfff8e6,transparent:!0,opacity:.8,depthWrite:!1}));E.renderOrder=4,E.visible=!1,a.add(f.group,h.group,g.group,v.group,y.group,b.group,x.group,S.group,w,E),a.add(_.mesh);let D=null,O=0,k=1,A=``,j=``,M=0,N=null,P=null,F=!1,I=0,L=0,ee=1,R=0,te=!1,z=new G,B=new G,ne=new G,re=new yf,ie=new _y,ae=new t_(new G(0,1,0),0),oe=[],se={x:0,y:0,z:0},ce={position:{x:0,y:0,z:0},yaw:0,gait:`idle`,speed:0,odometer:0,carry:`none`,injuredAnkle:null,ankleSeverity:0,fatigue:0,heat:0,slope:0,waterDepth:0,wetGround:!1,wind:{yaw:0,speed:0,gust:0},action:{kind:`none`,phase:0,target:null},lookAt:null,timeScale:1,detail:0,reducedMotion:!1};function le(e,t){if(!D)return 0;let n=D.grid,r=Y(Math.floor(e/n.cellSize),0,n.w-1),i=Y(Math.floor(t/n.cellSize),0,n.h-1);return D.sea.wet[i*n.w+r]??0}function ue(e){e!==N&&(C.setCarried(null),N&&(v.group.add(N),N.position.set(0,0,0),N.rotation.set(0,0,0),N.scale.setScalar(1)),N=e,e&&(e.visible=!0,e.position.set(0,0,0),e.rotation.set(0,0,0),e.scale.setScalar(1),C.setCarried(e)))}let de=e=>e.id===D.survivor.carrying;function pe(e,t,n,r){return ne.set(e,t,n).project(o.camera),ne.x<-1||ne.x>1||ne.y<-1||ne.y>1?null:{x:r.left+(ne.x+1)/2*r.width,y:r.top+(1-ne.y)/2*r.height}}function me(){let t=e.clientWidth||window.innerWidth,r=e.clientHeight||window.innerHeight,i=Math.sqrt(42e5/Math.max(1,t*r));n.setPixelRatio(Math.max(1,Math.min(2,window.devicePixelRatio||1,i))),n.setSize(t,r,!1),o.setSize(t,r)}let V=new ResizeObserver(me);return V.observe(e),me(),{canvas:r,setView:function(e,t,n){let r=D===null;D=e,O=t,k=n;let i=e.grid,a=`${e.seed}:${e.fixture}:${i.w}x${i.h}:${i.cellSize}`,s=`${a}:${i.version}`;if(s!==A){let t=!A.startsWith(a+`:`);A=s,f.rebuild(i),h.rebuild(i,p),g.rebuild(i,e.seed,e.places,e.entities),o.setWorld(f.sizeX,f.sizeZ),_.setWorld(f.sizeX,f.sizeZ),x.invalidate(),j=``,t&&(f.resetSea(),S.clear(),te=!1,function(e){let t=e.survivor.pos.x,n=t,r=e.survivor.pos.y,i=r;for(let a of e.places)t=Math.min(t,a.pos.x),n=Math.max(n,a.pos.x),r=Math.min(r,a.pos.y),i=Math.max(i,a.pos.y);let a=Math.max(i-r,(n-t)/1.6),s=e.places.length?a*1.25+20:o.maxHeight*.6;o.snap((t+n)/2,(r+i)/2,s)}(e))}let c=`${a}:${e.sea.version}`;c!==j&&(j=c,f.setSea(i,e.sea),Math.abs(e.sea.level-M)>.08&&(M=e.sea.level,x.invalidate())),d.uLevel.value=e.sea.level,r&&(d.uTime.value=0),d.uSwellDir.value.set(Math.cos(e.sea.swellDir),Math.sin(e.sea.swellDir)),d.uSwell.value=Math.min(.25,e.sea.swellHeight*.25),d.uRising.value=+(e.sea.trend>0),v.sync(e),b.sync(e,p)},render:function(e){let t=performance.now(),T=L?Math.min(.1,(t-L)/1e3):0;L=t;let A=F?.3:1;I+=T*(F?.25:1),d.uTime.value=I,d.uCalm.value=A,o.update(T);let j=D;j&&(ee=Y(o.viewHeight/40,1,3.5),f.update(T),function(e){let t=s.update(c??e.sun,o.target.x,o.target.y,o.viewHeight,Math.max(f.sizeX,f.sizeZ));n.toneMappingExposure=t.exposure,u.copy(t.dir).add(o.toCamera).normalize(),d.uHalf.value.copy(u),d.uKeyCol.value.set(t.key.r,t.key.g,t.key.b).multiplyScalar(t.keyIntensity*t.sparkle*.5),d.uKeySum.value=(t.key.r+t.key.g+t.key.b)*f9(t),d.uFillSum.value=(t.sky.r+t.sky.g+t.sky.b)*t.fillIntensity*Math.max(0,t.fillDir.y)/Math.PI,d.uSparkle.value=t.sparkle*(1-.6*t.night);let r=a.background,p=f9(t),m=t.fillIntensity*Math.max(0,t.fillDir.y)/Math.PI;r.setRGB(l.r*(t.key.r*p+t.sky.r*(t.ambient/Math.PI+m)),l.g*(t.key.g*p+t.sky.g*(t.ambient/Math.PI+m)),l.b*(t.key.b*p+t.sky.b*(t.ambient/Math.PI+m))).multiplyScalar(t.exposure),i.style.opacity=String(.75+.25*t.night)}(j),function(e,t){let n=e.survivor,r=n.pos.x,i=n.pos.y,a=n.odometer,s=n.heading,c=Math.cos(s),l=Math.sin(s),u=n.motion;if(u&&u.t1>u.t0){let t=Y((O-u.t0)/(u.t1-u.t0),0,1),n=Y((e.time-u.t0)/(u.t1-u.t0),0,1),o=u.to.x-u.from.x,d=u.to.y-u.from.y,f=Math.hypot(o,d);r=u.from.x+o*t,i=u.from.y+d*t,a+=f*(t-n),f>.001&&(c=o/f,l=d/f,s=Math.atan2(d,o))}let d=fe(s);if(!te)R=d;else{let e=Math.atan2(Math.sin(d-R),Math.cos(d-R));R+=e*(t>0?Math.min(1,t*9):0)}te=!0;let p=f.heightAt(r,i),h=n.gait===`swim`?Math.max(p,e.sea.level):p;z.set(r,h,i),ce.position.x=r,ce.position.y=h,ce.position.z=i,ce.yaw=R,ce.gait=n.gait,ce.speed=n.speed,ce.odometer=a,ce.carry=n.carryStyle,ce.injuredAnkle=n.injuredAnkle,ce.ankleSeverity=n.ankleSeverity,ce.fatigue=n.fatigue,ce.heat=n.heat,ce.slope=Y(f.heightAt(r+c*.5,i+l*.5)-f.heightAt(r-c*.5,i-l*.5),-1,1),ce.waterDepth=n.waterDepth,ce.wetGround=n.waterDepth>0||le(r,i)>=be.WetSand,ce.wind.yaw=fe(e.wind.dir),ce.wind.speed=e.wind.speed*(1-Y(e.wind.shelter,0,1)*.6),ce.wind.gust=.5+.5*Math.sin(e.wind.gustPhase+I*1.3-(r*.11+i*.07)),ce.action.kind=n.action.kind,ce.action.phase=n.action.phase;let g=n.action.target;g?(se.x=g.x,se.y=f.heightAt(g.x,g.y),se.z=g.y,ce.action.target=se):ce.action.target=null,ce.lookAt=ce.action.target,ce.timeScale=k,ce.detail=o.zoom(),ce.reducedMotion=F,w.visible=!0,w.scale.setScalar(ee),C.update(ce,t);for(let t of C.takeContacts()){let n=t.position;t.inWater?S.ripple(n.x,Math.max(n.y,e.sea.level),n.z):le(n.x,n.z)===be.WetSand&&S.print(n.x,f.heightAt(n.x,n.z),n.z,R)}E.visible=ee>1.3,E.position.set(r,Math.max(h,m(r,i))+.12,i),E.scale.setScalar(o.viewHeight*.016)}(j,e),function(e){if(N&&!e.entities.some(de)){let e=N;ue(null),[...v.items.values()].some(t=>t.mesh===e)||e.removeFromParent()}let t=!1,n;for(let n of e.entities){let r=v.items.get(n.id);if(!r)continue;if(e.survivor.carrying===n.id){ue(r.mesh);continue}N===r.mesh&&ue(null),r.mesh.visible=n.state!==`lost`,n.kind===`tarp`&&(t=!0);let i=n.kind===`wreck`||n.kind===`rock`?1:ee,a=n.pos.x,o=n.pos.y;if(r.mesh.scale.setScalar(i),r.mesh.rotation.set(0,fe(n.heading),0),n.state===`afloat`||n.state===`drifting`){let e=F?.3:1,t=Math.sin(I*1.7+a*.3+o*.2),s=n.kind===`drum`?Math.PI/2:0;r.mesh.rotation.z=s+t*.14*e,r.mesh.rotation.x=Math.sin(I*1.1+o)*.1*e,r.mesh.position.set(a,n.height+(.1+t*.06*e)*i,o)}else r.mesh.position.set(a,f.heightAt(a,o)+v.lift(n.kind)*i,o)}for(let t of e.places)t.kind===`camp`&&(n=t);if(y.group.visible=!!n&&!t,n){let{x:e,y:t}=n.pos;y.group.position.set(e,f.heightAt(e,t),t),y.group.scale.setScalar(Math.max(1,ee*.7))}}(j),function(e){let t=x.ring;if(t.visible=!!P,!P)return;let n=P.pos.x,r=P.pos.y,i=1.1*ee;if(P.kind===`survivor`)n=z.x,r=z.z,i=.9*ee;else if(P.kind===`entity`){let t=P.entityId?v.items.get(P.entityId):void 0;t&&P.entityId===e.survivor.carrying?(n=z.x,r=z.z):t&&(n=t.mesh.position.x,r=t.mesh.position.z,t.kind===`wreck`&&(i=4))}t.position.set(n,m(n,r)+.1,r),t.scale.setScalar(Math.max(i,o.viewHeight*.014))}(j),b.setScale(Y(o.viewHeight/70,.8,3)),h.setWind(j.wind,I+j.wind.gustPhase,A),_.update(I,j.wind,(c??j.sun).daylight,A),h.fadeAround(z,o.right,o.up,o.toCamera,T),g.update({time:I,view:j,survivor:z,focus:o.target,right:o.right,up:o.up,viewHeight:o.viewHeight,aspect:r.clientWidth/Math.max(1,r.clientHeight),figure:ee,reducedMotion:F,heightAt:p,light:s.state}),y.group.visible&&y.update(I,Math.min(1,j.wind.speed/12)*A),x.update(o.viewHeight),S.update(T)),n.render(a,o.camera)},pick:function(e,t){if(!D||!f.mesh)return null;let n=function(e,t){let n=r.getBoundingClientRect();return re.set((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),ie.setFromCamera(re,o.camera),n}(e,t);oe.length=0,ie.intersectObject(f.mesh,!1,oe);let i=oe[0]?.point??null;if(ae.constant=-D.sea.level,ie.ray.intersectPlane(ae,B)&&(!i||i.y<D.sea.level&&le(B.x,B.z)>=be.Swash)&&(i=B),!i)return null;let a=D.grid;if(i.x<0||i.z<0||i.x>=f.sizeX||i.z>=f.sizeZ)return null;let s=null,c=26;for(let r of D.entities){let i=v.items.get(r.id);if(!i||!i.mesh.visible||D.survivor.carrying===r.id)continue;let a=pe(i.mesh.position.x,i.mesh.position.y,i.mesh.position.z,n);if(!a)continue;let l=Math.hypot(a.x-e,a.y-t)-(r.kind===`wreck`?3*n.height/o.viewHeight:0);l<c&&(c=l,s=r.id)}let l=!1,u=pe(z.x,z.y,z.z,n),d=pe(z.x,z.y+1.75*ee,z.z,n);if(u&&d){let n=d.x-u.x,r=d.y-u.y,i=Y(((e-u.x)*n+(t-u.y)*r)/Math.max(1,n*n+r*r),0,1);l=Math.hypot(e-u.x-n*i,t-u.y-r*i)<Math.max(14,Math.abs(r)*.3)}return{pos:{x:i.x,y:i.z},cell:{x:Y(Math.floor(i.x/a.cellSize),0,a.w-1),y:Y(Math.floor(i.z/a.cellSize),0,a.h-1)},entityId:s,onSurvivor:l}},worldToScreen(e,t){let n=t??m(e.x,e.y);return pe(e.x,n,e.y,r.getBoundingClientRect())},projectPoint(e,t){let n=r.getBoundingClientRect();return ne.set(e.x,t??m(e.x,e.y),e.y).project(o.camera),{x:n.left+(ne.x+1)/2*n.width,y:n.top+(1-ne.y)/2*n.height}},setRoutes(e,t){x.setRoutes(e,t)},setPreviewPath(e){x.setPreview(e)},setSelection(e){P=e},focus(e,t){o.focus(e,t)},getZoom:()=>o.zoom(),debugLife:e=>g.sea?.where(e)??null,rotate(e){o.rotateBy(e)},debugSun(e){c=e},debugInternals(){return{renderer:n,scene:a,lights:s,terrain:f,vegetation:h,life:g,clouds:_,rig:o}},setOptions(e){e.reducedMotion!==void 0&&(F=o.reducedMotion=e.reducedMotion),e.debug!==void 0&&(d.uDebug.value=+!!e.debug)},resize:me,dispose(){V.disconnect(),o.dispose(),ue(null),a.remove(w),C.dispose(),f.dispose(),h.dispose(),g.dispose(),_.dispose(),v.dispose(),b.dispose(),x.dispose(),S.dispose(),y.group.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),T.dispose(),E.material.dispose(),s.dispose(),i.remove(),d.uNoise.value.dispose(),n.dispose(),r.remove()}}}(vC,{createCharacter:e});s.setOptions({reducedMotion:t.reducedMotion,debug:!1});let c=xC.has(`debug`),l=xC.get(`watch`),u=xC.has(`zoom`)?Number(xC.get(`zoom`)):.75,d=`paused`,f=8,p=!1,m=o.time,h=[],g=null,_=null,v=null,y=-1,b=``,x=wc.observe(o,{debug:c}),S=null,C=``,w=!0,T=0,E=null;function D(e){let t=x.survivor.pos,n=(e,t)=>s.projectPoint?.(e,t)??s.worldToScreen(e,t),r=n(t),i=n(t,0),a=n(t,1),o=n({x:t.x+1,y:t.y},0),c=n({x:t.x,y:t.y+1},0),l=t,u=1/0;if(r&&i&&a&&o&&c){let e=o.x-i.x,n=o.y-i.y,d=c.x-i.x,f=c.y-i.y,p=e*f-d*n;if(Math.abs(p)>1e-6){let o=s.canvas.getBoundingClientRect(),c=Math.min(170,o.width*.13),m=o.height*.02,h=r.x+(a.x-i.x)*.9,g=r.y+(a.y-i.y)*.9,_=c-(h-i.x),v=m-(g-i.y);l={x:t.x-(f*_-d*v)/p,y:t.y-(-n*_+e*v)/p},u=Math.hypot(h-(o.left+o.width/2+c),g-(o.top+o.height/2+m))}}(e||!E||u>26)&&(E=l,s.focus(l))}let O=null;s.canvas.addEventListener(`pointerdown`,e=>{e.button===1?w=!1:e.button===0&&(O={x:e.clientX,y:e.clientY})}),addEventListener(`pointermove`,e=>{O&&(e.buttons&1?Math.hypot(e.clientX-O.x,e.clientY-O.y)>=6&&(w=!1,O=null):O=null)}),s.canvas.addEventListener(`wheel`,()=>{E=null},{passive:!0});let k=e=>{p=!1,d=e,e!==`paused`&&(f=e)},A=()=>{d===`paused`&&!x.terminal&&(d=f)};function j(e){if(S)return;let t=wc.dispatch(o,e);t.ok?(_=null,v=null,s.setPreviewPath(null),rw(o),e.type!==`cancel`&&A()):console.info(`Order refused:`,t.reason)}function M(e){r=e?r:Date.now()%9e5+1e3,localStorage.removeItem(EC),localStorage.removeItem(ew),o=wc.createWorld(r,i,{fixture:TC}),m=o.time,h=[],g=null,_=null,v=null,S=null,C=``,b=``,w=!0,E=null,s.setSelection(null),s.setPreviewPath(null),x=wc.observe(o,{debug:c}),k(`paused`)}function N(){S={log:wc.commandLog(o),i:0,until:o.time,hash:wc.stateHash(o)},o=wc.createWorld(r,i,{fixture:TC}),m=o.time,h=[],C=`Replaying…`,d=60,p=!1,w=!0,E=null,x=wc.observe(o,{debug:c})}let P=document.createElement(`div`);if(P.textContent=`Watching it again`,P.hidden=!0,P.style.cssText=`position:fixed;left:50%;bottom:104px;transform:translateX(-50%);padding:6px 14px;border-radius:999px;background:rgba(22,48,44,.88);color:#f4ecd8;font-weight:600;letter-spacing:.04em;pointer-events:none;z-index:9`,document.body.append(P),nw&&!a){let e=P.cloneNode();e.textContent=`An older saved game could not be opened, so a new one has started.`,e.hidden=!1,e.style.bottom=`140px`,document.body.append(e),window.setTimeout(()=>e.remove(),9e3)}let F=document.createElement(`div`);F.style.cssText=`position:fixed;right:10px;bottom:112px;display:flex;gap:6px;z-index:6`;for(let[e,t,n]of[[`⟲`,`Turn the view left (Q)`,-1],[`⟳`,`Turn the view right (E)`,1]]){let r=document.createElement(`button`);r.type=`button`,r.textContent=e,r.title=t,r.setAttribute(`aria-label`,t),r.style.cssText=`width:38px;height:38px;border-radius:19px;border:1px solid #c9bc99;background:#f4ecd8;color:#1f3b33;font:20px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 10px rgb(20 35 30 / 18%)`,r.addEventListener(`click`,()=>{s.rotate?.(n),E=null,r.blur()}),F.append(r)}document.body.append(F);let I=_C(yC,s.canvas,{command:j,hoverCommand:e=>{_=e,y=-1,e||(v=null,s.setPreviewPath(null))},actionsAt:e=>wc.actionsAt(x,e),pick:(e,t)=>s.pick(e,t),select:e=>{g=e,s.setSelection(e),b=``,e?.kind===`survivor`&&(w=!0,E=null)},setPlayback:k,advanceToDecision:()=>{if(!(x.terminal||S)){if(p){let e=wc.advanceUntil(o,{nextDecision:!0},{maxWallMs:200});m=o.time,e.reason!==`budget`&&(p=!1,d=`paused`,h=e.interrupts,rw(o))}else h=[],p=!0,d===`paused`&&(d=f)}},answerInterrupt:(e,t)=>{h=h.filter(t=>t.id!==e),t.command?j(t.command):A()},toggleDebug:()=>{c=!c,s.setOptions({debug:c})},restart:M,watchReplay:()=>{S||N()},openScene:CC,setOption:(e,n)=>{t[e]=n,localStorage.setItem(tw,JSON.stringify(t)),s.setOptions({reducedMotion:t.reducedMotion})},screenOf:e=>s.worldToScreen(e)}),L=()=>{S||k(`paused`)};addEventListener(`blur`,L),document.addEventListener(`visibilitychange`,()=>{document.hidden&&L()}),addEventListener(`resize`,()=>s.resize()),addEventListener(`keydown`,e=>{let t=e.target;t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||(e.key===`r`&&c&&!S&&N(),/^[wasd]$/i.test(e.key)&&(w=!1),(e.key===`c`||e.key===`C`||e.key===`Home`)&&(w=!0,E=null),/^[qe]$/i.test(e.key)&&(E=null))});function ee(e){if(e<=o.time)return!1;if(S){for(let t=0;t<64;t++){for(;S.i<S.log.length&&S.log[S.i].t<=o.time;)wc.dispatch(o,S.log[S.i++].command);let t=S.i<S.log.length?S.log[S.i].t:S.until,n=Math.min(e,t,S.until);if(n>o.time&&wc.advanceUntil(o,{untilTime:n},{maxWallMs:6}),o.time>=S.until)return C=wc.stateHash(o)===S.hash?`Replay matched the original run exactly.`:`Replay did NOT match the original run.`,console.info(C,wc.stateHash(o),S.hash),S=null,d=`paused`,!0;if(o.time>=e)break}return!1}let t=wc.advanceUntil(o,{untilTime:e,nextDecision:!0},{maxWallMs:6});return t.reason===`decision`||t.reason===`terminal`?(h=h.concat(t.interrupts),p=!1,d=`paused`,rw(o),!0):!1}let R=performance.now();function te(e){let n=Math.min(.1,(e-R)/1e3);R=e;try{let e=d===`paused`?0:p?240:d;if(e>0&&!x.terminal){m+=n*e;let t=ee(Math.floor(m));(t||m>o.time+1)&&(m=Math.min(m,o.time+(t?0:.999)))}else x.terminal&&d!==`paused`&&(d=`paused`,p=!1);if(x=wc.observe(o,{debug:c}),c&&(x.debug.hash=wc.stateHash(o).slice(0,12),x.debug.commands=wc.commandLog(o).length,C&&(x.debug.replay=C),x.debug.hint=`R: watch replay`),_&&y!==o.time&&(y<0||o.time-y>=5)){let e=wc.preview(x,_);v=e,y=o.time,s.setPreviewPath(e.path)}let r=x.routes.map(e=>e.id+e.status+e.polyline.length).join(`|`)+`#`+(g?.routeId??``);if(r!==b&&(b=r,s.setRoutes(x.routes,g?.routeId??null)),l){let e=s.debugLife?.(l);e&&(w=!1,s.focus(e,u))}T<3?++T===3&&(s.focus(x.survivor.pos,.47),E=null):w&&D(!1),P.hidden!==!S&&(P.hidden=!S);let i=e===0?0:e;s.setView(x,Math.max(x.time,Math.min(m,x.time+.999)),i),s.render(n),I.update({view:x,debug:c,preview:v,selection:g,playback:p?60:d,interrupt:x.terminal?null:h[0]??null,options:t})}catch(e){wC(e);return}requestAnimationFrame(te)}window.__ca={sim:wc,get state(){return o},get view(){return x},renderer:s,watchReplay:N,restart:M,verifyReplay(){let e=wc.replay(r,i,TC,wc.commandLog(o),o.time);return wc.stateHash(e)===wc.stateHash(o)}},bC.hidden=!0,requestAnimationFrame(te)}var Z={pelvis:0,spine:1,chest:2,neck:3,head:4,clavL:5,upperArmL:6,lowerArmL:7,handL:8,clavR:9,upperArmR:10,lowerArmR:11,handR:12,upperLegL:13,lowerLegL:14,footL:15,toeL:16,upperLegR:17,lowerLegR:18,footR:19,toeR:20},aw=Object.keys(Z),ow=[-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,15,0,17,18,19],Q={height:1.75,pelvisY:.95,hipDrop:.03,hipHalf:.095,thigh:.42,shank:.42,ankleH:.08,heelBack:.07,ballFwd:.13,toeLen:.07,footLen:.27,upperArm:.29,foreArm:.26,palm:.075,shoulderHalf:.19},sw=[0,Q.pelvisY,0,0,.09,-.01,0,.17,0,0,.27,0,0,.07,.015,.04,.215,0,.15,0,0,0,-Q.upperArm,0,0,-Q.foreArm,0,-.04,.215,0,-.15,0,0,0,-Q.upperArm,0,0,-Q.foreArm,0,Q.hipHalf,-Q.hipDrop,0,0,-Q.thigh,0,0,-Q.shank,0,0,-.06,Q.ballFwd,-Q.hipHalf,-Q.hipDrop,0,0,-Q.thigh,0,0,-Q.shank,0,0,-.06,Q.ballFwd],cw={handL:{joint:Z.handL,pos:[0,-Q.palm,.01]},handR:{joint:Z.handR,pos:[0,-Q.palm,.01]},pack:{joint:Z.chest,pos:[0,.2,-.105]},shoulder:{joint:Z.chest,pos:[-.165,.275,0]},hip:{joint:Z.pelvis,pos:[-.2,.04,.03]}},lw=[Z.upperLegL,Z.upperLegR],uw=[Z.lowerLegL,Z.lowerLegR],dw=[Z.footL,Z.footR],fw=[Z.toeL,Z.toeR],pw=[Z.clavL,Z.clavR],mw=[Z.upperArmL,Z.upperArmR],hw=[Z.lowerArmL,Z.lowerArmR];Z.handL,Z.handR;var gw=Math.PI*2,_w=(e,t,n)=>e<t?t:e>n?n:e,vw=e=>e<0?0:e>1?1:e,$=(e,t,n)=>e+(t-e)*n,yw=e=>e-Math.floor(e),bw=e=>{let t=vw(e);return t*t*(3-2*t)},xw=(e,t,n)=>bw((n-e)/(t-e)),Sw=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),Cw=(e,t)=>{let n=(t-e)%gw;return n>Math.PI?n-=gw:n<-Math.PI&&(n+=gw),n},ww=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)},Tw=(e,t)=>{let n=Math.floor(e),r=e-n,i=r*r*(3-2*r),a=t*57.31;return $(ww(n+a),ww(n+1+a),i)*2-1},Ew=(e,t,n,r,i)=>{let a=i*i,o=a*i;return(2*o-3*a+1)*e+(o-2*a+i)*n+(-2*o+3*a)*t+(o-a)*r},eT=new Ep;function tT(e,t,n,r,i=`YXZ`){return eT.set(t,n,r,i),e.setFromEuler(eT)}function nT(e,t){return e.set(Math.sin(t*.5),0,0,Math.cos(t*.5))}function rT(e,t){return e.set(0,Math.sin(t*.5),0,Math.cos(t*.5))}function iT(e,t){return e.set(0,0,Math.sin(t*.5),Math.cos(t*.5))}var aT=new G,oT=new G,sT=new G,cT=new G,lT=new G,uT=new G,dT=new gp;function fT(e,t,n,r,i,a,o,s,c){aT.subVectors(t,e);let l=aT.length();l<1e-6?(aT.set(0,-1,0),l=0):aT.multiplyScalar(1/l),l=_w(l,Math.abs(r-i)+.12*(r+i),(r+i)*.9985),oT.copy(n).addScaledVector(aT,-n.dot(aT)),oT.lengthSq()<1e-8&&(oT.set(0,0,1).addScaledVector(aT,-aT.z),oT.lengthSq()<1e-8&&oT.set(1,0,0).addScaledVector(aT,-aT.x)),oT.normalize();let u=_w((r*r+l*l-i*i)/(2*r*l),-1,1),d=_w((r*r+i*i-l*l)/(2*r*i),-1,1),f=Math.acos(u),p=Math.PI-Math.acos(d);return sT.copy(aT).multiplyScalar(Math.cos(f)).addScaledVector(oT,Math.sin(f)),cT.crossVectors(oT,aT).multiplyScalar(a),lT.copy(sT).negate(),uT.crossVectors(cT,lT),dT.makeBasis(cT,lT,uT),c.setFromRotationMatrix(dT),s.copy(o).invert().multiply(c),p}var pT=[`cycleLen`,`duty`,`stepWidth`,`toeOut`,`heelStrike`,`toeOff`,`swingLift`,`swingTuck`,`hipHeight`,`bounce`,`bouncePhase`,`sway`,`pelvisYaw`,`pelvisRoll`,`chestYaw`,`lean`,`armSwing`,`armBias`,`elbowBase`,`elbowSwing`,`armAbduct`,`crouch`,`limp`,`wobble`],mT=.914,hT=1.414;function gT(){return{cycleLen:hT,duty:.62,stepWidth:.085,toeOut:.12,heelStrike:.32,toeOff:.95,swingLift:.085,swingTuck:0,hipHeight:.885,bounce:.016,bouncePhase:.04,sway:.022,pelvisYaw:.085,pelvisRoll:.05,chestYaw:.07,lean:.04,armSwing:.36,armBias:.05,elbowBase:.22,elbowSwing:.26,armAbduct:.09,crouch:0,limp:0,wobble:0}}var _T=.92,vT={heel:0,flat:1,ball:2,air:3};function yT(){return{stance:!0,s:0,u:0,x:0,z:0,zLand:0,ahead:0,dz:0,y:Q.ankleH,pitch:0,toeBend:0,yaw:0,pivot:1,cycle:0}}var bT=.14,xT=.02,ST=.52,CT={dz:0,y:0,pitch:0,toeBend:0,pivot:1};function wT(e,t,n){if(e<bT){let n=t*(1-bw(e/bT)),r=Math.cos(n),i=Math.sin(n);CT.dz=-Q.heelBack+(Q.heelBack*r-Q.ankleH*i),CT.y=Q.heelBack*i+Q.ankleH*r,CT.pitch=-n,CT.toeBend=0,CT.pivot=n>.01?vT.heel:vT.flat}else if(e<ST)CT.dz=0,CT.y=Q.ankleH,CT.pitch=0,CT.toeBend=0,CT.pivot=vT.flat;else{let t=(e-ST)/.48,r=n*t*t*(3-2*t)*(.35+.65*t),i=Math.cos(r),a=Math.sin(r),o=Q.ankleH-xT;CT.dz=Q.ballFwd+(o*a-Q.ballFwd*i),CT.y=xT+o*i+Q.ballFwd*a,CT.pitch=r,CT.toeBend=r,CT.pivot=r>.01?vT.ball:vT.flat}}function TT(e,t,n,r,i){let a=n===0?1:-1,o=t!==0&&e.limp>0,s=o&&a===t?e.limp:0,c=o&&a!==t?e.limp:0,l=function(e,t,n){if(t===0||n<=0)return e===0?0:.5;let r=t>0?0:1,i=r===0?0:.5;return e===r?i:i+.5-.07*n}(n,t,e.limp),u=_w(e.duty-.1*s+.07*c,.2,.9),d=e.cycleLen,f=r-l,p=yw(f),m=Math.floor(f-u),h=e.wobble>0?(ww(m*2+n)-.5)*.09*e.wobble:0,g=e.wobble>0?(ww(m*2+n+91.7)-.5)*.08*e.wobble:0,_=u*d*.5-.07+.03*s-.05*c+g,v=e.heelStrike*(1-.8*s),y=e.toeOff*(1-.6*s);if(i.cycle=m,i.zLand=_,i.yaw=a*e.toeOut,i.x=a*e.stepWidth+h,p<u){let e=p/u;wT(e,v,y),i.stance=!0,i.s=e,i.u=0,i.ahead=0,i.z=_-e*u*d,i.dz=CT.dz,i.y=CT.y,i.pitch=CT.pitch,i.toeBend=CT.toeBend,i.pivot=CT.pivot;return}let b=(p-u)/(1-u),x=_-u*d,S=-d*(1-u);wT(1,v,y);let C=CT.dz,w=CT.y,T=CT.pitch,E=CT.toeBend;wT(0,v,y);let D=bw(b),O=6.75*b*(1-b)*(1-b);i.stance=!1,i.s=0,i.u=b,i.ahead=(1-b)*(1-u)*d,i.z=Ew(x,_,S,S,b),i.x+=a*.03*s*Math.sin(Math.PI*b),i.dz=$(C,CT.dz,D),i.y=$(w,CT.y,D)+(e.swingLift+e.swingTuck)*O,i.pitch=$(T,CT.pitch,bw(b/.75)),i.toeBend=E*(1-bw(b/.3)),i.pivot=vT.air}var ET=class{pelvisPos=new G(0,Q.pelvisY,0);q=[];footPos=[new G(Q.hipHalf,Q.ankleH,0),new G(-Q.hipHalf,Q.ankleH,0)];footQ=[new bf,new bf];footPole=[new G(0,0,1),new G(0,0,1)];toeBend=[0,0];grounded=1;upright=1;constructor(){for(let e=0;e<21;e++)this.q.push(new bf)}get pelvisQ(){return this.q[Z.pelvis]}reset(){this.pelvisPos.set(0,Q.pelvisY,0);for(let e=0;e<21;e++)this.q[e].identity();return this.footPos[0].set(Q.hipHalf,Q.ankleH,0),this.footPos[1].set(-Q.hipHalf,Q.ankleH,0),this.footQ[0].identity(),this.footQ[1].identity(),this.footPole[0].set(0,0,1),this.footPole[1].set(0,0,1),this.toeBend[0]=0,this.toeBend[1]=0,this.grounded=1,this.upright=1,this}copy(e){this.pelvisPos.copy(e.pelvisPos);for(let t=0;t<21;t++)this.q[t].copy(e.q[t]);for(let t=0;t<2;t++)this.footPos[t].copy(e.footPos[t]),this.footQ[t].copy(e.footQ[t]),this.footPole[t].copy(e.footPole[t]),this.toeBend[t]=e.toeBend[t];return this.grounded=e.grounded,this.upright=e.upright,this}blend(e,t,n){if(n<=0)return this.copy(e);if(n>=1)return this.copy(t);this.pelvisPos.lerpVectors(e.pelvisPos,t.pelvisPos,n);for(let r=0;r<21;r++)this.q[r].slerpQuaternions(e.q[r],t.q[r],n);for(let r=0;r<2;r++)this.footPos[r].lerpVectors(e.footPos[r],t.footPos[r],n),this.footQ[r].slerpQuaternions(e.footQ[r],t.footQ[r],n),this.footPole[r].lerpVectors(e.footPole[r],t.footPole[r],n),this.toeBend[r]=$(e.toeBend[r],t.toeBend[r],n);return this.grounded=$(e.grounded,t.grounded,n),this.upright=$(e.upright,t.upright,n),this}},eE=new G,tE=(e,t)=>e.set(sw[t*3],sw[t*3+1],sw[t*3+2]),nE=class{spinePos=new G;spineQ=new bf;chestPos=new G;chestQ=new bf;neckPos=new G;neckQ=new bf;headPos=new G;headQ=new bf;clavQ=[new bf,new bf];shoulderPos=[new G,new G];solve(e){let t=e.q[Z.pelvis];this.spinePos.copy(tE(eE,Z.spine)).applyQuaternion(t).add(e.pelvisPos),this.spineQ.multiplyQuaternions(t,e.q[Z.spine]),this.chestPos.copy(tE(eE,Z.chest)).applyQuaternion(this.spineQ).add(this.spinePos),this.chestQ.multiplyQuaternions(this.spineQ,e.q[Z.chest]),this.neckPos.copy(tE(eE,Z.neck)).applyQuaternion(this.chestQ).add(this.chestPos),this.neckQ.multiplyQuaternions(this.chestQ,e.q[Z.neck]),this.headPos.copy(tE(eE,Z.head)).applyQuaternion(this.neckQ).add(this.neckPos),this.headQ.multiplyQuaternions(this.neckQ,e.q[Z.head]);for(let t=0;t<2;t++)this.clavQ[t].multiplyQuaternions(this.chestQ,e.q[pw[t]]),this.shoulderPos[t].copy(tE(eE,pw[t])).applyQuaternion(this.chestQ).add(this.chestPos),this.shoulderPos[t].add(tE(eE,mw[t]).applyQuaternion(this.clavQ[t]));return this}},rE=new bf,iE=new bf,aE=new bf,oE=new G;function sE(e,t,n,r,i,a){let o=t===0?1:-1;tT(e.q[mw[t]],-n,-o*i,o*r,`ZXY`),nT(e.q[hw[t]],-a)}function cE(e,t,n,r,i,a,o){let s=t.shoulderPos[n];oE.subVectors(r,s);let c=oE.length();c>Q.palm+.02?oE.multiplyScalar((c-Q.palm)/c).add(s):oE.copy(r),nT(iE,-fT(s,oE,i,Q.upperArm,Q.foreArm,-1,t.clavQ[n],rE,aE)),(a??e.q[mw[n]]).copy(rE),(o??e.q[hw[n]]).copy(iE)}var lE=new nE,uE=new G,dE=new G,fE=new bf,pE=new bf,mE=new bf,hE=new bf;function gE(e,t,n,r,i,a,o,s,c){let l=e.q[Z.pelvis];e.footPos[t].set(n,r,i).applyQuaternion(l).add(e.pelvisPos),e.footPole[t].set(a,o,s).applyQuaternion(l),e.footQ[t].copy(l).multiply(nT(fE,c))}function _E(e,t,n,r,i,a,o,s){uE.set(n,r,i).applyQuaternion(lE.chestQ).add(lE.chestPos),dE.set(a,o,s).applyQuaternion(lE.chestQ),cE(e,lE,t,uE,dE)}var vE=(e,t,n)=>bw((n-e)/(t-e)),yE={stand:0,kneel:1,sit:2,lie:3,swim:4,fallen:5,buckle:6},bE={lift:{plant:.05,bend:.25,grip:.55,lift:.6,settle:.95},place:{lower:0,ground:.75,release:.8,rise:.9},drop:{release:.3}},xE=0,SE=1,CE=2,wE=3,TE=class{mode=xE;lockX=0;lockY=0;lockZ=0;lockYaw=0;cx=0;cz=0;cyaw=0;cw=0;u0=0;gFrom=0;gTo=0;clear=0;gOff=0;sy=Q.ankleH;sdz=0;spitch=0;stoe=0;spivot=vT.flat;pitchG=0;stepT=0;stepDur=.3;recT=0;fromX=0;fromZ=0;fromYaw=0;fromG=0;toX=0;toZ=0;toYaw=0;toG=0;px=0;pz=0;fyaw=0;gm=0;pivot=vT.flat;stance=!0;err=0},EE=new G,eD=new G,tD=new G,nD=new bf,rD=new bf;new bf;var iD=new bf,aD=new bf,oD=new bf,sD=[],cD=.45,lD=e=>e!==`none`,uD=e=>e===`twoHand`,dD=class{rootPos=new G;yaw=0;pelvisPos=new G(0,Q.pelvisY,0);q=[];carryPos=new G;carryQ=new bf;packPitch=0;packRoll=0;hem=0;chestScale=1;grip=[0,0];phase=0;swimPhase=0;fast=!1;moveW=0;posture=yE.stand;gp=gT();feet=[new TE,new TE];squat=0;holdW=0;limpSide=0;gestureKind=0;gestureSide=0;staffW=0;staffSide=1;staffTip=new G(-.3,0,.16);staffQ=new bf;cycleWorld=1.4;opts;ready=!1;k=1;rs=1;sink=0;sinkFresh=!0;dtNow=0;lastOdo=0;time=0;yawVel=0;yawT=0;slope=0;rootY=0;speedS=0;accelLean=0;loco=!1;lockable=!0;gpT=gT();gq={gait:`idle`,speed:0,slope:0,depth:0,carry:`none`,fatigue:0,heat:0,limp:0,wet:!1};fs=[yT(),yT()];body={dy:0,dx:0,pelvisYaw:0,pelvisRoll:0,chestYaw:0,lean:0,armFlex:[0,0],elbow:[0,0],armAbduct:[0,0]};ctx={seatHeight:0,slope:0,time:0,work:0,swimPhase:0,swimProne:0,calm:0};live=new ET;snap=new ET;fin=new ET;mix=new ET;standT=new ET;fk=new nE;legTarget=yE.stand;pending=-1;postT=1;postDur=.5;ws=0;wsTarget=1;wsTimer=3;wsCount=0;stepCooldown=0;idleTime=0;stT=9;stW=0;stDir=1;stCount=0;lastGait=`idle`;style=`none`;mask=[0,0];shape={long:!1,radius:.3,halfHeight:.43,halfLength:.3};hasShape=!1;wasCarrying=!1;groundTarget=new G;hasGroundTarget=!1;work=0;gT=0;gDur=0;gNext=14;gCount=0;gW=0;gShape=1;gazeYaw=0;gazePitch=0;exert=0;breath=0;packPitchV=0;packRollV=0;hemV=0;windPitch=0;windRoll=0;contacts=[];constructor(e={}){this.opts=e;for(let e=0;e<21;e++)this.q.push(new bf);this.ctx.seatHeight=e.seatHeight??0}setSeatHeight(e){this.ctx.seatHeight=Math.max(0,e)}setGroundSampler(e){this.opts.sampleGround=e}setCarriedShape(e){this.hasShape=!!e,e&&(this.shape.long=e.long,this.shape.radius=e.radius,this.shape.halfHeight=e.halfHeight,this.shape.halfLength=e.halfLength)}takeContacts(){if(this.contacts.length===0)return sD;let e=this.contacts;return this.contacts=[],e}update(e,t,n=1){let r=Number.isFinite(t)?_w(t,0,.1):0,i=n>1e-4&&Number.isFinite(n)?n:1;this.k=i;let a=!this.ready,o=Number.isFinite(e.timeScale)?Math.max(0,e.timeScale):1,s=Math.sqrt(_w(o,1,9));this.rs=s;let c=vw(e.fatigue||0),l=vw(e.heat||0),u=+!!e.reducedMotion,d=Number.isFinite(e.speed)?Math.max(0,e.speed):0,f=e.gait;this.time+=r;let p=e.action.kind,m=f===`collapse`?yE.fallen:f===`swim`?yE.swim:f===`lie`?yE.lie:f===`sit`||p===`rest`?yE.sit:f===`kneel`||p===`work`?yE.kneel:yE.stand,h=f===`collapse`||f===`stumble`||f===`swim`,g=m===yE.stand&&d>.03;this.loco=g;let _=e.position.x,v=e.position.y,y=e.position.z,b=!a&&Math.hypot(_-this.rootPos.x,y-this.rootPos.z)>2.5*Math.max(1,o)*i+d*o*.2;if(this.rootPos.set(_,v,y),this.dtNow=r,(a||b)&&(this.sinkFresh=!0),this.rootY=v,this.yawT=e.yaw,this.slope=_w(Number.isFinite(e.slope)?e.slope:0,-.8,.8),a||o>12)this.yaw=e.yaw,this.yawVel=0;else if(r>0){let t=Cw(this.yaw,e.yaw),n=(g?9:4.5)*s*r,i=_w(t*(1-Math.exp(-(g?16:9)*s*r)),-n,n);this.yaw+=i,this.yawVel=i/r}let x=e.injuredAnkle===`left`?1:e.injuredAnkle===`right`?-1:0,S=x===0?0:vw(e.ankleSeverity||0)*(f===`limp`?1:.7);f===`limp`&&(x===0&&(x=1),S=Math.max(S,.45)),x!==0&&S>0&&(this.limpSide=x);let C=this.gq;C.gait=f===`stumble`||f===`idle`?`walk`:f,C.speed=d,C.slope=this.slope,C.depth=Math.max(0,e.waterDepth||0)/i,C.carry=e.carry,C.fatigue=c,C.heat=l,C.limp=S,C.wet=!!e.wetGround,function(e,t){let n=Math.max(0,t.speed),r=t.gait===`jog`,i=+(t.gait===`crouch`),a=Math.max(t.depth,t.gait===`wade`?.18:0),o=vw(a/.9),s=_w(t.slope,0,.6),c=_w(-t.slope,0,.6),l=vw(t.fatigue),u=vw(t.limp),d=vw(t.heat),f=+(t.carry===`twoHand`),p=+(t.carry===`drag`),m=+(t.carry===`shoulder`||t.carry===`hip`),h=r?2*(.45+.19*_w(n,1.6,4.5)):1.24*Math.sqrt(_w(n,.3,2.3));h*=(1-.9*s)*(1-.6*c)*(1-.18*f)*(1-.2*p)*(1-.05*m),h*=(1-.12*l)*(1-.3*o)*(1-.15*u)*(1-.4*i)*(t.wet?.95:1),h=Math.max(.5,h,n/(r?1.7:1.3));let g=_w(h/hT,.35,1.5);e.cycleLen=h,e.duty=r?.38:_w(.62+.03*f+.03*o+.03*i+.02*l+.03*c+.04*(1-vw(n/.9)),.55,.74),e.duty=Math.max(.25,Math.min(e.duty,_T/h)),e.stepWidth=.085-(r?.025:0)+.035*f+.03*o+.03*i+(t.wet?.012:0)+.012*d,e.toeOut=r?.05:.12,e.heelStrike=_w((r?.12:.32)*(1-.7*o)*(1-.5*i)*(1-s/.35)+.25*c,0,.5),e.toeOff=(r?1.1:.95)*(1-.25*l)*(1-.3*f)*(1-.3*o)*(1-.3*i);let _=(r?.1:.085)*(1-.45*l)+.1*s-.02*i,v=a<.03?0:a<.34?a+.07:$(.41,.14,vw((a-.34)/.2));e.swingLift=Math.max(_,v),e.swingTuck=r?.2:0,e.hipHeight=i?.61:(r?.86:.885-.05*Math.max(0,h-hT))-.015*f-.02*l-.07*c-.02*o,e.bounce=(r?.03:Math.min(.03,.016*g*g))*(1-.3*f)*(1-.4*i),e.bouncePhase=r?e.duty*.5:.04,e.sway=(r?.012:.022)+.014*f+.01*o+.008*l,e.pelvisYaw=(r?.12:.085*Math.min(1.3,g))*(1-.5*f)*(1-.3*i),e.pelvisRoll=(r?.06:.05)*(1+.3*f),e.chestYaw=(r?.14:.07*_w(n/1.3,.3,1.3))*(1-.75*f)*(1-.5*m)*(1-.5*p),e.lean=(r?.17:.04+.035*_w(n-1.3,-1,1))+.1*o+.2*p-.09*f+.35*s-.15*c,e.armSwing=(r?.62:.36*_w(n/1.3,.2,1.25)**.8)*(1-.4*l)*(1-.6*o)*(1-.5*i),e.armBias=.05+.25*o+(r?.1:0),e.elbowBase=(r?1.45:.22)+.5*o+.6*i,e.elbowSwing=r?.25:.26,e.armAbduct=.09+.5*o+.05*d+(r?.05:0),e.crouch=i,e.limp=u,e.wobble=d*.8}(this.gpT,C);let w=this.gp;if(a||this.moveW<.02)for(let e of pT)w[e]=this.gpT[e];else{let e=1-Math.exp(-7*s*r);for(let t of pT)w[t]+=(this.gpT[t]-w[t])*e}this.gpT.limp<=0&&w.limp<.004&&(w.limp=0,S<=0&&(this.limpSide=0)),a&&(this.lastOdo=e.odometer);let T=e.odometer-this.lastOdo;Number.isFinite(e.odometer)&&(this.lastOdo=e.odometer),(!(T>0)||T>80*Math.max(1,o))&&(T=0);let E=w.cycleLen*Math.min(i,1.1),D=o>1.001?Math.max(E,d*o/(f===`jog`?1.5:1.08)):E;this.cycleWorld=D,this.fast=D>E*1.12||i>1.1,this.lockable=!this.fast;let O=Math.max(1.5*Math.min(i,1.1),d*o/.75);a&&Number.isFinite(e.odometer)&&(this.phase=e.odometer/D,this.swimPhase=e.odometer/O),this.phase+=T/D,this.swimPhase+=T/O,this.moveW=a?+!!g:Sw(this.moveW,+!!g,(g?9:7)*s,r),this.speedS=a?d:Sw(this.speedS,d,6,r);let k=r>0&&o<=2?_w((d-this.speedS)*6,-3,3):0;this.accelLean=Sw(this.accelLean,_w(k*.03,-.08,.1),8,r),this.idleTime=g?0:this.idleTime+r;let A=Math.max(0,(e.wind.speed||0)*(1+.3*vw(e.wind.gust||0))-5),j=Math.min(.2,A*.012),M=(e.wind.yaw||0)-this.yaw;this.windPitch=Sw(this.windPitch,-Math.cos(M)*j,3,r),this.windRoll=Sw(this.windRoll,Math.sin(M)*j,3,r),f===`stumble`&&this.lastGait!==`stumble`&&(this.stT=0,this.stDir=this.stCount++%2==0?1:-1),this.lastGait=f,this.stT+=r;let N=this.stT<3?this.stT/.15*Math.exp(1-this.stT/.15):0;this.stW=a?0:Sw(this.stW,Math.max(N,f===`stumble`?.3:0),30,r),this.updateCarryState(e,r,a,c);let P=e.carry!==`none`,F=vw(e.action.phase||0),I=this.shape.long&&this.hasShape?1.15:1,L=f===`crouch`&&!g?.75:0;p===`lift`&&!P&&(L=Math.max(L,xw(bE.lift.plant,bE.lift.grip-.05,F)*I)),P&&(L=(1-bw(this.holdW))*I),p===`place`&&!P&&(L=Math.max(L,(1-xw(bE.place.rise,1,F))*I)),p===`inspect`&&(L=Math.max(L,.9*xw(0,.15,F)*(1-xw(.85,1,F)))),m!==yE.stand&&(L=0),this.squat=a?L:Sw(this.squat,L,7*s*(1-.4*c),r),this.work=a?+(p===`work`):Sw(this.work,+(p===`work`),4*s,r);let ee=this.ctx;if(ee.slope=this.slope,ee.time=this.time,ee.work=this.work,ee.calm=u,ee.swimPhase=this.swimPhase,ee.swimProne=a?+(d>.1):Sw(ee.swimProne,+(d>.1),3,r),a)this.posture=m,this.legTarget=m,this.pending=-1,this.postT=1,this.resetFeet();else if(m!==this.posture){this.snap.copy(this.mix);let e=this.route(this.legTarget,m);this.posture=m,this.legTarget=e>=0?e:m,this.pending=e>=0?m:-1,this.postT=0,this.postDur=this.duration(this.legTarget,c)}b&&this.resetFeet(),this.postT<1&&(this.postT=Math.min(1,this.postT+r*s/this.postDur),this.postT>=1&&this.pending>=0&&(this.snap.copy(this.mix),this.legTarget=this.pending,this.pending=-1,this.postT=0,this.postDur=this.duration(this.legTarget,c))),this.evalPosture(this.legTarget,this.live,e,r,c,l,S);let R=this.fin;if(this.postT>=1)this.mix.copy(this.live);else{let e=this.legTarget===yE.fallen?this.postT*this.postT:bw(this.postT);this.mix.blend(this.snap,this.live,e)}R.copy(this.mix);let te=R.upright;if(te>.01){let e=c*te;R.q[Z.spine].multiply(nT(nD,.13*e-.07*this.mask[0]*bw(this.holdW))),R.q[Z.chest].multiply(nT(nD,.1*e)),R.q[Z.neck].multiply(nT(nD,.12*e)),R.q[Z.head].multiply(nT(nD,.08*e)),R.q[Z.clavL].multiply(tT(nD,0,-.12*e,-.14*e)),R.q[Z.clavR].multiply(tT(nD,0,.12*e,.14*e))}this.solveLegs(R);let z=this.fk.solve(R);this.solveCarry(R,z,e),this.updateStaff(R,z,e,r,a),this.updateGesture(R,z,e,r,h,l,c),this.updateGaze(R,z,e,r,l,te,h),this.updateSecondary(R,e,r,c,d,te),this.pelvisPos.copy(R.pelvisPos);for(let e=0;e<21;e++)this.q[e].copy(R.q[e]);this.grip[0]=Math.max(this.mask[0],this.staffSide===0?this.staffW:0),this.grip[1]=Math.max(this.mask[1],this.staffSide===1?this.staffW:0),this.ready=!0}route(e,t){let n=yE;return e===n.stand&&t===n.fallen?n.buckle:(e===n.lie||e===n.fallen)&&(t===n.stand||t===n.sit)?n.kneel:e===n.stand&&t===n.lie?n.sit:e===n.sit&&t===n.stand&&this.ctx.seatHeight<.25?n.kneel:-1}duration(e,t){let n=yE,r=1+.9*t;switch(e){case n.buckle:return .38;case n.fallen:return .62;case n.swim:return .6;case n.kneel:return .75*r;case n.sit:return .9*r;case n.lie:return 1.1*r;default:return .75*r}}evalPosture(e,t,n,r,i,a,o){let s=yE;e===s.stand||e===s.buckle?(this.evalStand(this.standT,n,r,i,a,o),e===s.buckle?function(e,t){e.copy(t),e.pelvisPos.y-=.38,e.pelvisPos.z+=.12,e.q[Z.pelvis].multiply(nT(fE,.35)),e.q[Z.spine].multiply(nT(fE,.4)),e.q[Z.chest].multiply(nT(fE,.25)),e.q[Z.neck].multiply(nT(fE,.3)),e.q[Z.head].multiply(nT(fE,.3)),sE(e,0,.35,.15,.1,.25),sE(e,1,.35,.15,.1,.25),e.footPole[0].set(.25,0,1),e.footPole[1].set(-.25,0,1)}(t,this.standT):t.copy(this.standT)):(this.resetFeet(),e===s.kneel?function(e,t){e.reset(),e.grounded=0;let n=t.work,r=e=>t.slope*e;if(e.pelvisPos.set(0,.51+r(-.02),-.02),nT(e.q[Z.pelvis],.06+.2*n),nT(e.q[Z.spine],.05+.32*n),nT(e.q[Z.chest],.03+.26*n),nT(e.q[Z.neck],-.12*n),nT(e.q[Z.head],.12*n),e.footPos[0].set(.115,Q.ankleH+r(.37),.37),tT(e.footQ[0],-Math.atan(t.slope),.1,0),e.footPole[0].set(.15,.5,1),e.footPos[1].set(-.11,.065+r(-.44),-.44),nT(e.footQ[1],2.95),e.footPole[1].set(0,-1,.4),sE(e,0,.55,.05,.3,.7),sE(e,1,.1,.08,.1,.25),n>.001){lE.solve(e);let r=t.time*1.6*gw*(1-.6*t.calm);uE.set(.1,.28,.5),dE.set(.6,-.6,-.4),cE(e,lE,0,uE,dE,mE,hE),e.q[Z.upperArmL].slerp(mE,n),e.q[Z.lowerArmL].slerp(hE,n),uE.set(-.08+.05*Math.sin(r),.3+.04*Math.cos(r),.5+.03*Math.sin(r*2)),dE.set(-.6,-.6,-.4),cE(e,lE,1,uE,dE,mE,hE),e.q[Z.upperArmR].slerp(mE,n),e.q[Z.lowerArmR].slerp(hE,n)}}(t,this.ctx):e===s.sit?function(e,t){e.reset(),e.grounded=0;let n=Math.max(0,t.seatHeight),r=bw((n-.15)/.2),i=.01*Math.sin(t.time*1.4)*(1-t.calm);e.pelvisPos.set(0,$(.13+n,n+.1,r),$(-.15,-.25,r)),nT(e.q[Z.pelvis],$(-.25,.15,r)),nT(e.q[Z.spine],$(.45,.35,r)+i),nT(e.q[Z.chest],$(.35,.28,r)),nT(e.q[Z.neck],-.2),nT(e.q[Z.head],-.18);for(let t=0;t<2;t++){let n=t===0?1:-1;e.footPos[t].set(n*.14,Q.ankleH,$(.33,.2,r)),tT(e.footQ[t],0,n*.15,0),e.footPole[t].set(n*.2,1,.4)}lE.solve(e);for(let t=0;t<2;t++){let i=t===0?1:-1;uE.set(i*$(.08,.05,r),$(.4+n,n+.09,r),$(.42,.4,r)),dE.set(i*$(.6,.4,r),$(-.6,-.75,r),$(-.5,-.55,r)),cE(e,lE,t,uE,dE)}}(t,this.ctx):e===s.lie?function(e,t){e.reset(),e.grounded=0,e.upright=0;let n=.1*Math.sin(t.time*.23)*(1-t.calm);e.pelvisPos.set(0,.19,-.2),e.q[Z.pelvis].copy(iT(fE,Math.PI/2+n)).multiply(nT(pE,-Math.PI/2)),tT(e.q[Z.spine],.22,0,-.13),tT(e.q[Z.chest],.18,0,-.1-n*.6),tT(e.q[Z.neck],.15,0,.3),tT(e.q[Z.head],.1,0,.16),gE(e,1,-.135,-.708,.119,0,0,1,.5),gE(e,0,.035,-.602,.237,0,0,1,.5),lE.solve(e),_E(e,1,-.16,.34,.16,.5,-.4,1),_E(e,0,-.16,-.05,.34,1,-.3,.5)}(t,this.ctx):e===s.swim?function(e,t){e.reset(),e.grounded=0,e.upright=0;let n=t.swimProne,r=yw(t.swimPhase),i=t.time*(1-.5*t.calm);e.pelvisPos.set(0,$(-.62+.02*Math.sin(i*2.1),-.13+.025*Math.sin(gw*r),n),$(0,-.25,n)),nT(e.q[Z.pelvis],$(.12,1.36+.05*Math.sin(gw*(r-.2)),n)),nT(e.q[Z.spine],-.1*n),nT(e.q[Z.chest],-.12*n),nT(e.q[Z.neck],-.45*n),nT(e.q[Z.head],-.5*n-.1*(1-n));let a=vE(.5,.72,r)*(1-vE(.72,.85,r)),o=vE(.72,.85,r)*(1-vE(.85,1,r));for(let t=0;t<2;t++){let r=t===0?1:-1,s=t*Math.PI,c=.11+.13*a+.29*o,l=-.82+.32*a+.12*o,u=-.02-.2*a-.04*o,d=.16+.07*Math.sin(i*4.2+s),f=.08*Math.cos(i*4.2+s);gE(e,t,r*$(d,c,n),$(-.72,l,n),$(f,u,n),r*$(.3,.9,n),$(0,-.2,n),$(1,.5,n),.2+.7*n),e.toeBend[t]=0}lE.solve(e);let s=vE(.25,.5,r)*(1-vE(.5,.7,r)),c=vE(.5,.7,r)*(1-vE(.7,1,r));for(let t=0;t<2;t++){let r=t===0?1:-1,a=t*1.3,o=.06+.44*s+.02*c,l=.8-.55*s-.7*c,u=.1+.04*s+.16*c,d=.4+.07*Math.sin(i*3.1+a),f=.24+.07*Math.cos(i*3.1+a);_E(e,t,r*$(d,o,n),$(.02,l,n),$(f,u,n),r,-.4,-.1)}e.q[dw[0]].identity(),e.q[dw[1]].identity()}(t,this.ctx):function(e,t){e.reset(),e.grounded=0,e.upright=0;let n=Math.atan(t.slope);e.pelvisPos.set(0,.17+t.slope*.28,.28),e.q[Z.pelvis].copy(iT(fE,.45)).multiply(nT(pE,1.54-n)),tT(e.q[Z.spine],-.08,.15,0),nT(e.q[Z.chest],-.05),tT(e.q[Z.neck],-.15,.45,0),tT(e.q[Z.head],0,.45,0),gE(e,1,-.1,-.836,-.03,0,0,1,1.2),gE(e,0,.3,-.52,.02,1,0,.15,.9),lE.solve(e),_E(e,1,-.2,.5,.12,-.3,-.2,-1),_E(e,0,.34,.08,.1,1,-.3,-.6)}(t,this.ctx))}ground(e,t){let n=this.opts.sampleGround;if(n){let r=n(e,t);if(Number.isFinite(r))return r}let r=(e-this.rootPos.x)*Math.sin(this.yawT)+(t-this.rootPos.z)*Math.cos(this.yawT);return this.rootY+this.slope*r}groundPitch(e,t,n){if(!this.opts.sampleGround)return-Math.atan(this.slope*Math.cos(n-this.yawT));let r=Math.sin(n)*this.k,i=Math.cos(n)*this.k,a=this.ground(e+r*Q.ballFwd,t+i*Q.ballFwd)-this.ground(e-r*Q.heelBack,t-i*Q.heelBack);return _w(-Math.atan2(a,(Q.ballFwd+Q.heelBack)*this.k),-.55,.55)}neutralX(e){return(e===0?1:-1)*(.105+.03*Math.min(1,this.squat)+.02*this.mask[0])}resetFeet(){let e=Math.cos(this.yaw),t=Math.sin(this.yaw),n=this.k;for(let r=0;r<2;r++){let i=this.feet[r],a=this.neutralX(r);i.mode=xE,i.lockX=this.rootPos.x+n*a*e,i.lockZ=this.rootPos.z-n*a*t,i.lockYaw=this.yaw+(r===0?.16:-.16),i.lockY=this.ground(i.lockX,i.lockZ),i.cw=0,i.clear=0,i.stepT=0,i.pitchG=this.groundPitch(i.lockX,i.lockZ,i.lockYaw)}}pushContact(e,t,n,r,i){if(this.contacts.length>32)return;let a=e===0?`left`:`right`;this.contacts.push({side:a,position:{x:t,y:n,z:r},inWater:i})}startStep(e,t,n,r,i){let a=this.feet[e],o=Math.cos(this.yaw),s=Math.sin(this.yaw),c=this.k;a.mode===SE||a.mode===wE?(a.fromX=this.rootPos.x+c*(a.px*o+a.pz*s),a.fromZ=this.rootPos.z+c*(-a.px*s+a.pz*o),a.fromYaw=this.yaw+a.fyaw,a.fromG=this.rootY+a.gm*c):(a.fromX=a.lockX,a.fromZ=a.lockZ,a.fromYaw=a.lockYaw,a.fromG=a.lockY),a.toX=t,a.toZ=n,a.toYaw=r,a.toG=this.ground(t,n),a.stepT=0,a.stepDur=i,a.mode=CE,a.cw=0}idleStepping(e,t,n){let r=Math.cos(this.yawT),i=Math.sin(this.yawT),a=this.k;this.stepCooldown-=t;let o=!1,s=-1,c=0;for(let e=0;e<2;e++){let t=this.feet[e],n=e===0?1:-1,l=this.neutralX(e)+this.stDir*.1*this.stW,u=n===this.stDir?.22*this.stW:0,d=this.rootPos.x+a*(l*r+u*i),f=this.rootPos.z+a*(-l*i+u*r),p=this.yawT+n*.16;(t.mode===SE||t.mode===wE)&&this.startStep(e,d,f,p,.26),t.mode===CE?o=!0:(t.err=Math.hypot(t.lockX-d,t.lockZ-f)/a+Math.abs(Cw(t.lockYaw,p))*.14,t.toX=d,t.toZ=f,t.toYaw=p,t.err>c&&(c=t.err,s=e))}let l=this.squat>.3||e.action.kind===`lift`||e.action.kind===`place`?.34:.17;if(!o&&this.stepCooldown<=0&&s>=0&&c>l){let e=this.feet[s];this.startStep(s,e.toX,e.toZ,e.toYaw,.3*(1+.6*n))}}planRecovery(){let e=this.k,t=this.rootPos.x,n=this.rootPos.z,r=Math.cos(this.yaw),i=Math.sin(this.yaw);for(let a=0;a<2;a++){let o=this.feet[a],s=this.feet[1-a],c=this.fs[a];if(o.mode!==xE||(TT(this.gp,this.limpSide,a,this.phase,c),!c.stance))continue;let l=(o.lockX-t)/e,u=(o.lockZ-n)/e,d=l*r-u*i-c.x,f=l*i+u*r-c.z;(Math.hypot(d,f)>.5||(f<-.16||Math.abs(d)>.16)&&c.s<.8&&s.mode===xE)&&(o.mode=wE,o.recT=0,o.cx=d,o.cz=f,o.cyaw=Cw(c.yaw,Cw(this.yaw,o.lockYaw)))}}stepFoot(e,t,n){let r=this.feet[e],i=this.fs[e],a=this.k,o=this.rootPos.x,s=this.rootPos.z,c=this.rootY,l=Math.cos(this.yaw),u=Math.sin(this.yaw),d=(t.waterDepth||0)>.02;TT(this.gp,this.limpSide,e,this.phase,i);let f=Q.ankleH,p=0,m=0,h=0,g=this.feet[1-e];if(this.loco){if(i.stance&&r.mode===wE&&this.lockable&&(r.recT+=n*this.rs/.22)<1){let e=1-bw(r.recT);r.px=i.x+r.cx*e,r.pz=i.z+r.cz*e,r.fyaw=i.yaw+r.cyaw*e;let t=o+a*(r.px*l+r.pz*u),d=s+a*(-r.px*u+r.pz*l);r.lockY=this.ground(t,d),r.gm=(r.lockY-c)/a,r.clear=0,f=Q.ankleH+.05*Math.sin(Math.PI*r.recT),r.pivot=vT.air,r.stance=!1,r.pitchG=Sw(r.pitchG,this.groundPitch(t,d,this.yaw+r.fyaw),20,n)}else if(!i.stance&&r.mode===xE&&g.mode===wE&&this.lockable){let e=(r.lockX-o)/a,t=(r.lockZ-s)/a;r.px=e*l-t*u,r.pz=e*u+t*l,r.fyaw=Cw(this.yaw,r.lockYaw),r.gOff=Sw(r.gOff,0,14,n),r.gm=(r.lockY+r.gOff-c)/a,r.clear=0,f=r.sy,p=r.sdz,m=r.spitch,h=r.stoe,r.pivot=r.spivot,r.stance=!0,r.pitchG=Sw(r.pitchG,this.groundPitch(r.lockX,r.lockZ,r.lockYaw),20,n)}else if(i.stance){if(r.mode!==xE||!this.lockable){let t=r.mode!==xE,n=r.mode===SE?r.cw:0,c=i.x+r.cx*n,f=i.z+r.cz*n;r.lockX=o+a*(c*l+f*u),r.lockZ=s+a*(-c*u+f*l),r.lockYaw=this.yaw+i.yaw+r.cyaw*n;let p=r.lockY;r.lockY=this.ground(r.lockX,r.lockZ),r.cw=0,t&&(r.gOff=this.lockable?_w(p-r.lockY,-.3,.3):0,r.mode=xE,this.pushContact(e,r.lockX,r.lockY,r.lockZ,d))}let t=(r.lockX-o)/a,g=(r.lockZ-s)/a;r.px=t*l-g*u,r.pz=t*u+g*l,r.fyaw=Cw(this.yaw,r.lockYaw),r.gOff=Math.abs(r.gOff)<1e-4?0:Sw(r.gOff,0,14,n),r.gm=(r.lockY+r.gOff-c)/a,r.clear=0,f=i.y,p=i.dz,m=i.pitch,h=i.toeBend,r.sy=f,r.sdz=p,r.spitch=m,r.stoe=h,r.spivot=i.pivot,r.pivot=i.pivot,r.stance=!0,r.pitchG=Sw(r.pitchG,this.groundPitch(r.lockX,r.lockZ,r.lockYaw),20,n)}else{let e=r.mode!==SE;if(e){let e,t,n;if(r.mode===CE||r.mode===wE)e=r.px,t=r.pz,n=r.fyaw,r.gFrom=c+r.gm*a;else{let i=(r.lockX-o)/a,c=(r.lockZ-s)/a;e=i*l-c*u,t=i*u+c*l,n=Cw(this.yaw,r.lockYaw),r.gFrom=r.lockY+r.gOff}r.cx=e-i.x,r.cz=t-i.z,r.cyaw=Cw(i.yaw,n),r.u0=i.u,r.mode=SE}let t=Math.max(.05,Math.min(1,r.u0+.6)-r.u0);r.cw=1-bw((i.u-r.u0)/t),r.px=i.x+r.cx*r.cw,r.pz=i.z+r.cz*r.cw,r.fyaw=i.yaw+r.cyaw*r.cw;let d=i.zLand+i.ahead,g=o+a*(i.x*l+d*u),_=s+a*(-i.x*u+d*l),v=a*.07*u,y=a*.07*l,b=Math.max(this.ground(g,_),this.ground(g+v,_+y),this.ground(g-v,_-y));r.gTo=e?b:Sw(r.gTo,b,16,n);let x=r.gTo,S=$(r.gFrom,x,bw(i.u*1.25)),C=o+a*(r.px*l+(r.pz+.1)*u),w=s+a*(-r.px*u+(r.pz+.1)*l);r.clear=Sw(r.clear,Math.max(0,this.ground(C,w)-S),25,n),r.lockY=S,r.gm=(S-c)/a,f=i.y+r.clear/a+Math.abs(x-r.gFrom)/a*.35*Math.sin(Math.PI*i.u),p=i.dz,m=i.pitch,h=i.toeBend,r.pivot=vT.air,r.stance=!1,r.pitchG=Sw(r.pitchG,-Math.atan(this.slope*Math.cos(r.fyaw)),12,n)}}else{let t=r.lockX,i=r.lockZ,p=r.lockYaw,h=r.lockY,g=0;if(r.mode===CE){if(r.stepT+=n/r.stepDur,r.stepT>=1)r.mode=xE,r.lockX=r.toX,r.lockZ=r.toZ,r.lockYaw=r.toYaw,r.lockY=r.toG,this.stepCooldown=.1,this.pushContact(e,r.lockX,r.lockY,r.lockZ,d),t=r.lockX,i=r.lockZ,p=r.lockYaw,h=r.lockY;else{let e=bw(r.stepT);t=$(r.fromX,r.toX,e),i=$(r.fromZ,r.toZ,e),p=r.fromYaw+Cw(r.fromYaw,r.toYaw)*e,h=$(r.fromG,r.toG,e),g=(.055+Math.abs(r.toG-r.fromG)/a*.5)*Math.sin(Math.PI*r.stepT),m=.2*Math.sin(gw*r.stepT)*(1-r.stepT),r.lockY=h}}let _=(t-o)/a,v=(i-s)/a;r.px=_*l-v*u,r.pz=_*u+v*l,r.fyaw=Cw(this.yaw,p),r.gm=(h-c)/a,f=Q.ankleH+g,r.pivot=r.mode===CE?vT.air:vT.flat,r.stance=r.mode!==CE,r.pitchG=Sw(r.pitchG,this.groundPitch(t,i,p),20,n)}let _=this.standT,v=Math.cos(r.pitchG),y=Math.sin(r.pitchG),b=p*v+f*y,x=f*v-p*y;_.footPos[e].set(r.px+Math.sin(r.fyaw)*b,r.gm+x,r.pz+Math.cos(r.fyaw)*b),tT(_.footQ[e],m+r.pitchG,r.fyaw,0),_.toeBend[e]=h}evalStand(e,t,n,r,i,a){let o=this.gp,s=this.moveW,c=1-s,l=this.body,u=+!!t.reducedMotion;e.reset(),function(e,t,n,r){let i=Math.cos(gw*(n-.02));r.dy=-e.bounce*Math.cos(2*gw*(n-e.bouncePhase)),r.dx=e.sway*Math.sin(gw*(n-.06)),r.pelvisYaw=-e.pelvisYaw*i,r.pelvisRoll=e.pelvisRoll*Math.sin(gw*(n+.06)),r.chestYaw=e.chestYaw*i,r.lean=0;let a=Math.cos(gw*(n-.03));if(r.armFlex[0]=e.armBias-e.armSwing*a,r.armFlex[1]=e.armBias+e.armSwing*a,r.elbow[0]=e.elbowBase+e.elbowSwing*(.5-.5*a),r.elbow[1]=e.elbowBase+e.elbowSwing*(.5+.5*a),r.armAbduct[0]=e.armAbduct,r.armAbduct[1]=e.armAbduct,t!==0&&e.limp>0){let i=e.limp,a=n-(t<0?.5:0),o=.5+.5*Math.cos(gw*(a-.27)),s=.5+.5*Math.cos(gw*(a-.77));r.dy+=i*.016*Math.cos(gw*(a-.27)),r.dx=r.dx*(1-.3*i)-t*i*.022,r.lean=t*i*(.035+.045*o),r.pelvisRoll+=t*i*.06*s,r.pelvisYaw*=1-.4*i,r.armAbduct[+(t>0)]+=i*.14,r.armFlex[0]*=1-.25*i,r.armFlex[1]*=1-.25*i}}(o,this.limpSide,this.phase,l),this.loco?this.lockable&&this.planRecovery():this.idleStepping(t,n,r),this.stepFoot(0,t,n),this.stepFoot(1,t,n);let d=this.feet[0],f=this.feet[1];this.wsTimer-=n*c,this.wsTimer<=0&&(this.wsCount++,this.wsTarget=-this.wsTarget,this.wsTimer=(6+7*ww(this.wsCount*3.7))*(u?3:1));let p=this.limpSide!==0&&a>.05?-this.limpSide:0,m=p===0?this.wsTarget:p*(1+.4*a);this.ws=Sw(this.ws,m,1.8,n);let h=this.ws,g=this.squat,_=Math.min(1,g),v=o.crouch*s,y=this.stW,b=this.stDir,x=o.lean*s+this.accelLean*s,S=-_w(this.yawVel*this.speedS*.02,-.1,.1)*s,C=this.windPitch,w=this.windRoll+S,T=i*(1-.5*u),E=Tw(this.time*.45,1)*.03*T,D=Tw(this.time*.37,2)*.05*T,O=(d.mode===CE?-.025*Math.sin(Math.PI*d.stepT):0)+(f.mode===CE?.025*Math.sin(Math.PI*f.stepT):0),k=$(mT-.012*r,o.hipHeight,s);e.pelvisPos.set(l.dx*s+h*.04*c*(1-.7*_)+O+E+b*.06*y,.5*(d.gm+f.gm)+k+Q.hipDrop+l.dy*s-.41*g-.07*y-.006*Math.abs(h)*c,.45*x-.2*g-.1*v+.03*y),tT(e.q[Z.pelvis],x*.4+.36*g+.42*v+.2*y+C*.3,l.pelvisYaw*s,l.pelvisRoll*s+h*.055*c*(1-_)+w*.3+b*.1*y);let A=(l.chestYaw-l.pelvisYaw)*s;tT(e.q[Z.spine],x*.35+.24*g+.36*v+.3*y+C*.4,A*.45,-l.pelvisRoll*.6*s-h*.05*c*(1-_)+l.lean*.6*s+w*.4+D+b*.06*y),tT(e.q[Z.chest],x*.25+.12*g+.26*v+.2*y+C*.3,A*.55,-l.pelvisRoll*.4*s-h*.015*c*(1-_)+l.lean*.4*s+w*.3),tT(e.q[Z.neck],-.3*x-.16*g-.3*v+.12*y,-l.chestYaw*.5*s,-D*.5),tT(e.q[Z.head],-.3*x-.16*g-.3*v+.1*y,-l.chestYaw*.5*s,h*.02*c+Tw(this.time*.3,3)*.08*T);for(let t=0;t<2;t++){let n=t===0?1:-1,r=this.feet[t];if(e.footPole[t].set(Math.sin(r.fyaw)*.5+n*(.04+.35*_),0,1),p!==0&&n===this.limpSide&&r.mode===xE&&c>.5){let n=.14*a*c*(1-_);e.footQ[t].multiply(nT(nD,n)),e.footPos[t].y+=Q.ballFwd*Math.sin(n),e.toeBend[t]+=n}sE(e,t,l.armFlex[t]*s+.02*c+.85*g+.5*v+.5*y,$(.09,l.armAbduct[t],s)+.9*y,.18,$(.2,l.elbow[t],s)+.15*g+.5*y)}e.grounded=1,e.upright=1}solveLegs(e){let t=e.q[Z.pelvis],n=(Q.thigh+Q.shank)*.994;if(e.grounded>.01){let r=0;for(let i=0;i<2;i++){let a=this.feet[i].stance?1:this.loco&&this.feet[i].mode===SE?bw((this.fs[i].u-.45)/.5):0;if(a<=0)continue;EE.set(sw[lw[i]*3],sw[lw[i]*3+1],sw[lw[i]*3+2]).applyQuaternion(t).add(e.pelvisPos);let o=e.footPos[i].x-EE.x,s=e.footPos[i].z-EE.z,c=n*n-Math.min(o*o+s*s,cD*cD);r=Math.max(r,a*(EE.y-(e.footPos[i].y+Math.sqrt(c))))}r=_w(r,0,.3);let i=this.dtNow;this.sink=this.sinkFresh?r:r>this.sink?Math.min(r,this.sink+1.2*i):Sw(this.sink,r,10,i),this.sinkFresh=!1,e.pelvisPos.y-=this.sink*e.grounded}else this.sink=0,this.sinkFresh=!0;for(let n=0;n<2;n++){EE.set(sw[lw[n]*3],sw[lw[n]*3+1],sw[lw[n]*3+2]).applyQuaternion(t).add(e.pelvisPos),e.grounded>.99&&this.feet[n].stance&&EE.distanceTo(e.footPos[n])>Q.thigh+Q.shank+.004&&(this.feet[n].stance=!1,this.feet[n].pivot=vT.air);let r=fT(EE,e.footPos[n],e.footPole[n],Q.thigh,Q.shank,1,t,e.q[lw[n]],nD);nT(e.q[uw[n]],r),rD.copy(nD).multiply(e.q[uw[n]]).invert(),e.q[dw[n]].multiplyQuaternions(rD,e.footQ[n]),nT(e.q[fw[n]],-e.toeBend[n])}}updateCarryState(e,t,n,r){let i=e.carry!==`none`,a=e.action.kind,o=vw(e.action.phase||0),s=e.gait===`collapse`||e.gait===`swim`;i?this.style=e.carry:a===`lift`&&this.style===`none`&&(this.style=`twoHand`);let c=e.action.target;(a===`lift`||a===`place`)&&c?(this.groundTarget.set(c.x,c.y,c.z),this.hasGroundTarget=!0):a!==`lift`&&a!==`place`&&!i&&(this.hasGroundTarget=!1),n?this.holdW=+!!i:i?this.holdW=a===`place`?Math.min(this.holdW,1-xw(bE.place.lower,bE.place.ground,o)):Math.min(1,this.holdW+t/(.85*(1+.5*r))):this.mask[0]<.01&&this.mask[1]<.01&&(this.holdW=0),this.wasCarrying=i;let l=i?1:a===`lift`?xw(bE.lift.bend,bE.lift.grip,o):0,u=!s&&uD(this.style)?l:0,d=!s&&lD(this.style)?l:0;this.mask[0]=n?u:Sw(this.mask[0],u,10,t),this.mask[1]=n?d:Sw(this.mask[1],d,10,t),!i&&a!==`lift`&&this.mask[0]<.01&&this.mask[1]<.01&&(this.style=`none`)}solveCarry(e,t,n){let r=this.style;if(r===`none`){this.carryPos.set(0,1,.4),this.carryQ.identity();return}let i=this.shape,a=this.hasShape?i.long:r!==`twoHand`,o=this.hasShape?i.radius:a?.06:.3,s=this.hasShape?i.halfHeight:a?.06:.43,c=this.hasShape?i.halfLength:a?1.2:.3,l=e.q[Z.pelvis],u=this.carryPos,d=this.carryQ;if(r===`twoHand`)u.set(0,-.2,.1+o).applyQuaternion(t.chestQ).add(t.chestPos),d.slerpQuaternions(oD,t.chestQ,.5);else if(r===`shoulder`){let e=cw.shoulder.pos;u.set(e[0],e[1]+o,e[2]-.12).applyQuaternion(t.chestQ).add(t.chestPos),d.slerpQuaternions(oD,t.chestQ,.35).multiply(tT(nD,.2,.06,0))}else if(r===`hip`){let t=cw.hip.pos;u.set(t[0]-Math.min(o,.16),t[1]+.02,t[2]+.02).applyQuaternion(l).add(e.pelvisPos),d.copy(l)}else{EE.set(-.27,-.3,-.3).add(e.pelvisPos);let t=this.slope*EE.z,n=a?c:o+.05,r=_w((EE.y-t-o)/(2*n),0,.9),i=Math.asin(r);u.set(EE.x,EE.y-Math.sin(i)*n,EE.z-Math.cos(i)*n),nT(d,-i)}let f=bw(this.holdW);if(f<1){let e=Math.cos(this.yaw),t=Math.sin(this.yaw),n=this.k;if(this.hasGroundTarget){let r=(this.groundTarget.x-this.rootPos.x)/n,i=(this.groundTarget.z-this.rootPos.z)/n;eD.set(r*e-i*t,(this.groundTarget.y-this.rootY)/n,r*t+i*e);let s=Math.hypot(eD.x,eD.z),c=_w(s,.36+(a?0:o*.6),.72);s>1e-4?(eD.x*=c/s,eD.z*=c/s):eD.set(0,eD.y,c)}else eD.set(a?-.12:0,this.slope*.5,.42+(a?0:o*.6));eD.y+=s,a?rT(rD,Math.PI/2):rD.identity(),u.lerpVectors(eD,u,f),u.z-=.1*Math.sin(Math.PI*f)*!a,d.slerpQuaternions(rD,d,f)}for(let n=0;n<2;n++){let i=this.mask[n];if(i<.002)continue;let s=n===0?1:-1;if(r===`twoHand`)EE.set(s*o*.92,-.08,.05).applyQuaternion(d).add(u),tD.set(s*.9,-.5,-.5);else if(r===`shoulder`)EE.set(0,o*.5,$(.05,.42,f)).applyQuaternion(d).add(u),tD.set(-.5,-1,.2);else if(r===`hip`)EE.set(-o*.6,-.02,.1+o*.3).applyQuaternion(d).add(u),tD.set(-1,0,-.6);else{let e=a?c:o+.05;EE.set(0,0,e*$(0,1,f)).applyQuaternion(d).add(u),tD.set(-.6,.2,-1)}cE(e,t,n,EE,tD,iD,aD),e.q[mw[n]].slerp(iD,i),e.q[hw[n]].slerp(aD,i)}}updateStaff(e,t,n,r,i){let a=n.appearance,o=!!(a&&a.kit&&a.kit.staff),s=n.action.kind,c=n.gait,l=this.style!==`none`||this.limpSide===-1?0:1,u=o&&this.posture===yE.stand&&this.legTarget===yE.stand&&this.style!==`twoHand`&&c!==`jog`&&c!==`collapse`&&c!==`swim`&&s!==`lift`&&s!==`place`&&s!==`work`&&s!==`rest`;if(l!==this.staffSide&&(this.staffW<.02?this.staffSide=l:u=!1),this.staffW=i?+!!u:Sw(this.staffW,+!!u,9,r),this.staffW<.002){u||(this.staffW=0);return}let d=this.staffSide,f=1-d,p=d===0?1:-1,m=this.feet[f],h=Math.max(0,-.1-(m.pz+.12))*this.moveW,g=Math.max(Math.max(0,e.footPos[f].y-m.gm-Q.ankleH)*.7,h>0?.006+.25*h:0),_=$(.16,Math.max(m.pz+.12,-.1),this.moveW),v=this.staffTip.set(p*.3,m.gm+g,_);EE.copy(t.shoulderPos[d]),EE.x+=p*.1,EE.y-=.42,EE.z+=.18+.55*(_-.16),eD.subVectors(EE,v);let y=eD.length();y<1e-4?eD.set(0,1,0):eD.multiplyScalar(1/y),EE.copy(v).addScaledVector(eD,_w(y,.92,1.14)),tD.set(p*.5,-.2,-1),cE(e,t,d,EE,tD,iD,aD),e.q[mw[d]].slerp(iD,this.staffW),e.q[hw[d]].slerp(aD,this.staffW),nD.multiplyQuaternions(t.clavQ[d],iD),EE.set(0,-Q.upperArm,0).applyQuaternion(nD).add(t.shoulderPos[d]),nD.multiply(aD),EE.add(tD.set(0,-Q.foreArm-Q.palm,0).applyQuaternion(nD)),eD.subVectors(EE,v);let b=eD.length();b>1e-4&&this.staffQ.setFromUnitVectors(tD.set(0,1,0),eD.multiplyScalar(1/b))}updateGesture(e,t,n,r,i,a,o){let s=n.action.kind,c=!i&&this.posture===yE.stand&&this.postT>=1&&(s===`none`||s===`wait`)&&this.squat<.1&&!n.reducedMotion&&n.timeScale<=2&&n.gait!==`jog`&&n.gait!==`crouch`;if(this.gestureKind===0){if(c&&(this.gNext-=r),this.gNext<=0){let e=a>.45||o>.6,t=e?2:+(this.moveW<.1),r=this.staffW>.05?this.staffSide:-1,i=this.mask[1]<.05&&!lD(n.carry)&&r!==1,s=this.mask[0]<.05&&!uD(n.carry)&&r!==0;this.gCount++,t!==0&&(i||s)&&(this.gestureKind=t,this.gShape=t,this.gestureSide=+!!i,this.gT=0,this.gDur=t===1?2.8:1.7),this.gNext=(e?9:16)+(e?10:18)*ww(this.gCount*1.37)}}else this.gT+=r,i?(this.gestureKind=0,this.gW=0):!c&&this.gT<this.gDur-.4?this.gT=this.gDur-.4:this.gT>=this.gDur&&(this.gestureKind=0);let l=this.gestureKind,u=l===0?0:xw(0,.4,this.gT)*(1-xw(this.gDur-.4,this.gDur,this.gT));this.gW=l===0?Sw(this.gW,0,12,r):u;let d=this.gW*(1-this.mask[this.gestureSide])*(this.staffSide===this.gestureSide?1-this.staffW:1);if(d<.002)return;let f=this.gestureSide,p=f===0?1:-1;if(this.gShape===2){let e=xw(.3,1.2,this.gT);EE.set(p*$(.07,-.05,e),.12,.13).applyQuaternion(t.headQ).add(t.headPos)}else EE.set(p*.07,.11,.14).applyQuaternion(t.headQ).add(t.headPos);tD.set(p,-.3,.1).applyQuaternion(t.chestQ),cE(e,t,f,EE,tD,iD,aD),e.q[mw[f]].slerp(iD,d),e.q[hw[f]].slerp(aD,d),e.q[Z.head].multiply(nT(nD,(this.gShape===1?-.06:.1)*d))}updateGaze(e,t,n,r,i,a,o){let s=0,c=0,l=n.lookAt;if(l&&!o&&a>.5){let e=this.k,n=(l.x-this.rootPos.x)/e,r=(l.z-this.rootPos.z)/e,i=Math.cos(this.yaw),a=Math.sin(this.yaw),o=n*i-r*a-t.headPos.x,u=n*a+r*i-t.headPos.z,d=(l.y-this.rootY)/e-t.headPos.y,f=Math.hypot(o,u);f>.15&&(s=_w(Math.atan2(o,u),-1.2,1.2),c=_w(Math.atan2(d,f),-.7,.45))}else o||(s=_w(Cw(this.yaw,this.yawT)*.6,-.5,.5));let u=5*(1-.7*i)*(n.reducedMotion?.6:1);this.gazeYaw=Sw(this.gazeYaw,s*a,u,r),this.gazePitch=Sw(this.gazePitch,c*a,u,r);let d=this.gazeYaw,f=this.gazePitch;Math.abs(d)<1e-4&&Math.abs(f)<1e-4||(e.q[Z.chest].multiply(rT(nD,d*.15)),e.q[Z.neck].multiply(tT(nD,-f*.35,d*.35,0)),e.q[Z.head].multiply(tT(nD,-f*.65,d*.5,0)))}updateSecondary(e,t,n,r,i,a){let o=t.reducedMotion?.25:1,s=vw(Number.isFinite(t.detail)?t.detail:0),c=Math.max(r,t.gait===`jog`?.8:vw(i/4));this.exert=Sw(this.exert,c,c>this.exert?.6:.15,n),this.breath+=n*gw*(.24+.5*this.exert),this.breath>gw&&(this.breath-=gw);let l=(.25+.75*this.exert)*(s>.35||this.exert>.45?1:.35)*o,u=Math.sin(this.breath)*l;this.chestScale=1+.022*u,a>.01&&(e.q[Z.chest].multiply(nT(nD,-.014*u*a)),e.q[pw[0]].multiply(tT(nD,0,0,.035*u*a)),e.q[pw[1]].multiply(tT(nD,0,0,-.035*u*a)));let d=Math.max(0,t.wind.speed||0)*(.6+.4*vw(t.wind.gust||0)),f=this.moveW,p=-this.body.dy*f*2.2*o,m=-this.body.dx*f*1.5*o,h=(.06+.18*vw(i/2.2)*f+.012*d*(1+Tw(this.time*2.3,5)))*o,g=Math.min(n,.1);for(;g>1e-5;){let e=Math.min(g,1/90);g-=e,this.packPitchV+=(-196*(this.packPitch-p)-9.8*this.packPitchV)*e,this.packPitch+=this.packPitchV*e,this.packRollV+=(-196*(this.packRoll-m)-9.8*this.packRollV)*e,this.packRoll+=this.packRollV*e,this.hemV+=(-320*(this.hem-h)-10.8*this.hemV)*e,this.hem+=this.hemV*e}}};function fD(e,t){if(e<=t[0])return t[1];for(let n=2;n<t.length;n+=2)if(e<=t[n]){let r=(e-t[n-2])/(t[n]-t[n-2]);return t[n-1]+(t[n+1]-t[n-1])*r}return t[t.length-1]}var pD=[1,0,3,.2,10,.65,20,1],mD=[1,0,5,.15,12,.55,20,1],hD=[1,0,4,.06,10,.35,15,.7,20,1],gD=[1,0,5,.15,15,.75,20,1],_D=[1,0,2,.2,8,.5,20,.8],vD=[1,0,3,.45,6,.9,11,.7,20,.55],yD=[1,0,3,.05,10,.45,20,1];function bD(e){let t=Number.isNaN(e)?1:Math.min(20,Math.max(1,e));return{beard:fD(t,pD),hair:fD(t,mD),wear:fD(t,hD),fade:fD(t,gD),dirt:fD(t,_D),sunburn:fD(t,vD),leanness:fD(t,yD),footwear:t<4?`shoes`:t<6?`barefoot`:`sandals`,bandage:{ankleL:!1,ankleR:!1,forearmL:t>=9&&t<14,forearmR:!1,head:!1},kit:{hat:t>=5,bag:t>=8,staff:t>=12}}}function xD(){return{beard:0,hair:0,wear:0,fade:0,dirt:0,sunburn:0,lean:0,footwear:0,ankleL:!1,ankleR:!1,forearmL:!1,forearmR:!1,head:!1,hat:!1,bag:!1,staff:!1}}var SD=40,CD=e=>e!==void 0&&e>0?Math.round(Math.min(1,e)*SD)/SD:0,wD=0xb4472b,TD=0xd0807a,ED=0x9a3a22,eO=0xb66a64,tO=3820124,nO=8884890,rO=4873070,iO=9805734,aO=4865843,oO=0xc98f6a,sO=0xa9714c,cO=0xb5503d,lO=7034434,uO=4864560,dO=2760988,fO=5061418,pO=3352607,mO=3352093,hO=6048571,gO=2503469,_O=0xb9b7a2,vO=0xd9d1bb,yO=0xc7bea6,bO=7824958,xO=class{pos=[];col=[];cB;cT;get count(){return this.pos.length/3}box(e,t,n,r,i,a,o,s=0,c=s,l=0,u=l,d=e){let f=[[l-n/2,t,s-r/2,0],[l+n/2,t,s-r/2,0],[l+n/2,t,s+r/2,0],[l-n/2,t,s+r/2,0]],p=[[u-a/2,i,c-o/2,1],[u+a/2,i,c-o/2,1],[u+a/2,i,c+o/2,1],[u-a/2,i,c+o/2,1]];return this.cB=e,this.cT=d,this.quad(p[0],p[3],p[2],p[1]),this.quad(f[0],f[1],f[2],f[3]),this.quad(f[3],f[2],p[2],p[3]),this.quad(f[1],f[0],p[0],p[1]),this.quad(f[2],f[1],p[1],p[2]),this.quad(f[0],f[3],p[3],p[0]),this}disc(e,t,n,r,i,a=8,o=0,s=0,c=1){this.cB=e,this.cT=e;let l=(e,t,n,r)=>{let i=n/a*Math.PI*2+.3;return[s+Math.sin(i)*t,e,o+Math.cos(i)*t*c,r]},u=[s,t,o,0],d=[s,r,o,1];for(let e=0;e<a;e++){let a=l(t,n,e,0),o=l(t,n,e+1,0),s=l(r,i,e,1),c=l(r,i,e+1,1);this.quad(a,o,c,s),this.tri(d,s,c),this.tri(u,o,a)}return this}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}tri(e,t,n){for(let r of[e,t,n]){let e=r[3]?this.cT:this.cB;this.pos.push(r[0],r[1],r[2]),this.col.push(e.r,e.g,e.b)}}build(){let e=new wg;return e.setAttribute(`position`,new ug(this.pos,3)),e.setAttribute(`color`,new ug(this.col,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}},SO=class{L=xD();t=new K;cloth(e,t,n){let r=new K(e);return r.lerp(this.t.setHex(t),.8*this.L.fade),r.lerp(this.t.setHex(aO),this.L.dirt*(.1+.45*n))}shirt(e=!1,t=0){return e?this.cloth(ED,eO,t):this.cloth(wD,TD,t)}trouser(e=!1,t=0){return e?this.cloth(rO,iO,t):this.cloth(tO,nO,t)}skin(e=0,t=0,n=0){let r=this.L,i=new K(oO);return i.lerp(this.t.setHex(sO),.3*r.sunburn),i.lerp(this.t.setHex(cO),.6*r.sunburn*e),i.lerp(this.t.setHex(uO),n),i.lerp(this.t.setHex(lO),r.dirt*(.08+.4*t))}hair(){return new K(dO).lerp(this.t.setHex(fO),.4*this.L.fade)}beard(){return new K(pO).lerp(this.t.setHex(fO),.3*this.L.fade)}boot(){return new K(mO).lerp(this.t.setHex(hO),.6*this.L.wear).lerp(this.t.setHex(aO),.2*this.L.dirt)}plain(e,t=0,n=0){return new K(e).lerp(this.t.setHex(_O),n*this.L.fade).lerp(this.t.setHex(aO),t*this.L.dirt*.5)}bandage(e=!1){return new K(e?yO:vO).lerp(this.t.setHex(aO),.3*this.L.dirt)}blot(e){return e.clone().lerp(this.t.setHex(aO),.55)}};function CO(e,t,n,r,i,a,o){if(a<=0)return;let s=e=>a*(.015+.055*ww(o*7.13+e*3.7)),c=.006;e.box(t,n-s(0),r*.3,c,n+.006,r*.45,c,i/2,i/2,r*.12,r*.1),e.box(t,n-s(1),r*.25,c,n+.006,r*.5,c,-i/2,-i/2,-r*.15,-r*.1),e.box(t,n-s(2),c,i*.3,n+.006,c,i*.5,i*.1,i*.05,r/2,r/2),e.box(t,n-s(3),c,i*.25,n+.006,c,i*.45,-i*.12,-i*.08,-r/2,-r/2)}var wO=(e,t)=>-.175+t*(e===0?.19:.12),TO=(e,t)=>-.2+t*(e===0?.13:.3),EO=e=>1-vw(e*2.5),ek=new hh,tk=new G,nk=new G,rk=new G;function ik(e={}){let t=function(){let e=new g0({vertexColors:!0,flatShading:!0}),t=new l_({color:657930}),n=new ym;n.name=`survivor`;let r=[],i=[],a=[],o=xD(),s=new SO;s.L=o;for(let e=0;e<21;e++){let t=new vm;t.name=aw[e],t.position.set(sw[e*3],sw[e*3+1],sw[e*3+2]),r.push(t)}for(let e=0;e<21;e++)(ow[e]<0?n:r[ow[e]]).add(r[e]);let c=(t,n,r)=>{let o=new e1(new wg,e);return o.name=n,o.castShadow=!0,o.receiveShadow=!0,t.add(o),i.push(o),a.push({mesh:o,build:r}),o};c(r[Z.pelvis],`hips`,(e,t)=>{let n=t.lean,r=1-.14*n,i=1-.2*n;if(e.box(s.trouser(!1,.4),-.13,.27*(1-.08*n),.17*(1-.12*n),.035,.3*r,.19*i,0,0,0,0,s.trouser(!1,.15)),e.box(s.plain(gO),.035,.305*r,.195*i,.065,.3*r,.19*i),t.dirt>.25){let r=(t.dirt-.25)/.75,a=e=>-$(.17*(1-.12*n),.19*i,(e+.13)/.165)/2-.003;e.box(s.blot(s.trouser(!1,.4)),-.11,.16*r,.004,-.02,.2*r,.004,a(-.11),a(-.02),.01)}}),c(r[Z.spine],`abdomen`,(e,t)=>{let n=t.lean,r=.285*(1-.18*n),i=.185*(1-.26*n),a=.3*(1-.14*n),o=.19*(1-.22*n),c=s.shirt(!1,.6);e.box(c,-.05,r,i,.18,a,o,.01,.01,0,0,s.shirt(!1,.25));let l=.01+(i+o)/4+.003;if(t.dirt>.3){let n=(t.dirt-.3)/.7;e.box(s.blot(c),0,.1*n,.004,.02+.08*n,.07*n,.004,l,l,.045,.06)}if(t.wear>.4){let n=vw((t.wear-.4)/.4);e.box(s.skin(.3,.3),.03,.05*n,.004,.03+.08*n,.014*n,.004,l,l,-.075,-.05)}t.bag&&e.box(s.plain(bO,.5),-.05,.03,.012,.18,.03,.012,.01+i/2+.004,.01+o/2+.004,r/2-.012,a/2-.035)});let l=c(r[Z.chest],`chest`,(e,t)=>{let n=t.lean,r=.3*(1-.14*n),i=.19*(1-.22*n),a=.37*(1-.05*n),o=.21*(1-.16*n),c=s.shirt(!1,.1);e.box(s.shirt(!1,.25),-.01,r,i,.2,a,o,.01,.01,0,0,c),e.box(c,.2,a,o,.262,.29,.15*(1-.1*n),.01,.005);let l=1-.12*n;e.box(s.skin(.8,.2),.25,.11*l,.1*l,.285,.095*l,.09*l);let u=.01+i/2+.013,d=.01+o/2+.003,f=s.plain(gO);if(e.box(f,0,.036,.012,.25,.036,.012,u,d,.1,.105),e.box(f,0,.036,.012,.25,.036,.012,u,d,-.1,-.105),t.bag&&e.box(s.plain(bO,.5),-.01,.03,.012,.255,.03,.012,u+.004,d+.006,r/2-.035,-.075),t.dirt>.45){let n=(t.dirt-.45)/.55,r=e=>.01+$(i,o,(e+.01)/.21)/2+.003;e.box(s.blot(c),.08,.06*n,.004,.08+.07*n,.09*n,.004,r(.08),r(.08+.07*n),-.035,-.045)}});c(r[Z.neck],`neck`,(e,t)=>{let n=1-.14*t.lean;e.box(s.skin(.85,.3),-.02,.088*n,.09*n,.085,.082*n,.085*n)}),c(r[Z.head],`head`,(e,t)=>{let n=t.lean,r=t.beard,i=t.hair,a=.128*(1-.16*n),o=.15*(1-.06*n);e.box(s.skin(.25,.4,.5*vw(r/.25)),-.03,a,o,.16,.165,.2,.005,0,0,0,s.skin(.45,.25));let c=s.hair();e.box(c,.15,.176+.02*i,.212+.02*i,.215+.03*i,.15+.03*i,.18+.03*i,0,-.005),e.box(c,0-.13*i,.17+.005*i,.055+.02*i,.16,.176+.02*i,.06+.03*i,-.082-.008*i,-.088-.012*i),e.box(s.skin(1,.2),.045,.032,.03,.09,.024,.02,.092,.1);let l=.005+o/2;if(r>0&&r<=.3){let t=s.skin(.25,.4,.62*vw(r/.2));e.box(t,-.032,a+.004,l+.002,.036,$(a,.165,.347)+.004,$(l,.1,.347)+.022,(l+.002)/2,($(l,.1,.347)-.018)/2)}let u=e=>$(l,.1,(e+.03)/.19),d=e=>$(a,.165,(e+.03)/.19);if(r>.22){let t=(r-.22)/.78,n=s.beard(),i=-.034-.012*t,o=.03+.025*t,c=l+.004+.012*t,f=u(o)+.004+.008*t,p=a+.012+.01*t;e.box(n,i,p,c,o,d(o)+.01+.008*t,f+.02,c/2,(f-.02)/2);let m=.015*t+.045*t*t;if(e.box(n,i-m,.05,.035,i,p*.9,c*.8,c*.62,c*.55,.006*t,0),t>.4){let r=(t-.4)/.6;e.box(n,i-.045*r,.018,.02,i+.02,.035,.04,c*.55,c*.6,.045+.008*r,.04),e.box(n,i-.028*r,.016,.02,i+.02,.03,.04,c*.5,c*.6,-.05,-.04)}}if(i>.12){let t=(i-.12)/.88;for(let n of[1,-1]){let r=.15-(.13+(n>0?.045:0))*t,i=.012+.008*t,a=.018+.012*t;e.box(c,r,i,.08+.03*t,.155,a,.13+.03*t,-.03,-.022,n*(d(r)/2+i/2-.003),n*(.0825+a/2-.004))}e.box(c,.09,.06,.04,.15,.022,.012,-.115,-.14-.035*t,-.03,-.05-.01*t)}if(i>.3&&!t.head){let t=.155-.06*((i-.3)/.7);e.box(c,t,.11,.012,.165,.17,.03,u(t)+.008,.092,.014,0)}if(i>.25&&!t.hat){let t=(i-.25)/.75,n=.2+.03*i;e.box(c,n,.05,.05,n+.02+.045*t,.012,.012,-.03,-.06-.03*t,.04,.065+.02*t),e.box(c,n,.045,.05,n+.015+.035*t,.012,.012,.025,.045,-.05,-.08-.02*t),e.box(c,n,.04,.045,n+.012+.03*t,.012,.012,-.07,-.1,-.02,-.03)}t.head&&(e.box(s.bandage(),.098,.172,.236,.142,.18,.244,-.012,-.014),e.box(s.bandage(!0),.05,.016,.012,.125,.03,.02,-.136,-.134,.04,.03))});let u=new vm;u.position.set(0,.176,-.006),u.rotation.x=-.12,r[Z.head].add(u),c(u,`hat`,(e,t)=>{if(!t.hat)return;let n=.03*t.hair,r=s.plain(0xcfb571,.6,.3),i=s.plain(0x9a8048,.6,.3);e.disc(i,n,.172,n+.012,.166,9,0,0,1.1),e.disc(r,n+.012,.118,n+.08,.088,7,0,0,1.12),e.disc(i,n+.012,.121,n+.028,.117,7,0,0,1.12)});let d=[];for(let e=0;e<2;e++){let t=e===0?1:-1,n=r[e===0?Z.upperArmL:Z.upperArmR],i=r[e===0?Z.lowerArmL:Z.lowerArmR],a=r[e===0?Z.handL:Z.handR];c(n,`upperArm`,(t,n)=>{let r=1-.2*n.lean,i=n.wear,a=wO(e,i),o=(a+.175)/.225,c=$(.098,.112,o)*(1-.1*n.lean*(1-o)),l=$(.1,.118,o)*(1-.1*n.lean*(1-o)),u=s.shirt(!1,.3);t.box(u,a,c,l,.05,.112,.118,0,0,0,0,s.shirt(!1,.05));let d=EO(i);d>0&&t.box(s.shirt(!0,.3),a-.02,$(c,.104,d),$(l,.106,d),a+.01,$(c,.104,d),$(l,.106,d)),CO(t,s.shirt(!0,.4),a,c,l,i,11+e);let f=a-.01,p=(f+.185)*.0696;t.box(s.skin(.6,.25),-Q.upperArm-.01,.074*r,.078*r,f,(.082+p)*r,(.086+p)*r,0,0,0,0,s.skin(1,.1))}),c(i,`forearm`,(t,n)=>{let r=1-.16*n.lean;if(t.box(s.skin(.7,.55),-Q.foreArm,.056*r,.062*r,.02,.076*r,.082*r,0,0,0,0,s.skin(.8,.2)),e===0?n.forearmL:n.forearmR){let e=e=>$(.056,.076,(e+.26)/.28)*r+.012;t.box(s.bandage(),-.215,e(-.215),e(-.215)+.006,-.13,e(-.13),e(-.13)+.006),t.box(s.bandage(!0),-.145,e(-.145)+.006,e(-.145)+.012,-.075,e(-.075)+.006,e(-.075)+.012)}}),c(a,`palm`,e=>{let n=s.skin(.5,.8);e.box(n,-.1,.036,.082,.005,.04,.066),e.box(n,-.085,.03,.026,-.02,.03,.028,.05,.045,-t*.008,-t*.004)});let o=new vm;o.position.set(0,-.1,0),a.add(o),c(o,`fingers`,e=>{e.box(s.skin(.5,.9),-.078,.03,.07,0,.034,.08)}),d.push(o)}for(let e=0;e<2;e++){let t=r[e===0?Z.upperLegL:Z.upperLegR],n=r[e===0?Z.lowerLegL:Z.lowerLegR],i=r[e===0?Z.footL:Z.footR],a=r[e===0?Z.toeL:Z.toeR],o=t=>e===0?t.ankleL:t.ankleR;c(t,`thigh`,(t,n)=>{let r=1-.1*n.lean,i=1-.2*n.lean,a=TO(e,n.wear),o=s.trouser(!1,.45),c=s.trouser(!1,.15),l=e=>$(.128,.168,(e+.43)/.47)/2*r+.003,u=-Q.thigh-.01;if(a>.03){u=-Q.thigh+a;let l=(u+.43)/.47,d=$(.118,.15,l),f=$(.128,.168,l);t.box(o,u,d*r,f*r,.04,.15*r,.168*r,0,0,0,0,c),CO(t,s.trouser(!0,.6),u,d*r,f*r,n.wear,23+e),t.box(s.skin(.35,.5),-Q.thigh-.01,.1*i,.112*i,u+.012,(d-.012)*i,(f-.014)*i)}else t.box(o,u,.118*r,.128*r,.04,.15*r,.168*r,0,0,0,0,c);let d=Math.max(u+.01,-.4);if(n.dirt>.2&&e===1&&d<-.3){let e=(n.dirt-.2)/.8;t.box(s.blot(o),d,.08*e,.004,d+.1*e,.06*e,.004,l(d),l(d+.1*e))}if(n.wear>.55&&e===0){let e=vw((n.wear-.55)/.3);t.box(s.skin(.3,.5),-.3,.012*e,.004,-.3+.09*e,.045*e,.004,l(-.3),l(-.3+.09*e),.012,-.004)}}),c(n,`shin`,(t,n)=>{let r=1-.1*n.lean,i=1-.14*n.lean,a=n.wear,c=TO(e,a);if(c<.03){let n=(c+.2)/.23,i=$(.102,.118,n),o=$(.108,.128,n);t.box(s.trouser(!1,.75),c,i*r,o*r,.03,.118*r,.128*r,0,0,0,0,s.trouser(!1,.45));let l=EO(a);l>0&&t.box(s.trouser(!0,.75),c-.025,$(i,.11,l)*r,$(o,.116,l)*r,c+.01,$(i,.11,l)*r,$(o,.116,l)*r),CO(t,s.trouser(!0,.8),c,i*r,o*r,a,31+e)}let l=c<.03?c-.01:.03,u=(l+.42)/.21;if(t.box(s.skin(.3,.75),-Q.shank,.07*i,.076*i,l,Math.min(.07+.016*u,.098)*i,Math.min(.076+.022*u,.112)*i,0,0,0,0,s.skin(.45,.4)),o(n)){let e=n.footwear===0?-.385:-.42,r=e=>(.07+.016*(e+.42)/.21)*i+.014;t.box(s.bandage(),e,r(e),r(e)+.006,e+.075,r(e+.075),r(e+.075)+.008),t.box(s.bandage(!0),e+.055,r(e+.055)+.006,r(e+.055)+.012,e+.125,r(e+.125)+.006,r(e+.125)+.014)}}),c(i,`foot`,(e,t)=>{if(t.footwear===0){let t=s.boot();e.box(t,-Q.ankleH,.096,Q.heelBack+Q.ballFwd,-.03,.094,.2,.03,.03),e.box(t,-.03,.09,.19,.04,.08,.1,.025,-.005);return}let n=t.footwear===2,r=n?-.062:-Q.ankleH,i=s.skin(.5,1),a=s.skin(.6,.6);if(n&&e.box(s.plain(6179376,.6),-Q.ankleH,.1,.215,r,.1,.215,.03),e.box(i,r,.086,.196,-.03,.084,.19,.03,.03,0,0,a),e.box(a,-.03,.08,.17,.04,.068,.082,.02,-.004),n){let t=s.plain(9073736,.6);e.box(t,r,.1,.026,-.018,.094,.026,.085,.08),e.box(t,-.012,.09,.112,.01,.086,.104,.004,.002),e.box(t,r,.1,.02,-.01,.096,.02,-.055,-.05)}o(t)&&e.box(s.bandage(),-.058,.098,.1,.042,.082,.096,.022,0)}),c(a,`toe`,(e,t)=>{if(t.footwear===0){e.box(s.boot(),-.02,.094,Q.toeLen,.028,.082,.05,Q.toeLen/2,.022);return}let n=t.footwear===2,r=n?-.002:-.02;n&&e.box(s.plain(6179376,.6),-.02,.1,Q.toeLen+.008,r,.1,Q.toeLen+.008,Q.toeLen/2+.004),e.box(s.skin(.5,1),r,.088,Q.toeLen,n?.024:.012,.078,.05,Q.toeLen/2,.028),n&&e.box(s.plain(9073736,.6),r,.096,.016,.028,.09,.016,.012)})}let f={};for(let e of Object.keys(cw)){let t=cw[e],n=new vm;n.name=`socket:`+e,n.position.set(t.pos[0],t.pos[1],t.pos[2]),r[t.joint].add(n),f[e]=n}let p=new vm;f.pack.add(p),c(p,`pack`,e=>{let t=s.plain(3104080,.6,.45),n=s.plain(2311224,.6,.45),r=s.plain(0xddd2ad,.8,0),i=s.plain(gO);e.box(t,-.4,.27,.15,.03,.29,.165,-.085,-.088),e.box(n,-.36,.18,.045,-.17,.19,.045,-.185),e.box(n,-.02,.3,.175,.035,.3,.175,-.088),e.box(r,.035,.36,.1,.09,.38,.14,-.085),e.box(r,.09,.38,.14,.15,.36,.1,-.085),e.box(i,.03,.03,.15,.155,.03,.15,-.085,-.085,.1,.1),e.box(i,.03,.03,.15,.155,.03,.15,-.085,-.085,-.1,-.1)});let m=new vm;m.position.set(0,-.04,-.082),r[Z.spine].add(m),c(m,`shirtTail`,(e,t)=>{let n=1-.16*t.lean,r=-.1+.035*t.wear,i=s.shirt(!0,.7);e.box(i,r,.25*n,.018,0,.27*n,.02,-.01),CO(e,i,r,.25*n,.018,t.wear*.8,5)});let h=new vm;h.position.set(.15,.035,-.07),r[Z.pelvis].add(h),c(h,`bag`,(e,t)=>{if(!t.bag)return;let n=s.plain(0x9a8756,.6,.2),r=s.plain(bO,.6,.2);e.box(n,-.2,.12,.06,-.04,.14,.075,-.03,-.03),e.box(r,-.1,.146,.08,-.03,.146,.08,-.03),e.box(r,-.04,.022,.012,.02,.022,.012,-.03,-.02)});let g=(e,t)=>{if(!t.staff)return;let n=s.plain(8085568,.4),r=s.plain(5521451,.4);e.disc(r,0,.012,.1,.016,5),e.disc(n,.1,.016,.97,.019,5),e.disc(s.bandage(!0),.97,.0215,1.11,.0215,5),e.disc(n,1.11,.019,1.48,.017,5),e.disc(r,1.48,.022,1.52,.014,5,.004)},_=new ym;_.name=`staff`,_.visible=!1,n.add(_),c(_,`staff`,g);let v=new ym;v.position.set(0,-.18,-.225),v.rotation.z=.85,v.visible=!1,p.add(v),c(v,`staffStowed`,g).position.y=-.76;let y=new ym;y.name=`carry`;let b=new ym;function x(){for(let e of a){let t=new xO;e.build(t,o,s),e.mesh.geometry.dispose(),e.mesh.geometry=t.build(),e.mesh.visible=t.count>0}m.position.z=.0105-.0925*(1-.26*o.lean),p.position.z=.0168*o.lean}return y.add(b),n.add(y),x(),{root:n,joints:r,sockets:f,carry:y,carryFit:b,pack:p,hem:m,bag:h,staff:_,staffStow:v,chestMesh:l,fingers:[d[0],d[1]],meshes:i,material:e,silhouette:t,look:o,rebuild:x,dispose(){for(let e of a)e.mesh.geometry.dispose();e.dispose(),t.dispose(),n.removeFromParent()}}}(),n=new dD(e),r=null;if(e.castShadow===!1)for(let e of t.meshes)e.castShadow=!1;if(e.receiveShadow===!1)for(let e of t.meshes)e.receiveShadow=!1;return{object:t.root,sockets:t.sockets,animator:n,update:function(e,r){let i=t.root;(function(e,t){let n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=!1,d=!1,f=!1,p=!1,m=!1,h=!1,g=!1,_=!1;if(e){n=CD(e.beard),r=CD(e.hair),i=CD(e.wear),a=CD(e.fade),o=CD(e.dirt),s=CD(e.sunburn),c=CD(e.leanness),l=e.footwear===`barefoot`?1:e.footwear===`sandals`?2:0;let t=e.bandage,v=e.kit;t&&(u=!!t.ankleL,d=!!t.ankleR,f=!!t.forearmL,p=!!t.forearmR,m=!!t.head),v&&(h=!!v.hat,g=!!v.bag,_=!!v.staff)}return n===t.beard&&r===t.hair&&i===t.wear&&a===t.fade&&o===t.dirt&&s===t.sunburn&&c===t.lean&&l===t.footwear&&u===t.ankleL&&d===t.ankleR&&f===t.forearmL&&p===t.forearmR&&m===t.head&&h===t.hat&&g===t.bag&&_===t.staff?!1:(t.beard=n,t.hair=r,t.wear=i,t.fade=a,t.dirt=o,t.sunburn=s,t.lean=c,t.footwear=l,t.ankleL=u,t.ankleR=d,t.forearmL=f,t.forearmR=p,t.head=m,t.hat=h,t.bag=g,t.staff=_,!0)})(e.appearance,t.look)&&t.rebuild(),n.update(e,r,i.scale.x),i.position.copy(n.rootPos),i.rotation.set(0,n.yaw,0),t.joints[Z.pelvis].position.copy(n.pelvisPos);for(let e=0;e<21;e++)t.joints[e].quaternion.copy(n.q[e]);t.carry.position.copy(n.carryPos),t.carry.quaternion.copy(n.carryQ),t.pack.rotation.set(n.packPitch,0,n.packRoll),t.hem.rotation.x=n.hem;let a=n.chestScale;t.chestMesh.scale.set(1+(a-1)*.5,1,a),t.fingers[0].rotation.z=-(.25+.95*n.grip[0]),t.fingers[1].rotation.z=.25+.95*n.grip[1],t.look.bag&&t.bag.rotation.set(n.packPitch*.8,0,n.packRoll*.8);let o=t.look.staff&&n.staffW>.5;t.staff.visible=o,t.staffStow.visible=t.look.staff&&!o,o&&(t.staff.position.copy(n.staffTip),t.staff.quaternion.copy(n.staffQ))},setCarried:function(e){if(e===r)return;if(r&&r.parent===t.carryFit&&t.carryFit.remove(r),r=e,t.carryFit.position.set(0,0,0),t.carryFit.rotation.set(0,0,0),!e){n.setCarriedShape(null);return}e.removeFromParent(),e.updateMatrixWorld(!0),ek.setFromObject(e),ek.isEmpty()?(tk.set(.5,.5,.5),nk.set(0,0,0)):(ek.getSize(tk),ek.getCenter(nk));let i=[tk.x,tk.y,tk.z],a=i[0]>=i[1]&&i[0]>=i[2]?0:i[1]>=i[2]?1:2,o=i.filter((e,t)=>t!==a),s=Math.max(o[0],o[1],.001);if(i[a]>2.2*s)a===0?t.carryFit.rotation.y=-Math.PI/2:a===1&&(t.carryFit.rotation.x=Math.PI/2),n.setCarriedShape({long:!0,radius:s/2,halfHeight:s/2,halfLength:i[a]/2});else{let e=Math.max(tk.x,tk.z)/2;n.setCarriedShape({long:!1,radius:e,halfHeight:tk.y/2,halfLength:e})}t.carryFit.updateMatrix(),rk.copy(nk).applyQuaternion(t.carryFit.quaternion),t.carryFit.position.copy(rk).negate(),t.carryFit.add(e)},takeContacts:()=>n.takeContacts(),setSilhouette(e){for(let n of t.meshes)n.material=e?t.silhouette:t.material},setSeatHeight:e=>n.setSeatHeight(e),setGroundSampler:e=>n.setGroundSampler(e),probeFoot:function(e,r){let i=n.feet[e];return r.planted=i.stance,r.pivot=i.pivot,t.root.updateWorldMatrix(!0,!0),i.pivot===vT.ball?(r.point.set(0,-.02,0),t.joints[fw[e]].localToWorld(r.point)):(r.point.set(0,-Q.ankleH,i.pivot===vT.heel?-Q.heelBack:0),t.joints[dw[e]].localToWorld(r.point)),r},dispose(){r&&r.parent===t.carryFit&&t.carryFit.remove(r),r=null,t.dispose()}}}var ak=.5,ok={x0:6,x1:8.6,z0:-7.6,z1:-3.4,h:.25},sk={z:-1.2,x0:10.4,x1:13.6,clear:1.35},ck={standX:-4.3,standZ:-7.3,face:Math.atan2(-1.4,-1.6),fireX:-5.29,fireZ:-8.43,tarpX:-6.7,tarpZ:-10},lk=e=>e<0?0:e>1?1:e,uk=e=>{let t=lk(e);return t*t*(3-2*t)};function dk(e,t){let n=ak,r=Math.max(0,t-5);n-=.135*r*r/(r+1.2);let i=lk((-6.5-e)/6),a=1-uk((Math.abs(t+2)-2.2)/2.5);return n+=1.5*i*a}var fk=(e,t)=>e>ok.x0&&e<ok.x1&&t>ok.z0&&t<ok.z1;function pk(e,t){let n=dk(e,t);return fk(e,t)?n+ok.h:n}var mk=(e,t)=>Math.max(0,0-pk(e,t)),hk=[{x:1,z:.5},{x:-6,z:-2},{x:-13.6,z:-2,stop:`look`,face:Math.PI/2},{x:-6,z:-2},{x:ck.standX,z:ck.standZ,stop:`camp`,face:ck.face},{x:2.4,z:-8.6,stop:`sit`,face:0},{x:4.5,z:-5.5},{x:10,z:-5.5},{x:12,z:-5.5},{x:12,z:3},{x:-4,z:3,jog:!0},{x:-4,z:12.3},{x:4,z:12.3},{x:4,z:6.8,stop:`inspect`,face:Math.PI/2}];function gk(){return{speed:1,carried:`none`,wet:!1,ankle:null,severity:.6,fatigue:0,heat:0,wind:0,gait:`auto`,reducedMotion:!1}}var _k=new Set([`idle`,`kneel`,`sit`,`lie`,`collapse`]),vk=.62,yk={settle:.8,look:1.6,place:2.4,between:1.6,lift:2.6,after:.5,work:4.5,rise:1.3,sit:5,stand:1.5,inspect:3.2},bk=class{settings;route;input;x;z;y;yaw;odometer=0;holding=!1;laps=0;doing=`walking`;next=1;stop=null;stopT=0;time=0;drop={x:0,y:0,z:0};look={x:0,y:0,z:0};constructor(e=gk(),t=hk){this.settings=e,this.route=t;let n=t[0],r=t[1];this.x=n.x,this.z=n.z,this.y=pk(n.x,n.z),this.yaw=Math.atan2(r.x-n.x,r.z-n.z),this.holding=e.carried!==`none`,this.input={position:{x:this.x,y:this.y,z:this.z},yaw:this.yaw,gait:`idle`,speed:0,odometer:0,carry:`none`,injuredAnkle:null,ankleSeverity:0,fatigue:0,heat:0,slope:0,waterDepth:0,wetGround:!1,wind:{yaw:Math.PI/2,speed:0,gust:0},action:{kind:`none`,phase:0,target:null},lookAt:null,timeScale:1,detail:1,reducedMotion:!1,appearance:null},this.fill(`idle`,0,0)}get stopKind(){return this.stop}setCarried(e){this.settings.carried=e,this.holding=e!==`none`,this.stop===`camp`&&this.endStop()}pace(e,t,n){let r=this.settings,i=e===`jog`?2.8:e===`limp`?.95-.3*r.severity:e===`wade`?.85*(1-.4*Math.min(1,n/.6)):e===`swim`?.6:e===`crouch`?.75:e===`stumble`?.8:1.3;return this.holding&&(i*=r.carried===`drum`?.75:.92),i*=1-.25*r.fatigue,(i*=1-.8*Math.max(0,Math.min(.5,t)))*r.speed}autoGait(e){let t=this.settings;return mk(this.x,this.z)>.06?`wade`:((e,t)=>e>sk.x0-.3&&e<sk.x1+.3&&Math.abs(t-sk.z)<1.5)(this.x,this.z)?`crouch`:t.ankle&&t.severity>.2?`limp`:e&&!this.holding&&t.fatigue<.6?`jog`:`walk`}slopeHere(){let e=Math.sin(this.yaw),t=Math.cos(this.yaw),n=pk(this.x+e*.35,this.z+t*.35)-pk(this.x-e*.35,this.z-t*.35);return Math.max(-.6,Math.min(.6,n/.7))}step(e,t=1,n=null){let r=this.settings;this.time+=e,this.input.timeScale=Math.max(1,t),this.input.appearance=n;let i=r.gait===`auto`?null:r.gait;if(i&&_k.has(i)){this.stop&&this.endStop(),this.settleHeight(e),this.doing=i,this.fill(i,0,this.slopeHere());return}if(this.stop&&i&&this.endStop(),this.stop){this.runStop(e);return}let a=i??this.autoGait(!!this.route[this.next].jog),o=this.slopeHere(),s=this.pace(a,o,mk(this.x,this.z)),c=s*e,l=0;for(let e=0;e<16&&c>1e-9;e++){let e=this.route[this.next],t=e.x-this.x,n=e.z-this.z,r=Math.hypot(t,n);if(r>c){this.x+=t/r*c,this.z+=n/r*c,l+=c,c=0;break}this.x=e.x,this.z=e.z,l+=r,c-=r,this.next=(this.next+1)%this.route.length,this.next===1&&this.laps++;let a=this.route[this.next];if(e.stop&&!i&&this.beginStop(e)){c=0;break}this.yaw=Math.atan2(a.x-this.x,a.z-this.z)}this.odometer+=l;let u=this.surface(a);this.y+=(u-this.y)*(1-Math.exp(-l/.18)),this.stop?this.runStop(0):(a=i??this.autoGait(!!this.route[this.next].jog),o=this.slopeHere(),this.doing=a,this.fill(a,s,o))}surface(e){let t=pk(this.x,this.z);return e===`swim`?Math.max(t,0):t}settleHeight(e){let t=this.surface(this.settings.gait===`swim`?`swim`:`idle`);this.y+=(t-this.y)*(1-Math.exp(-6*e))}beginStop(e){let t=e.stop;if((t===`sit`||t===`inspect`)&&this.holding)return!1;this.stop=t,this.stopT=0,e.face!==void 0&&(this.yaw=e.face);let n=Math.sin(this.yaw),r=Math.cos(this.yaw);return this.drop.x=this.x+n*vk,this.drop.z=this.z+r*vk,this.drop.y=pk(this.drop.x,this.drop.z),this.look.x=this.x+n*6,this.look.z=this.z+r*6,this.look.y=this.y+1.2,!0}endStop(){this.stop=null;let e=this.route[this.next];this.yaw=Math.atan2(e.x-this.x,e.z-this.z),this.holding=this.settings.carried!==`none`}runStop(e){this.stopT+=e,this.settleHeight(e);let t=this.stopT,n=this.input,r=`idle`,i=`none`,a=0,o=!1,s=!1,c=!1,l=this.settings.carried!==`none`;if(t<yk.settle)this.doing=`turning to it`;else if(this.stop===`look`)s=!0,this.doing=`looking round`,c=t>=yk.settle+yk.look;else if(this.stop===`camp`&&l){let e=t-yk.settle,n=e-yk.place,s=n-yk.between,l=s-yk.lift;e<yk.place?(r=`crouch`,i=`place`,a=e/yk.place,o=!0,this.doing=`setting it down`,a>=bE.place.release&&(this.holding=!1)):n<yk.between?(this.holding=!1,this.doing=`standing a moment`):s<yk.lift?(r=`crouch`,i=`lift`,a=s/yk.lift,o=!0,this.doing=`lifting it`,a>=bE.lift.lift&&(this.holding=!0)):(this.holding=!0,c=l>=yk.after)}else if(this.stop===`camp`){let e=t-yk.settle;e<yk.work?(r=`kneel`,i=`work`,a=e/1.5%1,this.doing=`kneeling to work`):(this.doing=`getting up`,c=e>=yk.work+yk.rise)}else if(this.stop===`sit`){let e=t-yk.settle;e<yk.sit?(r=`sit`,i=`rest`,a=e/yk.sit,this.doing=`sitting`):(this.doing=`getting up`,c=e>=yk.sit+yk.stand)}else if(this.stop===`inspect`){let e=t-yk.settle;e<yk.inspect?(r=`crouch`,i=`inspect`,a=e/yk.inspect,s=o=!0,this.doing=`looking at the pole`):c=e>=yk.inspect+.4}this.fill(r,0,this.slopeHere()),n.action.kind=i,n.action.phase=Math.min(1,a),n.action.target=o?this.drop:null,n.lookAt=s?this.stop===`inspect`?this.drop:this.look:null,c&&(this.endStop(),n.yaw=this.yaw,n.action.kind=`none`,n.action.phase=0,n.action.target=null,n.lookAt=null)}fill(e,t,n){let r=this.settings,i=this.input;i.position.x=this.x,i.position.y=this.y,i.position.z=this.z,i.yaw=this.yaw,i.gait=e,i.speed=t,i.odometer=this.odometer,i.carry=this.holding?(e=>e===`pole`?`shoulder`:e===`drum`?`twoHand`:`none`)(r.carried):`none`,i.injuredAnkle=r.ankle,i.ankleSeverity=r.ankle?r.severity:0,i.fatigue=r.fatigue,i.heat=r.heat,i.slope=n;let a=pk(this.x,this.z);i.waterDepth=Math.max(0,0-a),i.wetGround=r.wet||a<.12,i.wind.speed=r.wind,i.wind.gust=r.wind>0?.5+.5*Math.sin(this.time*.7):0,i.action.kind=`none`,i.action.phase=0,i.action.target=null,i.lookAt=null,i.reducedMotion=r.reducedMotion}},xk=[.5,1,2,8,20,60],Sk=[`auto`,`idle`,`walk`,`limp`,`jog`,`wade`,`swim`,`crouch`,`kneel`,`sit`,`lie`,`stumble`,`collapse`],Ck=`#f4ecd8`,wk=`#16302c`,Tk=`
.cove-panel{position:absolute;left:12px;top:12px;bottom:12px;width:264px;box-sizing:border-box;overflow-y:auto;
  background:${Ck};color:${wk};border-radius:10px;padding:12px 14px 14px;font:13px/1.35 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
  box-shadow:0 6px 24px rgba(8,20,18,0.35);user-select:none;-webkit-user-select:none}
.cove-panel h2{font-size:14px;margin:0 0 2px;font-weight:650;letter-spacing:.01em}
.cove-panel h3{font-size:11px;margin:12px 0 5px;padding-top:9px;border-top:1px solid rgba(22,48,44,0.16);font-weight:650;letter-spacing:.06em;text-transform:uppercase;opacity:.72}
.cove-panel p{margin:0 0 4px;opacity:.75;font-size:12px}
.cove-row{display:grid;grid-template-columns:86px 1fr 40px;align-items:center;gap:6px;margin:3px 0}
.cove-row.wide{grid-template-columns:86px 1fr}
.cove-row output{text-align:right;font-variant-numeric:tabular-nums;font-size:12px}
.cove-panel input[type=range]{width:100%;margin:0;accent-color:${wk}}
.cove-panel select,.cove-panel button{font:inherit;color:${wk};background:#fffaf0;border:1px solid rgba(22,48,44,0.35);border-radius:6px;padding:3px 6px}
.cove-panel select{width:100%}
.cove-panel button{cursor:pointer}
.cove-panel button:hover{background:#fff}
.cove-panel button:focus-visible,.cove-panel select:focus-visible,.cove-panel input:focus-visible{outline:2px solid ${wk};outline-offset:1px}
.cove-checks{display:flex;flex-wrap:wrap;gap:3px 12px;margin:4px 0}
.cove-checks label{display:inline-flex;align-items:center;gap:5px}
.cove-checks input{accent-color:${wk};margin:0}
.cove-btns{display:flex;gap:6px;margin:5px 0}
.cove-btns button{flex:1}
.cove-read{font-variant-numeric:tabular-nums;font-size:12px;background:rgba(22,48,44,0.07);border-radius:6px;padding:6px 8px;margin:4px 0;white-space:pre-line}
.cove-exit{width:100%;margin-top:12px;padding:6px 8px!important;background:${wk}!important;color:${Ck}!important;border-color:${wk}!important}
`,Ek=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},eA=(e,t,n)=>e<t?t:e>n?n:e;function tA(e,t={}){let n=e.style.position;getComputedStyle(e).position===`static`&&(e.style.position=`relative`);let r=new _8({antialias:!0,powerPreference:`high-performance`});r.shadowMap.enabled=!0,r.shadowMap.type=1,r.toneMapping=7,r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let i=r.domElement;i.style.cssText=`display:block;width:100%;height:100%;touch-action:none;cursor:grab`,e.appendChild(i);let a=new eh;a.background=new K(733010);let o=new Ev(-1,1,1,-1,1,400),s=new G(Math.sin(.62)*Math.cos(.84),Math.sin(.84),Math.cos(.62)*Math.cos(.84)),c=new G(Math.cos(.62),0,-Math.sin(.62)),l=new G(-Math.sin(.62),0,-Math.cos(.62)),u=new G(0,.9,0),d=new pv(0xc2d8ef,0xd8c8a4,1.25),f=new ty(0xfff0d8,2.5),p=new G(-.5,.82,.42).normalize();f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.bias=-4e-4,f.shadow.normalBias=.02,f.shadow.camera.near=1,f.shadow.camera.far=160;let m=new ty(0xc2d8ef,.3);m.position.set(.6,.8,-.5),a.add(d,f,f.target,m);let h=new G().crossVectors(new G(0,1,0),p).normalize(),g=new G().crossVectors(p,h).normalize(),_=0,v=function(){let e=new ym,t=[],n=[],r=(e,t={})=>{let r=new g0({color:e,flatShading:!0,...t});return n.push(r),r},i=(n,r,i=!0,a=!0)=>{t.push(n);let o=new e1(n,r);return o.castShadow=i,o.receiveShadow=a,e.add(o),o},a=new Float32Array(19491),o=new Float32Array(19491),s=[];for(let e=0;e<=72;e++)for(let t=0;t<=88;t++){let n=(e*89+t)*3,r=-22+t*.5,i=-15+e*.5;a[n]=r,a[n+1]=dk(r,i),a[n+2]=i}for(let e=0;e<72;e++)for(let t=0;t<88;t++){let n=e*89+t,r=n+1,i=n+88+1,a=i+1;(t+e)%2?s.push(n,i,r,r,i,a):s.push(n,i,a,n,a,r)}let c=new wg;c.setAttribute(`position`,new sg(a,3)),c.setAttribute(`color`,new sg(o,3)),c.setIndex(s),c.computeVertexNormals(),i(c,r(0xffffff,{vertexColors:!0}),!1,!0);let l=new K,u=new K;function d(e){for(let t=0;t<6497;t++){let n=a[t*3],r=a[t*3+1],i=a[t*3+2];if(r>=0){l.setHex(0xe2cd9d).lerp(u.setHex(0xe8ddc0),Math.min(1,r/1.2)),e&&l.lerp(u.setHex(0xcdbb93),.85);let t=1-Math.min(1,r/.14);l.lerp(u.setHex(0xbfa97c),t*.9)}else l.setHex(0x9fd0b6).lerp(u.setHex(4168851),Math.min(1,(0-r)/1.1));l.multiplyScalar(.965+.07*Ek(n*1.7,i*1.3)),o[t*3]=l.r,o[t*3+1]=l.g,o[t*3+2]=l.b}c.getAttribute(`color`).needsUpdate=!0}d(!1);let f=new r0(44,15);f.rotateX(-Math.PI/2),f.translate(0,0,13.5),i(f,r(5685166,{transparent:!0,opacity:.5,flatShading:!1,depthWrite:!1}),!1,!1);let p=r(6709599),m=r(5265258),h=(e,t,n,r,a,o,s)=>{let c=new S1(n,a+.5,r,2,1,2),l=c.getAttribute(`position`);for(let e=0;e<l.count;e++)if(l.getY(e)<0){let t=Math.round(l.getX(e)*20),n=Math.round(l.getZ(e)*20);l.setX(e,l.getX(e)*(1.12+.1*Ek(t+o,n))),l.setZ(e,l.getZ(e)*(1.12+.1*Ek(n+o,t)))}return c.translate(e,dk(e,t)+a-(a+.5)/2,t),c.computeVertexNormals(),i(c,s)},g=(e,t,n,r,a)=>{let o=new e0(n,0),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=.8+.4*Ek(Math.round(s.getX(e)*50)+r,Math.round(s.getY(e)*50+s.getZ(e)*31));s.setXYZ(e,s.getX(e)*t,s.getY(e)*t*.75,s.getZ(e)*t)}return o.rotateY(r),o.translate(e,dk(e,t)+n*.3,t),o.computeVertexNormals(),i(o,a)};h((ok.x0+ok.x1)/2,(ok.z0+ok.z1)/2,ok.x1-ok.x0,ok.z1-ok.z0,ok.h,3,m),h(2.4,-9.06,.86,.62,.45,7,p),[[7.6,-8.7,.7],[9.5,-8.2,.45],[5.2,-8.4,.35],[14.5,-9,.9],[-9.5,-8,.5],[16,2,.6],[15.2,9.5,.8],[-12,8.5,.55],[-15.5,4.5,.75],[1.2,-10.2,.3],[9.4,-3,.28],[-1.5,15.5,.6]].forEach(([e,t,n],r)=>g(e,t,n,r+1,r%2?p:m));let _=r(9073495),v=r(8218703),y=r(7178848,{side:2}),b=r(6258522,{side:2}),x=(e,t,n,r,a)=>{let o=new G(e,dk(e,t)-.1,t),s=e=>new G(o.x+Math.sin(a)*r*e*e*n,o.y+n*e,o.z+Math.cos(a)*r*e*e*n);for(let e=0;e<5;e++){let t=s(e/5),n=s((e+1)/5),r=new w1(.17-e*.018,.2-e*.018,t.distanceTo(n)*1.04,5);r.applyQuaternion(new bf().setFromUnitVectors(new G(0,1,0),n.clone().sub(t).normalize())),r.translate((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2),i(r,e%2?_:v)}let c=s(1);for(let t=0;t<7;t++){let n=t/7*Math.PI*2+a,r=2.1+.6*Ek(t,e),o=Math.sin(n),s=Math.cos(n),l=new G(c.x+o*r*.5,c.y+.5,c.z+s*r*.5),u=new G(c.x+o*r,c.y-.35-.4*Ek(e,t),c.z+s*r),d=[c.x,c.y,c.z,l.x-s*.4,l.y,l.z+o*.4,l.x+s*.4,l.y,l.z-o*.4,u.x,u.y,u.z,l.x,l.y+.12,l.z],f=new wg;f.setAttribute(`position`,new ug(d,3)),f.setIndex([0,1,4,0,4,2,4,1,3,4,3,2]),f.computeVertexNormals(),i(f,t%2?y:b)}};x(-9.5,-10.5,5.2,.14,.6),x(.6,-12.6,6,.1,2.6),x(10.4,-11.2,4.6,.18,4.4),x(17.2,-4.5,5.4,.12,5.2);let S=r(0x9c8560),C=r(7824458),w=sk.x1-sk.x0,T=(sk.x0+sk.x1)/2,E=new w1(.06,.085,w+.7,6);E.rotateZ(Math.PI/2),E.translate(T,dk(T,sk.z)+sk.clear+.085,sk.z),i(E,C);for(let e of[sk.x0,sk.x1]){let t=sk.clear+.03,n=new w1(.055,.075,t+.3,5);n.translate(e,dk(e,sk.z)+(t-.3)/2,sk.z),i(n,S);for(let n of[-1,1]){let r=new w1(.035,.05,.34,4);r.rotateX(n*.5),r.translate(e,dk(e,sk.z)+t+.1,sk.z+n*.11),i(r,S)}}let D=ck.tarpX,O=ck.tarpZ,k=dk(D,O),A=new wg,j=[D-1.5,k+1.75,O+1.2,D+1.5,k+1.75-.08,O+1.2,D+1.5,k+.25,O-1.2,D-1.5,k+.25+.06,O-1.2,D,k+1-.12,O];A.setAttribute(`position`,new ug(j,3)),A.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]),A.computeVertexNormals(),i(A,r(0xe8b82e,{side:2}));for(let e of[-1,1]){let t=new w1(.04,.05,2,5);t.translate(D+e*1.5,k+.75+.05,O+1.2),i(t,S)}let M=new w1(.3,.34,.05,7);M.translate(ck.fireX,dk(ck.fireX,ck.fireZ)+.02,ck.fireZ),i(M,r(4867393),!1,!0);for(let e=0;e<7;e++){let t=e/7*Math.PI*2;g(ck.fireX+Math.sin(t)*.4,ck.fireZ+Math.cos(t)*.4,.09+.03*Ek(e,2),e+20,e%2?p:m)}let N=new w1(.13,.15,1.5,6);N.rotateZ(Math.PI/2),N.rotateY(.5),N.translate(ck.fireX-1.1,dk(ck.fireX-1.1,ck.fireZ+.5)+.12,ck.fireZ+.5),i(N,C);let P=new a0(.035,0);t.push(P);let F=new d1(P,r(0xffffff),520),I=new gp,L=new bf,ee=new Ep,R=new G,te=new G,z=new K;for(let e=0;e<520;e++){let t=(Ek(e,1)-.5)*2*21,n=-14+Ek(e,2)*27,r=.5+Ek(e,3);L.setFromEuler(ee.set(Ek(e,4)*6,Ek(e,5)*6,0)),I.compose(te.set(t,pk(t,n)+.004,n),L,R.set(r,r*.45,r)),F.setMatrixAt(e,I),F.setColorAt(e,z.setHex(Ek(e,6)>.6?0xf3ead6:Ek(e,7)>.5?9274998:6973024))}F.receiveShadow=!0,e.add(F);let B=new w1(.045,.055,2.6,6);B.rotateZ(Math.PI/2);let ne=i(B,r(0x9c8560)),re=i(new w1(.31,.31,.9,10),r(5209493));for(let e of[-.3,.3]){let n=new w1(.322,.322,.05,10);n.translate(0,e,0),t.push(n);let i=new e1(n,r(3957110));i.castShadow=!0,re.add(i)}function ie(t){e.add(t),t.scale.set(1,1,1),t===ne?(t.position.set(5.25,pk(5.25,6.8)+.055,6.8),t.rotation.set(0,Math.PI/2+.35,0)):(t.position.set(-3.3,pk(-3.3,-9.4)+.45,-9.4),t.rotation.set(0,0,0))}return ie(ne),ie(re),{group:e,pole:ne,drum:re,home:ie,setWet:d,dispose(){for(let e of t)e.dispose();for(let e of n)e.dispose();F.dispose(),e.removeFromParent()}}}();a.add(v.group);let y=ik({sampleGround:pk});a.add(y.object);let b={...gk(),day:1,appearance:bD(1),zoom:11,follow:!0,timeScale:1,paused:!1,silhouette:!1},x=new bk(b);u.set(x.x,x.y+.9,x.z);let S=null,C=!1,w=new C1(1,10);w.rotateX(-Math.PI/2),w.scale(.05,1,.13),w.translate(0,0,.06);let T=new l_({color:0xffffff,blending:4,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),E=new d1(w,T,56);E.frustumCulled=!1;let D=new Float32Array(56).fill(14),O=new gp().makeScale(0,0,0),k=new K(1,1,1),A=new K;for(let e=0;e<56;e++)E.setMatrixAt(e,O),E.setColorAt(e,k);let j=0;a.add(E);let M=new i0(.86,1,16);M.rotateX(-Math.PI/2);let N=[];for(let e=0;e<10;e++){let e=new l_({color:0xeafff7,transparent:!0,opacity:0,depthWrite:!1}),t=new e1(M,e);t.visible=!1,a.add(t),N.push({mesh:t,mat:e,age:1.6})}let P=0,F=new gp,I=new bf,L=new bf,ee=new G,R=new G,te=new G(1,1,1),z=new G(0,1,0);function B(e,t,n,r){R.set(pk(e-.12,n)-pk(e+.12,n),.24,pk(e,n-.12)-pk(e,n+.12)).normalize(),I.setFromUnitVectors(z,R),L.setFromAxisAngle(z,r),F.compose(ee.set(e,t+.004,n),I.multiply(L),te),E.setMatrixAt(j,F),D[j]=0,j=(j+1)%56,E.instanceMatrix.needsUpdate=!0}function ne(e,t){let n=N[P];P=(P+1)%10,n.age=0,n.mesh.position.set(e,.012,t),n.mesh.visible=!0}let re={planted:!1,pivot:0,point:new G},ie=[new G,new G],ae=[-1,-1],oe=[0,0],se=[0,0],ce=0,le=0,ue=0,de=()=>{t.onExit?.()},fe=function(e,t,n){let r=document.createElement(`style`);r.textContent=Tk;let i=document.createElement(`div`);i.className=`cove-panel`;let a=[],o=(e,t,n=``,r=``)=>{let i=document.createElement(e);return n&&(i.textContent=n),r&&(i.className=r),t.appendChild(i),i},s=e=>{o(`h3`,i,e)},c=(e,t,n,r,s,c,l)=>{let u=o(`label`,i,``,`cove-row`);o(`span`,u,e);let d=o(`input`,u);d.type=`range`,d.min=String(t),d.max=String(n),d.step=String(r);let f=o(`output`,u),p=()=>{d.value=String(s()),f.textContent=l(s())};d.addEventListener(`input`,()=>{c(Number(d.value)),f.textContent=l(s())}),a.push(p),p()},l=(e,t,n,r)=>{let s=o(`label`,i,``,`cove-row wide`);o(`span`,s,e);let c=o(`select`,s);for(let[e,n]of t){let t=o(`option`,c,n);t.value=e}c.addEventListener(`change`,()=>{r(c.value),c.blur()});let l=()=>{c.value=n()};a.push(l),l()},u=e=>{let t=o(`div`,i,``,`cove-checks`);for(let[n,r,i]of e){let e=o(`label`,t),s=o(`input`,e);s.type=`checkbox`,e.appendChild(document.createTextNode(n)),s.addEventListener(`change`,()=>i(s.checked));let c=()=>{s.checked=r()};a.push(c),c()}},d=e=>`${Math.round(e*100)}%`;o(`h2`,i,`Motion cove`),o(`p`,i,`One lap, over and over. Wheel zooms. Drag or WASD moves the view.`),s(`Him, over the days`),c(`Day`,1,20,1,()=>t.day,e=>{t.day=e,n.onDay(e),b()},e=>String(e));let f=()=>t.appearance.bandage,p=()=>t.appearance.kit;o(`p`,i,`Made by him`),u([[`Hat`,()=>p().hat,e=>{p().hat=e}],[`Bag`,()=>p().bag,e=>{p().bag=e}],[`Staff`,()=>p().staff,e=>{p().staff=e}]]),o(`p`,i,`Bandages`),u([[`Ankle L`,()=>f().ankleL,e=>{f().ankleL=e}],[`Ankle R`,()=>f().ankleR,e=>{f().ankleR=e}],[`Arm L`,()=>f().forearmL,e=>{f().forearmL=e}],[`Arm R`,()=>f().forearmR,e=>{f().forearmR=e}],[`Head`,()=>f().head,e=>{f().head=e}]]),s(`Body`),l(`Sore ankle`,[[`none`,`None`],[`left`,`Left`],[`right`,`Right`]],()=>t.ankle??`none`,e=>{t.ankle=e===`none`?null:e}),c(`How sore`,0,1,.05,()=>t.severity,e=>{t.severity=e},d),c(`Fatigue`,0,1,.05,()=>t.fatigue,e=>{t.fatigue=e},d),c(`Heat`,0,1,.05,()=>t.heat,e=>{t.heat=e},d),s(`Task and ground`),l(`Carrying`,[[`none`,`Nothing`],[`pole`,`Pole on shoulder`],[`drum`,`Drum, two hands`]],()=>t.carried,e=>n.onCarried(e)),l(`Gait`,Sk.map(e=>[e,e===`auto`?`As the route asks`:e[0].toUpperCase()+e.slice(1)]),()=>t.gait,e=>{t.gait=e}),c(`Speed`,.25,2,.05,()=>t.speed,e=>{t.speed=e},e=>`${e.toFixed(2)}x`),c(`Crosswind`,0,25,1,()=>t.wind,e=>{t.wind=e},e=>`${e} m/s`),u([[`Wet ground`,()=>t.wet,e=>{t.wet=e,n.onWet(e)}],[`Less motion`,()=>t.reducedMotion,e=>{t.reducedMotion=e}]]),s(`View and time`),c(`Zoom`,4,46,.5,()=>Math.round(t.zoom*2)/2,e=>{t.zoom=e},e=>`${e} m`),u([[`Follow him`,()=>t.follow,e=>{t.follow=e}],[`Silhouette`,()=>t.silhouette,e=>{t.silhouette=e,n.onSilhouette(e)}]]),l(`Time`,xk.map(e=>[String(e),e===.5?`Half speed`:e===1?`Real time`:`${e}x`]),()=>String(t.timeScale),e=>{t.timeScale=Number(e)});let m=o(`div`,i,``,`cove-btns`),h=o(`button`,m);h.type=`button`,h.addEventListener(`click`,()=>{t.paused=!t.paused,b(),h.blur()}),a.push(()=>{h.textContent=t.paused?`Play`:`Pause`,h.setAttribute(`aria-pressed`,String(t.paused))});let g=o(`button`,m,`Step one frame`);g.type=`button`,g.addEventListener(`click`,()=>{t.paused=!0,n.onStep(),b()}),s(`Foot slide`);let _=o(`div`,i,`measuring`,`cove-read`);_.setAttribute(`role`,`status`);let v=o(`div`,i,``,`cove-read`),y=o(`button`,i,`Exit`,`cove-exit`);function b(){for(let e of a)e()}y.type=`button`,y.addEventListener(`click`,()=>n.onExit()),b();for(let e of[`pointerdown`,`wheel`,`contextmenu`])i.addEventListener(e,e=>e.stopPropagation());e.appendChild(r),e.appendChild(i);let x=``,S=``;return{el:i,sync:b,setReadout(e,t){e!==x&&(_.textContent=e,x=e),t!==S&&(v.textContent=t,S=t)},dispose(){r.remove(),i.remove()}}}(e,b,{onDay(e){b.appearance=bD(e)},onCarried:function(e){y.setCarried(null),S=null,v.home(v.pole),v.home(v.drum),x.setCarried(e)},onWet(e){v.setWet(e)},onSilhouette(e){y.setSilhouette(e)},onStep(){C=!0},onExit:de}),pe=1,me=1,V=``;function he(){pe=Math.max(1,e.clientWidth),me=Math.max(1,e.clientHeight),r.setSize(pe,me,!1),V=``}let ge=new ResizeObserver(he);ge.observe(e),he();function H(e){e.preventDefault(),b.zoom=eA(b.zoom*Math.exp(e.deltaY*.0015),4,46),fe.sync()}let _e=-1,ve=0,ye=0;function U(e){(e.button===0||e.button===1)&&(e.preventDefault(),_e=e.pointerId,ve=e.clientX,ye=e.clientY,i.setPointerCapture(e.pointerId),i.style.cursor=`grabbing`)}function be(e){e.pointerId===_e&&(function(e,t){let n=b.zoom/me;u.addScaledVector(c,-e*n).addScaledVector(l,t*n/Math.sin(.84)),b.follow&&(b.follow=!1,fe.sync())}(e.clientX-ve,e.clientY-ye),ve=e.clientX,ye=e.clientY)}function W(e){e.pointerId===_e&&(_e=-1,i.style.cursor=`grab`)}let xe=new Set,Se=e=>{let t=e.target;return!!t&&(t.tagName===`INPUT`||t.tagName===`SELECT`||t.tagName===`TEXTAREA`||t.isContentEditable)};function Ce(e){if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.key.toLowerCase(),n=e.target?.tagName;n!==`SELECT`&&n!==`TEXTAREA`&&(n!==`BUTTON`||t!==` `)&&(t===`w`||t===`a`||t===`s`||t===`d`?xe.add(t):Se(e)&&t!==`escape`||(t===` `?(e.preventDefault(),b.paused=!b.paused,fe.sync()):t===`.`?(b.paused=!0,C=!0,fe.sync()):t===`escape`&&de()))}function we(e){xe.delete(e.key.toLowerCase())}function Te(){xe.clear()}i.addEventListener(`wheel`,H,{passive:!1}),i.addEventListener(`pointerdown`,U),i.addEventListener(`pointermove`,be),i.addEventListener(`pointerup`,W),i.addEventListener(`pointercancel`,W),window.addEventListener(`keydown`,Ce),window.addEventListener(`keyup`,we),window.addEventListener(`blur`,Te);let Ee=0,et=performance.now(),tt=0,nt=!1;function rt(e){if(nt)return;Ee=requestAnimationFrame(rt);let t=Math.min(.05,Math.max(0,(e-et)/1e3));if(et=e,xe.size){let e=b.zoom*.9*t,n=+!!xe.has(`d`)-!!xe.has(`a`),r=+!!xe.has(`w`)-!!xe.has(`s`);(n||r)&&(u.addScaledVector(c,n*e).addScaledVector(l,r*e),b.follow&&(b.follow=!1,fe.sync()))}let n=b.paused?0:t;C&&=(n=1/60,!1);let i=b.timeScale;x.step(n*i,i,b.appearance),x.input.detail=eA((16-b.zoom)/10,0,1),y.setSeatHeight(x.stopKind===`sit`?.45:0),function(){let e=x.holding?b.carried===`pole`?v.pole:b.carried===`drum`?v.drum:null:null;e!==S&&(S&&(a.attach(S),y.setCarried(null)),e&&(e.position.set(0,0,0),e.quaternion.identity(),e.scale.set(1,1,1),y.setCarried(e)),S=e)}();let d=n*Math.min(1,i);y.update(x.input,d);let m=y.takeContacts();for(let e=0;e<m.length;e++){let t=m[e];t.inWater?ne(t.position.x,t.position.z):B(t.position.x,t.position.y,t.position.z,y.object.rotation.y+(t.side===`left`?.12:-.12))}if(function(e){let t=!1;for(let n=0;n<56;n++){if(D[n]>=14)continue;D[n]+=e;let r=Math.min(1,D[n]/14),i=(b.wet?.3:.2)*(1-r*r);E.setColorAt(n,A.setRGB(1-i,1-i*.95,1-i*.85)),r>=1&&E.setMatrixAt(n,O),t=!0}t&&(E.instanceColor&&(E.instanceColor.needsUpdate=!0),E.instanceMatrix.needsUpdate=!0);for(let t of N){if(t.age>=1.6)continue;t.age+=e;let n=Math.min(1,t.age/1.6),r=.1+.55*Math.sqrt(n);t.mesh.scale.set(r,1,r),t.mat.opacity=.55*(1-n),n>=1&&(t.mesh.visible=!1)}}(d*Math.max(1,i)),n>0&&function(e){(ue+=e)>2.5&&(le=ce,ce=0,ue=0);for(let e=0;e<2;e++){y.probeFoot(e,re);let t=re.planted?re.pivot:-1;if(t!==ae[e]){ae[e]>=0&&(se[e]=oe[e]),ae[e]=t,oe[e]=0,ie[e].copy(re.point);continue}if(t<0)continue;let n=Math.hypot(re.point.x-ie[e].x,re.point.z-ie[e].z);n>oe[e]&&(oe[e]=n),n>ce&&(ce=n)}}(d),b.follow){let e=1-Math.exp(-5*t);u.x+=(x.x-u.x)*e,u.y+=(x.y+.9-u.y)*e,u.z+=(x.z-u.z)*e}if(function(){let e=`${pe}x${me}@${b.zoom}`;if(e!==V){V=e;let t=b.zoom/2,n=t*pe/me,r=pe>720?(fe.el.offsetWidth/2+6)*(b.zoom/me):0;o.left=-n-r,o.right=n-r,o.top=t,o.bottom=-t,o.updateProjectionMatrix()}o.position.copy(u).addScaledVector(s,120),o.lookAt(u);let t=eA(b.zoom*.9,10,36);if(t!==_){_=t;let e=f.shadow.camera;e.left=-t,e.right=t,e.top=t,e.bottom=-t,e.updateProjectionMatrix()}let n=t*2/2048,r=Math.round(u.dot(h)/n)*n,i=Math.round(u.dot(g)/n)*n;f.target.position.copy(h).multiplyScalar(r).addScaledVector(g,i).addScaledVector(p,u.dot(p)),f.position.copy(f.target.position).addScaledVector(p,70)}(),r.render(a,o),(tt+=t)>.12){tt=0;let e=y.animator,t=e=>(e*1e3).toFixed(1),n=Math.max(ce,le),r=e.fast?`Fast playback: each stride stands for more ground, so feet are not pinned.`:`Left ${t(se[0])} mm   Right ${t(se[1])} mm
Worst lately ${t(n)} mm (${(n/Q.footLen*100).toFixed(1)}% of foot; limit 5%)`,i=`${x.doing}
${x.input.speed.toFixed(2)} m/s   stride ${e.gp.cycleLen.toFixed(2)} m   lap ${x.laps+1}`;fe.setReadout(r,i)}}return Ee=requestAnimationFrame(rt),{dispose(){if(!nt){nt=!0,cancelAnimationFrame(Ee),ge.disconnect(),i.removeEventListener(`wheel`,H),i.removeEventListener(`pointerdown`,U),i.removeEventListener(`pointermove`,be),i.removeEventListener(`pointerup`,W),i.removeEventListener(`pointercancel`,W),window.removeEventListener(`keydown`,Ce),window.removeEventListener(`keyup`,we),window.removeEventListener(`blur`,Te),fe.dispose(),y.setCarried(null),y.dispose(),v.dispose(),w.dispose(),T.dispose(),E.dispose(),M.dispose();for(let e of N)e.mat.dispose();r.dispose(),i.remove(),e.style.position=n}}}}try{SC===`cove`?(bC.hidden=!0,tA(vC,{onExit:()=>CC(`crossing`)})):iw(ik)}catch(e){wC(e)}