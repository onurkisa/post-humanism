(function(){
const {fig,look,INK,hue}=Cast,{layer,G}=Street;
const crest=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#6c63cf"/><path d="M20 7l3.500 9.500L33 20l-9.500 3.500L20 33l-3.500-9.500L7 20l9.500-3.500z" fill="#fff"/></svg>`;

Engine.chapter({n:7,title:'Why would we want this?',accent:'#6c63cf',slides:[
{id:'7.1',next:'Is wanting more a mistake?',scene:{cam:[-900,0],sam:null},
 render(el,api){
  el.innerHTML=`<div class="split"><div class="post"></div><div class="stack" style="align-self:start;padding-top:2vh"><h1>A letter from far away</h1><div class="stack after"></div><div class="go"></div></div></div>`;
  const a=el.querySelector('.after');a.innerHTML='<p>It is evening. The last envelope has no stamp, and the date on it must be a mistake.</p>';
  Letter(el.querySelector('.post'),api,{no:7,look:'future',color:'#6c63cf',to:'To my ancestor',crest,from:'Your descendant',dept:'March 3, 2326',
   onopen(){a.innerHTML=`<p>The writer has a good question. Sorgner (2009, sec. 2) looked for an answer in transhumanist papers. They do not explain <i>why</i> they hold their values, or why they want posthumans to exist.</p><p>We have heard what is offered, who might suffer, and who might decide. A reason is still missing.</p>`},
   body:`<p>Dear ancestor,</p><p>We are well. Nobody here is ill or forgetful, and we are only sad when we choose to be.</p><p>We know that you once received an offer. Your reply made us what we are.</p><p>There is one thing that we cannot find in our archives, and we never forget anything:</p><p><b>What did you want for us?</b></p>`});
 }},
{id:'7.2',next:'Where do reasons end?',scene:{cam:[-7000,330],sam:null},
 render(el){
  el.innerHTML=`<h1>Is nature a gift?</h1>
   <div class="voices"><div class="say"><h2>Leon Kass: respect what you were given</h2><p>We owe “a particular regard and respect for the special gift that is our own given nature.” If we master it completely, we will lose our love and longing. Humanity may end up as “a contented cow.”</p></div>
   <div class="say r"><h2>Bostrom: some gifts are poisoned</h2><p>Cancer, malaria, and dementia are natural too, and so are murder and racism. What is natural is not always good. We may reform ourselves according to humane values.</p></div>
   <div class="say"><h2>Kass: remember <i>Brave New World</i></h2><p>In Huxley’s novel, everyone is comfortable and nobody is free or deep. For Kass, this is where the technical control of human nature leads.</p></div>
   <div class="say r"><h2>Bostrom: that is not enhancement</h2><p>The people in the novel are not posthuman. Their minds were made smaller on purpose, by rulers who left them no choice.</p></div></div>
   <p class="wide" style="margin-top:.8em">Bostrom admits part of Kass’s point: “Not all change is progress.” So nature cannot tell us which changes are good, and technology cannot either. We need reasons. <span class="note">(Bostrom, 2005, pp. 204–206, who also reports Kass’s view.)</span></p><div class="go"></div>`;
 }},
{id:'7.3',next:'What does this show?',scene:{cam:[300,330],sam:null},
 render(el,api){
  const R=[['Accept: I want to live longer.',['I would have more time for the things I love.','A life full of love and discovery is a good life.','A good life is worth wanting.']],['Accept: I want a sharper mind.',['I would understand the world better.','Knowing the truth is better than being wrong.','Truth matters.']],['Refuse: we should not play with nature.',['We could destroy something precious.','What was given to us deserves respect.','Some things are sacred.']],['Refuse: it would be unfair to others.',['Some would be treated as less than others.','Every person deserves equal respect.','People matter equally.']]];
  let k=api.d.why??null,d=api.d.whyd||0;
  el.innerHTML=`<div class="split" style="grid-template-columns:.9fr 1.1fr;align-items:start;padding-top:1vh"><div class="stack"><h1>Keep asking why</h1><p>Your descendant wants a reason. <b>Choose the answer closest to yours. Then keep asking “Why?”</b></p><div class="stack pick" role="group" aria-label="Your answer" style="align-items:stretch">${R.map((r,i)=>`<button data-r="${i}" style="text-align:left">${r[0]}</button>`).join('')}</div><div class="go"></div></div><div class="stack"><div class="chain" aria-live="polite"></div><div><button class="btn ask" style="background:#6c63cf">Why?</button></div></div></div>`;
  const ch=el.querySelector('.chain'),ask=el.querySelector('.ask');
  const paint=()=>{el.querySelectorAll('[data-r]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));
   if(k==null){ch.innerHTML='';ask.style.visibility='hidden';return}
   ch.innerHTML=`<p>${R[k][0].split(': ')[1].replace(/^./,c=>c.toUpperCase())}</p>`+R[k][1].slice(0,d).map((t,i)=>`<p${i===2?' class="floor"':''}>${i===2?'':'Because '+(/^I\b/.test(t)?t:t[0].toLowerCase()+t.slice(1))}${i===2?t:''}</p>`).join('')+(d>=4?`<div class="say" style="margin-top:.4em"><p><b>Here the chain stops.</b> You can repeat this sentence, but you cannot prove it with a deeper reason. Those who disagree with you will reach a floor of their own. (The chains are our examples.)</p></div>`:'');
   ask.style.visibility=d>=4?'hidden':'';api.d.why=k;api.d.whyd=d;api.save()};
  el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{k=+b.dataset.r;d=0;paint()});ask.onclick=()=>{d++;paint()};paint();
 }},
{id:'7.4',next:'What could give it meaning?',scene:{cam:[300,330],sam:null},
 render(el){
  el.innerHTML=`<h1>Where reason runs out</h1>
   <p class="wide">The Enlightenment wanted to base everything on reason. Hughes (2010, pp. 623–626) shows why this project undermines itself: <b>reason cannot prove that we should follow reason</b>. At the bottom, there is always something we simply value.</p>
   <div class="cols"><div><h2>This troubles the critics</h2><p>Bioconservatives defend taboos such as Kass’s “wisdom of repugnance,” the idea that disgust can be wise. But once a taboo needs arguments, it is just one opinion among others.</p></div>
   <div><h2>It troubles transhumanists too</h2><p>They cannot prove that progress and liberty are better than tradition and faith. Hughes advises them to present their values as “existential choices.” Aubrey de Grey already does this by asking what could be more repugnant than sickness, aging, and death.</p></div></div>
   <div class="say" style="margin-top:.6em"><p><b>Two papers meet here.</b> Hughes finds a choice at the bottom of every argument. Sorgner doubts that the value of posthumans can be justified in the end, except to a person for whom the idea makes life meaningful (2009, sec. 2). <span class="note">(The comparison is ours.)</span></p></div><div class="go" style="margin-top:1em"></div>`;
 }},
{id:'7.5',next:'What have we learned?',scene:{cam:[-900,0],sam:null},kind:'foot-go',
 render(el){
  el.innerHTML=layer(`<path d="M480 ${G}h110v-32h110v-32h110v-32h110v-32h110v-32h130V${G}z" fill="#fffdf6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`+fig(3,645,G-32,1.15)+`<g style="filter:blur(4px)">${fig(11,1095,G-160,1.15,{color:'#6c63cf'})}</g>`,[420,440,800,390],'Sam climbs a staircase. At the top stands a blurred figure.')+`<h1>The meaning of the earth</h1>
   <p class="wide">Nietzsche saw that faith in an afterlife was fading, and that people still need a meaning. His answer was the overhuman, a meaning in <i>this</i> world. We get closer to it by <b>overcoming</b>: becoming stronger than we were, again and again (Sorgner, 2009, sec. 1.3 and 2).</p>
   <div class="cols"><div><h2>What transhumanists could learn</h2><p>Sorgner proposes that the posthuman can play the same role for scientifically minded people: “I wish to be the ancestor of a posthuman.”</p></div>
   <div><h2>What they may not like to hear</h2><p>Most transhumanists are not religious. Still, some expect godlike minds and endless life. Hughes sees new theologies growing here (2010, pp. 626–628).</p></div></div><div class="go"></div>`;
 }},
{id:'7.6',next:'Write your reply',scene:{cam:[900,0],sam:1640,crowd:[[10,2060],[9,2160],[11,1360]]},kind:'foot-go',
 render(el){el.innerHTML=ArgumentMap(7)+'<div class="go"></div>'}}
]});
})();
