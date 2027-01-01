{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const tags=t=>`<ul class="tags">${t.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const href=k=>P[k].soon?'':`href="#case-${k}"`;
const cover=k=>{const p=P[k];return `<a class="cov rv ${p.g}" ${href(k)} ${p.soon?'':`aria-label="Open ${p.t}"`}><div class="bg" ${p.raw?`style="background:url(img/${p.img}.jpg) center/cover"`:''}></div>${p.html||(p.raw?'':`<img class="sh" src="img/${p.img}.jpg" alt="${p.alt}">`)}<span class="bd">${p.bd}<small>${p.bs}</small></span><span class="pl">${p.pl}</span></a>`};
const ai=p=>p.ai?` <span class="ai">${p.ai}</span>`:'';
const go=(k,t='Open')=>P[k].soon?'<span class="soon">Coming soon</span>':`<a class="go" href="#case-${k}" aria-label="Open ${P[k].t}"><span>${t} <i class="up" aria-hidden="true">↗</i></span></a>`;
const tile=(k,n)=>{const p=P[k];return `<article${p.soon?' class="sn"':''}>${film(k)}<span class="n">(${String(n).padStart(2,"0")})</span><h3><span class="tt">${p.t}</span>${ai(p)}</h3><p>${p.d}</p>${tags(p.tags)}${go(k)}</article>`};

// home
// featured work: short looping films, drawn live
const CUR='<svg class="cu" viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.200L8.500 21z" fill="#14110a" stroke="#fff" stroke-width="1.600" stroke-linejoin="round"/></svg><i class="rp"></i>';
// every film plays the product's real screens
const pics=(p,a)=>a.map(n=>`<img src="img/f-${p}${n}.jpg" alt="" loading="lazy">`).join('');
const FILM={course:`<div class="fg"><div class="rw"><div class="rc">${pics('k',[1,2,3,4,5,6,7,8])}</div>${CUR}</div></div>`,
engine:`<div class="fg"><div class="rw"><div class="rc">${pics('e',[5,1])}<i class="ms" style="left:13%;top:27.5%;width:52%;height:6%"></i>${pics('e',[2,2,3])}<i class="ms" style="left:3%;top:90.5%;width:18.9%;height:4.6%"></i>${pics('e',[4,4])}</div>${CUR}</div></div>`,
vtu:`<div class="fg"><div class="sc">${[['a',['cat']],['c',['prep','mic']],['b',['cat','list','ai','sub']]].map(([k,v])=>`<div class="ph p${k}">${v.map(x=>`<img src="img/v-${x}.webp" alt="" loading="lazy">`).join('')}</div>`).join('')}</div><i class="rp"></i><i class="cu tp"></i></div>`,
agent:`<div class="fg"><div class="sc"><div class="rw"><img src="img/f-a1b.jpg" alt="" loading="lazy"><img src="img/f-a2.jpg" alt="" loading="lazy"></div><div class="pr2">${['listen','ask','last'].map(x=>`<img src="img/ma-${x}.webp" alt="" loading="lazy">`).join('')}</div></div><img class="pr1" src="img/f-a3.webp" alt="" loading="lazy">${CUR}</div>`};
const cap='<span class="cap"></span>',tf=(p,n)=>`<span class="fg"><span class="rw"><span class="rc">${pics(p,Array.from({length:n},(_,i)=>i+1))}</span>${CUR}</span></span>${cap}`;
Object.assign(FILM,{leave:tf('n',1).replace('</span>'+CUR,pics('n',[3])+pics('t',[1,2,3])+'</span>'+CUR),walk:tf('w',5),rec:tf('r',7)});
const toolFilm=t=>`<button class="film f-tool f-${t[4]}" data-k="${t[4]}" aria-label="Try ${t[0]}, a small working version"><span class="st0" aria-hidden="true">${FILM[t[4]]}<span class="pl">Try it</span></span></button>`;
const CHIP={course:['Almost 40%','faster to make a course'],vtu:['100,000+','students reached'],agent:['No bot','joins your call'],engine:['Checked first','before anyone sees it']};
const film=k=>{const p=P[k];return `<a class="cov film ${p.g} f-${k}" data-k="${k}" ${href(k)} ${p.soon?'':`aria-label="Open ${p.t}"`}><div class="bg"></div><div class="st0" aria-hidden="true">${FILM[k]}<span class="bd">${CHIP[k][0]}<small>${CHIP[k][1]}</small></span><span class="pl">${p.pl}</span></div></a>`};
const FD=9,c01=x=>x<0?0:x>1?1:x,E=(t,a,b)=>{const x=c01((t-a)/(b-a));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},O=(t,a,b)=>1-Math.pow(1-c01((t-a)/(b-a)),3),mix=(a,b,k)=>a+(b-a)*k;
const path=(t,K)=>{let r=K[0].slice(1);for(let i=1;i<K.length;i++){const a=K[i-1],b=K[i];if(t>=b[0])r=b.slice(1);else if(t>a[0]){const e=E(t,a[0],b[0]);return a.slice(1).map((v,j)=>mix(v,b[j+1],e))}else break}return r};
const css=(e,o,t)=>{e.style.opacity=o;if(t!==undefined)e.style.transform=t},press=(t,T)=>T.reduce((v,c)=>Math.max(v,1-Math.min(1,Math.abs(t-c)/.14)),0);
function ripple(e,t,T,xy){let on=0;T.forEach((c,i)=>{const u=(t-c)/.55;if(u>0&&u<1){on=1;const p=xy[i];e.style.left=p[0]+'%';e.style.top=p[1]+'%';css(e,(1-u)*.9,`translate(-50%,-50%) scale(${.3+u*1.3})`)}});if(!on)e.style.opacity=0}
// move a small camera over a screenshot: zoom and the point to look at; gives back where a spot on the picture lands
const look=(e,[z,x,y])=>{const h=.5/z,tx=.5-Math.min(1-h,Math.max(h,x))*z,ty=.5-Math.min(1-h,Math.max(h,y))*z;e.style.transform=`translate(${tx*100}%,${ty*100}%) scale(${z})`;return (a,b)=>[a*z+tx,b*z+ty]};
const point=(g,t,[x,y],o,T)=>{g.cu.style.left=g.rp.style.left=x*100+'%';g.cu.style.top=g.rp.style.top=y*100+'%';css(g.cu,o,`scale(${1-press(t,T)*.18})`);const u=T.map(c=>(t-c)/.55).find(u=>u>0&&u<1);css(g.rp,u?(1-u)*.9:0,`translate(-50%,-50%) scale(${.3+(u||0)*1.3})`)};
const REST={course:0,vtu:2.75,agent:2.35,engine:0,leave:0,walk:0,rec:0};
// a wide screenshot in a squarer window: WR is how many windows wide the picture is
const WR=1.6/1.04,pan=(e,[z,x,y])=>{const f=(v,s)=>{const h=.5/s;return .5-Math.min(1-h,Math.max(h,v))*s},tx=f(x,z*WR),ty=f(y,z);e.style.transform=`translate(${tx/WR*100}%,${ty*100}%) scale(${z})`;return (a,b)=>[a*z*WR+tx,b*z+ty]};
// a tool film: when each picture shows, where the camera looks, where the pointer goes, what it says, when it presses
const tale=(S,C,M,X,T)=>(q,t)=>{const g=q.g||(q.g={c:q('.rc'),i:q.all('.rc img'),cu:q('.cu'),rp:q('.rp'),p:q('.cap')}),end=1-E(t,8.4,8.9);
g.i.forEach((m,i)=>m.style.opacity=i?c01((t-S[i])/.16)*end:1);const at=pan(g.c,path(t,C)),a=M.find(m=>t<m.b)||M[M.length-1];point(g,t,at(...path(t,a.k)),E(t,a.a,a.a+.3)*(1-E(t,a.b-.35,a.b)),T);const x=[...X].reverse().find(x=>t>=x[0]),w=x&&t<8.5?x[1]:'';if(g.p.textContent!==w)g.p.textContent=w};
const DRAW={
leave:tale([0,1.35,3.3,5,6.7],[[.7,1,.6,.5],[1.1,1,.67,.5],[1.3,1,.67,.5],[1.75,1.2,.6,.42],[3.1,1.2,.6,.42],[3.35,1.4,.48,.42],[8.4,1.4,.48,.42],[8.9,1,.6,.5]],
[{a:.3,b:1.6,k:[[.4,.8,.6],[1.05,.94,.814]]},{a:1.8,b:3.35,k:[[1.85,.6,.8],[2.55,.428,.643]]},{a:3.6,b:5.2,k:[[3.7,.6,.8],[4.4,.375,.552]]}],[[.1,'Ask in plain words'],[1.5,'Nothing is sent until you confirm'],[3.4,'Manager gets it on Telegram'],[5.1,'Approved, right in the chat'],[6.8,'You’re told there too']],[1.25,2.95,4.8]),
walk:tale([0,.95,2.75,3.9,6.05],[[.6,1,.33,.5],[1,1,.33,.5],[1.9,1.5,.24,.72],[3.2,1.5,.24,.72],[4,1.5,.78,.42],[8.4,1.5,.78,.42],[8.9,1,.33,.5]],
[{a:.15,b:1.5,k:[[.2,.55,.8],[.75,.347,.352]]},{a:1.6,b:3.3,k:[[1.7,.35,.95],[2.4,.229,.7485]]},{a:4.4,b:6.6,k:[[4.5,.8,.8],[5.6,.888,.56]]}],[[.15,'Watch the recording'],[1.7,'React at this second'],[3.8,'Or say what you mean'],[6.1,'Saved at 0:12']],[.88,2.68,5.95]),
rec:tale([0,1,2.15,3.9,5.15,6.15,6.9],[[.3,1,.68,.5],[.8,1.5,.82,.2],[2.4,1.5,.82,.2],[3.1,1,.68,.5],[3.8,1,.68,.5],[4.6,1.5,.82,.2],[6.4,1.5,.82,.2],[7.1,1.1,.5,.42],[8.4,1.1,.5,.42],[8.9,1,.68,.5]],
[{a:.15,b:2.6,k:[[.2,.7,.5],[.85,.868,.02],[1.2,.868,.02],[1.85,.8,.13]]},{a:4.2,b:6.5,k:[[4.3,.75,.5],[4.95,.845,.021],[5.3,.845,.021],[5.9,.8,.13]]}],[[.15,'Start from the menu bar'],[2.3,'It records quietly'],[4.2,'Stop when you’re done'],[6.9,'One file to share']],[.95,2.05,5.05,6.05]),
// ask for a question paper, watch AI write it, keep it to their own material, make it tougher, save it
course(q,t){const g=q.g||(q.g={c:q('.rc'),i:q.all('.rc img'),cu:q('.cu'),rp:q('.rp')}),end=1-E(t,8.5,8.9),f=(x,d=.14)=>c01((t-x)/d)*end;
[1,f(.9),f(1.8,.35),f(2.6,.01),f(4.2),f(5.6),f(6.45),f(7.75,.3)].forEach((o,i)=>g.i[i].style.opacity=i&&i<7&&t>8.1?0:o);[[3,2.6,3.6],[6,6.45,7]].forEach(([i,a,b])=>g.i[i].style.clipPath=t<a||t>b?'none':`inset(0 0 ${100-100*E(t,a,b)}% 0)`);
const at=look(g.c,path(t,[[.1,1,.5,.5],[.8,1.5,.6,.36],[1.7,1.5,.6,.36],[2.3,1,.5,.5],[3.3,1,.5,.5],[4,1.7,.68,.2],[4.9,1.7,.68,.2],[5.5,1.5,.28,.68],[6.5,1.5,.28,.55],[7,1.15,.4,.4],[7.4,1,.5,.5],[8.4,1,.5,.5]])),
k=t<2.2?path(t,[[.1,.8,1.02],[.75,.653,.272],[1,.653,.272],[1.6,.6,.508]]):t<5?path(t,[[3.4,.75,1.02],[4.05,.529,.05]]):t<6.9?path(t,[[5,.5,1.02],[5.45,.128,.814],[5.7,.128,.814],[6.25,.2,.577]]):path(t,[[6.9,1.02,.5],[7.55,.949,.05]]);
point(g,t,at(...k),t<2.2?E(t,.1,.35)*(1-E(t,1.8,2.1)):t<5?E(t,3.4,3.7)*(1-E(t,4.6,4.9)):t<6.9?E(t,5,5.2)*(1-E(t,6.5,6.8)):E(t,6.95,7.2)*(1-E(t,7.9,8.2)),[.85,1.75,4.15,5.55,6.4,7.7])},
engine(q,t){const g=q.g||(q.g={c:q('.rc'),i:q.all('.rc img'),m:q.all('.ms'),cu:q('.cu'),rp:q('.rp')}),n=1-E(t,8.4,8.9);
// ask in plain words (typed), get the screen, ask for a change (typed), see it added and checked
const cam=path(t,[[1,1,.5,.5],[1.6,1.55,.4,.32],[2.6,1.55,.4,.32],[3,1.25,.6,.4],[3.5,1,.5,.5],[4,1,.5,.5],[4.5,1.7,.29,.85],[5.7,1.7,.29,.85],[6.3,1.6,.8,.75],[7,1.6,.8,.75],[7.5,1.7,.28,.5],[8.4,1.7,.28,.5],[8.9,1,.5,.5]]),
s=[1,E(t,.4,.9)*n,1,t>2.5&&t<8.4?1:0,E(t,3.3,3.6)*n,1,t>5.4&&t<5.75?1:0];s[2]=t>1.6&&t<3.6?1:0;s[5]=t>4.5&&t<5.75?1:0;
const u=t<4;g.m[0].style.opacity=t>1.6&&t<3.6?1:0;g.m[1].style.opacity=t>4.6&&t<5.75?1:0;g.i[2].style.clipPath=`inset(27.5% ${100-mix(13,50.5,c01((t-1.6)/.9))}% 66.5% 13%)`;g.i[5].style.clipPath=`inset(90.5% ${100-mix(3,21.9,c01((t-4.6)/.8))}% 4.9% 3%)`;
if(t>=5.75){s[4]=0;s[1]=0;s[3]=0}
g.i.forEach((m,i)=>m.style.opacity=s[i]);const at=look(g.c,cam),pt=u?path(t,[[2.3,.9,1.05],[3,.81,.405],[3.4,.81,.405],[4,.6,1.05]]):path(t,[[4.6,.5,1.05],[5.4,.238,.93],[5.9,.238,.93],[6.5,.6,1.05]]);
point(g,t,at(...pt),u?E(t,2.3,2.6)*(1-E(t,3.5,3.8)):E(t,4.7,5)*(1-E(t,5.9,6.2)),[3.15,5.6])},
// explore jobs, open one that fits, let AI pick from the profile, apply, then practise the interview out loud
vtu(q,t){const g=q.g||(q.g={s:q('.sc'),a:q('.pa'),b:q.all('.pb img'),c:q('.pc'),p:q.all('.pc img'),cu:q('.cu'),rp:q('.rp')}),end=1-E(t,8.3,8.8),n=O(t,1.3,2.3)*end,f=(x,d=.16)=>c01((t-x)/d);
css(g.a,n,`translateX(${(1-n)*122}%)`);css(g.c,n,`translateX(${(1-n)*-122}%)`);[1,f(.95)*(1-f(2.4)),f(2.1)*(1-f(4.75)),f(4.4)].forEach((o,i)=>g.b[i].style.opacity=i?o*end:1);
g.p[0].style.transform=`translateY(${-24.3*E(t,5.6,6.3)*end}%)`;g.p[1].style.opacity=f(6.85)*end;
const at=look(g.s,path(t,[[2.95,1,.5,.5],[3.6,1.75,.42,.55],[4.8,1.75,.42,.55],[5.5,1.9,.83,.62],[6.8,1.9,.83,.62],[7.3,1.9,.83,.44],[8.1,1.9,.83,.44],[8.7,1,.5,.5]])),k=t<2.6?path(t,[[.1,.62,1.02],[.65,.555,.205],[1.1,.555,.205],[1.65,.46,.343]]):t<5?path(t,[[3.3,.55,1.02],[4,.5,.749]]):path(t,[[5.7,.95,1.02],[6.45,.757,.737],[6.9,.757,.737],[7.5,.83,.612]]);
point(g,t,at(...k),t<2.6?E(t,.1,.4)*(1-E(t,2.2,2.5)):t<5?E(t,3.3,3.6)*(1-E(t,4.3,4.5)):E(t,5.7,6)*(1-E(t,7.95,8.2)),[.85,1.95,4.25,6.7,7.65])},
agent(q,t){const g=q.g||(q.g={s:q('.sc'),w:q('.rw'),i:q.all('.rw img'),r:q('.pr1'),p:q('.pr2'),k:q.all('.pr2 img'),cu:q('.cu'),rp:q('.rp')}),end=E(t,8.4,8.9),a=1-E(t,1.1,1.5)+end,b=E(t,1.2,1.8)*(1-end),c=E(t,6,6.4);
css(g.r,a,`translateY(${(1-a)*-14}%) scale(${1-(1-a)*.06})`);css(g.w,b,`translate(${c*3}%,${(1-b)*7}%)`);css(g.p,b*(1-c),`translateY(${(1-b)*14+c*10}%)`);g.i[1].style.opacity=c;[1,c01((t-2.1)/.2),c01((t-4.3)/.15)].forEach((o,i)=>g.k[i].style.opacity=o);
const at=look(g.s,path(t,[[2.4,1,.5,.5],[3.1,1.5,.76,.62],[5.9,1.5,.76,.62],[6.5,1,.5,.5],[6.7,1,.5,.5],[7.4,1.5,.665,.5],[8.4,1.5,.665,.5],[8.9,1,.5,.5]])),late=t>2.4,pt=late?at(...path(t,[[3.4,.72,1.02],[4.1,.7,.82],[4.9,.7,.82],[5.7,.868,.425],[6.1,.868,.425]])):path(t,[[.15,.7,1.02],[.8,.37,.565],[1.3,.37,.565]]);
point(g,t,pt,late?E(t,3.5,3.8)*(1-E(t,6.1,6.3)):E(t,.15,.4)*(1-E(t,1.3,1.6)),[1.05,4.25,5.85])}};
$('#feat').innerHTML=['course','agent','engine','vtu'].map((k,i)=>{const p=P[k];return `<article class="row${p.soon?' sn':''}"><div class="a"><h3><span class="tt">${p.t}</span>${ai(p)}</h3><p>${p.d}</p>${go(k)}</div><div>${film(k)}</div><div class="z"><span class="n">(0${i+1})</span>${tags(p.tags)}</div></article>`}).join('');
let addFilms;
{const host=$('#feat'),z=$('#pz'),touch=matchMedia('(hover:none)').matches,G=[];
const paint=f=>{DRAW[f.k](f.q,f.t);};
let last=0,raf=0,off=still;const run=now=>{raf=0;const dt=Math.min(60,now-last)/1000;last=now;let any=0;G.forEach(f=>{if(!f.on||off||document.hidden)return;any=1;const r=REST[f.k];f.t+=dt;if(f.t>=FD){f.t-=FD;f.lap=1}if(touch&&f.lap&&f.t>=r){f.t=r;f.on=false}paint(f)});if(any)raf=requestAnimationFrame(run)},wake=()=>{if(!raf&&!off){last=performance.now();raf=requestAnimationFrame(run)}};
const play=f=>{if(off||f.on)return;clearTimeout(f.w);f.el.classList.remove('off');f.on=true;f.lap=0;wake()},stop=f=>{if(!f.on)return;f.on=false;f.el.classList.add('off');f.w=setTimeout(()=>{f.t=REST[f.k];paint(f);f.el.classList.remove('off')},200)};
// a mouse plays the preview it is over, and so does keyboard focus; a phone has no hover, so there the one in the middle of the screen plays once
const o=touch&&new IntersectionObserver(es=>es.forEach(e=>{const f=G.find(f=>f.el===e.target);if(!f)return;f.mid=e.isIntersecting;f.mid?play(f):stop(f)}),{rootMargin:'-45% 0px -45% 0px'});
addFilms=h=>{G.splice(0,G.length,...G.filter(f=>f.el.isConnected));$$('.film',h).forEach(el=>{const q=s=>$(s,el);q.all=s=>$$(s,el);q.g=null;const f={el,q,k:el.dataset.k,t:REST[el.dataset.k],on:false,fg:$('.fg',el)};G.push(f);paint(f);if(touch)return o.observe(el);const e=el,w=el.closest('.row')||el;w.addEventListener('mouseenter',()=>play(f));w.addEventListener('mouseleave',()=>stop(f));e.addEventListener('focus',()=>e.matches(':focus-visible')&&play(f));e.addEventListener('blur',()=>e.matches(':hover')||stop(f))})};addFilms(host);
document.addEventListener('visibilitychange',wake);z.hidden=still||!touch;z.onclick=()=>{off=!off;z.setAttribute('aria-pressed',off);z.setAttribute('aria-label',off?'Play the project previews':'Pause the project previews');if(!off)G.forEach(f=>f.mid&&play(f));wake()};host.seek=v=>{off=true;G.forEach(f=>{f.t=v;paint(f)})};host.at=k=>G.find(f=>f.k===k).t}
const toolHTML=t=>`<div class="mini m-${t[4]}">${t[4]==='agent'?film('agent'):`${toolFilm(t)}<div class="play" data-m="${t[4]}" role="group" tabindex="-1" aria-label="${t[0]}, small working version" hidden></div>`}</div><h3>${t[0]}</h3><p>${t[1]}</p><div class="lk2"><a class="go" href="${t[2]}"><span>${t[3]} <i class="up" aria-hidden="true">↗</i></span></a>${t[4]==='agent'?'':'<button class="go bk" hidden><span>Back to the video</span></button>'}</div>`;
const car=$('.car');car.innerHTML=TOOLS.filter(t=>t[0]!==P.agent.t).map(t=>`<article>${toolHTML(t)}</article>`).join('');addFilms(car);
const slider=(el,[a,b],cb)=>{const w=()=>el.children.length>1?el.children[1].offsetLeft-el.children[0].offsetLeft:1,mv=d=>el.scrollBy({left:d*w(),behavior:still?'auto':'smooth'}),up=()=>{a.parentNode.style.visibility=el.scrollWidth-el.clientWidth<5?'hidden':'';a.disabled=el.scrollLeft<4;b.disabled=el.scrollLeft>el.scrollWidth-el.clientWidth-4;cb&&cb(Math.round(el.scrollLeft/w()))};a.onclick=()=>mv(-1);b.onclick=()=>mv(1);el.addEventListener('scroll',up,{passive:true});el.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();mv(1)}if(e.key==='ArrowLeft'){e.preventDefault();mv(-1)}});new ResizeObserver(up).observe(el)};
slider(car,$$('.ar button'));
const sk=['AI product design','User research','Design systems','Usability testing','Prototyping','In-vehicle screens','Journey mapping','Business software'].map(x=>x+'<i>+</i>').join('');$('.mq').innerHTML=`<div>${sk+sk}</div>`;
const who=h=>[['Siemens','siemens',126,21],['Google','google',100,33],['Verizon','verizon',111,25],['Tata Communications','tata',305,19],['VTU','vtu',43,46],['Meditology','meditology',178,40],['Bridge Health','bridge',32,32],['Tikitoro','tikitoro',113,36],['CORL Technologies','corl',126,42]].map(([n,k,w,t])=>{const im=k?`<img src="img/l-${k}.png" width="${w}" height="${t}" alt="${h||k==='vtu'||k==='bridge'?'':n}">`:'';return `<span class="lg"${h?' aria-hidden="true"':''}>${im}${k&&k!=='vtu'&&k!=='bridge'?'':n}</span>`}).join('');$('#who').innerHTML=who()+who(1);

// work
$('#v-work').innerHTML=`<section class="top"><p class="n">${ORDER.length+MORE.length} projects, 4 years</p><h1>Work</h1><div class="jump"><button data-j="g1">Case studies ↓</button><button data-j="g3">Things I built ↓</button><button data-j="g2">More work ↓</button></div></section>
<section id="g1"><div class="gh"><span class="n">(0${ORDER.length})</span><h2>Case studies</h2></div><div class="stag">${ORDER.map((k,i)=>tile(k,i+1)).join('')}</div></section>
<section id="g3"><div class="gh"><span class="n">(03)</span><h2>Things I built</h2><p style="color:var(--fg2);margin-top:12px">Built with Claude AI.</p></div><div class="stag">${TOOLS.filter(t=>t[0]!==P.agent.t).map(t=>`<article>${toolHTML(t)}</article>`).join('')}</div></section>
<section id="g2"><div class="gh"><span class="n">(${String(MORE.length).padStart(2,"0")})</span><h2>More work</h2></div><ul class="list">${MORE.map((m,i)=>`<li><span class="n">${String(i+1+ORDER.length).padStart(2,'0')}</span><b>${m[0]}</b><span>${m[1]}</span><span class="n">${m[2]}</span></li>`).join('')}</ul></section>`;

addFilms($('#v-work'));

// story
const pol=(x,y,r,b)=>`<div class="pol" style="--x:${x}%;--y:${y}%;--r:${r}deg;${b[0]==='<'?'':`background-image:url(img/${b}.jpg)`}">${b[0]==='<'?b:''}</div>`;
const num=(n,t)=>`<div class="num"><b>${n}</b><span>${t}</span></div>`;
const CH=[['2019','Electronics first','I studied electronics engineering at BNMIT. You learn early that one loose part breaks the whole thing. I still think in systems before screens.',num('2019','Electronics engineer, BNMIT'),'I also ran the quiz club and won state-level cultural fests. The competitive part never left.'],
['2022','Then I started listening','My first projects were research. I helped run a study for Google with more than 36 people. I learned that what people say and what they do are two different things.',num('36+','people in my first study, for Google')],
['2022 to 2023','A thousand people, fifteen tech parks','For Siemens Enlighted I sat through more than 30 interviews before redesigning anything. Satisfaction rose 35%. Someone even made YouTube tutorials for it.',pol(4,6,-4,'ch-sie1')+pol(34,42,4,'ch-sie2')],
['2024 to 2025','Will I even get this job?','For VTU I was the only designer, working under a UX lead, on a platform for over 100,000 students. That was my first real lesson in where AI helps, and where it just gets in the way.',pol(8,2,-4,'ch-vtu1')+pol(48,12,4,'ch-vtu2'),'','ph'],
['2025','The year AI got personal','Teachers were buried in Google Sheets. AI could help, but only if they stayed in charge. That project changed how I design with AI.',pol(4,6,-4,'course-studio')+pol(34,42,4,'course-settings'),'<a class="go" href="#case-course"><span>Read what I did <i class="up" aria-hidden="true">↗</i></span></a>'],
['2025 to 2026','Hard to photograph','Then an army convoy, and a factory\'s five tools. No pretty app store pictures. Just people who can\'t afford bad design.',pol(4,6,3,'army-cabin')+pol(34,42,-4,'factory-finance')],
['2026','Then I built one myself','I kept forgetting things after calls. I\'m a designer, not a developer, but with Claude Code I built Meeting Agent in under a week. People at my office use it now.',pol(4,6,-4,'ma-ch1')+pol(34,42,4,'ma-ch2'),'<a class="go" href="#case-agent"><span>See how I built it <i class="up" aria-hidden="true">↗</i></span></a>']];
// said about me: word for word from LinkedIn, trimmed with …
const TO='<br>Worked together at Twist Open';
const SAYS=[['Clients',[
['Amith is very talented … can easily capture the functional expectations and brings multiple UX and related UI prototypes to the table …','Krishna Sumanth Yarlagadda','Senior Product Manager, Siemens'],
["What I appreciated most was Amith's ability to dive deep, iterate quickly and keep the end-user in mind throughout.",'Varsha Venkatasubramanian','Assistant Professor, Atria University'],
['Amith was able to provide options instead of just one answer. … I enjoyed working with Amith and would gladly work with him again.','Joel Louzado','Client, SLR Sustain'],
['… he frequently introduces fresh, creative concepts that challenge conventional approaches and elevate the overall quality of our designs.','Queenie Wei','Product Manager, SLR Consulting']]],
['Leads I worked under',[
["He goes above and beyond to ensure that clients' needs are met and exceeded, no matter how challenging they are.",'Bishwajeet Urma','User Experience Lead'],
['… he is always experimenting with AI tools to improve his workflow in practical ways.','Uma Devanalli','UX Designer']]],
['Designers I led',[
['Amith made sure we understood what we were solving and why, rather than simply passing requirements down to the designers.','Rishikesh Nangare','UX Designer'],
['Amith consistently demonstrates a high level of discipline, ownership, and commitment in everything he takes on.','Pulkit Verma','UX and UI Designer']]],
['Teammates and friends',[
['… a smart and thoughtful approach to problem-solving, and a genuine curiosity for exploring and experimenting with AI tools.','Geeta Dhiman','Product Designer<br>Worked together on multiple projects'],
['… he takes the time to understand users properly and uses those insights to guide his design decisions.','Jithin Madhavan','Senior Product Designer'+TO],
['He has a unique ability to break down complex design challenges and provide clarity …','Anushka Sahore','User Experience Designer'+TO],
['One of the things that truly stands out about him is his willingness to support others …','Aarthi Subramanian','UX Designer'+TO]]]];
$('#v-story').innerHTML=`<section class="top"><div><p class="n">The longer version</p><h1>How I got here</h1><p>Seven short chapters, from circuits to AI.</p></div><img class="me" src="img/amith.jpg" width="1122" height="1402" alt="Amith, smiling, in glasses and a white shirt"></section>${CH.map((c,i)=>`<section class="ch ${i%3===2?'lt':''}"><div class="pic ${c[5]||''}">${c[3]}</div><div><span class="n">Chapter ${i+1}, ${c[0]}</span><h2>${c[1]}</h2><p>${c[2]}</p>${c[4]?(c[4][0]==='<'?c[4]:`<p>${c[4]}</p>`):''}</div></section>`).join('')}
<section class="says"><span class="n">Don't take my word for it</span><h2>From people who've worked with me</h2>${SAYS.map(([h,l])=>`<h3>${h}</h3><div class="sg">${l.map(q=>`<figure><blockquote>“${q[0]}”</blockquote><figcaption><b>${q[1]}</b>${q[2]}</figcaption></figure>`).join('')}</div>`).join('')}</section>`;

// resume
const JOBS=[
['Design Engine','Twist Open, 2026, in progress','A work-in-progress concept. AI makes new screens from a client’s own design system. Built with Claude AI.','45 of 45','test mistakes caught','engine'],
['Factory Software','Avantel, 2026','Led a team of three. Reworked five modules so daily tasks are easy to reach. The finance module is in use, the rest is being built.','Almost 20%','faster finance work, users report'],
['Army Convoy Display','Avantel, 2025 to 2026','Led one designer. Designed from scratch for a moving vehicle, with bigger buttons for gloved hands.','30+','screens from zero'],
['AI Course Builder','Atria University, 2025','Sole designer of an AI tool that drafts courses, lesson plans and question papers from a teacher\'s own material. User research, design, 5+ usability sessions and developer handover.','Almost 40%','faster to make a course, teachers report','course'],
['VTU Career Platform','VTU, 2024 to 2025','The university’s first career platform. Only designer, under a UX lead. I interviewed 50+ students, then designed their side from scratch.','100,000+','students reached','vtu'],
['Cloud storage app','Verizon, 2023','A proof of concept for backing up photos, contacts and files, on phones and tablets.','20+','detailed prototypes'],
['Siemens Enlighted','Siemens, 2022 to 2023','Redesigned building software used by 1,000+ managers, after 30+ interviews with them.','35%','rise in satisfaction, from interviews'],
['Research study','Google, 2022','Contextual interviews, a one-week diary study and follow-up interviews.','36+','people took part']];
const MADE=[
['Meeting Agent','Records and writes up calls on your own computer, Mac or Windows. Free and open source.','https://meeting-agent-ly9l.vercel.app','See it live'],
['Leave Tracker','Replaced a Telegram group and a Google Sheet at Twist Open. Around 20 people use it for all company leave.',TOOLS[0][2],'See it live'],
['Walkthru','Records your screen, so people can comment on the exact second.',TOOLS[2][2],'See the code'],
['Screen Recorder','A simple recorder that lives in the Mac menu bar.',TOOLS[3][2],'See the code']];
const SKILLS=[['AI','AI product design, human-in-the-loop AI, AI-assisted prototyping'],['Research','User interviews, usability testing, contextual inquiry, diary studies, competitor analysis'],['Design','Interaction design, information architecture, design systems, wireframes, prototypes, mobile and responsive web'],['Leading','Design teams, stakeholders, client presentations, developer handoff'],['Tools','Figma, Claude Code, Framer, Vercel, GitHub, Jira, Miro, Lottie']];
const CERTS=[['Certified Usability Analyst','Human Factors International','Dec 2025'],['AI in UX Design','LinkedIn Learning','Jun 2025'],['Design Thinking Co-Creator','IBM','Feb 2024'],['Design Thinking Practitioner','IBM','Dec 2023'],['Google UX Design Specialization','Coursera','Apr 2022']];
const job=([t,w,d,n,l,k])=>{k=k&&!P[k].soon?k:'';const a=k?`a href="#case-${k}"`:'div';return `<li><${a} class="jb"><div><h3>${t}${k?' <i aria-hidden="true">↗</i>':''}</h3><small>${w}</small></div><p>${d}</p><div class="rn">${n?`<b>${n}</b><small>${l}</small>`:''}</div></${k?'a':'div'}></li>`};
$('#v-resume').innerHTML=`<div class="rz"><div class="rh"><div><h1>Amith K Shinde</h1><p class="ro">Product Designer</p><p class="su">I design AI products, and build with AI. 4 years of work, from the first interview to the final screen, for teachers, students, factory teams and army drivers.</p>${CV?`<a class="btn f" href="${CV}" download>Download PDF ↓</a>`:''}</div>
<dl><div><dt>Based in</dt><dd>Bengaluru, India</dd></div><div><dt>Email</dt><dd><a class="lk" href="mailto:${MAIL}">${MAIL}</a></dd></div><div><dt>Phone</dt><dd><a class="lk" href="tel:${TEL}">${TELS}</a></dd></div><div><dt>LinkedIn</dt><dd><a class="lk" href="${LI}">amith-shinde</a></dd></div><div><dt>GitHub</dt><dd><a class="lk" href="${GH}">amithkshinde</a></dd></div></dl></div>
<section><h2>Experience</h2><div><div class="em"><img src="img/l-twistopen.png" width="164" height="42" alt="Twist Open"><div><b>UX Designer</b><span>Bengaluru</span></div><time>May 2022 – Present</time></div><ul>${JOBS.map(job).join('')}</ul></div></section>
<section><h2>Projects</h2><div><p class="nt">Made by me, built with Claude AI.</p><ul class="md">${MADE.map(([t,d,u,l])=>`<li><h3>${t}</h3><p>${d}</p><a class="lk" href="${u}" aria-label="${l}: ${t}">${l} ↗</a></li>`).join('')}</ul></div></section>
<section><h2>Skills</h2><dl class="sk">${SKILLS.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>
<section><h2>Certifications</h2><ul class="ct">${CERTS.map(([t,o,d])=>`<li><b>${t}</b><span>${o}</span><time>${d}</time></li>`).join('')}</ul></section>
<section><h2>Education</h2><ul class="ct"><li><b>B.E. Electronics and Communication</b><span>BNM Institute of Technology</span><time>2019</time></li></ul></section></div>`;

// shared
$('.cta .bs').innerHTML=`<a href="mailto:${MAIL}">Email me</a><a href="#work">See all work</a><a href="#resume">See resume</a>`;
$('footer nav').innerHTML=`<a href="${LI}">LinkedIn</a><a href="${GH}">GitHub</a><a href="mailto:${MAIL}">Email</a><a href="tel:${TEL}">Call</a>`;
const clock=()=>$('#clock').textContent='Bengaluru, '+new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'});clock();setInterval(clock,20000);

// case studies
let spy=[];
const tryit=p=>p.app?`<div class="tryit"><a class="btn" href="${p.app}" target="_blank" rel="noopener">Try ${p.t} ↗</a><span>Free, for Mac and Windows. The <a href="${p.gh}" target="_blank" rel="noopener">code is on GitHub</a>.</span></div>`:p.gh?`<div class="tryit"><a class="btn" href="${p.gh}" target="_blank" rel="noopener">See it on GitHub ↗</a><span>Free and open source.</span></div>`:p.live?`<div class="tryit"><a class="btn" href="${p.live}" target="_blank" rel="noopener">See it live ↗</a><span>Students know it as Xcelerator.</span></div>`:'';
function drawCase(k){const p=P[k],i=LIVE.indexOf(k),S=[['Quick look'],...p.s,['The result'],['What I learned']],nx=ORDER.filter(x=>x!==k);
$('#v-case').innerHTML=`<div class="chd"><a class="bk" href="#work">← Work &nbsp; <span class="n">(0${i+1} of 0${LIVE.length})</span></a><h1>${p.t}</h1><p class="sub">${p.sub}</p>${tags(p.tags)}${p.wip?'<p class="wip"><b>Work in progress</b>This is a concept, not a finished product.</p>':''}${tryit(p)}<div class="qk"><span>Short on time? See it in five slides.</span><button class="btn">Quick version</button></div></div><div class="meta"><dl><div><dt>When</dt><dd>${p.time}</dd></div><div><dt>My role</dt><dd>${p.role}</dd></div><div><dt>Tools</dt><dd>${p.tools}</dd></div></dl></div>
<div class="cs"><aside class="toc"><div><span class="n">Contents</span>${S.map((s,j)=>`<button data-j="s${j}">${s[0]}</button>`).join('')}<div class="o"><span class="n">Case studies</span>${LIVE.map(x=>`<a href="#case-${x}" class="${x===k?'on':''}">${P[x].t}</a>`).join('')}</div></div></aside>
<div class="body"><section id="s0"><h2>Quick look</h2><div class="sl" tabindex="0" aria-label="Quick look">${p.tl.map(t=>`<div><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('')}</div><div class="slb"><span class="n">1 of ${p.tl.length}</span><div class="ar"><button aria-label="Previous">←</button><button aria-label="Next">→</button></div></div></section>
<div class="shot">${film(k).replace(/^<a /,'<div ').replace(/a>$/,'div>').replace(/ href="[^"]*"/,'').replace(/aria-label="[^"]*"/,`role="img" aria-label="${p.alt}"`)}</div>
${p.s.map((s,j)=>`<section id="s${j+1}"><h2>${s[0]}</h2>${s[1]}</section>`).join('')}
<section id="s${S.length-2}" class="res" style="padding-top:40px"><h2>The result</h2><b>${p.m[0]}</b><h3>${p.m[1]}</h3><p>${p.m[2]}</p>${p.m[3]||''}</section>
<section id="s${S.length-1}"><h2>What I learned</h2>${cols(...p.l)}${tryit(p)}</section></div></div>
<section class="nx"><div class="hd"><h2>Next case studies</h2><a class="go" href="#work"><span>See all <i class="up" aria-hidden="true">↗</i></span></a></div><div class="stag">${nx.map(x=>tile(x,ORDER.indexOf(x)+1)).join('')}</div></section>`;
const v=$('#v-case');addFilms(v);slider($('.sl',v),$$('.slb button',v),n=>$('.slb .n',v).textContent=`${n+1} of ${p.tl.length}`);
$('.qk button',v).onclick=()=>quick(QV[k]());spy=$$('.toc button',v).map(b=>[b,$('#'+b.dataset.j)])}

// quick version
const Q=$('#quick'),[qB,qN,qA]=$$('.nv button',Q);let qi=0,ql=[],qf,qr=0;
// the films: how long, then each picture's moment, the camera, the pointer, its clicks, when it shows, and which picture is written in line by line
const QM={
write:[6.4,[0,1.25,2.4,3.7],[[.2,1,.5,.5],[.9,1.45,.7,.35],[2.2,1.45,.7,.35],[2.8,1,.5,.5]],[[.2,.85,.75],[1,.653,.272],[1.35,.653,.272],[2,.6,.508]],[1.2,2.3],[.2,2.7],3,1.5],
hard:[5.6,[0,1.3,2.9],[[.4,1,.5,.5],[1.1,1.5,.3,.68],[2.9,1.5,.3,.6],[3.7,1,.5,.5]],[[.2,.5,.95],[1,.128,.814],[1.5,.128,.814],[2.3,.2,.577]],[1.2,2.7],[.2,3.2],2,1.2],
keep:[5.4,[0,1.9],[[.4,1,.5,.5],[1.3,1.6,.75,.25],[3.6,1.6,.75,.25],[4.5,1,.5,.5]],[[.4,.75,.8],[1.6,.529,.05]],[1.85],[.4,3]],
ask:[5.6,[0,2.1],[[.4,1,.5,.5],[1.3,1.75,.79,.68],[4,1.75,.79,.68],[4.8,1,.5,.5]],[[0,.5,.5],[1,.5,.5]],[],[9,9]],
last:[5.8,[0,2],[[.4,1,.5,.5],[1.3,1.75,.79,.68],[4.2,1.75,.79,.68],[5,1,.5,.5]],[[.5,.6,.9],[1.5,.72,.9]],[1.85],[.4,3]],
mine:[5.4,[0,2.9],[[1.1,1,.5,.5],[1.8,1.3,.8,.66],[2.3,1.3,.8,.66],[2.9,1,.5,.5]],[[0,.5,.5],[1,.5,.5]],[],[9,9]],
say:[6.2,[0,1.3,2.9],[[.3,1,.5,.5],[1,1.4,.4,.3],[2.6,1.4,.6,.32],[3,1.35,.72,.5],[4.6,1.35,.72,.5],[5.4,1,.5,.5]],[[1.6,.55,.75],[2.4,.81,.36]],[2.7],[1.5,3.6]],
change:[6.4,[0,1.4,2.7],[[.3,1,.5,.5],[1,1.7,.2,.88],[2.5,1.7,.2,.88],[3.3,1.6,.82,.78],[4.8,1.6,.82,.78],[5.6,1,.5,.5]],[[1.3,.4,.98],[2.2,.238,.938]],[2.5],[1.3,3.2]],
approve:[5,[0,2],[[.4,1,.5,.5],[1.2,1.8,.85,.12],[3.4,1.8,.85,.12],[4.2,1,.5,.5]],[[.4,.7,.6],[1.6,.922,.042]],[1.85],[.4,3.1]],
fit:[6.4,[0,2.7],[[.3,1,.5,.5],[1,1.9,.32,.4],[2.5,1.9,.32,.4],[3.2,1.8,.7,.45],[4.7,1.8,.7,.45],[5.6,1,.5,.5]],[[1.3,.45,.7],[2.2,.3,.34]],[2.5],[1.2,3.1]],
apply:[6,[0,2.7],[[.3,1,.5,.5],[1,1.8,.3,.7],[2.5,1.8,.3,.7],[3.2,1.8,.7,.45],[4.4,1.8,.7,.45],[5.2,1,.5,.5]],[[1.3,.45,.6],[2.2,.3,.865]],[2.5],[1.2,3.1]],
prep:[6,[0,2.5],[[.3,1,.5,.5],[1,1.8,.3,.65],[2.3,1.8,.3,.65],[3,1.8,.7,.4],[4.4,1.8,.7,.4],[5.2,1,.5,.5]],[[1.2,.45,.6],[2,.215,.815]],[2.3],[1.1,2.9]]};
const qshow=(m,t)=>{const [,S,C,M,T,V,w,wd]=QM[m.dataset.q],g=m.g||(m.g={i:$$('.rc img',m),c:$('.rc',m),cu:$('.cu',m),rp:$('.rp',m)});
g.i.forEach((e,i)=>{e.style.opacity=i===w?+(t>=S[i]):i?c01((t-S[i])/.18):1;if(i===w)e.style.clipPath=`inset(0 0 ${100-100*E(t,S[i],S[i]+wd)}% 0)`});
point(g,t,look(g.c,path(t,C))(...path(t,M)),E(t,V[0],V[0]+.3)*(1-E(t,V[1]-.3,V[1])),T)};
// each film plays once, rests on the full screen, and can be played again
const qplay=()=>{const m=$('.qm',Q),id=++qr;qA.hidden=true;if(!m)return;const L=QM[m.dataset.q][0];if(still)return qshow(m,L);qshow(m,0);let l=0,t=0;const f=n=>{if(id!==qr||!Q.classList.contains('on'))return;if(l)t+=Math.min(.1,(n-l)/1000);l=n;qshow(m,Math.min(t,L));t<L?requestAnimationFrame(f):qA.hidden=false};Promise.all($$('img',m).map(i=>i.decode().catch(()=>{}))).then(()=>requestAnimationFrame(f))};
const qd=()=>{const s=ql[qi],z=qi===ql.length-1;$('.ql',Q).innerHTML=`<p>${s[0]}</p>${s[2]?`<small>${s[2]}</small>`:''}`;$('.qp',Q).innerHTML=s[1];$('.qb',Q).classList.toggle('num',!!$('.qn',Q));$('.bars',Q).innerHTML=ql.map((_,i)=>`<i class="${i<=qi?'d':''}"></i>`).join('');if(!qi&&document.activeElement===qB)qN.focus();qB.disabled=!qi;qN.classList.toggle('end',z);qN.setAttribute('aria-label',z?'Done':'Next');qplay()};
qA.onclick=()=>{qN.focus();qplay()};
const qc=()=>{Q.classList.remove('on');document.body.style.overflow='';qf&&qf.focus({preventScroll:true})},qn=d=>{if(qi+d>=ql.length)return qc();qi=Math.max(0,qi+d);qd()};
function quick(l){qf=document.activeElement;ql=l;qi=0;Q.classList.add('on');qd();document.body.style.overflow='hidden';qN.focus()}
let qx=0;Q.addEventListener('touchstart',e=>qx=e.touches[0].clientX,{passive:true});Q.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-qx;if(Math.abs(d)>50&&(d<0||qi))qn(d<0?1:-1)});$('.x',Q).onclick=qc;[qB,qN].forEach((b,i)=>b.onclick=()=>qn(i?1:-1));
addEventListener('keydown',e=>{if(!Q.classList.contains('on'))return;if(e.key==='Escape')qc();if(e.key==='ArrowRight')qn(1);if(e.key==='ArrowLeft')qn(-1);if(e.key==='Tab'){const f=$$('button',Q).filter(b=>!b.disabled&&!b.hidden),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});

// shown inside another page (Framer), the frame can be taller than the phone's screen: find how much is cut off, and lift the menu and controls above it, and above Framer's badge
if(self!==top){const H=document.documentElement,e=document.body.appendChild(document.createElement('i')),fr=/framer/.test([...(location.ancestorOrigins||[]),document.referrer].join()),ios=fr&&/iP(hone|od)/.test(navigator.userAgent);e.style.cssText='position:fixed;inset:0;pointer-events:none;visibility:hidden';H.classList.add('emb');if(fr)H.style.setProperty('--bdg','58px');
const set=c=>H.style.setProperty('--cut',Math.min(200,c||(ios?100:0))+'px');set(0);new IntersectionObserver(r=>{const x=r[r.length-1];if(x.intersectionRatio>.5)set(Math.round(x.boundingClientRect.bottom-x.intersectionRect.bottom))},{threshold:Array.from({length:101},(_,i)=>i/100)}).observe(e)}

// reveals and counting
const count=el=>{const [n,s='']=el.dataset.c.split('|'),N=+n;if(still||el.done)return;el.done=1;const w=el.textContent,t0=performance.now();el.style.minWidth=el.offsetWidth+'px';const f=t=>{const k=Math.min(1,(t-t0)/1100),e=1-(1-k)**3;el.textContent=k<1?Math.round(N*e).toLocaleString('en-US')+s:w;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.dataset.c?count(e.target):e.target.classList.add('in')}),{threshold:.2});
const watch=()=>$$('.view.on .rv:not(.in),.view.on [data-c]').forEach(e=>io.observe(e));

// visits: Vercel Web Analytics and Google Analytics, one page view per screen, on the live site only
const LV=location.hostname==='amith-portfolio-zeta.vercel.app',GA='G-C67K01KL79';
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
function seen(h){if(!LV)return;const k=h.replace('case-','');gtag('event','page_view',{page_location:location.origin+(h==='home'?'/':'/'+h)+location.search,page_title:k===h?h[0].toUpperCase()+h.slice(1):'Case study: '+P[k].t});(window.va=window.va||function(...a){(window.vaq=window.vaq||[]).push(a)})('pageview',{path:h==='home'?'/':'/'+h})}
if(LV){const s=document.createElement('script');s.defer=true;s.src='/_vercel/insights/script.js';s.dataset.disableAutoTrack='1';document.head.append(s);
const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.append(g);gtag('js',new Date());gtag('config',GA,{send_page_view:false,...(self!==top&&{cookie_flags:'SameSite=None;Secure'})})}
// routes
const views=['home','work','story','resume'];let cur='';
function route(){let h=location.hash.slice(1);if(h==='top')return;const k=h.startsWith('case-')&&LIVE.includes(h.slice(5))?h.slice(5):'';if(!k&&!views.includes(h))h='home';if(h===cur)return;cur=h;seen(h);if(k)drawCase(k);else spy=[];
$$('.view').forEach(v=>v.classList.toggle('on',v.id===(k?'v-case':'v-'+h)));const t=k?'work':h;$$('nav.pill a').forEach(a=>{const on=a.hash==='#'+t;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});pill();scrollTo(0,0);watch();onS();if(h==='home')terrain()}
function pill(){const a=$('nav.pill a.on'),s=$('nav.pill span');if(a){s.style.width=a.offsetWidth+'px';s.style.transform=`translateX(${a.offsetLeft}px)`}}
// inside the Framer site each screen has a page of its own there: links open that page, so the address bar follows
const FR=self!==top&&[...(location.ancestorOrigins||[]),document.referrer].map(u=>(u.match(/^https:\/\/[\w-]+\.framer\.(ai|app)(?=\/|$)/)||[])[0]).find(Boolean),
PG={home:'',work:'work',story:'story',resume:'resume','case-course':'ai-course-builder','case-agent':'meeting-agent','case-engine':'design-engine','case-vtu':'vtu-career-platform'};
document.addEventListener('click',e=>{const j=e.target.closest('[data-j]');if(j)return $('#'+j.dataset.j).scrollIntoView({behavior:still?'auto':'smooth'});const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();if(a.hash==='#top')return scrollTo({top:0,behavior:still?'auto':'smooth'});if(a.hash.slice(1)===cur)return scrollTo({top:0,behavior:still?'auto':'smooth'});const h=a.hash.slice(1);if(FR&&h in PG)return open(FR+'/'+PG[h],e.ctrlKey||e.metaKey||e.shiftKey?'_blank':'_top');location.hash=h});
addEventListener('hashchange',route);
const hd=$('#hd');function onS(){const y=scrollY,m=document.documentElement.scrollHeight-innerHeight,k=m>0?Math.min(1,y/m):0;hd.classList.toggle('s',y>20);$('#meter span').textContent=Math.round(k*100)+'%';$('#meter s').style.height=k*100+'%';let on;spy.forEach(([b,s])=>{const r=s.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.5-r.top)/r.height));b.style.setProperty('--p',p);if(p>0)on=b});spy.forEach(([b])=>b.classList.toggle('on',b===on))}
addEventListener('scroll',onS,{passive:true});

