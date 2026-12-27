/* The cast. Everything lives on one continuous color gradient; only the reader's line is hard-edged. */
(function(){
const STOPS=['#f39a3d','#ef6a63','#c763c4','#6f78e4','#2aa7a4'];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>hex(rgb(a).map((v,i)=>v+(rgb(b)[i]-v)*t));
const hue=t=>{t=Math.max(0,Math.min(1,t))*(STOPS.length-1);const i=Math.min(STOPS.length-2,Math.floor(t));return mix(STOPS[i],STOPS[i+1],t-i)};
const INK='#1d1b3a';

const CAST=[null,
 {tag:'nothing at all',say:"I've had nothing done. Nothing at all.",h:1},
 {tag:'glasses',say:"I wear glasses. Without them, you're a smudge.",h:.94},
 {tag:'a vaccine',say:"I'm vaccinated. My body can fight a disease it has never met.",h:1.04},
 {tag:'a start in a lab dish',say:"I started out in a lab dish. Then I grew up like everybody else.",h:.97},
 {tag:'a pacemaker',say:"A small machine keeps my heart on the beat.",h:1.02},
 {tag:'a hearing implant',say:"I hear through an implant. I can also switch you off.",h:.95},
 {tag:'a carbon-fiber leg',say:"This leg is carbon fiber. I outrun most people who have two.",h:1.06},
 {tag:'one repaired gene',say:"Before I was born, someone fixed one of my genes. I would have been very sick.",h:.8},
 {tag:'an improved memory',say:"Before I was born, someone improved my memory. Nothing was broken.",h:.82},
 {tag:'a mind-reading headset',say:"I type by thinking. My hands are only here for snacks.",h:1.02},
 {tag:'no more aging',say:"I'm 194. I stopped aging a while ago.",h:1.05},
 {tag:'no body',say:"I was scanned and uploaded. I remember my whole life. Hello.",h:1}
];

const HAIR={
 1:'<path d="M-25-116a25 25 0 0 1 50 0q-9-13-25-12t-25 12z"/>',
 2:'<path d="M-28-94v-22a28 28 0 0 1 56 0v22h-9v-20q-20-2-30-14q-3 10-8 14v20z"/>',
 3:'<g><circle cx="-20" cy="-126" r="11"/><circle cx="-7" cy="-136" r="13"/><circle cx="10" cy="-135" r="12"/><circle cx="22" cy="-124" r="10"/></g>',
 4:'<circle cx="0" cy="-143" r="11"/><path d="M-25-114a25 25 0 0 1 50 0q-12-12-25-12t-25 12z"/>',
 5:'<path d="M-22-104q2 20 22 20t22-20q-6 7-13 6q-9-3-18 0q-7 1-13-6z"/>',
 6:'<path d="M-24-118a24 24 0 0 1 48-2q-12-3-20-12q-10 13-28 14z"/>',
 7:'<path d="M-25-114a25 25 0 0 1 50 0q-14-13-25-12t-25 12z"/><path d="M20-128q24-4 22 26q-10-4-12-16q-6-2-12-3z"/>',
 8:'<path d="M-24-118q4-22 24-20q22-2 24 20q-8-8-12-7l-6-6-6 6-6-6-6 6q-6-1-12 7z"/>',
 9:'<path d="M-25-114a25 25 0 0 1 50 0q-12-10-25-10t-25 10z"/><circle cx="-27" cy="-124" r="9"/><circle cx="27" cy="-124" r="9"/>',
 10:'', 
 11:'<path d="M-19-132h38v-26q-19-6-38 0z"/><path d="M-30-131q30-9 60 0v5q-30-8-60 0z"/>'
};
const EXTRA={
 2:`<g fill="#fff" fill-opacity=".55" stroke="${INK}" stroke-width="3"><circle cx="-10" cy="-110" r="8.5"/><circle cx="10" cy="-110" r="8.5"/></g>`,
 3:'<g transform="rotate(12 -24 -66)"><rect x="-33" y="-72" width="18" height="10" rx="4" fill="#fff"/><path d="M-26-70v6M-23-67h-6" stroke="#ef6a63" stroke-width="2"/></g>',
 4:`<g><ellipse cx="0" cy="-58" rx="13" ry="7" fill="#fff"/><circle cx="-3" cy="-58" r="3" fill="${INK}"/><circle cx="3" cy="-58" r="3" fill="${INK}"/></g>`,
 5:'<path d="M-16-60h8l4-9 6 17 5-8h9" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>',
 6:`<g fill="none" stroke="${INK}" stroke-width="3"><circle cx="25" cy="-120" r="6" fill="#fff"/><path d="M24-113q-2 8 1 11"/></g>`,
 8:'<path d="M-8-74q16 8 0 16t0 16M8-74q-16 8 0 16t0 16" fill="none" stroke="#fff" stroke-width="3"/><path d="M-5-50h10" stroke="#ffe27a" stroke-width="4"/>',
 9:'<path d="M0-74l4.500 9.500 10.500 1.300-7.700 7.200 2 10.400-9.300-5.200-9.300 5.200 2-10.400-7.700-7.200 10.500-1.300z" fill="#ffe27a"/>',
 10:`<g stroke="${INK}" stroke-width="4" fill="none"><path d="M-25-120q25-12 50 0"/></g><g fill="#ffe27a"><circle cx="-18" cy="-125" r="4.500"/><circle cx="0" cy="-128" r="4.500"/><circle cx="18" cy="-125" r="4.500"/></g><path d="M0-132v-16" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-151" r="5" fill="#ffe27a"/>`,
 11:'<path d="M-9-60a7 7 0 1 1 9 0a7 7 0 1 0 9 0a7 7 0 1 0-9 0a7 7 0 1 1-9 0z" fill="none" stroke="#fff" stroke-width="3"/>'
};
function person(i,c,opt){
  const head=mix(c,'#ffffff',.55),dark=mix(c,INK,.62),mid=mix(c,INK,.18);
  const leg=i===7?`<path d="M-9-38V-4" stroke="${mid}" stroke-width="13"/><path d="M10-38v12" stroke="${mid}" stroke-width="13"/><path d="M10-26q-7 12 1 19q6 5 14 5" stroke="${INK}" stroke-width="5" fill="none"/>`
    :`<path d="M-9-38V-4M9-38V-4" stroke="${mid}" stroke-width="13"/>`;
  return `<g stroke-linecap="round">${leg}<path d="M-18-74L-27-46M18-74L27-46" stroke="${c}" stroke-width="10"/></g>
  <path d="M-21-70q0-15 15-15h12q15 0 15 15v30q0 8-8 8h-26q-8 0-8-8z" fill="${c}"/>
  <circle cx="0" cy="-110" r="24" fill="${head}"/><g fill="${dark}">${HAIR[i]||''}</g>
  <g class="pupils" fill="${INK}"><circle cx="-9" cy="-110" r="3.400"/><circle cx="9" cy="-110" r="3.400"/></g>
  <path class="mouth" d="${opt.sad?'M-6-95q6-6 12 0':opt.flat?'M-6-97h12':'M-7-99q7 7 14 0'}" fill="none" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>
  ${EXTRA[i]||''}`;
}
function box(c){
  return `<rect x="-29" y="-104" width="58" height="104" rx="9" fill="${mix(c,INK,.3)}"/><rect x="-20" y="-93" width="40" height="30" rx="6" fill="${INK}"/>
  <g class="pupils"><circle cx="0" cy="-78" r="6" fill="#ffe27a"><animate attributeName="opacity" values="1;.45;1" dur="3s" repeatCount="indefinite"/></circle></g>
  <g stroke="${mix(c,'#ffffff',.4)}" stroke-width="4" stroke-linecap="round"><path d="M-17-48h34M-17-37h34M-17-26h20"/></g>`;
}
/* figure i with feet at x,y */
function fig(i,x,y,s=1,opt={}){
  const c=opt.color||hue((i-1)/11),k=s*(CAST[i].h);
  return `<g transform="translate(${x} ${y})" data-fig="${i}" class="figwrap"><g class="fig"><g transform="scale(${k})">${i===12?box(c):person(i,c,opt)}</g></g></g>`;
}
function look(root,px){ // eyes turn toward svg-x
  root.querySelectorAll('[data-fig]').forEach(g=>{const x=+g.getAttribute('transform').match(/translate\(([-\d.]+)/)[1];
    const d=Math.max(-1,Math.min(1,(px-x)/90));const p=g.querySelector('.pupils');if(p)p.setAttribute('transform',`translate(${d*3.6} 0)`)});
}
/* gulls: back shade runs dark (lesser black-backed) to pale (herring) */
function gull(t,x,y,s=1,flip=false,attrs=''){
  const back=mix('#3c3f5e','#b9c2d6',t),legs=mix('#f3b32a','#ee9aa5',t);
  return `<g transform="translate(${x} ${y})" ${attrs}><g class="fig"><g transform="scale(${flip?-s:s} ${s})">
   <path d="M-4 20v14M7 20v14M-4 34h7M7 34h7" stroke="${legs}" stroke-width="3.500" stroke-linecap="round"/>
   <path d="M-40 8q14-22 44-18q8-24 25-18q14 6 6 22q-4 30-34 30q-24 0-41-16z" fill="#fff"/>
   <path d="M-46 9q14-23 44-19q18 5 15 17q-22 14-59 2z" fill="${back}"/>
   <path d="M35-20l17 6-17 5z" fill="#f3b32a"/><circle cx="43" cy="-12" r="2.300" fill="#e2493b"/><circle cx="26" cy="-18" r="3" fill="${INK}"/></g></g></g>`;
}
window.Cast={CAST,fig,look,hue,mix,gull,INK};
})();
