(function(){
const {fig,look,INK,hue,mix}=Cast,{layer,G}=Street;
const crest=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#84485e"/><path d="M20 9v21M11 13h18M13 31h14M7 23l4-10 4 10zM25 23l4-10 4 10z" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const chimp=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><g stroke="#6d4a3a" stroke-linecap="round"><path d="M-10-34V-4M10-34V-4" stroke-width="13"/><path d="M-18-66L-34-26M18-66L34-26" stroke-width="11"/></g><rect x="-22" y="-78" width="44" height="50" rx="18" fill="#7d5644"/><circle cx="-24" cy="-104" r="9" fill="#e2b896"/><circle cx="24" cy="-104" r="9" fill="#e2b896"/><circle cy="-104" r="23" fill="#7d5644"/><path d="M-16-108q8-10 16-2q8-8 16 2q4 24-16 24t-16-24z" fill="#e2b896"/><g class="pupils" fill="${INK}"><circle cx="-7" cy="-106" r="3"/><circle cx="7" cy="-106" r="3"/></g><path d="M-6-92q6 4 12 0" fill="none" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/></g>`;

Engine.chapter({n:3,title:'Would you still matter?',accent:'#c763c4',slides:[
{id:'3.1',next:'What was wrong with the old rule?',scene:{cam:[-3080,0],sam:-1660},
 render(el,api){
  el.innerHTML=`<div class="split"><div class="post"></div><div class="stack" style="align-self:start;padding-top:2vh"><h1>Rights by the numbers</h1><div class="stack after"></div><div class="go"></div></div></div>`;
  const a=el.querySelector('.after');a.innerHTML='<p>The laboratory has informed the authorities. Sam’s rights as a human being are now unclear, so the Rights Office has written to Sam.</p>';
  Letter(el.querySelector('.post'),api,{no:3,look:'rights',color:'#84485e',to:'To Sam (species unclear)',crest,from:'Rights Office',dept:'Department of Moral Status',
   onopen(){a.innerHTML=`<p>The office sounds modern. It does not care what Sam <i>is</i>. It asks what Sam <i>can do</i>.</p><p>Wolbring sees such a system as possible. Machines may one day be able enough to count as our equals, and then human rights might become obsolete. Rights would then depend on having “a certain level of cognitive abilities” (2008, p. 31).</p><p>Is that fairer than asking for Sam’s species?</p>`},
   body:`<p>Dear Sam,</p><p>We no longer ask for your species. Your rights will depend on your <b>cognitive score</b>:</p><ul><li>100 or more: full rights</li><li>60 to 99: some rights</li><li>below 60: a kind caretaker</li></ul><p>Please bring a pencil. Sleeping during the test will lower your score.</p>`});
 }},
{id:'3.2',next:'Then let us test ability',scene:{cam:[-1300,0],sam:null},kind:'foot-go',
 render(el){
  el.innerHTML=layer(`<g transform="translate(-150 0)"><g stroke="${INK}" stroke-width="6" stroke-linecap="round"><path d="M520 ${G-90}H700M900 ${G-90}H1080"/></g>`+fig(1,390,G,1.2)+fig(2,460,G,1.2)+fig(3,800,G,1.35)+fig(11,1140,G,1.2)+fig(9,1215,G,1.2)+`<g font-size="25" font-weight="700" text-anchor="middle"><text x="425" y="${G+38}">our species</text><text x="800" y="${G+38}">Sam: linked to both</text><text x="1178" y="${G+38}">another species</text></g></g>`,[170,560,960,300],'Sam stands between our species and another species, and is linked to both')+`<h1>The old rule: “because we are human”</h1>
   <p class="wide">A being has <b>moral status</b> if it matters for its own sake. <b>Speciesism</b> is the view that humans have a higher moral status because they belong to <i>Homo sapiens</i>. Persson and Savulescu (2010, pp. 656, 659–660) show where this view breaks down.</p>
   <div class="cols"><div><h2>If Sam is linked to two species</h2><p>Sam should have our high status and also lack it. A status in between does not help. Some humans would then count for less than others.</p></div>
   <div><h2>If Sam is just like you</h2><p>Sam thinks, feels, and acts as you do. In such a case, they find it “preposterous” to deny equal moral status.</p></div></div>
   <p class="wide">So species cannot be the reason why we matter.</p><div class="go"></div>`;
 }},
{id:'3.3',next:'Where does this habit come from?',scene:{cam:[-3080,0],sam:null},kind:'foot-go',
 render(el,api){
  const C=[['reason and plan','plan'],['use language','talk'],['live without help','alone'],['feel pain','pain'],['remember their past','past']];
  const W=[['You',i=>fig(2,0,0,1),'plan talk alone pain past'],['Sam',i=>fig(3,0,0,1),'plan talk alone pain past'],['A newborn',i=>fig(8,0,0,.62,{color:'#f3a25a'}),'pain'],['A person with late dementia',i=>fig(4,0,0,1),'pain'],['A chimpanzee',i=>chimp(0,0,1),'plan alone pain past'],['A thinking machine',i=>fig(12,0,0,1),'plan talk past']];
  el.innerHTML=layer(`<rect x="60" y="${G-232}" width="1480" height="252" rx="12" fill="#fffdf6"/><g class="dv" style="transition:transform .6s cubic-bezier(.4,.1,.2,1)"><path d="M0 ${G-216}V${G+6}" stroke="${INK}" stroke-width="6" stroke-dasharray="2 14" stroke-linecap="round"/><g font-size="25" font-weight="700"><text x="28" y="${G-196}">Left out</text></g></g>`+`<text x="86" y="${G-196}" font-size="25" font-weight="700">Full rights</text>`+W.map((w,i)=>`<g class="w" data-i="${i}" style="transition:transform .6s cubic-bezier(.4,.1,.2,1)">${w[1]()}<text y="30" text-anchor="middle" font-size="19" font-weight="600">${w[0].replace('A person with late dementia','<tspan x="0">A person with</tspan><tspan x="0" dy="21">late dementia</tspan>')}</text></g>`).join(''),[50,560,1500,270])+`<h1>Write a fairer test</h1>
   <p class="wide">Perhaps the office only chose the wrong abilities. <b>Choose what a being must be able to do to get full rights.</b> What you are judging here is the test, not the people.</p>
   <div class="pick" role="group" aria-label="Required abilities">${C.map(c=>`<button data-k="${c[1]}">${c[0]}</button>`).join('')}</div><div class="msg" style="min-height:4.4em" aria-live="polite"></div><div class="go"></div>`;
  const on=new Set(api.d.test||[]),ws=[...el.querySelectorAll('.w')],m=el.querySelector('.msg');
  const paint=()=>{el.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(on.has(b.dataset.k))));
   const inn=[],out=[];W.forEach((w,i)=>([...on].every(k=>w[2].split(' ').includes(k))?inn:out).push(i));
   inn.forEach((i,k)=>ws[i].style.transform=`translate(${160+k*200}px,${G-38}px)`);el.querySelector('.dv').style.transform=`translateX(${70+inn.length*200}px)`;out.forEach((i,k)=>ws[i].style.transform=`translate(${190+(inn.length+k)*200}px,${G-38}px)`);
   const nm=a=>a.map(i=>W[i][0].replace(/^A /,'a ').replace('You','you')).join(', ').replace(/, ([^,]*)$/,' and $1');
   m.innerHTML=!on.size?'<p class="wide">Nothing is required yet, so everyone is in.</p>':`<p class="wide"><b>${out.length?`Your test leaves out ${nm(out)}.`:'Everyone passes.'}</b> ${out.some(i=>i===2||i===3)?'Does a newborn, or a person with dementia, really matter less than you?':'It protects every human here, and it puts '+nm(inn.filter(i=>i>3))+' on the same level. Do you accept that too?'}</p>${on.size>1?'<p class="wide">Every ability you add closes the door for someone else.</p>':''}<p class="note wide">The yes-or-no abilities are simplified. The cases follow Wolbring (2008, p. 31), except for the chimpanzee.</p>`};
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;on.has(k)?on.delete(k):on.add(k);api.d.test=[...on];api.save();paint()});paint();
 }},
{id:'3.4',next:'What about dignity?',scene:{cam:[-3080,330],sam:null},
 render(el){
  el.innerHTML=`<h1>The habit behind the test</h1>
   <p class="lead" style="max-width:none!important">Wolbring calls it <b>ableism</b>: we treat certain abilities as essential and see people who lack them as being in “a diminished state of being” (2008, p. 30). It reaches far beyond disability.</p>
   <div class="cols"><div><h2>It has served other prejudices</h2><p>Around 1900, women were said to lack rationality and strength. This was used to deny them the vote, property, and custody of their children. Claims about intelligence have been used in the same way to justify racism (pp. 30–31).</p></div>
   <div><h2>It has respectable roots</h2><p>Enlightenment thinkers such as Locke and Kant based personhood on mental abilities, not on a soul. That idea still shapes transhumanism. Critics reply that it allows us to value intelligent people more than others (Hughes, 2010, p. 634).</p></div></div>
   <div class="say" style="margin-top:.6em"><p><b>A conflict between our authors.</b> Persson and Savulescu free moral status from species. Yet they tie it to “those capacities that afford members of our species moral status and value” (2010, p. 668). Wolbring’s warning begins exactly there: who decides which capacities count? <span class="note">(This comparison is our reading. The authors do not discuss each other.)</span></p></div><div class="go" style="margin-top:1em"></div>`;
 }},
{id:'3.5',next:'Can we share dignity?',scene:{cam:[-1900,0],sam:-1130},kind:'foot-go',
 render(el){
  el.innerHTML=`<h1>Dignity has two meanings</h1>
   <div class="cols"><div><h2>Dignity as status</h2><p>The inalienable right to be treated with a basic level of respect. You do not earn it.</p></div>
   <div><h2>Dignity as worth</h2><p>Being worthy, honorable, or excellent. People have it to very different degrees.</p></div></div>
   <p class="wide">Francis Fukuyama fears for the first kind. In Fukuyama’s view, a special human quality called <b>Factor X</b> gives every human equal status. If we give up that idea, infants, disabled people, or the unenhanced might lose their protection.</p>
   <p class="wide">Bostrom (2005, pp. 209–210) replies that a posthuman could have dignity in both senses. Respecting posthumans would take nothing away from humans.</p>
   <p class="wide"><b>The Rights Office mixes the two up:</b> it measures worth and hands out status. <span class="note">(Our reading.)</span></p><div class="go"></div>`;
 }},
{id:'3.6',next:'And if they rise above us?',scene:{cam:[-1900,330],sam:null},
 render(el,api){
  const F=[1,4,5,2,6,3,10,12],pos=[[0,0],[-52,12],[52,10],[-26,-62],[28,-64],[-88,-50],[86,-52],[2,64]];
  el.innerHTML=`<h1>A circle or an oval?</h1><p class="wide">Does respect run out when more beings share it? Bostrom (2005, pp. 209–210) compares two pictures.</p>
   <div class="split"><div class="stack" style="align-items:center"><svg class="stage" style="max-height:36vh" viewBox="0 0 460 290" aria-hidden="true"><ellipse class="ov" cx="230" cy="150" rx="150" ry="100" fill="#fffdf6" stroke="${INK}" stroke-width="6" style="transition:all .8s"/><g class="a"></g></svg><div><h2>The oval: a fixed amount</h2><p>Its shape can change, but its area cannot. If someone new gets in, someone else falls out. In Bostrom’s view, Fukuyama’s fear rests on this picture.</p></div></div>
   <div class="stack" style="align-items:center"><svg class="stage" style="max-height:36vh" viewBox="0 0 460 290" aria-hidden="true"><circle class="ci" cx="230" cy="148" r="70" fill="#fffdf6" stroke="${INK}" stroke-width="6" style="transition:all .8s"/><g class="b"></g></svg><div><h2>The circle: room to grow</h2><p>Western societies once gave full status to few people. Later they included men without property, women, and people who were not white. Nobody had to leave.</p></div></div></div>
   <p class="wide note" style="font-size:.9em">History supports the circle so far. It does not guarantee that the circle will keep growing. (The second sentence is our caution.)</p><div class="go"></div>`;
  const a=el.querySelector('.a'),b=el.querySelector('.b'),ov=el.querySelector('.ov'),ci=el.querySelector('.ci');
  const g=(i,x,y,s,o=1)=>`<g style="transform:translate(${x}px,${y}px);opacity:${o};transition:transform .8s,opacity .8s">${fig(i,0,0,s)}</g>`;
  a.innerHTML=F.map(i=>g(i,0,0,.62)).join('');b.innerHTML=F.map(i=>g(i,0,0,.62)).join('');
  const put=(n,x,y,o)=>{n.style.transform=`translate(${x}px,${y}px)`;n.style.opacity=o};let k=0;
  const paint=()=>{const n=3+k;[...a.children].forEach((c,i)=>{const first=n-3;if(i<first)put(c,24+i*34,282,.3);else if(i<n)put(c,230+(i-first-1)*82,190,1);else put(c,520,190,0)});
   ov.setAttribute('rx',k%2?176:150);ov.setAttribute('ry',k%2?85:100);
   ci.setAttribute('r',68+k*13.5);[...b.children].forEach((c,i)=>i<n?put(c,230+pos[i][0],180+pos[i][1]*.82,1):put(c,520,190,0))};
  paint();if(api.reduced()){k=5;paint()}else api.every(1900,()=>{k=(k+1)%6;paint()});
 }},
{id:'3.7',next:'What have we learned?',scene:{cam:[2300,330],sam:null},
 render(el){
  el.innerHTML=`<h1>And if they rise above us?</h1>
   <p class="wide">So far, Sam was the one being judged. Now turn the question around. Your upgraded neighbors may one day be far more able than you. Will they still treat you as an equal?</p>
   <div class="cols"><div><h2>The pessimists</h2><p>David Hume imagined rational creatures much weaker than us. We would owe them “gentle usage,” but not justice. Philosopher Allen Buchanan considers that posthumans might have a <b>higher</b> moral status than we do (Hughes, 2010, p. 634).</p></div>
   <div><h2>The optimists</h2><p>Hughes wants equal rights to be enforced for both groups. Bostrom adds that laws already protect people of very unequal strength and talent from one another (2005, p. 207).</p></div></div>
   <p class="wide">Transhumanists were asked in 2005: can humans and posthumans live in one society?</p>
   <div class="bar3" role="img" aria-label="46 percent yes, 41 percent unsure, 12 percent no"><span style="width:46.5%;background:#2aa7a4;color:#062a2a">46% yes</span><span style="width:41.4%;background:#fffdf6">41% unsure</span><span style="width:12.1%;background:#ef6a63">12% no</span></div><p class="note">Hughes, 2010, p. 634. The shares add up to 99% because of rounding.</p><div class="go"></div>`;
   }},
{id:'3.8',next:'Next letter',scene:{cam:[900,0],sam:1640,crowd:[[10,2060]]},kind:'foot-go',
 render(el){el.innerHTML=ArgumentMap(3)+'<div class="go"></div>'}}
]});
})();
