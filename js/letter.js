/* A letter: a closed envelope that unfolds. The forward arrow opens it too. */
(function(){
window.Letter=function(host,api,o){
  const key='open'+o.no,paper=`<article class="paper ${o.look||''}"><header>${o.crest}<div><b>${o.from}</b><span>${o.dept}</span></div></header><div class="body">${o.body}</div>${o.stamp?`<div class="stamp">${o.stamp}</div>`:''}</article>`;
  const env=`<button class="envelope ${o.look||''}" aria-label="Open the letter from ${o.from}"><svg viewBox="0 0 440 280" aria-hidden="true"><rect width="440" height="280" rx="8" fill="#fffdf6"/><path d="M0 272L176 140M440 272L264 140" stroke="#e4dcc8" stroke-width="3"/><path class="flap" d="M4 4L220 166L436 4z" fill="#f6efdf" stroke="#e4dcc8" stroke-width="3" stroke-linejoin="round"/><circle cx="220" cy="150" r="27" fill="${o.color}"/><text x="220" y="159" text-anchor="middle" font-size="26" font-weight="700" style="fill:#fff">${o.no}</text></svg><span>${o.to}</span></button>`;
  const open=fast=>{api.d[key]=1;api.save();host.innerHTML=paper;if(!fast)host.firstChild.classList.add('unfold');api.gate(null);o.onopen&&o.onopen();api.go(true)};
  if(api.d[key])return open(true);
  host.innerHTML=env;host.firstChild.onclick=()=>open();
  api.gate(()=>{open();return true},'Open the letter');
};
})();
