(function(){
const {CAST,fig,look,INK}=Cast,{layer,phone,G}=Street;
const GAP=118,X=i=>151+(i-1)*GAP,LX=k=>151+(k-.5)*GAP;
const crest=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3a17 17 0 1 0 .01 0z" fill="#3f9d9b"/><path d="M20 30V12M12 19l8-8 8 8" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

Engine.chapter({n:0,title:'The offer',accent:'#6f78e4',slides:[
{id:'0.1',next:'What is this?',scene:{cam:[0,0],sam:640},
 render(el,api){
  el.innerHTML=`<div class="split"><div class="stack" style="align-self:start;padding-top:3vh"><h1 class="title">The Offer</h1><p class="lead">Transhumanism and posthumanism, in seven letters</p>
   <p>A letter has arrived for you. Five academic papers disagree about how you should answer it. By the end, you will write your own reply.</p><div class="go"></div>
   </div><div class="post"></div></div><p class="note ground">The letters are fiction. The debate is not: this offer follows the three aims of transhumanism in Nick Bostrom’s paper (2005, pp. 202–203).</p>`;
  Letter(el.querySelector('.post'),api,{no:1,look:'clinic',color:'#3f9d9b',to:'To you, personally',crest,from:'Meridian Clinic',dept:'Human Enhancement Services',
   body:`<p>Dear neighbor,</p><p>You have been selected. We can offer you:</p><ul><li>many more <b>healthy years</b></li><li>a sharper <b>mind</b> and a stronger body</li><li><b>moods</b> that you control yourself</li></ul><p>Please note that nothing is wrong with you. This is not a cure. It is an upgrade.</p><p>Will you accept?</p>`});
 }},
{id:'0.2',next:'Where would you stop?',scene:{cam:[1420,0],sam:2482},
 render(el,api){
  const L=[2,6,10,9].map((i,j)=>fig(i,335+j*82,G,1.18)).join(''),R=[4,5,1].map((i,j)=>fig(i,1150+j*95,G,1.18,{flat:1})).join('');
  el.innerHTML=layer(L+R)+`<h1>This offer has a name</h1>
   <p class="wide"><b>Transhumanism</b> is “the belief that technology can transcend the limitations of the human body and brain” (Hughes, 2010, p. 622). If enough limits fall, we or our descendants may become <b>posthuman</b>: beings with abilities far greater than those of any human alive today (Bostrom, 2005, p. 203).</p>
   <div class="cols"><div><h2>Accept it, say transhumanists</h2><p>Adults should decide about their own bodies (<b>morphological freedom</b>), and parents should normally decide for the children they plan to have (<b>reproductive freedom</b>).</p></div>
   <div><h2>Refuse it, say bioconservatives</h2><p>Changing human nature may be “dehumanizing” and may damage our dignity. Leon Kass and Francis Fukuyama are leading voices. Many ask for broad bans.</p></div></div>
   <p class="note wide">This is how Bostrom draws the two camps (pp. 202–204). Bostrom belongs to the first one.</p><div class="go"></div>`;
  look(el,820);
 },kind:'foot-go'},
{id:'0.3',next:'Take your line with you',scene:{cam:[520,0],sam:null},kind:'foot-go',
 render(el,api){
  el.innerHTML=layer(`<rect class="floor" y="${G-260}" width="1600" height="360" fill="transparent"/>${CAST.map((c,i)=>i?fig(i,X(i),G+12,1.28):'').join('')}
    <g class="lineG" role="slider" tabindex="0" aria-label="Your line" aria-valuemin="1" aria-valuemax="12"><rect x="-32" y="${G-240}" width="64" height="330" fill="transparent"/><path class="theline" d="M0 ${G-225}V${G+44}"/><circle cy="${G+56}" r="17" fill="#fff" stroke="${INK}" stroke-width="7"/></g>`,[0,540,1600,340]).replace('aria-hidden="true"','aria-label="Twelve neighbors in a row"').replace('class="layer"','class="layer play"')+`<h1>Before you read on: where would you stop?</h1>
   <p class="wide">Here are twelve neighbors. Each one, from left to right, relies on more technology than the last. The first has had nothing done, and the twelfth is a mind running on a computer. <b>Drag the line to the place where “human” ends for you.</b></p>
   <div class="msg stack" aria-live="polite"></div><div class="go"></div>`;
  const svg=el.querySelector('.layer'),Ln=svg.querySelector('.lineG'),figs=[...svg.querySelectorAll('[data-fig]')],msg=el.querySelector('.msg');
  const near=x=>Math.max(1,Math.min(12,Math.round((x-151)/GAP+.5)));
  const paint=(x,k)=>{Ln.setAttribute('transform',`translate(${x} 0)`);look(svg,x);figs.forEach(g=>{g.style.transition='opacity .25s';g.style.opacity=k&&+g.dataset.fig>k?.38:1});if(k){Ln.setAttribute('aria-valuenow',k);Ln.setAttribute('aria-valuetext',k===12?'after everyone':`between number ${k} and number ${k+1}`)}};
  const tell=k=>{msg.innerHTML=k===12?`<p class="wide"><b>You included everyone, even the mind without a body.</b> For you, being human does not depend on biology. Keep that in mind when the next letter arrives.</p>`:`<p class="wide"><b>Your line runs between ${CAST[k].tag} and ${CAST[k+1].tag}.</b> These two are neighbors, and the step between them is small. Is it really the step from human to something else?</p><p class="wide">Remember this difficulty. Biologists meet it too, as the next letter will show.</p>`};
  const set=k=>{Ln.classList.remove('wob');paint(LX(k),k);tell(k);api.d.line=k;api.save()};
  if(api.d.line){paint(LX(api.d.line),api.d.line);tell(api.d.line)}else{paint(LX(0)+20,0);look(svg,LX(0))}
  const mv=p=>{const x=Math.max(LX(0)+20,Math.min(LX(12),p.x));paint(x,near(x))},end=p=>set(near(p.x));
  Ln.classList.add('grab');api.drag(svg,Ln,mv,end);api.drag(svg,svg.querySelector('.floor'),mv,end);
  figs.forEach(g=>g.style.pointerEvents='none');
  Ln.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();set(Math.max(1,Math.min(12,(api.d.line||0)+d)))}});
 }}
]});
})();
