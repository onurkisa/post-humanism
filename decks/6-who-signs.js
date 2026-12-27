(function(){
const {fig,look,INK,hue}=Cast,{layer,G}=Street;
const crest=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#6b4a86"/><path d="M10 28q4-14 8-14t2 9q4-7 6-4t6 3M9 32h22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

Engine.chapter({n:6,title:'Who gets to sign?',accent:'#6b4a86',slides:[
{id:'6.1',next:'Who may decide for others?',scene:{cam:[800,0],sam:null,crowd:[[5,2090],[7,2180]]},
 render(el,api){
  el.innerHTML=`<div class="split"><div class="post"></div><div class="stack" style="align-self:start;padding-top:2vh"><h1>A form without a signature</h1><div class="stack after"></div><div class="go"></div></div></div>`;
  const a=el.querySelector('.after');a.innerHTML='<p>Your neighbors are expecting a child. The clinic has sent them a form, and they ask you for advice.</p>';
  Letter(el.querySelector('.post'),api,{no:6,look:'consent',color:'#6b4a86',to:'To the parents-to-be',crest,from:'Meridian Clinic',dept:'Consent form, early life',
   onopen(){a.innerHTML=`<p>For your own body, you could sign yourself. This form is about someone who cannot be asked.</p><p>The parents wonder: “If we sign, do we decide who our child will be? If we do not, will our child be the only one in class without the upgrade?”</p><p>Who should have the right to sign?</p>`},
   body:`<dl><dt>Patient</dt><dd>not born yet</dd><dt>Changes</dt><dd>memory, health, calm temper</dd><dt>Reversible</dt><dd>no</dd><dt>Patient’s wish</dt><dd>unknown</dd></dl><p>Please sign on behalf of the patient:</p><p class="sign">&nbsp;</p>`});
 }},
{id:'6.2',next:'May parents choose?',scene:{cam:[-3080,0],sam:null},kind:'foot-go',
 render(el){
  el.innerHTML=layer(`<g transform="translate(300 0)">${fig(11,0,G,1.35,{flat:1,color:'#84485e'})}</g>`+[1,2,4].map((i,k)=>fig(i,420+k*62,G,.8,{sad:1})).join('')+fig(5,760,G,1.2)+fig(7,850,G,1.2)+fig(8,808,G+14,.68)+fig(3,1290,G,1.35),[200,590,1200,250])+`<h1>State, parents, or yourself</h1>
   <p class="wide"><b>Eugenics</b> means trying to improve human beings through reproduction or genes. Bostrom uses the word only for the coercive programs of the past. Sorgner (2009, sec. 1.3–1.4) uses it more widely and separates three types by asking who decides.</p>
   <div class="cols c3"><div><h2>The state decides</h2><p><b>State-regulated eugenics.</b> The Nazis practiced it. Sorgner calls it “morally despicable,” and Bostrom rejects all such coercion.</p></div>
   <div><h2>The parents decide</h2><p><b>Liberal eugenics.</b> Parents may choose for their children. Transhumanists consider this morally legitimate.</p></div>
   <div><h2>You decide</h2><p><b>Autonomous eugenics.</b> Adults change only themselves. Sorgner thinks this is the main road to Bostrom’s posthuman.</p></div></div>
   <p class="wide">In the first two types, somebody decides about somebody else. The empty form on the table belongs to the second type.</p><div class="go"></div>`;
 }},
{id:'6.3',next:'Try the signatures',scene:{cam:[1100,330],sam:null},
 render(el){
  el.innerHTML=`<h1>May parents choose for a child?</h1>
   <div class="voices"><div class="say"><h2>Hans Jonas: it is power</h2><p>We who live today would rule over people who cannot defend themselves. Jonas speaks of “the future bondage of the living to the dead.”</p></div>
   <div class="say r"><h2>Bostrom: they can answer back</h2><p>Our descendants will probably have better technology than we do. If they dislike our choices, they can undo them.</p></div>
   <div class="say"><h2>Jürgen Habermas: it is not like education</h2><p>A child can rebel against its upbringing, but not against its genes. Knowing that others designed you may limit your freedom and your equality with them.</p></div>
   <div class="say r"><h2>Bostrom and Sorgner: chance is no better</h2><p>Nobody chooses their own genes anyway. “Genetic roulette” has no moral advantage. And education can shape us so deeply that we cannot undo it either.</p></div></div>
   <p class="wide" style="margin-top:.8em">Bostrom also recalls the warnings about the first test-tube babies: people predicted deep psychological harm, and it did not come. Habermas could still ask whether designing a person is the same as helping one to be born. <span class="note">(Bostrom, 2005, pp. 211–212; Sorgner, 2009, sec. 1.2. The last question is ours.)</span></p><div class="go"></div>`;
 }},
{id:'6.4',next:'Freedom or expertise?',scene:{cam:[1900,330],sam:null},
 render(el,api){
  const K=[['A memory implant','for one adult'],['Three gene changes','for an unborn child'],['A pill for fairness','for the whole town']],S=['The person','The parents','The state','A superintelligent AI'];
  const T=[[['Your body, your choice.','This is morphological freedom. But each yes also raises the bar for those who say no.','Bostrom; Wolbring'],['Out of place.','Parents who sign for an adult treat that adult as a child.','our example'],['A dangerous power.','States have tried to improve citizens by force before. The results were terrible.','Bostrom; Sorgner'],['It may know you better than you do.','It may even choose well. But would the choice still be yours?','Hughes on Yudkowsky']],
   [['Impossible.','The child cannot be asked. Waiting is also a decision, because some changes only work early.','our example'],['They usually want the best.','This is reproductive freedom. But the child must live with their idea of “best.”','Bostrom; Habermas'],['Rules, perhaps, but not designs.','Bostrom accepts limits that protect a child from real harm. A state that designs children is something else.','Bostrom; Sorgner'],['Better than chance?','Bostrom sees no merit in a genetic lottery. Habermas would still ask who made this person, and why.','Bostrom; Habermas']],
   [['Few will sign.','Those who need the pill most have the least reason to take it. The pasture stays brown.','Persson & Savulescu, applied'],['Only the next generation changes.','The reservoir will not wait that long.','our example'],['It might work, at a price.','Everyone becomes fairer. But who examined the morals of the people in charge?','Persson & Savulescu’s bootstrapping problem'],['No human bias, no human vote.','Hughes warns that trust in perfect reason can end in rule without consent.','Hughes']]];
  let k=api.d.case||0;const sg=api.d.sg||{};
  el.innerHTML=`<div class="split" style="grid-template-columns:.85fr 1.15fr"><div class="paper consent" style="justify-self:center"><header>${crest}<div><b>Consent form</b><span>Meridian Clinic</span></div></header><div class="body"><p class="what"></p><p style="font-family:'Source Sans';font-size:.86em">Signed by:</p><p class="sign"></p></div></div>
   <div class="stack"><h1>Who signs?</h1><p><b>Choose a case, then try different signatures.</b></p><div class="pick" role="group" aria-label="Case">${K.map((c,i)=>`<button data-k="${i}">${c[0]}</button>`).join('')}</div><div class="pick" role="group" aria-label="Signature">${S.map((c,i)=>`<button data-s="${i}">${c}</button>`).join('')}</div><div class="msg" style="min-height:7em" aria-live="polite"></div><div class="go"></div></div></div>`;
  const paint=()=>{const s=sg[k];el.querySelectorAll('[data-k]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));el.querySelectorAll('[data-s]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===s)));
   el.querySelector('.what').innerHTML=`<b>${K[k][0]}</b><br>${K[k][1]}`;el.querySelector('.sign').textContent=s==null?' ':S[s];
   const n=Object.keys(sg).length;el.querySelector('.msg').innerHTML=s==null?'<p>The line is empty. Whose name belongs there?</p>':`<p><b>${T[k][s][0]}</b> ${T[k][s][1]}</p><p class="note">${T[k][s][2]}</p>${n===3?'<p style="margin-top:.4em">You have signed all three forms. Did you choose the same name each time?</p>':''}`;api.d.case=k;api.d.sg=sg;api.save()};
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=+b.dataset.k;paint()});el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sg[k]=+b.dataset.s;paint()});paint();
 }},
{id:'6.5',next:'What have we learned?',scene:{cam:[-2200,330],sam:null},
 render(el){
  el.innerHTML=`<h1>Freedom or expertise?</h1>
   <p class="wide">Behind the four signatures lies one of the quarrels that transhumanism inherited from the Enlightenment (Hughes, 2010, pp. 628–631).</p>
   <div class="cols"><div><h2>Let people choose</h2><p>John Stuart Mill argued that nobody knows your interests better than you do. Most transhumanists agree. They defend individual rights and personal choice.</p></div>
   <div><h2>Let those who know better decide</h2><p>But people often choose badly. Eliezer Yudkowsky hopes for an AI that works out what we would <i>really</i> want. Bostrom considers a <b>singleton</b>, “a single decision-making agency at the highest level,” which could prevent global disasters.</p></div></div>
   <p class="wide">Hughes sees a danger here. If reason is all that counts, then <b>technocracy</b>, the rule of experts or machines, can look better than democracy.</p>
   <p class="wide">Persson and Savulescu know this pressure as well. Surveillance might protect us from attacks, but it could cost us our privacy (2010, p. 666). And even those who choose freedom disagree about its form. In 2007, almost half of the transhumanists surveyed were on the political left, and 20–25% favored free markets.</p><div class="go"></div>`;
 }},
{id:'6.6',next:'The last letter',scene:{cam:[900,0],sam:1640,crowd:[[10,2060],[9,2160],[11,1360]]},kind:'foot-go',
 render(el){el.innerHTML=ArgumentMap(6)+'<div class="go"></div>'}}
]});
})();
