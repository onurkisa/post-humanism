(function(){
const {CAST,fig,INK}=Cast,{layer,G}=Street;
Engine.chapter({n:8,title:'Your reply',accent:'#6f78e4',slides:[
{id:'8.1',next:'Where do the papers meet?',scene:{cam:[-300,330],sam:null},
 render(el){
  el.innerHTML=`<h1>The whole argument</h1><p class="wide">Seven parts, one question: should you accept the offer? Each answer led to the next question.</p>
   <table class="grid">${[1,2,3,4,5,6,7].map(k=>`<tr><th scope="row" style="width:36%">${k}. ${DATA[k].q}</th><td>${DATA[k].c}</td></tr>`).join('')}</table>
   <p class="wide" style="margin-top:.4em"><b>Taken together:</b> “It is unnatural” is not a sufficient reason to refuse. “It makes me stronger” is not a sufficient reason to accept. What matters is who is left behind, who decides, and what the change is for.</p><div class="go"></div>`;
 }},
{id:'8.2',next:'Now answer the clinic',scene:{cam:[-300,330],sam:null},
 render(el){
  const R=[['What gives us value?','Not our species (<b>Persson & Savulescu</b>). Not a list of abilities (<b>Wolbring</b>). Dignity can include posthumans (<b>Bostrom</b>).'],
   ['Will enhancement divide us?','Yes, into haves and have-nots (<b>Wolbring</b>). There will be a continuum, held together by laws (<b>Bostrom</b>).'],
   ['What does “better” mean?','Greater abilities (<b>Bostrom</b>), better morals (<b>Persson & Savulescu</b>), overcoming oneself (Nietzsche, in <b>Sorgner</b>).'],
   ['Freedom or safety?','Individual choice (<b>Bostrom</b>). Without better morals, we are in danger (<b>Persson & Savulescu</b>). Beware of rule by experts (<b>Hughes</b>).'],
   ['Is nature a guide?','No, say <b>Bostrom</b> and <b>Persson & Savulescu</b>. For Nietzsche, nature itself keeps changing (<b>Sorgner</b>). Yes, says their opponent Kass.'],
   ['What lies at the bottom?','Choices that reason cannot prove (<b>Hughes</b>). Meaning (<b>Sorgner</b>).']];
  el.innerHTML=`<h1>Where the five papers meet and part</h1><table class="grid">${R.map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>
   <p class="wide note" style="font-size:.88em">The authors rarely answer each other directly. We put them into one conversation.</p><div class="go"></div>`;
 }},
{id:'8.3',next:'For the class',scene:{cam:[4000,0],sam:4560},
 render(el,api){
  const A=['I accept your offer.','I decline your offer.','I accept, but only on some conditions.'],
   Q=[['Everyone keeps equal rights, upgraded or not.','rights'],['Nobody is called defective for saying no.','no label'],['Poorer neighbors and countries get access too.','access'],['We also work on our morals, not only on our power.','morals'],['No state, expert, or machine decides for me.','my choice'],['You tell me what all this is for.','a purpose']];
  let a=api.d.ans??null;const on=new Set(api.d.cond||[]);
  el.innerHTML=`<div class="split" style="align-items:start"><div class="stack"><h1>Write back</h1><p>The clinic is waiting. <b>Choose your answer, and add what matters to you.</b> There is no correct reply.</p><div class="pick" role="group" aria-label="Your answer">${['Accept','Decline','Accept with conditions'].map((t,i)=>`<button data-a="${i}">${t}</button>`).join('')}</div><div class="pick" role="group" aria-label="What matters to you" style="font-size:.93em">${Q.map((q,i)=>`<button data-q="${i}">${q[1]}</button>`).join('')}</div><p class="ln" style="max-width:none"></p><div class="go"></div></div><div class="post"><article class="paper" style="min-height:17em;color:${INK}"><header><div><b>To: Meridian Clinic</b><span>From: you</span></div></header><div class="body" aria-live="polite"></div></article></div></div>`;
  const k=api.d.line;el.querySelector('.ln').innerHTML=k?`At the beginning, you drew your line ${k===12?'after everyone, even the mind without a body':`between <b>${CAST[k].tag}</b> and <b>${CAST[k+1].tag}</b>`}. Would you still draw it there? Would you still draw one?`:'At the beginning, you were asked to draw a line where “human” ends. Would you draw one now?';
  const paint=()=>{el.querySelectorAll('[data-a]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===a)));el.querySelectorAll('[data-q]').forEach((b,i)=>b.setAttribute('aria-pressed',String(on.has(i))));
   const L=[...on].sort().map(i=>`<li>${Q[i][0]}</li>`).join('');
   el.querySelector('.body').innerHTML=`<p>Dear Meridian Clinic,</p><p>${a==null?'…':A[a]}</p>${L?`<p>${a===1?'You could change my mind if:':a===0?'I also expect this:':'My conditions:'}</p><ul>${L}</ul>`:''}${a!=null?'<p>Sincerely,<br><i>your neighbor</i></p>':''}`;api.d.ans=a;api.d.cond=[...on];api.save()};
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{a=+b.dataset.a;paint()});el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.q;on.has(i)?on.delete(i):on.add(i);paint()});paint();
 }},
{id:'8.4',scene:{cam:[-300,330],sam:null},
 render(el){
  el.innerHTML=`<h1>For the class</h1>
   <div class="cols c3"><div><h2>Value</h2><p>Persson and Savulescu reject species as a basis for moral status. Can they avoid Wolbring’s charge of ableism?</p></div><div><h2>Justice</h2><p>If an upgrade is safe but not everyone can afford it, should it be banned, funded, or left to the market?</p></div><div><h2>Meaning</h2><p>Must transhumanists explain why posthumans should exist, or is it enough that people want to become one?</p></div></div>
   <h2 style="margin-top:.7em">References</h2>
   <div style="font-size:.8em;line-height:1.35;display:grid;gap:.35em">
   <p class="wide">Bostrom, N. (2005). In defense of posthuman dignity. <i>Bioethics, 19</i>(3), 202–214.</p>
   <p class="wide">Hughes, J. (2010). Contradictions from the Enlightenment roots of transhumanism. <i>Journal of Medicine and Philosophy, 35</i>, 622–640.</p>
   <p class="wide">Persson, I., & Savulescu, J. (2010). Moral transhumanism. <i>Journal of Medicine and Philosophy, 35</i>, 656–669.</p>
   <p class="wide">Sorgner, S. L. (2009). Nietzsche, the overhuman, and transhumanism. <i>Journal of Evolution and Technology, 20</i>(1), 29–42.</p>
   <p class="wide">Wolbring, G. (2008). Why NBIC? Why human performance enhancement? <i>Innovation: The European Journal of Social Science Research, 21</i>(1), 25–40.</p>
   <p class="wide">All other thinkers, such as Kass, Fukuyama, Habermas, Jonas, Hume, Locke, Kant, and Nietzsche, are presented as these five papers report them.</p></div><div class="go"></div>`;
 }}
]});
})();
