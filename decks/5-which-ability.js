(function(){
const {fig,look,INK,hue,mix}=Cast,{layer,G,sheep}=Street;
const crest=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#2b6f8f"/><path d="M20 8q11 13 11 19a11 11 0 0 1-22 0q0-6 11-19z" fill="#fff"/></svg>`;
/* people join if they see enough others join; in a crowd they see less of each other */
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
const memo={};
function coop(n,late){const key=n+'|'+late;if(memo[key]!=null)return memo[key];let tot=0;const M=40;
  for(let q=1;q<=M;q++){const r=rng(q*7919+13);for(let i=0;i<9;i++)r();const g=()=>Math.sqrt(-2*Math.log(r()))*Math.cos(6.2832*r()),m=Math.min(n,1500);
   const th=Array.from({length:m},()=>Math.min(1,Math.max(0,.45+.2*g()))),s=Math.min(1,150/n);let c=.6;for(let t=0;t<60;t++)c=th.filter(x=>c>=x+.35*(1-s)+(late?.2:0)).length/m;tot+=c}
  return memo[key]=tot/M}
window.PastureModel=coop;

Engine.chapter({n:5,title:'Which ability do we need?',accent:'#2b6f8f',slides:[
{id:'5.1',next:'Why is this so hard?',scene:{cam:[-4860,0],sam:-3400,crowd:[[10,-3560]]},
 render(el,api){
  el.innerHTML=`<div class="split"><div class="post"></div><div class="stack" style="align-self:start;padding-top:2vh"><h1>The reservoir is low</h1><div class="stack after"></div><div class="go"></div></div></div>`;
  const a=el.querySelector('.after');a.innerHTML='<p>The street has never been so strong, healthy, and clever. Then a letter reaches every house on the same day.</p>';
  Letter(el.querySelector('.post'),api,{no:5,look:'water',color:'#2b6f8f',to:'To every household',crest,from:'Town Waterworks',dept:'Urgent notice',
   onopen(){a.innerHTML=`<p>Next door, the sprinkler is still running. Why should <i>you</i> save water, if others do not?</p><p>The upgrades do not help here. Everyone can calculate the problem perfectly. What is missing is the will to act together.</p><p>For Persson and Savulescu (2010, p. 660), this is the change we need most urgently: not a stronger body or mind, but a <b>moral</b> improvement of human nature.</p>`},
   body:`<p>Dear neighbors,</p><p>The reservoir is almost empty. If everyone uses <b>one third less</b>, there will be enough water for all.</p><p>If only a few of you save water, it will make no difference.</p><p>Saving is voluntary. Nobody will check.</p><p>Thank you for your cooperation.</p>`});
 }},
{id:'5.2',next:'Test it on the pasture',scene:{cam:[-6000,0],sam:null},kind:'foot-go',
 render(el){
  el.innerHTML=layer([1,2,5,4,3,6,8].map((i,k)=>fig(i,560+k*76,G,i===8?.95:1.12)).join('')+`<path d="M420 ${G+10}q380 60 760 0" fill="none" stroke="#fffdf6" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/>`,[400,600,800,250])+`<h1>A mind built for 150 people</h1>
   <p class="wide">For most of history, humans lived in communities of about 150 and could only affect what was near. Persson and Savulescu (2010, pp. 660–662) argue that our moral feelings still fit that world. Three habits remain.</p>
   <div class="cols c3"><div><h2>Doing over allowing</h2><p>We find it worse to cause harm than to let it happen. This is the <b>act-omission doctrine</b>. In a large group, we also feel less responsible.</p></div>
   <div><h2>Now over later</h2><p>We care more about what happens soon. This is the <b>bias toward the near future</b>. We are even relieved when something bad is only postponed.</p></div>
   <div><h2>Us over them</h2><p>Our <b>altruism is limited</b>. We help family and friends, and we return favors. Strangers and large numbers of people move us much less.</p></div></div><div class="go"></div>`;
 }},
{id:'5.3',next:'What if they also have power?',scene:{cam:[-7000,0],sam:null},
 render(el,api){
  const N=[12,50,150,400,1000,5000],s=api.d.past||{n:0,l:false};
  el.innerHTML=`<svg class="layer grass" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg><h1>The shared pasture</h1>
   <p class="wide">Herders share one field. If nobody cuts back, the grass will die and everyone will lose. Each herder joins in only after seeing enough others do so. This is the <b>tragedy of the commons</b> (Persson & Savulescu, 2010, pp. 664–665). <b>Add more herders.</b></p>
   <div class="split" style="flex:none;align-items:start"><div class="stack"><div class="slide"><label for="hn"></label><span>12</span><input id="hn" type="range" min="0" max="5" value="${s.n}"><span>5,000</span></div><div class="pick"><button class="lt">The harm comes only to their grandchildren</button></div></div><div class="msg stack" aria-live="polite"></div></div><div class="go"></div>`;
  const sl=el.querySelector('#hn'),lb=el.querySelector('label'),lt=el.querySelector('.lt'),msg=el.querySelector('.msg'),lay=el.querySelector('.layer');let late=s.l;if(Street.phone())lay.setAttribute('viewBox','150 560 1300 300');
  const paint=()=>{const n=N[+sl.value],c=coop(n,late),ok=c>.5;api.d.past={n:+sl.value,l:late};api.save();lb.textContent=`${n.toLocaleString('en-US')} herders`;sl.setAttribute('aria-valuetext',lb.textContent);lt.setAttribute('aria-pressed',String(late));
   const gr=mix('#c9ac78','#8cc47c',ok?1:.05),k=[3,5,7,9,12,16][+sl.value];
   lay.innerHTML=`<path d="M-200 ${G+4}q1000-46 2000 0v200h-2000z" fill="${gr}" style="transition:fill .6s"/>`+Array.from({length:k},(_,i)=>{const x=170+(i+.5)*1260/k;return (ok||i%3===0?sheep(x+34,G+22+(i%2)*26,ok?1.05:.85):'')+fig([1,2,4,5,6,3][i%6],x-26,G+6+(i%2)*26,.84,{sad:!ok})}).join('')+(ok?Array.from({length:26},(_,i)=>`<path d="M${120+i*54} ${G+46+(i*37)%40}q-4-14-10-17m10 17q2-15 9-19" fill="none" stroke="#5f9e58" stroke-width="4" stroke-linecap="round"/>`).join(''):'');
   msg.innerHTML=ok?`<p><b>${Math.round(c*100)}% cut back, and the grass survives.</b> ${n<=150?'People know one another. They can see who helps and who takes a free ride.':'It still holds, but trust is getting thin.'}</p>`:`<p><b>Cooperation collapses, and the field turns brown.</b> ${late?(n<=150?'Even neighbors who know each other give up when the harm lies far in the future.':'Too many strangers, and the harm seems far away.'):'Among strangers, nobody sees enough others joining in.'} These are the same kind of people as before.</p>`;
   msg.innerHTML+=`<p class="note">Our own small model. It assumes that people in crowds see less of what others do.</p>`};
  sl.oninput=paint;lt.onclick=()=>{late=!late;paint()};paint();
 },kind:'foot-go'},
{id:'5.4',next:'Do we have any moral strength?',scene:{cam:[-1300,0],sam:null},kind:'foot-go',
 render(el){
  el.innerHTML=layer(`<path d="M430 ${G-88}H1180" stroke="${mix(hue(0),'#ffffff',.05)}" stroke-width="15" stroke-linecap="round"/><circle cx="1196" cy="${G-88}" r="17" fill="${mix(hue(0),'#ffffff',.35)}"/>`+fig(1,400,G,1.35)+`<path transform="translate(400 ${G-88}) scale(1.100)" d="M0 12c-15-13-9-21-3-19q3 1 3 4q0-3 3-4c6-2 12 6-3 19z" fill="#c0392f"/><circle cx="1290" cy="${G-88}" r="58" fill="#8fd0dc"/><path d="M1248 ${G-108}q24-24 44-8q6 22-14 26q-8 18-24 6zM1300 ${G-76}q24-16 38 0q-6 24-26 26q-14-8-12-26z" fill="#7cba83"/>`,[320,620,1060,230],'A small person with a very long arm that reaches the whole Earth')+`<h1>Small hearts, long arms</h1>
   <div class="cols"><div><h2>Technology extends our reach</h2><p>It has always been easier to harm than to help. You can injure more people in a minute than you could ever save. Science multiplies this difference. Today a small group, or even one person, could kill millions with a biological weapon (Persson & Savulescu, 2010, pp. 662–663).</p></div>
   <div><h2>Progress is not guaranteed</h2><p>Transhumanists inherited the Enlightenment’s faith in progress. Some, like Ray Kurzweil, call a better future inevitable. Others see extinction as a real risk. Hughes finds the second view closer to science (2010, pp. 631–633).</p></div></div>
   <p class="wide">So a more powerful humanity is not automatically a safer one. In 2003, astronomer Martin Rees gave our civilization a fifty-fifty chance of surviving this century (in Persson & Savulescu, p. 666).</p><div class="go"></div>`;
 }},
{id:'5.5',next:'Could we strengthen it?',scene:{cam:[100,0],sam:null},kind:'foot-go',
 render(el){
  const coin=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#ffd24d" stroke="${INK}" stroke-width="4"/>`;
  el.innerHTML=layer(fig(6,480,G,1.45)+fig(3,1080,G,1.45,{flat:1})+Array.from({length:9},(_,i)=>coin(570+(i%3)*36,G-18-Math.floor(i/3)*36)).join('')+coin(980,G-18),[380,560,820,280],'One player keeps nine coins and offers Sam one')+`<h1>A deal you would refuse</h1>
   <p class="wide">A stranger receives $100 and must share it with Sam. The stranger offers $10. If Sam says no, both get nothing. Ten dollars are better than none, so what will Sam do?</p>
   <p class="wide">Sam will probably refuse, and so would you. In this <b>ultimatum game</b>, people everywhere turn down offers far below an equal share. They would rather punish unfairness than take the money (Persson & Savulescu, 2010, p. 662). <span class="note">(The amounts are ours.)</span></p>
   <p class="wide">So we do have a strong <b>sense of fairness</b>. It could save the reservoir and the pasture. But it grows weaker when others are anonymous, and when the people who benefit are not born yet (p. 665).</p><div class="go"></div>`;
  look(el.querySelector('.layer'),780);
 }},
{id:'5.6',next:'What could go wrong?',scene:{cam:[1900,330],sam:null},
 render(el){
  el.innerHTML=`<h1>Should we enhance morality itself?</h1>
   <p class="wide">Education has taught us to respect all humans equally, but it has not made us care enough. Persson and Savulescu therefore want to explore <b>moral enhancement</b> by biomedical means (2010, pp. 666–668).</p>
   <div class="cols"><div><h2>Why they think it is possible</h2><p>Moral feelings partly have a biological basis:</p><p style="margin-top:.4em"><b>Fairness:</b> identical twins who grew up apart respond alike in the ultimatum game.</p><p style="margin-top:.4em"><b>Aggression:</b> the brain chemical serotonin seems to reduce it.</p><p style="margin-top:.4em"><b>Trust:</b> the hormone oxytocin seems to support bonding and care.</p></div>
   <div><h2>What the goal is</h2><p>The word “human” has two opposites. <b>Nonhuman</b> means belonging to another species. <b>Inhuman</b> means cruel and heartless.</p><p style="margin-top:.4em">Sam may be nonhuman, but is not inhuman. For Persson and Savulescu, only the second meaning matters. We should become more human in the moral sense, even if we stop being human in the biological one (p. 656).</p></div></div>
   <p class="wide">They admit that these findings are “a long way” from a working treatment, and that it may come too late to help.</p><div class="go"></div>`;
 }},
{id:'5.7',next:'What have we learned?',scene:{cam:[-1000,0],sam:null},kind:'foot-go',
 render(el){
  el.innerHTML=layer(`<g transform="translate(330 0)">${fig(4,0,G,1.25)}<path d="M-30 ${G-62}q-46-60-22-120M-52 ${G-182}l-16 18M-52 ${G-182}l20 14" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`+[1,5,11].map((i,k)=>fig(i,720+k*90,G,1.1)).join('')+[2,6,9].map((i,k)=>fig(i,1200+k*85,G+(-k*26),1)+`<rect x="${1160+k*85}" y="${G-k*26}" width="80" height="${k*26+2}" fill="#fffdf6"/>`).join(''),[200,560,1280,270])+`<h1>Three doubts</h1>
   <div class="cols c3"><div><h2>Who starts?</h2><p>The people who need moral improvement are the ones who must use it wisely. Persson and Savulescu raise this <b>bootstrapping problem</b> themselves (2010, p. 668).</p></div>
   <div><h2>Who chooses the ability?</h2><p>Wolbring asks who decides which abilities count, and why (2008, p. 36). We can ask this about moral abilities too. Would obedience be on the list?</p></div>
   <div><h2>Is there one ideal?</h2><p>For Bostrom, humans “differ widely in their conceptions of what their own perfection would consist in.” Nietzsche agrees (Sorgner, 2009, sec. 1.3).</p></div></div>
   <p class="wide">The last two doubts are not aimed at moral enhancement by the authors. We apply their questions to it.</p><div class="go"></div>`;
 }},
{id:'5.8',next:'Next letter',scene:{cam:[900,0],sam:1640,crowd:[[10,2060],[9,2160],[11,1360]]},kind:'foot-go',
 render(el){el.innerHTML=ArgumentMap(5)+'<div class="go"></div>'}}
]});
})();
