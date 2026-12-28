import{
t as e}
}from"./gsap.CvDoa17S.js";
import{
n as t,t as n}
}from"./start.COFEht3v.js";
import{
a as r,c as i,d as a,f as o,m as s,n as c,o as l,s as u}
}from"./sfx.Ek867b7k.js";
import{
a as d,i as f,n as p,o as m,r as h,t as g}
}from"./empty-pixel.uD8Jmo4i.js";
import{
r as _,t as v}
}from"./intro-geometry.vJFfe6G3.js";
import{
a as y,i as b,n as x,r as S,t as C}
}from"./motion.BuTvjO30.js";
import{
t as w}
}from"./twinkle.DklRRJLN.js";
var T=7,E=18,D=30,O=e=>new Promise((t,n)=>{
let r=new Image;
r.onload=()=>t(r),r.onerror=n,r.src=e}
});
function k(e,t,n,r,i,a){
e.beginPath(),e.roundRect(t,n,r,i,Math.max(0,Math.min(a,r/2,i/2)))}
}async function A(){
let e=[...document.querySelectorAll(`[data-metal]`)];
if(!e.length)return;
let t=matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=document.createElement(`div`);
n.setAttribute(`aria-hidden`,`true`),n.style.cssText=`position:fixed;
left:0;
top:0;
width:280px;
height:80px;
opacity:0;
pointer-events:none;
z-index:-1`,document.body.append(n);
let r;
try{
let e=await O(g);
r=new m(n,f,{
u_colorBack:p(`#00000000`),u_colorTint:p(`#ffffff`),u_image:e,u_isImage:!1,u_shape:h.none,u_repetition:1.7,u_softness:.1,u_shiftRed:.35,u_shiftBlue:.35,u_distortion:.1,u_contour:.5,u_angle:80,u_fit:d.contain,u_scale:1,u_rotation:0,u_offsetX:0,u_offsetY:0,u_originX:.5,u_originY:.5,u_worldWidth:0,u_worldHeight:0}
},{
preserveDrawingBuffer:!0}
},0,2400,2,89600)}
}catch{
n.remove();
return}
}let i=n.querySelector(`canvas`);
if(!i)return;
let a=document.createElement(`canvas`).getContext(`2d`);
a&&(a.filter=`blur(2px)`);
let o=a?.filter===`blur(2px)`,s=Math.min(devicePixelRatio||1,2),c=e.map(e=>{
let t=document.createElement(`span`);
t.className=`metal-label`,t.append(...e.childNodes);
let n=document.createElement(`span`);
n.className=`metal-glass`,n.setAttribute(`aria-hidden`,`true`),e.append(n,t);
let r=t=>{
let n=document.createElement(`canvas`);
return n.className=t,n.setAttribute(`aria-hidden`,`true`),e.prepend(n),n}
},i=r(`metal-ring`),a=o?r(`metal-halo`):null;
return e.dataset.metal=`on`,{
el:e,halo:a,ring:i,w:0,h:0,r:0,on:!1}
}}
}),l=e=>{
e.w=e.el.offsetWidth,e.h=e.el.offsetHeight,e.r=parseFloat(getComputedStyle(e.el).borderTopLeftRadius)||0;
for(let t of[e.ring,e.halo])t&&(t.width=Math.ceil((e.w+36)*s),t.height=Math.ceil((e.h+36)*s));
u(e)}
};
function u(e){
let t=e.ring.getContext(`2d`);
if(!t||!e.w||!i.width)return;
let[n,r,a,o,c]=[E*s,E*s,e.w*s,e.h*s,e.r*s];
t.globalCompositeOperation=`copy`;
let l=Math.max(a/i.width,o/i.height),u=a/l,d=o/l;
if(t.drawImage(i,(i.width-u)/2,(i.height-d)/2,u,d,n,r,a,o),t.globalCompositeOperation=`destination-in`,k(t,n,r,a,o,c),t.fill(),t.globalCompositeOperation=`source-over`,!e.halo)return;
let f=e.halo.getContext(`2d`);
f&&(f.globalCompositeOperation=`copy`,f.filter=`blur(${
T*s}
}px)`,f.drawImage(e.ring,0,0),f.filter=`none`,f.globalCompositeOperation=`destination-out`,k(f,n+1,r+1,a-2,o-2,c),f.fill(),f.globalCompositeOperation=`source-over`)}
}let _=new ResizeObserver(e=>e.forEach(e=>{
let t=c.find(t=>t.el===e.target);
t&&l(t)}
}));
c.forEach(e=>_.observe(e.el));
let v=new IntersectionObserver(e=>{
e.forEach(e=>{
let t=c.find(t=>t.el===e.target);
t&&(t.on=e.isIntersecting)}
});
let n=c.some(e=>e.on);
r.setSpeed(n&&!t?1:0),n&&c.forEach(e=>e.on&&u(e))}
});
if(c.forEach(e=>v.observe(e.el)),t)return;
let y=0,b=e=>{
if(requestAnimationFrame(b),!(e-y<1e3/D)){
y=e;
for(let e of c)e.on&&u(e)}
}}
};
requestAnimationFrame(b)}
}C(),P(),R(),N(),M(),A(),j(),n(B),n(V);
function j(){
document.querySelectorAll(`[data-music]`).forEach(e=>{
let t=Number(e.dataset.musicBpm),n=Number(e.dataset.musicLead??0)*60/t,r=i(e.dataset.music,t),a=e.querySelector(`[data-bleed]`)??e,o=e.querySelector(`video`),s=!1;
new IntersectionObserver(([e])=>s=e.isIntersecting,{
threshold:.35}
}).observe(a),new IntersectionObserver(([e])=>e.isIntersecting&&r.preload(),{
rootMargin:`150% 0px`}
}).observe(e),setInterval(()=>{
let t=o&&!o.paused&&!o.seeking&&o.readyState>=3?o.currentTime+n:void 0;
r.set(s&&!document.hidden,t),e.toggleAttribute(`data-music-playing`,r.playing)}
},300)}
})}
}function M(){
document.querySelectorAll(`[data-hover-tick]`).forEach(e=>e.addEventListener(`pointerenter`,e=>e.pointerType===`mouse`&&o()))}
}function N(){
document.querySelectorAll(`video[poster]`).forEach(e=>{
e.style.background=`center / cover no-repeat url("${
e.getAttribute(`poster`)}
}")`}
})}
}function P(){
let t=document.querySelector(`[data-site-header]`),n=document.querySelector(`[data-menu-toggle]`),r=document.querySelector(`[data-site-menu]`);
if(!t||!n||!r)return;
let i=n.querySelector(`[data-menu-label]`),a=r.querySelectorAll(`[data-menu-item]`),o=r.querySelector(`[data-menu-panel]`),s=!1,c=()=>{
if(!o)return 0;
let r=n.getBoundingClientRect().top-Number(e.getProperty(t,`y`));
return Math.max(0,parseFloat(getComputedStyle(o).top)+28-r)}
},l=()=>o?`${
n.getBoundingClientRect().left+n.offsetWidth/2-o.offsetLeft}
}px 0px`:`50% 0%`,u=e=>o&&(o.style.willChange=e?`transform, opacity`:``),d=d=>{
d!==s&&(s=d,n.setAttribute(`aria-expanded`,String(d)),i.textContent=d?`Close`:`Menu`,t.toggleAttribute(`data-menu`,d),queueMicrotask(()=>document.dispatchEvent(new CustomEvent(`site-menu`,{
detail:{
open:d}
}}
}))),d?(r.hidden=!1,r.style.visibility=``,x?.stop(),S?e.set([r,o,a],{
autoAlpha:1,y:0,scale:1}
}):(u(!0),e.fromTo(r,{
autoAlpha:0}
},{
autoAlpha:1,duration:.4,ease:`power2.out`,overwrite:`auto`}
}),e.fromTo(o,{
autoAlpha:0,scale:.94,y:-10,transformOrigin:l()}
},{
autoAlpha:1,scale:1,y:0,duration:.65,ease:`power4.out`,overwrite:`auto`,onComplete:()=>void u(!1)}
}),e.fromTo(a,{
y:-10,autoAlpha:0}
},{
y:0,autoAlpha:1,duration:.55,ease:`power3.out`,stagger:.04,delay:.1,overwrite:`auto`}
})),e.to(t,{
y:c(),duration:S?0:.65,ease:`power4.out`,overwrite:`auto`}
}),r.querySelector(`a`)?.focus({
preventScroll:!0}
})):(x?.start(),S||(e.to(a,{
y:-6,autoAlpha:0,duration:.18,ease:`power2.in`,stagger:{
each:.02,from:`end`}
},overwrite:`auto`}
}),u(!0),e.to(o,{
autoAlpha:0,scale:.96,y:-8,transformOrigin:l(),duration:.32,ease:`power3.in`,delay:.06,overwrite:`auto`}
})),e.to(t,{
y:0,duration:S?0:.42,ease:`power3.inOut`,overwrite:`auto`}
}),e.to(r,{
autoAlpha:0,duration:S?0:.34,ease:`power2.in`,delay:S?0:.06,overwrite:`auto`,onComplete:()=>void(s||(r.hidden=!0,u(!1)))}
})))}
};
n.addEventListener(`click`,()=>d(!s)),document.querySelector(`[data-home]`)?.addEventListener(`click`,e=>{
location.pathname===`/`&&(e.preventDefault(),s&&d(!1),x?x.scrollTo(0,{
duration:1.2}
}):scrollTo({
top:0,behavior:`smooth`}
}))}
});
let f=()=>{
!s&&r.hidden&&(r.style.visibility=`hidden`,r.hidden=!1,o?.getBoundingClientRect(),requestAnimationFrame(()=>requestAnimationFrame(()=>s||(r.hidden=!0,r.style.visibility=``))))}
};
setTimeout(()=>`requestIdleCallback`in window?requestIdleCallback(f):f(),2e3),addEventListener(`keydown`,e=>{
e.key===`Escape`&&s&&(d(!1),n.focus())}
}),r.addEventListener(`click`,e=>{
if(e.target===r)return void d(!1);
let t=e.target.closest(`a`);
if(!t)return;
let n=t.getAttribute(`href`)??``;
if(d(!1),n.startsWith(`#`)){
e.preventDefault();
let t=document.getElementById(n.slice(1));
t&&(x?x.scrollTo(t,{
offset:-72}
}):t.scrollIntoView())}
}}
})}
}function F(){
return document.documentElement.classList.contains(`buddy-on`)&&!!document.querySelector(`[data-hero] [data-hero-media][data-buddy-image]`)}
}function I(){
return F()}
}function L(){
window.__heroBuddy=!0,window.dispatchEvent(new Event(`hero-buddy`))}
}function R(){
let n=document.documentElement,i=document.querySelector(`[data-intro]`),o=document.querySelector(`[data-intro-term]`);
if(!i||!o||!n.classList.contains(`intro-on`)){
i?.remove(),o?.remove(),t(),F()&&L();
return}
}x?.stop();
let d=e=>e.cancelable&&e.preventDefault();
addEventListener(`touchmove`,d,{
passive:!1}
}),addEventListener(`wheel`,d,{
passive:!1}
});
let f=!1,p=()=>{
f||(f=!0,removeEventListener(`touchmove`,d),removeEventListener(`wheel`,d),scrollY>2&&scrollTo(0,0),x?.start())}
},m=document.querySelector(`[data-hero] [data-hero-media]`),h=o.querySelector(`[data-intro-text]`),g=o.querySelector(`[data-typed]`),y=o.querySelector(`[data-hint]`),b=o.querySelector(`[data-run]`),S=[...o.querySelectorAll(`[data-line]`)],C=g.dataset.cmd??``,w=0,T=`typing`,E=null,D=`intro-ran`;
try{
localStorage.getItem(D)}
}catch{
}
}if(m){
let e=v(m.clientWidth);
Object.assign(o.style,{
inset:`${
e.top}
}px ${
e.x}
}px ${
e.bottom}
}px ${
e.x}
}px`}
});
let t=_(m.clientWidth),n=innerWidth>=640&&t<640?Math.max(t/640,11/14):1;
h.style.zoom=String(n);
let r=o.getBoundingClientRect().height;
for(let e=0;
e<4&&n>.6;
e++){
let e=h.getBoundingClientRect().height;
if(e<=r)break;
n*=Math.max(.9,r/e),h.style.zoom=String(n)}
}}
}m&&e.fromTo(m,{
autoAlpha:0,scale:.94,filter:`blur(16px)`}
},{
autoAlpha:1,scale:1,filter:`blur(0px)`,duration:1.4,ease:`expo.out`}
}),e.fromTo(h,{
autoAlpha:0,y:8}
},{
autoAlpha:1,y:0,duration:.9,ease:`expo.out`,delay:.5}
});
let O=()=>{
T===`typing`&&(g.textContent=C.slice(0,++w),l(),w<C.length?e.delayedCall(.045+Math.random()*.07,O):k())}
};
e.delayedCall(1,O);
function k(t=!1){
g.textContent=C,T=`ready`,!t&&(e.fromTo(y,{
autoAlpha:0,y:12,filter:`blur(6px)`}
},{
autoAlpha:1,y:0,filter:`blur(0px)`,duration:1.1,ease:`expo.out`,delay:.15}
}),E=e.to(b,{
scale:1.04,duration:1.3,ease:`sine.inOut`,repeat:-1,yoyo:!0,delay:1.2}
}))}
}function A(){
T!==`done`&&(T=`done`,window.removeEventListener(`keydown`,M),E?.kill(),window.__introCarried=!0,m&&e.set(m,{
autoAlpha:1}
}),e.timeline({
onComplete:()=>{
if(o.remove(),i.remove(),n.classList.remove(`intro-on`),!I())return void p();
addEventListener(`buddy-seated`,p,{
once:!0}
}),e.delayedCall(14,p)}
}}
}).to([h,y],{
autoAlpha:0,y:-6,filter:`blur(6px)`,duration:.28,ease:`power2.in`,stagger:.04}
},0).to(i,{
autoAlpha:0,duration:.9,ease:`power2.in`}
},.2).call(()=>{
if(!I())return void t();
addEventListener(`buddy-presents`,()=>t(),{
once:!0}
}),e.delayedCall(12,t)}
},[],F()?1:1.5),m?.liquidMetalReady?.then(async t=>{
let n=Number(m.dataset.heroScale??.47);
F()?(t.tweenLook({
repetition:1.8,softness:.42,distortion:.07,scale:n}
},1.4),e.delayedCall(1.14,L),s(1.4),await t.morphTo(0,1.4,`sine.inOut`)):(t.tweenLook({
repetition:2.2,softness:.14,distortion:.09,scale:n}
},2.4),await t.morphTo(0,2.4,`sine.inOut`),t.startLoop())}
}).catch(()=>F()&&L()))}
}function j(){
if(T===`typing`&&k(!0),T!==`ready`)return;
T=`running`,document.dispatchEvent(new Event(`terminal-run`));
try{
localStorage.setItem(D,`1`)}
}catch{
}
}E?.kill(),e.killTweensOf(y),e.to(y,{
autoAlpha:0,y:8,filter:`blur(4px)`,duration:.25,ease:`power2.in`}
}),r();
let t=e.timeline({
onComplete:()=>e.delayedCall(F()?.35:.6,A)}
});
S.forEach((e,n)=>{
let r=n<4?n*.12:.6+(n-4)*.22,i=e.textContent?.trim()??``;
t.set(e,{
visibility:`visible`}
},r).call(()=>i.startsWith(`✔`)?c(n):/\bbuddy\b/.test(i)&&i.startsWith(`+`)?a():u(n),[],r)}
})}
}let M=e=>{
if(e.key===`Escape`)return A();
e.key===`Enter`&&j()}
};
window.addEventListener(`keydown`,M),b.addEventListener(`click`,j),i.querySelector(`[data-skip]`)?.addEventListener(`click`,A),o.addEventListener(`click`,e=>{
e.target.closest(`button`)||j()}
})}
}var z=`/brand/star-liquid.png?v=2`;
function B(){
let t=document.querySelector(`[data-site-header]`);
if(S)return;
t&&e.fromTo(t,{
y:-12,autoAlpha:0}
},{
y:0,autoAlpha:1,duration:1,ease:`expo.out`,delay:.2}
});
let n=document.querySelector(`[data-hero]`);
if(!n)return;
let r=n.querySelector(`[data-hero-media]`),i=n.querySelector(`[data-hero-frame]`),a=n.querySelectorAll(`[data-hero-item]`),o=[...n.querySelectorAll(`[data-count]`)],s=e.timeline({
paused:!0}
}),c=()=>r&&e.fromTo(r,{
autoAlpha:0,scale:.82,filter:`blur(24px)`}
},{
autoAlpha:1,scale:1,y:0,filter:`blur(0px)`,duration:1.9,ease:`expo.out`,overwrite:`auto`}
});
!window.__introCarried&&!F()&&c(),i&&s.fromTo(i,{
"--b":0}
},{
"--b":1,duration:1.4,ease:`power2.out`}
},.3),s.add(b(n),.35);
let l=n.querySelector(`[data-hero-portrait]`);
l&&s.fromTo(l,{
autoAlpha:0,scale:.8}
},{
autoAlpha:1,scale:1,duration:1.1,ease:`expo.out`}
},.3);
let u=I(),d=e.timeline({
paused:u}
});
d.fromTo(a,{
y:14,autoAlpha:0}
},{
y:0,autoAlpha:1,duration:.9,ease:`power4.out`,stagger:.05}
},0),u?(e.set(a,{
y:14,autoAlpha:0}
}),addEventListener(`buddy-seated`,()=>d.play(),{
once:!0}
}),e.delayedCall(10,()=>d.play())):s.add(d,.6),o.forEach((e,t)=>{
let n=Number(e.dataset.count),r={
v:0}
};
d.fromTo(r,{
v:0}
},{
v:n,duration:1.4,ease:`power3.out`,onUpdate:()=>e.textContent=(e.dataset.prefix??``)+String(Math.round(r.v)).padStart(e.dataset.prefix?1:2,`0`)+(e.dataset.suffix??``)}
},.2+t*.05)}
}),s.play(),y.create({
trigger:n,start:`top top`,end:`bottom top`,onLeave:()=>{
s.pause(0),r&&!F()&&e.set(r,{
autoAlpha:0}
})}
},onEnterBack:()=>{
F()||c(),s.restart()}
}}
});
let f=r;
if(i){
e.set(i,{
transformOrigin:`50% 72%`}
});
let t=null,r={
v:0}
};
y.create({
trigger:n,start:`top+=16 top`,onEnter:()=>{
F()||(f?.liquidMetal?.formInto(z,.28,`power2.inOut`),t?.kill(),t=e.timeline().to(i,{
scale:.32,rotation:40,duration:.28,ease:`power3.inOut`}
}).to(i,{
scale:.38,rotation:60,duration:.08,ease:`power2.out`}
}).to(r,{
v:1.8,duration:.38,ease:`power1.inOut`,onUpdate:()=>f?.liquidMetal?.setMelt(r.v)}
}).to(i,{
scale:.26,rotation:110,duration:.38,ease:`power2.in`}
},`<`).set(i,{
scale:0}
}))}
},onLeaveBack:()=>{
F()||(t?.kill(),e.to(i,{
scale:1,rotation:0,duration:.6,ease:`expo.out`,overwrite:!0}
}),e.to(r,{
v:0,duration:.5,ease:`power2.out`,onUpdate:()=>f?.liquidMetal?.setMelt(r.v)}
}),f?.liquidMetal?.startLoop(0))}
}}
})}
}let p=document.querySelector(`[data-icon-metal]`);
if(p){
e.set(p,{
scale:0,transformOrigin:`50% 100%`}
});
let t=()=>e.to(p,{
scale:1,duration:.6,ease:`expo.out`,overwrite:!0}
}),n=p,r=()=>e.to(p,{
scale:0,duration:.45,ease:`power3.inOut`,overwrite:!0,onComplete:()=>w(n.parentElement,n.offsetLeft+n.offsetWidth/2,n.offsetTop+n.offsetHeight)}
});
y.create({
trigger:p,start:`top 85%`,end:`top 32%`,onEnter:t,onLeave:r,onEnterBack:t,onLeaveBack:r}
})}
}if(r&&window.matchMedia(`(pointer: fine)`).matches){
let t=e.quickTo(r,`x`,{
duration:1.2,ease:`power3.out`}
}),i=e.quickTo(r,`y`,{
duration:1.2,ease:`power3.out`}
});
n.addEventListener(`pointermove`,e=>{
t((e.clientX/innerWidth-.5)*28),i((e.clientY/innerHeight-.5)*20)}
}),n.addEventListener(`pointerleave`,()=>{
t(0),i(0)}
})}
}}
}function V(){
if(document.querySelectorAll(`[data-bleed]`).forEach(t=>{
S||e.fromTo(t,{
clipPath:`inset(4% 5% round 20px)`}
},{
clipPath:`inset(0% 0% round 0px)`,ease:`none`,scrollTrigger:{
trigger:t,start:`top bottom`,end:`top 20%`,scrub:1}
}}
})}
}),S)return;
let t=[...document.querySelectorAll(`[data-bleed-video]`)],n=new IntersectionObserver(e=>e.forEach(({
target:e,isIntersecting:t}
})=>t?e.play().catch(()=>{
}
}):e.pause()),{
threshold:.2}
});
t.forEach(e=>n.observe(e));
let r=e=>e.preload=`auto`,i=new IntersectionObserver((e,t)=>e.forEach(({
target:e,isIntersecting:n}
})=>n&&(r(e),t.unobserve(e))),{
rootMargin:`200% 0px`}
});
t.forEach(e=>i.observe(e));
let a=t.filter(e=>e.hasAttribute(`data-warm`));
if(a.length&&!navigator.connection?.saveData){
let e=window.requestIdleCallback??(e=>setTimeout(e,1500)),t=()=>e(()=>a.forEach(r),{
timeout:3e3}
});
document.readyState===`complete`?t():addEventListener(`load`,t,{
once:!0}
})}
}}
}document.querySelector(`[data-replay]`)?.addEventListener(`click`,()=>{
window.location.href=`/`}
});