// the title, and the pals that live on its letters
const T=$$('.big .t'),big=$('.big');T.forEach((t,j)=>{let i=0;t.innerHTML=[...t.textContent].map(c=>c==='|'?'<br>':c===' '?' ':`<span class="c" style="--i:${i++}">${c}</span>`).join('')});T.slice(1).forEach(t=>t.classList.add('off'));
const CAST=[['figma', 'framer', 'lottie', 'jira'], ['claude', 'github', 'vercel', 'terminal']];
// pixel pals: 12 wide, 10 tall, legs are drawn separately. E is an eye.
const PCOL={g:'#c9982a',y:'#f0c65a',k:'#1c1a16',w:'#ede8df',r:'#e5533d',b:'#5b8def',n:'#5a9e63',m:'#3f7348',p:'#9a82e6',l:'#cdbdff',t:'#45b0a6',s:'#d39b6d',o:'#ee8a3a',d:'#a8a49a',h:'#8a5a3a',u:'#6f6b62',a:'#8fce5a',q:'#ef9aa8',1:'#f24e1e',2:'#ff7262',3:'#a259ff',4:'#1abcfe',5:'#0acf83',c:'#d97757',6:'#ffd02f',7:'#2684ff',8:'#0b4fc0',L:'#00c9a3',9:'#38352f',0:'#001e36',i:'#31a8ff'};
const PALS={figma:["..11112222..",".1111122222.","..11112222..","..33334444..",".33333444444",".33E3344E444","..33334444..","..5555......",".55555......","..5555......"],
framer:["..VVVVVVVV..","...VVVVVVV..","....VVVVVV..",".....VVVVV..","..VVVVV.....","..VEVVEV....","..VVVVVVV...","..VVVVVVVV..","..VVVV......","..VVV.......","..VV........"],
lottie:[".LLLLLLLLLL.","LLLLLLLwwwLL","LLLLLLwwLLLL","LLLLwwwLLLLL","LLLLLLLLLLLL","LLLELLLLELLL","LLLLLLLLLLLL","LLLLLkkLLLLL","LLLLLLLLLLLL",".LLLLLLLLLL."],
jira:[".....77.....","....7777....","...778877...","..77777777..",".777E77E777.","777777777777",".7777kk7777.","..77788777..","...778877...","....7777...."],
claude:["............","............","..cccccccc..","..cccccccc..","..cEccccEc..","cccccccccccc","cccccccccccc","..cccccccc..","..cccccccc..","..cccccccc.."],
github:[".VV......VV.",".VVV....VVV.",".VVVVVVVVVV.","VVVVVVVVVVVV","VVXXXXXXXXVV","VVXXEXXEXXVV","VVXXXXXXXXVV","VVVXXXXXXVVV",".VVVVVVVVVV.","...VVVVVV..."],
vercel:[".....VV.....",".....VV.....","....VVVV....","...VVVVVV...","...VVVVVV...","..VVEVVEVV..","..VVVVVVVV..",".VVVVVVVVVV.",".VVVVVVVVVV.","VVVVVVVVVVVV"],
terminal:[".dddddddddd.","drdydndddddd","9n9999999999","99n9ww999999","9n9999999999","999999999999","999E9999E999","999999999999","99999ww99999",".9999999999."]};
const INFO={figma:["Figma","*","5","Auto layout, please.","beep",[2,4]],
framer:["Framer","*","V","I built the old site.","note",[2,5]],
lottie:["Lottie","*","L","I bounce for a living.","note"],
jira:["Jira","*","7","Moved to In Progress.","tick",[4,7]],
claude:["Claude Code","*","c","I helped build the tools.","note",[2,4,7,9]],
github:["GitHub","*","V","Committed. No regrets.","tick",[4,7]],
vercel:["Vercel","*","V","It's live. Go look.","tick"],
terminal:["Terminal","*","d","0 errors. Suspicious.","beep"]};
// a dark pixel line around the shape, so pale pals show on a light page
function outline(c){const d=c.getImageData(0,0,14,13).data,f=(x,y)=>x>=0&&y>=0&&x<14&&y<13&&d[(y*14+x)*4+3]>0;c.fillStyle='#1a1813';for(let y=0;y<13;y++)for(let x=0;x<14;x++)if(!f(x,y)&&(f(x-1,y)||f(x+1,y)||f(x,y-1)||f(x,y+1)))c.fillRect(x,y,1,1)}
// V and X swap in dark mode, like the real black and white logos
function draw(c,k,eye,look,air,night){const [,lid,leg,,,cols]=INFO[k],A=PALS[k],col=f=>f==='V'?(night?'#ede9e0':'#1a1813'):f==='X'?(night?'#1a1813':'#ede9e0'):PCOL[f],px=(x,y,f)=>{c.fillStyle=col(f);c.fillRect(x+1,y+1,1,1)};c.clearRect(0,0,14,13);
const each=f=>A.forEach((r,y)=>[...r].forEach((v,x)=>f(v,x,y,r)));each((f,x,y,r)=>{if(f!=='.')px(x,y,f==='E'?(lid==='*'?r[x-1]:lid):f)});
if(A.some(r=>[...r].some((v,x)=>v==='E'&&r[x+2*look]!==r[x-1]&&look)))look=0;
each((f,x,y,r)=>{if(f!=='E')return;const n=lid==='*'?r[x-1]:lid,e=n==='V'?'X':n==='X'?'V':n==='k'?(k==='robot'?'r':'w'):n==='9'||n==='0'?'w':'k';if(eye){px(x+look,y,e);if(k!=='framer'&&A[y-1][x]!=='h')px(x+look,y-1,e)}else px(x,y,k==='framer'?n:e==='k'?'h':'u')});
for(let y=A.length;y<(air?11:12);y++)(cols||[3,4,7,8]).forEach(x=>px(x,y,leg));if(k!=='framer')outline(c)}
const box=$('#convoy'),say=$('#say'),cx=document.createElement('canvas').getContext('2d');let TOPS=T.map(()=>[]),W=1,act=0,PX=48,sT,mouse=null,busy=0;
box.innerHTML=CAST[0].map(k=>`<button class="pal" aria-label="Say hi to: ${INFO[k][0]}"><canvas width="14" height="13"></canvas></button>`).join('');
const rnd=(a,b)=>a+Math.random()*(b-a);
const GANG=$$('.pal',box).map((el,i)=>({el,k:CAST[0][i],c:el.firstChild.getContext('2d'),s:-1,x:0,y:0,look:0,blink:0,nb:rnd(800,3000),nx:rnd(900,2600)+i*500,j:null,sq:0,sleep:0,nl:rnd(500,2000),key:''}));
// where a pal can stand: the top of every letter in the first row
function terrain(){W=big.clientWidth;if(!W)return;const fs=parseFloat(getComputedStyle(big).fontSize);PX=Math.max(3,Math.round(fs*.031));T.forEach((t,j)=>{cx.font=`${t.classList.contains('g')?'italic ':''}400 ${fs}px "Playfair Display"`;const cs=$$('.c',t),f=cs[0].offsetTop,by=f+(T[0].firstChild.offsetHeight||fs)*.5+fs*.335;TOPS[j]=cs.filter(c=>c.offsetTop-f<fs*.5).map(c=>({x:c.offsetLeft+c.offsetWidth/2,y:by-cx.measureText(c.textContent).actualBoundingBoxAscent}))});
GANG.forEach(q=>{q.el.style.width=PX*14+'px';q.el.style.height=PX*13+'px';q.el.style.margin=`${-PX*13+1}px 0 0 ${-PX*7}px`});place()}
const free=(j,s,me)=>s>=0&&s<TOPS[j].length&&TOPS[j][s].x>PX*5&&TOPS[j][s].x<W-PX*4&&GANG.every(o=>o===me||o.s<0||!TOPS[j][o.s]||Math.abs(TOPS[j][o.s].x-TOPS[j][s].x)>PX*14.5);
function spots(){const n=TOPS[act].length;GANG.forEach(q=>q.s=-1);GANG.forEach((q,i)=>{const w=Math.round((i+.5)/GANG.length*(n-1));for(let d=0;d<n;d++)for(const s of [w-d,w+d])if(q.s<0&&free(act,s,q))q.s=s})}
function place(){if(!TOPS[act].length||busy)return;spots();GANG.forEach(q=>{q.j=null;const p=TOPS[act][q.s];if(p){q.x=p.x;q.y=p.y}})}
function hop(q,s,t,h,d){const p=TOPS[act][s];if(!p)return;q.s=s;q.j={x0:q.x,y0:q.y,x1:p.x,y1:p.y,t0:t,d:d||420,h:h||PX*9};q.sleep=0;q.look=Math.sign(p.x-q.x)}
function fx(q){if(still)return;const k=INFO[q.k][4],e=document.createElement('i');e.className='fx '+k;e.textContent={zzz:'z',note:'\u266A',tick:'\u2713',ask:'?',beep:'!',rec:'REC',pop:''}[k];e.style.left=q.x+PX*3+'px';e.style.top=q.y-PX*11+'px';box.append(e);setTimeout(()=>e.remove(),1500)}
function paint(q,air){const eye=q.blink||q.sleep?0:1,night=document.documentElement.dataset.theme==='dark',key=[q.k,eye,q.look,air,night].join();if(key===q.key)return;q.key=key;draw(q.c,q.k,eye,q.look,air,night)}
function become(q,k){q.k=k;q.el.setAttribute('aria-label','Say hi to: '+INFO[k][0])}
let last=0;function drive(t){requestAnimationFrame(drive);const dt=Math.min(60,t-last);last=t;if(cur!=='home'||scrollY>innerHeight*1.2||!TOPS[0].length)return;
GANG.forEach((q,i)=>{if(q.s<0){q.el.style.opacity=0;return}q.el.style.opacity=1;let sx=1,sy=1,rot=0;
if(q.j){const u=Math.max(0,Math.min(1,(t-q.j.t0)/q.j.d)),g=q.j;q.x=g.x0+(g.x1-g.x0)*u;q.y=g.y0+(g.y1-g.y0)*u-g.h*4*u*(1-u);if(g.spin)rot=360*u*g.spin;sy=1.08;sx=.95;if(g.to){const z=Math.min(1,.12+Math.abs(u-.5)*4.5);sx*=z;sy*=z;if(u>=.5&&q.k!==g.to)become(q,g.to)}if(u>=1){q.j=null;q.sq=1;q.nx=rnd(1300,4200);if(g.then)g.then(t)}}
else if(!still){q.nx-=dt;q.nb-=dt;q.nl-=dt;if(q.nb<0){q.blink=!q.blink;q.nb=q.blink?130:rnd(1400,4200)}
if(mouse&&!q.sleep){const dx=mouse.x-q.x;q.look=Math.abs(dx)<PX*4?0:Math.sign(dx)}else if(q.nl<0){q.look=[-1,0,0,1][rnd(0,4)|0];q.nl=rnd(900,2600)}
if(q.nx<0&&!busy){const a=Math.random();if(q.sleep){q.sleep=0;q.nx=rnd(400,900);q.sq=1}else if(a<(q.k==='sleepy'?.5:.1)){q.sleep=1;q.nx=rnd(2600,4200)}else if(a<.32){fx(q);q.nx=rnd(1200,2600)}else{const o=[-3,-2,-1,1,2,3].map(d=>q.s+d).filter(s=>free(act,s,q));if(o.length)hop(q,o[rnd(0,o.length)|0],t);else hop(q,q.s,t,PX*5,300)}}
if(q.sleep){sy=.95+.03*Math.sin(t/500);if(t-(q.zt||0)>900){q.zt=t;const k=INFO[q.k][4];INFO[q.k][4]='zzz';fx(q);INFO[q.k][4]=k}}else sy=1+.022*Math.sin(t/(q.k==='podcast'?110:260)+i)}
if(q.sq>0){q.sq=Math.max(0,q.sq-dt/190);const s=Math.sin(q.sq*Math.PI)*.22;sy-=s;sx+=s*.8}
paint(q,!!q.j);q.el.style.transform=`translate(${q.x}px,${q.y}px) rotate(${rot}deg) scale(${sx},${sy})`})}
GANG.forEach(q=>q.el.onclick=()=>{const t=performance.now();if(busy||q.j)return;q.sleep=0;if(!still){hop(q,q.s,t,PX*8,520);q.j.spin=Math.random()<.5?1:-1;fx(q)}say.textContent=INFO[q.k][3];const w=say.offsetWidth;say.style.transform=`translate(${Math.max(0,Math.min(q.x-w/2,W-w))}px,${TOPS[act][q.s].y-PX*(still?13:20)-30}px)`;say.classList.add('on');clearTimeout(sT);sT=setTimeout(()=>say.classList.remove('on'),1900)});
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{const r=big.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};clearTimeout(drive.m);drive.m=setTimeout(()=>mouse=null,1600)});
// when the words change, everyone jumps, hangs in the air, and lands on the new letters
if(!still)setInterval(()=>{if(cur!=='home'||document.hidden||scrollY>innerHeight||say.classList.contains('on'))return;const n=(act+1)%T.length,t=performance.now();busy=1;T.forEach((e,i)=>e.classList.toggle('off',i!==n));act=n;const was=GANG.map(q=>[q.x,q.y]);spots();GANG.forEach((q,i)=>{const p=TOPS[n][q.s];[q.x,q.y]=was[i];if(!p){become(q,CAST[n][i]);return}q.sleep=0;q.j={to:CAST[n][i],x0:q.x,y0:q.y,x1:p.x,y1:p.y,t0:t+i*70,d:1050,h:PX*12,spin:i%2?0:1}});setTimeout(()=>busy=0,1500)},5200);
new ResizeObserver(()=>{terrain();pill()}).observe(document.body);document.fonts.ready.then(()=>{terrain();pill()});
route();requestAnimationFrame(drive);
}
// one more episode
{const MORE_EP=['just one more','ok, 2 more','ok, 3 more','last one','it\'s 2 am'];let n=0;const b=document.querySelector('.ep');b.onclick=()=>{n=(n+1)%MORE_EP.length;b.lastElementChild.textContent=MORE_EP[n]}}
// light and dark
{const R=document.documentElement,b=document.querySelector('#mode'),dark=()=>R.dataset.theme==='dark',sync=()=>b.setAttribute('aria-checked',dark());sync();
const set=()=>{if(dark())delete R.dataset.theme;else R.dataset.theme='dark';sync();try{localStorage.setItem('theme',dark()?'dark':'light')}catch(e){}};
b.onclick=()=>{if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return set();const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,d=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));document.startViewTransition(set).ready.then(()=>R.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${d}px at ${x}px ${y}px)`]},{duration:650,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})}}

// things I built: small working versions
{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,T=s=>`0:${String(Math.floor(s)).padStart(2,'0')}`,days=n=>n===1?'1 day':n+' days';
// a loop that runs only while it has something to do
const loop=f=>{let on=false,l=0;const go=n=>{if(!on)return;const d=Math.min(.1,(n-l)/1000);l=n;if(f(d)===false)on=false;else requestAnimationFrame(go)};return{start(){if(on)return;on=true;l=performance.now();requestAnimationFrame(go)},stop(){on=false}}};
const away=(el,f)=>new IntersectionObserver(e=>e[e.length-1].isIntersecting||f()).observe(el);
const MINI={
leave(el){
 // the Telegram bot: say it in the team chat, get a private reply, then be the manager. The replies are the bot's own words.
 const now=new Date(),D=k=>{const d=new Date(now);d.setDate(d.getDate()+(8-(d.getDay()||7))+k);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})},today=now.toLocaleDateString('en-GB',{day:'numeric',month:'short'}),A=D(1),B=D(3),R=`${A} to ${B}`;
 const SAY={sick:'I am on sick leave today',plan:`I am on leave from ${A} to ${B}`,ask:'Is anyone on leave today?'},UN='If I got it wrong, tap Undo within 10 minutes.';let T1=[],go=0;
 el.innerHTML=`<div class="win tg"><div class="hd"><span class="av" aria-hidden="true"></span><p><b></b><small></small></p></div><div class="ch" aria-live="polite"></div><div class="ac"></div></div>`;
 const q=s=>el.querySelector(s),head=(c,b,s)=>{q('.av').textContent=b[0];q('.hd').dataset.c=c;q('.hd b').textContent=b;q('.hd small').textContent=s};
 const add=(who,t,k)=>{const d=document.createElement('div');d.className='bb '+who;d.innerHTML=(who==='al'?'<b>Asha</b>':'')+`<p>${t}</p>`+(k?`<span class="ky">${k.map(a=>`<button data-a="${a[0]}">${a[1]}</button>`).join('')}</span>`:'');q('.ch').append(d);return d};
 const acts=(a,c)=>{q('.ac').className='ac '+(c||'');q('.ac').innerHTML=a.map(x=>`<button data-a="${x[0]}">${x[1]}</button>`).join('')},later=(ms,f)=>T1.push(setTimeout(f,still?0:ms)),foc=()=>{if(go)(q('.ky button')||q('.ac button')).focus({preventScroll:true})};
 const room=(c,b,s)=>{q('.ch').innerHTML='';head(c,b,s)},bot=s=>room('bot','Leave Tracker',s);
 const start=()=>{room('gr','Team chat','Tap a message to send it');add('al','Morning, everyone');acts([['sick',SAY.sick],['plan',SAY.plan],['ask',SAY.ask]],'col');foc()};
 const drop=()=>el.querySelectorAll('.ky').forEach(k=>k.remove()),end=()=>{acts([['start','Start again']]);foc()};
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;T1.forEach(clearTimeout);T1=[];go=1;
  if(a==='start')return start();
  if(SAY[a]){const m=add('mine',SAY[a]);head('gr','Team chat','You and the team');acts([]);
   if(a==='ask'){later(900,()=>{const n=document.createElement('p');n.className='nt';n.textContent='The bot stays quiet. That’s a question, not a leave request.';q('.ch').append(n);end()});return}
   later(700,()=>m.insertAdjacentHTML('beforeend','<span class="th" role="img" aria-label="The bot reacted with a thumbs up">👍</span>'));
   later(2000,()=>{bot('Only you can see this');if(a==='sick'){add('it',`Recorded: sick leave for ${today}, approved automatically.<br><br>${UN}`,[['undo','Undo']]);acts([['start','Start again']])}else{add('it',`Recorded: planned leave for ${R}. It is waiting for your manager's decision.<br><br>${UN}`,[['undo','Undo']]);acts([['boss','Now be the manager']],'go')}foc()});return}
  if(a==='undo'){drop();add('it','Undone. That leave request was cancelled.');return end()}
  if(a==='boss'){bot('You’re the manager now');add('it',`Ravi Kumar requested planned leave<br>${R}, 3 days. Waiting for your decision.`,[['ap','Approve'],['rj','Reject']]);acts([]);return foc()}
  if(a==='ap'||a==='rj'){const w=a==='ap'?'approved':'rejected';drop();q('.it p').insertAdjacentHTML('beforeend',`<br><br><b>${w[0].toUpperCase()+w.slice(1)}.</b>`);
   later(1300,()=>{bot('Only you can see this');add('it',`Your planned leave (${R}, 3 days) was ${w} by your manager.`);end()})}});
 start()},

