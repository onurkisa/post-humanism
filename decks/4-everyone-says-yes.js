(function(){
const {fig,look,INK,hue}=Cast,{layer,G}=Street;
const crest=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3a17 17 0 1 0 .01 0z" fill="#3f9d9b"/><path d="M20 30V12M12 19l8-8 8 8" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const I=b=>`<g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${b}</g>`;
const pill=I('<g transform="rotate(-35 50 50)"><rect x="16" y="33" width="68" height="34" rx="17" fill="#fff"/><path d="M50 33h17a17 17 0 0 1 0 34H50z" fill="#6f78e4"/></g>');
const ITEMS=[[.2,.5,I('<circle cx="28" cy="54" r="17" fill="#fff"/><circle cx="72" cy="54" r="17" fill="#fff"/><path d="M45 52q5-5 10 0M11 50L6 40M89 50l5-10"/>'),'glasses'],
 [.12,.5,I('<path d="M50 84C10 56 12 22 34 22q11 0 16 12q5-12 16-12c22 0 24 34-16 62z" fill="#ef6a63"/><path d="M22 52h15l7-14 11 24 7-10h16" stroke="#fff"/>'),'pacemaker'],[.28,.52,pill,'pill: disorder'],
 [.5,.94,I('<path d="M8 50q42-46 84 0q-42 46-84 0z" fill="#ffe27a"/><path d="M50 28q-13 22 0 44q13-22 0-44z" fill="#1d1b3a"/>'),'night vision'],[.52,.74,pill,'pill: exam'],
 [.5,.63,I('<g transform="rotate(45 50 50)"><rect x="38" y="22" width="24" height="46" rx="4" fill="#fff"/><path d="M38 46h24v18a4 4 0 0 1-4 4H42a4 4 0 0 1-4-4z" fill="#2aa7a4"/><path d="M50 68v24M50 22V10M40 10h20"/></g>'),'vaccine']];

/* street model: 100 people, 20 years. The bar follows the average ability. */
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
const PEOPLE=(()=>{const r=rng(20261),gs=()=>Math.sqrt(-2*Math.log(r()))*Math.cos(6.2832*r());for(let i=0;i<50;i++)r();return Array.from({length:100},()=>({a:100+15*gs(),inc:Math.exp(.8*gs())}))})();
function run(drop,sub){const has=PEOPLE.map(()=>false);let p=4;const out=[];
  for(let t=0;t<=20;t++){PEOPLE.forEach((q,i)=>{if(q.inc>=(q.inc<1?p*(1-sub):p))has[i]=true});
    const bar=PEOPLE.reduce((s,q,i)=>s+q.a+(has[i]?30:0),0)/100-20;
    out.push(PEOPLE.map((q,i)=>has[i]?2:q.a>=80&&q.a<bar?1:0));p*=1-drop}
  return out}
window.StreetModel=run;
const cnt=(y,v)=>y.filter(x=>x===v).length;

Engine.chapter({n:4,title:'What if everyone says yes?',accent:'#f39a3d',slides:[
{id:'4.1',next:'How can health become a defect?',scene:{cam:[1950,0],sam:null,crowd:[[10,3250],[9,3335],[11,3430]]},
 render(el,api){
  el.innerHTML=`<div class="split"><div class="post"></div><div class="stack" style="align-self:start;padding-top:2vh"><h1>Nothing has changed, and everything has</h1><div class="stack after"></div><div class="go"></div></div></div>`;
  const a=el.querySelector('.after');a.innerHTML='<p>Some years have passed. You have not answered the clinic yet, but most of your neighbors have. They said yes. Now the clinic sends you the result of your yearly checkup.</p>';
  Letter(el.querySelector('.post'),api,{no:4,look:'clinic',color:'#3f9d9b',to:'To you: health review',crest,from:'Meridian Clinic',dept:'Annual health review',stamp:'UNENHANCED',
   onopen(){a.innerHTML=`<p>Last year, the same results meant “healthy.” Your body is the same. The street is not.</p><p>This is Wolbring’s prediction (2008, p. 35). Billions of people who count as able today will count as impaired, “not because their bodies have changed, but precisely because they have not changed their bodies.”</p><p>How can that happen?</p>`},
   body:`<dl><dt>Heart</dt><dd>as last year</dd><dt>Eyesight</dt><dd>as last year</dd><dt>Memory</dt><dd>as last year</dd><dt>Diagnosis</dt><dd>see stamp</dd></dl><p>We are sorry. Your condition is common, and it can be treated.</p><p style="padding-bottom:2.2em">We have kept our offer open.</p>`});
 }},
{id:'4.2',next:'Move the line yourself',scene:{cam:[1420,0],sam:null},kind:'foot-go',
 render(el){
  const mark=(x,y,l)=>`<path d="M${x-150} ${G-y}H${x+150}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><text x="${x+146}" y="${G-y-12}" text-anchor="end" font-size="23" font-weight="700">${l}</text>`;
  el.innerHTML=layer(`<g fill="#fffdf6">${[330,800,1270].map(x=>`<rect x="${x-180}" y="${G-272}" width="360" height="290" rx="10"/>`).join('')}</g>`+[[330,60],[800,130],[1270,222]].map(([x,y])=>fig(1,x-108,G,1.05,{flat:y>200})+mark(x,y,'healthy from here')).join(''),[130,515,1340,320],'The same person three times. The line for healthy rises from the knees to the chest to above the head.')+`<h1>How a healthy body becomes defective</h1>
   <div class="cols c3"><div><h2>1. The medical model</h2><p>You are healthy if your body works in the species-typical way. Medicine fixes what falls below.</p></div>
   <div><h2>2. Medicalization</h2><p>Normal variation is relabeled as disease. By one calculation, newer definitions label 75% of US adults as diseased.</p></div>
   <div><h2>3. The transhumanist model</h2><p>Health now means maximum enhancement. Every human is “limited, defective and in need of constant improvement.”</p></div></div>
   <p class="wide">Wolbring (2008, pp. 33–34) describes this path. At its end, enhancement counts as therapy, and the difference between repairing and exceeding is gone.</p><div class="go"></div>`;
 }},
{id:'4.3',next:'Why did nobody object?',scene:{cam:[1900,330],sam:null},
 render(el,api){
  const H=430,Y=v=>H-40-v*(H-80),x=i=>62+i*106;
  el.innerHTML=`<div class="split art"><svg class="stage" viewBox="0 0 740 ${H+30}" aria-label="Six interventions as arrows, and a line marked normal"></svg><div class="stack"><h1>“Normal” can move</h1>
   <p>Each arrow is something people do to their bodies. If it ends at the line, it is <b style="color:#0c6b69">treatment</b>. If it goes past the line, it is <b style="color:#a3306f">enhancement</b>.</p><p><b>Drag the line slowly to the top.</b></p><div class="msg stack" style="min-height:8em" aria-live="polite"></div><div class="go"></div></div></div>`;
  const svg=el.querySelector('svg.stage'),msg=el.querySelector('.msg');
  svg.innerHTML=`<rect x="-10" y="0" width="760" height="${H+30}" rx="12" fill="#fffdf6" opacity=".85"/>`+ITEMS.map((t,i)=>`<g class="ar" data-i="${i}"><path d="M${x(i)} ${Y(t[0])}V${Y(t[1])+12}" stroke-width="16" stroke-linecap="round"/><path d="M${x(i)-20} ${Y(t[1])+16}L${x(i)} ${Y(t[1])-8}L${x(i)+20} ${Y(t[1])+16}z" stroke-width="6" stroke-linejoin="round"/><g transform="translate(${x(i)-24} ${Y(t[0])+10}) scale(.48)">${t[2]}</g><text x="${x(i)}" y="${Y(t[0])+76}" text-anchor="middle" font-size="16">${t[3]}</text></g>`).join('')
   +`<g class="u grab" role="slider" tabindex="0" aria-label="Normal" aria-valuemin="6" aria-valuemax="96"><rect y="-24" width="740" height="48" fill="transparent"/><path class="theline" d="M8 0H688"/><circle cx="702" r="16" fill="#fff" stroke="${INK}" stroke-width="7"/><text x="708" y="-28" text-anchor="end" font-size="22" font-weight="700">normal</text></g>`;
  const u=svg.querySelector('.u');let v=api.d.usual||.5;
  const paint=()=>{u.setAttribute('transform',`translate(0 ${Y(v)})`);u.setAttribute('aria-valuenow',Math.round(v*100));let n=0;
   svg.querySelectorAll('.ar').forEach(g=>{const e=ITEMS[g.dataset.i][1]>v+.04;n+=e;g.querySelectorAll(':scope>path').forEach(p=>{p.setAttribute('stroke',e?'#c4559a':'#2aa7a4');p.setAttribute('fill',e?'#c4559a':'#2aa7a4');p.style.transition='stroke .2s,fill .2s'})});
   msg.innerHTML=n===0?'<p><b>Now everything is treatment.</b> Even night vision only brings you up to normal. Anyone without it has a defect. This is the transhumanist model of health.</p><p>Nobody’s body changed. Only the line did.</p>':n===6?'<p>With the line this low, even glasses count as an upgrade.</p>':v>.53?`<p><b>${n} of 6 still count as enhancement.</b> The others have become treatment. This is medicalization: healthy people now fall below the line and need a product.</p>`:`<p><b>${n} of 6 count as enhancement.</b> This is roughly where many people draw the line today. (The positions are our illustration.)</p>`};
  const set=n=>{v=Math.max(.06,Math.min(.96,n));api.d.usual=v;api.save();paint()};
  api.drag(svg,u,p=>set((H-40-p.y)/(H-80)));
  u.addEventListener('keydown',e=>{const k={ArrowUp:.06,ArrowRight:.06,ArrowDown:-.06,ArrowLeft:-.06}[e.key];if(k){e.preventDefault();e.stopPropagation();set(v+k)}});paint();
 }},
{id:'4.4',next:'Who will be left behind?',scene:{cam:[1900,330],sam:null},
 render(el){
  el.innerHTML=`<h1>Why did nobody object?</h1>
   <p class="wide">In 2001, the NBIC workshop chose “improving human performance” as its goal. This affects almost everyone, yet the public hardly reacted. Tiny robots called nanobots caused far more alarm. Wolbring, who took part in the workshop, wants to know why (2008, pp. 25, 29–33).</p>
   <div class="split" style="flex:none;grid-template-columns:.85fr 1.15fr"><div class="stack" style="gap:.2em"><p style="font-family:var(--serif);font-weight:650;font-size:4.2em;line-height:.95">60+</p><p>times “productivity” appears in the report</p><p style="font-family:var(--serif);font-weight:650;font-size:3.5em;line-height:.95;margin-top:.15em">54</p><p>times “efficiency” appears</p></div>
   <div class="stack"><h2>The report spoke our language</h2><p>The report praised abilities that society already admires. People who are used to ranking each other by ability see nothing strange in wanting more of it. For Wolbring, ableism is one of the most accepted prejudices of all.</p>
   <h2>Then the target moved up</h2><p>In its <b>transhumanized</b> form, ableism no longer looks down only on disabled people. It sees every body as deficient if it has not been improved beyond the species-typical (p. 32).</p></div></div><div class="go"></div>`;
 }},
{id:'4.5',next:'Run the street forward',scene:{cam:[1900,330],sam:null},
 render(el){
  const ax=`<path d="M20 170H440" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><text x="440" y="196" text-anchor="end" font-size="18">more ability</text><text x="20" y="196" font-size="18">less</text>`;
  const bell=(m,s,h)=>{let d='';for(let x=20;x<=440;x+=6)d+=`${d?'L':'M'}${x} ${(168-h*Math.exp(-((x-m)**2)/(2*s*s))).toFixed(1)}`;return d};
  el.innerHTML=`<h1>A jump or a slope?</h1><p class="wide">What does a street look like when enhancement is for sale? Two of our authors expect different pictures.</p>
   <div class="cols"><div class="stack"><svg viewBox="0 0 460 200" style="max-height:24vh" role="img" aria-label="Two separate hills"><path d="${bell(125,36,118)}z" fill="#f39a3d" opacity=".75"/><path d="${bell(345,32,92)}z" fill="#2aa7a4" opacity=".8"/>${ax}<text x="125" y="34" text-anchor="middle" font-size="19" font-weight="700">have-nots</text><text x="345" y="56" text-anchor="middle" font-size="19" font-weight="700">haves</text></svg><h2>Wolbring: a jump</h2><p>You either have an enhancement or you do not. This creates an <b>ability divide</b> within countries and, even more, between rich and poor countries. No society can afford to enhance everyone (2008, p. 35).</p></div>
   <div class="stack"><svg viewBox="0 0 460 200" style="max-height:24vh" role="img" aria-label="One wide hill"><defs><linearGradient id="gr"><stop offset=".1" stop-color="#f39a3d"/><stop offset=".9" stop-color="#2aa7a4"/></linearGradient></defs><path d="${bell(230,92,112)}z" fill="url(#gr)" opacity=".8"/>${ax}</svg><h2>Bostrom: a slope</h2><p>People will be modified in many different ways and degrees. The enhanced and the unenhanced will overlap in one <b>continuum</b>, not split into two species (2005, pp. 207–208).</p></div></div>
   <p class="wide">Persson and Savulescu see the money problem too. Life extension would probably go first to the richest countries, where people already live almost twice as long as in the poorest (2010, p. 668).</p><div class="go"></div>`;
 }},
{id:'4.6',next:'Can the law protect us?',scene:{cam:[-1000,330],sam:null},
 render(el,api){
  const s=api.d.sim||{d:3,s:0};
  el.innerHTML=`<div class="split art"><div class="stack"><svg class="stage" style="max-height:62vh" viewBox="0 0 640 430" role="img" aria-label="One hundred neighbors"></svg></div>
   <div class="stack"><h1>One street, twenty years</h1><p>One hundred neighbors can buy one upgrade. As more people have it, the bar for “able enough” rises with the average. <b>Move the two sliders.</b></p>
   <div class="slide"><label for="dr">How fast does the price fall?</label><span>slowly</span><input id="dr" type="range" min="2" max="20" value="${s.d}"><span>fast</span></div>
   <div class="slide"><label for="sb">How much do the poorer half get paid for?</label><span>nothing</span><input id="sb" type="range" min="0" max="90" step="10" value="${s.s}"><span>90%</span></div>
   <div class="msg" style="min-height:6.6em" aria-live="polite"></div><div class="go"></div></div></div>`;
  const svg=el.querySelector('svg'),msg=el.querySelector('.msg'),dr=el.querySelector('#dr'),sb=el.querySelector('#sb');
  const one=(k)=>k===2?['#2aa7a4','#1c7d7b']:k===1?['#1d1b3a','#1d1b3a']:['#f3a25a','#c97b3a'];
  const draw=(y,t)=>{svg.innerHTML=`<rect width="640" height="430" rx="12" fill="#fffdf6" opacity=".9"/><text x="24" y="38" font-size="23" font-weight="700">Year ${t}</text>`+y.map((k,i)=>{const c=one(k),px=38+(i%20)*29.7,py=78+Math.floor(i/20)*56;return `<g transform="translate(${px} ${py})"><circle r="8" fill="${c[0]}"/><path d="M-10 32v-13a9 9 0 0 1 9-8h2a9 9 0 0 1 9 8v13z" fill="${c[0]}"/>${k===1?'<path d="M-5 21h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>':''}</g>`}).join('')
    +[[2,'upgraded'],[0,'not upgraded, still “able”'],[1,'“not able enough” now']].map(([k,l],i)=>`<g transform="translate(${[34,176,424][i]} 392)"><circle r="9" fill="${one(k)[0]}"/><text x="17" y="6" font-size="17.500">${cnt(y,k)} ${l}</text></g>`).join('')};
  let hist,t=0;
  const tell=()=>{const e=hist[20],left=cnt(e,1),peak=Math.max(...hist.map(y=>cnt(y,1))),sub=+sb.value,base=cnt(run(dr.value/100,0)[20],1);
   msg.innerHTML=(left===0?`<p><b>In the end, nobody is left behind.</b> In the worst year, however, ${peak} neighbors counted as not able enough.</p>`:`<p><b>${left} neighbors now count as “not able enough.”</b> Their bodies are the same as twenty years ago.</p>`)
    +(sub&&left>base?`<p>Without any support, it would have been ${base}. Support helped some people to buy, and that raised the bar for those who still could not.</p>`:sub&&left<base?`<p>Without support, it would have been ${base}.</p>`:left?'<p>This looks like Wolbring’s divide: a private choice for some, a new disability for others.</p>':'')+'<p class="note">An invented model with invented numbers. That the bar follows the average is our assumption.</p>'};
  const go=(quick)=>{hist=run(dr.value/100,sb.value/100);api.d.sim={d:+dr.value,s:+sb.value};api.save();if(quick||api.reduced()){t=20;draw(hist[20],20);tell()}else{t=0;draw(hist[0],0)}};
  api.every(130,()=>{if(t<20){t++;draw(hist[t],t);if(t===20)tell()}});
  dr.oninput=sb.oninput=()=>go(true);go(false);
 }},
{id:'4.7',next:'What have we learned?',scene:{cam:[-3080,0],sam:null,crowd:[[4,-1620],[10,-1700]]},kind:'foot-go',
 render(el){
  el.innerHTML=`<h1>Is the law enough?</h1>
   <p class="wide">Some critics expect worse than a new diagnosis. George Annas and two coauthors warn that posthumans may see “normal” humans as inferior, or humans may strike first. They want species-altering experiments banned (in Bostrom, 2005, pp. 206–207).</p>
   <div class="cols"><div><h2>Bostrom: laws and tolerance</h2><p>The tallest 90% could gang up on the shortest 10%, but they do not. Laws and institutions hold unequal people together. Unfair treatment of modified or unmodified people is a social problem and needs social remedies, not a ban (pp. 207–208).</p></div>
   <div><h2>Wolbring: change what we admire</h2><p>People who cannot afford or do not want upgrades become the <b>techno-poor impaired</b>. They face bad labels and discrimination. Unless we deal with ableism itself, equality will not last (2008, pp. 35–36).</p></div></div>
   <p class="wide">The two are not simply opposed. Bostrom protects your rights. Wolbring asks whether you will still be <i>respected</i>. <span class="note">(Our reading.)</span></p><div class="go"></div>`;
 }},
{id:'4.8',next:'Next letter',scene:{cam:[900,0],sam:1640,crowd:[[10,2060],[9,2160],[11,1360]]},kind:'foot-go',
 render(el){el.innerHTML=ArgumentMap(4)+'<div class="go"></div>'}}
]});
})();
