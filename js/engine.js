(function(){
const KEY='the-offer-v1',$=q=>document.querySelector(q);
const CH=[];
let st={seen:{},done:{},d:{}},cur=[0,0],clean=[],gate=null,gateLabel='';
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.d)st=s}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

const api={
  get d(){return st.d}, save, esc, reduced,
  gate(f,label){gate=f;gateLabel=label},go(redo){if(redo){const o=$('#slide .onward');o&&o.remove()}goBtn()},
  every(ms,f){const t=setInterval(f,ms);clean.push(()=>clearInterval(t))},
  later(ms,f){const t=setTimeout(f,ms);clean.push(()=>clearTimeout(t))},
  on(t,e,f){t.addEventListener(e,f);clean.push(()=>t.removeEventListener(e,f))},
  live(t){$('#live').textContent=t},
  show(root,q){root.querySelectorAll(q).forEach(n=>n.classList.add('shown'))},
  isDone(){return !!st.done[slide().id]},
  done(){st.done[slide().id]=1;save();goBtn()},
  /* pointer drag in svg coordinates */
  drag(svg,el,move,end){
    const pt=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return p};
    let on=false;
    api.on(el,'pointerdown',e=>{on=true;try{el.setPointerCapture(e.pointerId)}catch(_){}move(pt(e),e);e.preventDefault()});
    api.on(el,'pointermove',e=>{if(on)move(pt(e),e)});
    for(const n of['pointerup','pointercancel'])api.on(el,n,e=>{if(on){on=false;end&&end(pt(e),e)}});
  }
};
const slide=()=>CH[cur[0]].slides[cur[1]];
function goBtn(){
  const g=$('#slide .go');if(!g||g.querySelector('.onward')||!gate&&cur[0]===CH.length-1&&cur[1]===CH[cur[0]].slides.length-1)return;
  const b=document.createElement('button');b.className='btn onward';b.textContent=gate?gateLabel:slide().next||'Go on';b.onclick=next;g.prepend(b);
}
function render(){
  clean.forEach(f=>f());clean=[];gate=null;
  const c=CH[cur[0]],s=slide(),m=$('#slide');
  st.seen[s.id]=1;st.at=cur;save();
  Street.set(c.n,s.scene);document.body.style.setProperty('--accent',c.accent);
  m.innerHTML=`<div class="s ${s.kind||''}"></div>`;m.scrollTop=0;
  s.render(m.firstChild,api);
  goBtn();
  bar();
  api.live(c.title+', slide '+(cur[1]+1)+' of '+c.slides.length);
  history.replaceState(null,'','#'+s.id);
}
function bar(){
  const c=CH[cur[0]];$('#chName').textContent=c.title;
  $('#dots').innerHTML=c.slides.map((s,i)=>{const seen=st.seen[s.id];
    return `<button data-i="${i}" class="${seen?'seen':''} ${i===cur[1]?'here':''}" ${seen?'':'disabled'} aria-label="Slide ${i+1}${i===cur[1]?', current':seen?'':', not reached yet'}"><i></i></button>`}).join('');
  $('#prev').disabled=!cur[0]&&!cur[1];$('#next').disabled=cur[0]===CH.length-1&&cur[1]===c.slides.length-1;
}
function go(c,s){cur=[c,s];render();$('#slide').focus({preventScroll:true})}
function next(){if(gate){const g=gate;if(g())return}const n=CH[cur[0]].slides.length;if(cur[1]<n-1)go(cur[0],cur[1]+1);else if(cur[0]<CH.length-1)go(cur[0]+1,0)}
function prev(){if(cur[1])go(cur[0],cur[1]-1);else if(cur[0])go(cur[0]-1,CH[cur[0]-1].slides.length-1)}
function openCh(i){const S=CH[i].slides,f=S.findIndex(s=>!st.seen[s.id]);go(i,f<0?S.length-1:f)}

function drawMap(){
  const ico=(i,b,done)=>`<svg viewBox="0 0 60 42" aria-hidden="true"><rect x="2" y="2" width="56" height="38" rx="4" fill="${b?(done?Cast.hue(i/8):'#fff'):'none'}" stroke="${Cast.INK}" stroke-width="3" ${b?'':'stroke-dasharray="4 5"'}/><path d="M4 5l26 19 26-19" fill="none" stroke="${b&&done?'#fff':Cast.INK}" stroke-width="3" ${b?'':'stroke-dasharray="4 5"'}/></svg>`;
  $('#map').innerHTML=`<h2>Seven letters, one question: should you accept?</h2><ol>${PARTS.map((t,i)=>{const k=CH.findIndex(c=>c.n===i),b=k>=0,seen=b?CH[k].slides.filter(s=>st.seen[s.id]).length:0,n=b?CH[k].slides.length:0;
    return `<li><button data-ch="${k}" ${b?'':'disabled'} ${k===cur[0]?'aria-current="true"':''}>${ico(i,b,seen===n)}<span>${esc(t)}<small>${b?(seen===n?'read':seen?`${seen} of ${n} slides read`:'not opened yet'):'in preparation'}</small></span></button></li>`}).join('')}</ol>
   <div class="foot"><button class="link" id="reset">Start over</button><button class="btn" id="closeMap">Close map</button></div>`;
  $('#map').querySelectorAll('[data-ch]:not([disabled])').forEach(n=>{const f=()=>{$('#map').close();openCh(+n.dataset.ch)};n.onclick=f;n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
  $('#closeMap').onclick=()=>$('#map').close();
  $('#reset').onclick=e=>{if(e.target.dataset.sure){localStorage.removeItem(KEY);st={seen:{},done:{},d:{}};$('#map').close();go(0,0)}else{e.target.dataset.sure=1;e.target.textContent='Erase my answers?'}};
}
function toggleMap(){const m=$('#map');if(m.open)m.close();else{drawMap();m.showModal()}}

function start(){
  $('#mapBtn').onclick=toggleMap;$('#prev').onclick=prev;$('#next').onclick=next;
  $('#dots').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)go(cur[0],+b.dataset.i)};
  $('#map').onclick=e=>{if(e.target===$('#map'))$('#map').close()};
  document.addEventListener('keydown',e=>{
    if(e.target.matches('input,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key.toLowerCase()==='m'){e.preventDefault();return toggleMap()}
    if($('#map').open||e.defaultPrevented)return;
    if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();
  });
  let at=st.at||[0,0];const id=location.hash.slice(1);
  CH.forEach((c,i)=>c.slides.forEach((s,j)=>{if(s.id===id)at=[i,j]}));
  if(!CH[at[0]]||!CH[at[0]].slides[at[1]])at=[0,0];
  cur=at;render();
}
window.Engine={chapter:c=>CH.push(c),start};
})();