walk(el){
 const L=12,P=[{t:4.5,x:'Can this be clearer?'}],E=[['👍','Thumbs up'],['❤️','Heart'],['😂','Laughing'],['🎉','Party'],['👀','Eyes']];let t=0,on=false,n=0;
 el.innerHTML=`<div class="win"><div class="vd"><div class="sh"><img src="img/course-studio.jpg" alt="A recording of the AI Course Builder" loading="lazy"></div><svg class="cu" viewBox="0 0 20 24" aria-hidden="true"><path d="M2 1l15 12-7 1 4 8-3 1.500-4-8-5 5z" fill="#14110a" stroke="#fff" stroke-width="1.500"/></svg><div class="pops" aria-live="polite"></div><button class="big-play" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M6 3l11 7-11 7z" fill="currentColor"/></svg></button></div><div class="tl"><button class="pp" aria-label="Play"></button><div class="tr"><input type="range" min="0" max="${L}" step="0.1" value="0" aria-label="Time in the recording"><span class="mk" aria-hidden="true"></span></div><span class="tm">0:00</span></div><div class="em">${E.map((e,i)=>`<button data-e="${i}" aria-label="React with ${e[1]}">${e[0]}</button>`).join('')}</div></div>`;
 const q=s=>el.querySelector(s),r=q('input'),sh=q('.sh'),cu=q('.cu'),K=[[0,1,50,50,70,70],[2.5,1.7,25,28,38,40],[6,1.7,25,28,30,52],[8,1.8,85,30,72,40],[10.5,1.8,85,30,64,58],[12,1,50,50,70,70]];
 const at=()=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],u=Math.min(1,Math.max(0,(t-a[0])/Math.min(1.200,b[0]-a[0]))),v=u*u*(3-2*u);return a.map((x,j)=>x+(b[j]-x)*v)};
 let shown='';
 const marks=()=>q('.mk').innerHTML=P.map(p=>`<i style="left:${p.t/L*100}%" class="${p.e?'e':''}">${p.e||''}</i>`).join('');
 const paint=()=>{const k=at();if(!still){sh.style.transformOrigin=`${k[2]}% ${k[3]}%`;sh.style.transform=`scale(${k[1]})`}cu.style.left=k[4]+'%';cu.style.top=k[5]+'%';r.value=t;r.setAttribute('aria-valuetext',T(t));q('.tm').textContent=T(t);
  const c=P.filter(p=>t>=p.t&&t<p.t+2).slice(-3),key=c.map(p=>p.id||p.x).join();if(key!==shown){shown=key;q('.pops').innerHTML=c.map(p=>p.e?`<span class="pe"><b>${p.e}</b>You, ${T(p.t)}</span>`:`<span class="pc">${p.x}</span>`).join('')}};
 const lp=loop(d=>{t+=d;if(t>=L)t=0;paint()}),set=v=>{on=v;el.classList.toggle('on',v);q('.pp').setAttribute('aria-label',v?'Pause':'Play');q('.pp').innerHTML=v?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.500v14H5zM11.500 3H15v14h-3.500z" fill="currentColor"/></svg>':'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3l11 7-11 7z" fill="currentColor"/></svg>';v?lp.start():lp.stop()};
 q('.pp').onclick=()=>set(!on);q('.vd').onclick=()=>set(!on);r.oninput=()=>{t=Math.min(+r.value,L-.01);paint()};
 q('.em').onclick=e=>{const b=e.target.closest('button');if(!b)return;P.push({t,e:E[b.dataset.e][0],id:'r'+ ++n});if(P.length>9)P.splice(1,1);marks();paint();if(!on)set(true)};
 away(el,()=>on&&set(false));marks();set(false);paint()},

