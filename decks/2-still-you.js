(function(){
const {fig,look,gull,mix,INK}=Cast,{layer,G}=Street;
const N=7,CX=300,CY=270,RR=205;
const ang=i=>(28+i*(304/(N-1)))*Math.PI/180;
const pos=(i,r=RR)=>[CX+r*Math.sin(ang(i)),CY+r*Math.cos(ang(i))];
const mid=c=>{const a=(ang(c)+ang(c+1))/2;return a};
const world=`<circle cx="${CX}" cy="${CY}" r="252" fill="#a9dcd9"/><path d="M${CX-70} ${CY+190}q30-46 84-40q60-20 74-70q40-40 30-86q-30-20-24-60q-40-50-80-34q-44-26-86 6q-50 10-44 62q-32 30-10 74q-10 60 20 80q-10 44 36 68z" fill="#e4f6f3"/><path d="M${CX-46} ${CY-34}q18-40 62-28q46-6 46 36q12 40-32 52q-50 16-72-14q-20-20-4-46z" fill="#fff"/>`;
const place=(t,x,y,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="18" fill="${INK}">${t}</text>`;
const names=place('Western Europe',CX,CY+246)+place('Siberia',548,72,'end')+place('North America',34,72,'start');
const egg=(x,y)=>`<g transform="translate(${x} ${y})"><g class="pop"><path d="M-13 6q0-24 13-24t13 24q0 13-13 13t-13-13z" fill="#fff" stroke="${INK}" stroke-width="3.500"/><path d="M0-31c-15-13-9-21-3-19q3 1 3 4q0-3 3-4c6-2 12 6-3 19z" fill="#ef6a63"/></g></g>`;
const flip=i=>pos(i)[0]>CX;

const crest=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#55589c"/><path d="M13 7q15 7 0 13.500t0 13M27 7q-15 7 0 13.500t0 13M15 11h10M15 29h10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;

Engine.chapter({n:2,title:'Still human, still you?',accent:'#2aa7a4',slides:[
{id:'2.1',next:'What is a species, exactly?',scene:{cam:[2560,0],sam:3925},
 render(el,api){
  el.innerHTML=`<div class="split"><div class="post"></div><div class="stack" style="align-self:start;padding-top:2vh"><h1>Your friend Sam gets a letter too</h1><div class="stack after"></div><div class="go"></div></div></div>`;
  const a=el.querySelector('.after');a.innerHTML=`<p>Sam lives next door. You have known each other for years. This morning Sam is holding an envelope from the genetics laboratory.</p>`;
  Letter(el.querySelector('.post'),api,{no:2,look:'lab',color:'#55589c',to:'To Sam, next door',crest,from:'City Genetics Laboratory',dept:'Routine screening',stamp:'NO MATCH',
   onopen(){a.innerHTML=`<p>Sam still thinks, feels, and jokes as before. Yet the letter says that your friend is not a member of our species.</p>
    <p>Persson and Savulescu (2010, p. 660), two philosophers of ethics, ask us to imagine this case. Suppose a genetic test shows that some of your friends “do not belong to the human species.” Have you lost a human friend? Has Sam lost anything?</p><p>To answer, we first need to know what a species is.</p>`},
   body:`<p>Dear Sam,</p><p>We have the result of your genetic test.</p><dl><dt>Species tested</dt><dd><i>Homo sapiens</i></dd><dt>Memory, reason, humor</dt><dd>not tested</dd><dt>Result</dt><dd>see stamp</dd></dl><p style="padding-bottom:2.2em">We hope this answers your questions.</p>`});
 }},
{id:'2.2',next:'Test it in nature',scene:{cam:[4000,0],sam:null},kind:'foot-go',
 render(el,api){
  const y=G-46,x=[480,800,1120],arc=(a,b,h,d)=>`<path d="M${a} ${y-62}Q${(a+b)/2} ${y-62-h} ${b} ${y-62}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" ${d||''}/>`;
  const heart=c=>`<path transform="translate(${c} ${y-112}) scale(1.500)" d="M0 12c-15-13-9-21-3-19q3 1 3 4q0-3 3-4c6-2 12 6-3 19z" fill="#ef6a63"/>`;
  el.innerHTML=layer(arc(x[0]+30,x[1]-30,75)+arc(x[1]+30,x[2]-30,75)+heart(640)+heart(960)+arc(x[0]-10,x[2]+10,300,'stroke-dasharray="3 17"')+`<text x="800" y="${y-198}" text-anchor="middle" font-size="46" font-weight="700">?</text>`+x.map((v,i)=>gull(i/2,v,y,1.35)+`<text x="${v}" y="${y+88}" text-anchor="middle" font-size="30" font-weight="700" style="fill:#fff">${'ABC'[i]}</text>`).join(''),[300,500,1000,370],'Gull A can breed with B, and B with C. Can A breed with C?')+`<h1>What makes two animals the same species?</h1>
   <div class="cols"><div><h2>A test: interfertility</h2><p>Two animals are <b>interfertile</b> if they can mate and have fertile offspring. For animals that reproduce by sex, this is a common test of belonging to one species.</p></div>
   <div><h2>A rule: transitivity</h2><p>A relation is <b>transitive</b> if it passes along a chain. If A is taller than B, and B is taller than C, then A is taller than C.</p></div></div>
   <p class="wide">“Same species” seems to follow the rule: if A and B are one species, and B and C are too, then so are A and C (Persson & Savulescu, 2010, p. 657). Does the test follow it as well?</p><div class="go"></div>`;
 }},
{id:'2.3',next:'Then where is the border?',scene:{cam:[4200,330],sam:null},
 render(el,api){
  const ok=new Set();let sel=null,stage=api.isDone()?3:0;
  el.innerHTML=`<div class="split art"><svg class="stage" viewBox="20 0 560 540" aria-label="Seven gulls in a ring around the North Pole"></svg><div class="stack"><h1>A chain of gulls around the Arctic</h1><p>In Western Europe, the dark lesser black-backed gull and the pale herring gull are two species. But a chain of in-between gulls links them around the north (Persson & Savulescu, 2010, p. 658; simplified here).</p><p><b>Drag a gull onto its neighbor. Then try the two ends, at the bottom.</b></p><div class="msg stack" aria-live="polite"></div><div class="go"></div></div></div>`;
  const svg=el.querySelector('svg.stage'),msg=el.querySelector('.msg');
  svg.innerHTML=world+names+'<g class="fx"></g>'+[...Array(N)].map((_,i)=>{const p=pos(i);return gull(i/(N-1),p[0],p[1],1.12,flip(i),`class="g grab" data-i="${i}" role="button" tabindex="0" aria-label="Gull ${i+1}${i===0?', dark back':i===N-1?', pale back':''}"`)}).join('');
  const gs=[...svg.querySelectorAll('.g')],fx=svg.querySelector('.fx'),home=i=>{const p=pos(i);gs[i].setAttribute('transform',`translate(${p[0]} ${p[1]})`)};
  const mark=()=>gs.forEach((g,i)=>g.querySelector('.fig').style.transform=i===sel?'scale(1.25)':'');
  const pair=(a,b)=>{if(a>b)[a,b]=[b,a];const p=pos(a),q=pos(b),x=(p[0]+q[0])/2,y=(p[1]+q[1])/2,ends=a===0&&b===N-1;
    if(b-a===1){ok.add(a);const m=mid(a);fx.innerHTML=egg(CX+(RR-52)*Math.sin(m),CY+(RR-52)*Math.cos(m));if(stage===0){msg.innerHTML=`<p><b>An egg!</b> Neighbors in the chain are interfertile. Now try the two ends, at the bottom.</p>`}}
    else{fx.innerHTML=`<text x="${x}" y="${y}" text-anchor="middle" font-size="38" font-weight="700" class="pop" style="transform-origin:${x}px ${y}px">?</text>`;[a,b].forEach(i=>{const f=gs[i].querySelector('.fig');f.classList.remove('hop');void f.getBoundingClientRect();f.classList.add('hop')});
      if(ends)result();else if(stage===0)msg.innerHTML='<p><b>No egg.</b> These two are too far apart in the chain. Try two that sit side by side.</p>'}};
  const result=()=>{stage=3;msg.innerHTML=`<p><b>No egg.</b> Every link in the chain holds, but the ends cannot breed. Biologists call this a <b>ring species</b>.</p><p><b>So interfertility is not transitive.</b> That creates a problem, because “same species” seemed to be.</p>`;api.done()};
  if(stage===3)result();
  let start=null,moved=false;
  gs.forEach((g,i)=>{
    api.drag(svg,g,p=>{if(!start){start=p;moved=false}if(Math.hypot(p.x-start.x,p.y-start.y)>8)moved=true;if(moved)g.setAttribute('transform',`translate(${p.x} ${p.y})`)},
     p=>{start=null;home(i);if(moved){let best=null,bd=75;for(let j=0;j<N;j++)if(j!==i){const q=pos(j),dd=Math.hypot(p.x-q[0],p.y-q[1]);if(dd<bd){bd=dd;best=j}}sel=null;mark();if(best!=null)pair(i,best)}else tap(i)});
    g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(i)}})});
  const tap=i=>{if(sel===null){sel=i}else if(sel===i){sel=null}else{const s=sel;sel=null;pair(s,i)}mark()};
 }},
{id:'2.4',next:'Then what makes you you?',scene:{cam:[4200,330],sam:null},
 render(el,api){
  const M=3,st=[['Everyone is alive. Bea is linked to both ends.',()=>0,'dark-backed <i>and</i> pale-backed'],['The pale gulls die out.',i=>i>M,'dark-backed'],['Suppose the dark ones had died out instead.',i=>i<M,'pale-backed']];
  el.innerHTML=`<div class="split art"><div style="position:relative"><svg class="stage" viewBox="20 0 560 540" role="img" aria-label="Bea, a gull in the middle of the chain. When the gulls on one side disappear, her species label changes.">${world}${[...Array(N)].map((_,i)=>{const p=pos(i);return i===M?`<circle cx="${p[0]}" cy="${p[1]}" r="58" fill="#ffe27a"/>`+gull(.5,p[0],p[1],1.35)+`<text x="${p[0]}" y="${p[1]+84}" text-anchor="middle" font-size="24" font-weight="700">Bea</text>`:gull(i/(N-1),p[0],p[1],1.12,flip(i),`class="g fade" data-i="${i}"`)}).join('')}
    <foreignObject x="165" y="200" width="270" height="190"><div class="tag" style="text-align:center;font-size:21px;line-height:1.3"></div></foreignObject></svg></div>
   <div class="stack"><h1>A label, not a core</h1><p>The two ends are different species, so a border should lie somewhere. Yet any border would divide two gulls that can breed together. Persson and Savulescu (2010, p. 658) call this a <b>paradox</b>.</p>
   <p>Their way out is to give up <b>species essentialism</b>, the idea that each organism belongs to one species only, for its whole life, as part of its nature. Bea can belong to both. Her label depends on who else is alive, while she “could clearly remain the same” (p. 659).</p>
   <p>Friedrich Nietzsche, writing in the 19th century, also denied that species are eternal. A species comes into being, and it can evolve into another (Sorgner, 2009, sec. 1.1).</p><p><b>So the laboratory found a label. It did not find out who Sam is.</b></p><div class="go"></div></div></div>`;
  const gs=[...el.querySelectorAll('.g')],tag=el.querySelector('.tag');let k=0;
  const paint=()=>{gs.forEach(g=>g.style.opacity=st[k][1](+g.dataset.i)?.08:1);tag.innerHTML=`${st[k][0]}<br><b>Bea is ${st[k][2]}.</b>`};paint();
  api.every(4200,()=>{k=(k+1)%3;paint()});
 }},
{id:'2.5',next:'Try it on Sam',scene:{cam:[-60,0],sam:null},kind:'foot-go',
 render(el,api){
  const halo=x=>`<ellipse cx="${x}" cy="${G-105}" rx="${x<800?225:140}" ry="150" fill="#fff" opacity=".62"/>`,xs=[205,320,445],sc=[.62,.92,1.25];
  const chain=xs.map((x,i)=>fig(3,x,G,sc[i])).join('')+`<path d="M205 ${G-104}Q260 ${G-190} 320 ${G-150}Q385 ${G-250} 445 ${G-196}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13"/>`;
  const C=['#f39a3d','#ef6a63','#c763c4','#6f78e4','#2aa7a4','#ffe27a'];let dots='',r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
  for(let i=0;i<30;i++)rnd();for(let i=0;i<190;i++){const head=i<70,leg=i>=160,a=rnd()*6.283,q=Math.sqrt(rnd()),x=head?q*36*Math.cos(a):leg?(i%2?-15:15)+(rnd()-.5)*10:(rnd()-.5)*(62+(i%3?0:26)),y=head?-150+q*34*Math.sin(a):leg?-46+rnd()*42:-100+rnd()*52;dots+=`<circle cx="${(1130+x).toFixed(1)}" cy="${(G+y).toFixed(1)}" r="${(3+rnd()*3.5).toFixed(1)}" fill="${C[i%6]}"><animateTransform attributeName="transform" type="translate" values="0 0;${(rnd()*16-8).toFixed(1)} ${(rnd()*14-7).toFixed(1)};0 0" dur="${(2+rnd()*2).toFixed(1)}s" repeatCount="indefinite"/></circle>`}
  el.innerHTML=layer(halo(325)+halo(1130)+chain+dots,[120,560,1200,280],'Left: a small, a medium, and a grown Sam joined by a thread. Right: a cloud of moving dots in the shape of Sam.')+`<h1>Then what makes you <i>you</i>?</h1>
   <p class="wide">If species is only a label, what must stay the same if <i>you</i> are to survive the upgrade? The Enlightenment left two answers, and transhumanists have inherited both (Hughes, 2010, pp. 635–636).</p>
   <div class="cols"><div><h2>A chain of memories</h2><p>For <b>John Locke</b>, you are the same person as long as memory connects you to your past. Transhumanist Max More agrees: a posthuman who remembers its former life, and how it changed, is still the same person.</p></div>
   <div><h2>A bundle without an owner</h2><p>For <b>David Hume</b>, the self is only “a bundle or collection of different perceptions,” always in motion. James Hughes, himself a transhumanist, also calls personal identity “a convenient illusion.”</p></div></div><div class="go"></div>`;
 }},
{id:'2.6',next:'What have we learned?',scene:{cam:[2560,300],sam:null},
 render(el,api){
  const P=[['Body','b'],['Childhood memories','m'],['Memories of you','m'],['Values','p'],['Feelings and moods','p'],['Sense of humor','p']],on=new Set(api.d.swap||[]);
  el.innerHTML=`<div class="split narrow"><div class="stack" style="align-items:center"><svg class="stage" style="max-height:47vh" viewBox="0 0 400 330" aria-hidden="true"></svg><div class="parts" role="group" aria-label="Parts of Sam">${P.map((p,i)=>`<button data-i="${i}">${p[0]}</button>`).join('')}</div></div>
   <div class="stack"><h1>How much of Sam can change?</h1><p>Sam accepts the clinic’s offer. <b>Click a part to replace it with an upgraded one,</b> one at a time. Is it still Sam?</p><dl class="verdicts" aria-live="polite"></dl><p class="end note" style="min-height:4.3em;max-width:none"></p><div class="go"></div></div></div>`;
  const svg=el.querySelector('svg'),v=el.querySelector('.verdicts'),end=el.querySelector('.end'),bs=[...el.querySelectorAll('.parts button')];
  const row=(c,t,b,x)=>`<div style="--c:${c}"><dt>${t}</dt><dd><b>${b}</b> ${x}</dd></div>`;
  const paint=()=>{const n=on.size,mem=[1,2].filter(i=>on.has(i)).length,pat=[1,2,3,4,5].filter(i=>on.has(i)).length;
    bs.forEach((b,i)=>b.setAttribute('aria-pressed',String(on.has(i))));
    const c=Cast.hue(2/11+n/6*9/11);
    svg.innerHTML=`<ellipse cx="200" cy="316" rx="${84}" ry="10" fill="${INK}" opacity=".14"/>`+[1,2].map((i,k)=>`<g transform="translate(${k?322:74} ${k?70:84})"><circle r="40" fill="${on.has(i)?'#2aa7a4':'#fffdf6'}" stroke="${INK}" stroke-width="3.500"/><circle cx="${k?-38:38}" cy="42" r="7" fill="${on.has(i)?'#2aa7a4':'#fffdf6'}" stroke="${INK}" stroke-width="3"/>${k?`<path d="M-14 12a8 8 0 0 1 28 0M-8-10a8 8 0 1 0 16 0a8 8 0 1 0-16 0" fill="none" stroke="${INK}" stroke-width="4"/>`:`<path d="M-18 14v-16l18-15 18 15v16z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`}</g>`).join('')+fig(on.has(0)?10:3,200,316,1.95,{color:c,flat:on.has(4)&&!on.has(5)});
    v.innerHTML=row('#f39a3d','Locke and More: does memory connect Sam to the past?',mem===0?'Yes, still Sam.':mem===1?'Only in part.':'No, the chain is broken.',mem===0?(on.has(0)?'A new body changes nothing.':'Every memory is in place.'):mem===1?'One link remains.':'This person cannot remember being Sam.')
     +row('#6f78e4','<i>Transhumanist FAQ</i>: does the pattern of memories, values, and emotions survive?',pat===0?'Yes.':pat<4?'Mostly, or maybe not.':pat<5?'Barely.':'No.',pat===0?'The pattern is whole.':pat<5?'The FAQ names no exact limit.':'Nothing of the old pattern is left.')
     +row('#c763c4','Hume and Hughes: was there ever one fixed Sam?','No.',n?'There was none before the change either.':'There is only a bundle that keeps changing.');
    end.innerHTML=n?`The answer depends on the theory, not on the technology. Susan Schneider, a transhumanist, doubts that theories of continuity can guarantee survival through radical upgrades (Hughes, 2010, pp. 635–636).${n===6?' <b>At which click did you lose Sam?</b>':''}`:'The verdicts are our application of the theories in Hughes (2010, pp. 635–636).'};
  bs.forEach((b,i)=>b.onclick=()=>{on.has(i)?on.delete(i):on.add(i);api.d.swap=[...on];api.save();paint()});paint();
 }},
{id:'2.7',next:'Next letter',scene:{cam:[900,0],sam:1640},kind:'foot-go',
 render(el,api){el.innerHTML=ArgumentMap(2)+'<div class="go"></div>'}}
]});
})();