rec(el){
 const MAX=8;let ph='idle',t=0,S=[],W=1,H=1,key=null;
 // the drawing it opens with: the word hi
 const HI=[];{const p=document.createElementNS('http://www.w3.org/2000/svg','path');for(const d of ['M34 24C36 34 35 52 33 70C35 56 42 49 47 52C52 55 48 64 50 69','M61 51C60 57 59 64 61 69','M62 40L62.500 41']){p.setAttribute('d',d);const l=p.getTotalLength(),n=Math.max(2,l/2|0);for(let i=0;i<=n;i++){const a=p.getPointAtLength(l*i/n);HI.push([HI.length*.03,a.x/100,a.y/100,i===0])}}}
 el.innerHTML=`<div class="win"><div class="mb"><span aria-hidden="true">Finder</span><button class="rb"></button></div><div class="dk"><canvas tabindex="0" aria-label="Drawing area. While recording, draw here, or use the arrow keys."></canvas><p class="ms" aria-live="polite"></p></div></div>`;
 const q=s=>el.querySelector(s),cv=q('canvas'),c=cv.getContext('2d'),cam='<svg viewBox="0 0 22 16" aria-hidden="true"><rect x="1" y="2" width="13" height="12" rx="3" fill="currentColor"/><path d="M15.500 7l5-3v8l-5-3z" fill="currentColor"/></svg>';
 const line=(A,upto,ghost)=>{c.clearRect(0,0,W,H);c.lineWidth=5;c.lineCap=c.lineJoin='round';c.strokeStyle='#c9982a';c.beginPath();let l=null;for(const p of A){if(p[0]>upto)break;const x=p[1]*W,y=p[2]*H;p[3]||!l?(c.moveTo(x,y),c.lineTo(x+.01,y)):c.lineTo(x,y);l=[x,y]}c.stroke();if(ghost&&l){c.save();c.translate(l[0],l[1]);c.beginPath();[[0,0],[0,19],[5,15],[9,23],[12,21.500],[8.500,14],[15,13.500]].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='#14110a';c.strokeStyle='#fff';c.lineWidth=1.500;c.fill();c.stroke();c.restore()}};
 const paint=()=>ph==='idle'?line(HI,99,true):line(S,ph==='rec'?MAX+1:t,true);
 const size=()=>{const b=cv.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);if(!b.width)return;W=b.width;H=b.height;cv.width=W*k;cv.height=H*k;c.setTransform(k,0,0,k,0,0);paint()};
 const face=()=>{el.dataset.ph=ph;q('.rb').innerHTML=ph==='rec'?`<i></i><b>${T(t)}</b> Stop`:cam+(ph==='idle'?'Record':'Record again');q('.ms').textContent=ph==='idle'?'Press Record, then draw something.':ph==='rec'?(S.length?'':'Recording. Draw here.'):ph==='none'?'Nothing moved. Try once more.':'Your recording, playing back.'};
 let hold=0;
 const lp=loop(d=>{t+=d;if(ph==='rec'){if(t>=MAX)return end(),ph==='play';q('.rb b').textContent=T(t);return}
  const e=S[S.length-1][0];if(t>e){hold+=d;if(hold>1.600){hold=0;t=0}}paint()});
 const end=()=>{lp.stop();if(S.length<3){ph='none';S=[]}else{const o=S[0][0];S.forEach(p=>p[0]-=o);ph='play';t=still?99:0;hold=0;if(!still)setTimeout(()=>ph==='play'&&lp.start())}face();paint()};
 const begin=()=>{lp.stop();ph='rec';t=0;S=[];key=null;face();paint();lp.start()};
 q('.rb').onclick=()=>ph==='rec'?end():begin();
 const add=(e,brk)=>{if(ph!=='rec')return;const b=cv.getBoundingClientRect(),first=!S.length;S.push([t,(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height,brk||first]);if(first)q('.ms').textContent='';paint()};
 cv.addEventListener('pointerdown',e=>{if(ph==='rec'){try{cv.setPointerCapture(e.pointerId)}catch(x){}add(e,true)}});cv.addEventListener('pointermove',e=>add(e));cv.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&add(e,true));
 cv.addEventListener('touchmove',e=>ph==='rec'&&e.preventDefault(),{passive:false});
 cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k||ph!=='rec')return;e.preventDefault();const f=!key;key=key||[.5,.5];key=[Math.min(.95,Math.max(.05,key[0]+k[0]*.04)),Math.min(.95,Math.max(.05,key[1]+k[1]*.06))];S.push([t,key[0],key[1],f]);q('.ms').textContent='';paint()});
 away(el,()=>ph==='rec'?end():lp.stop());new IntersectionObserver(e=>e[0].isIntersecting&&ph==='play'&&!still&&lp.start()).observe(el);new ResizeObserver(size).observe(cv);face()}
};
// the film sits on top; pressing it opens the working version
document.querySelectorAll('[data-m]').forEach(el=>{const card=el.closest('article'),f=card.querySelector('.f-tool'),b=card.querySelector('.bk');let made=0;el.addEventListener('keydown',e=>e.stopPropagation());
const swap=v=>{f.hidden=v;el.hidden=b.hidden=!v;if(v&&!made){made=1;MINI[el.dataset.m](el)}};f.onclick=()=>{swap(true);el.focus({preventScroll:true})};b.onclick=()=>{swap(false);f.focus({preventScroll:true})}})}
