/* One street behind every slide. Slides only move the camera, the light, and Sam. World units: a 1600 x 900 window, ground at y=800. */
(function(){
const {fig,mix,gull,INK}=Cast,G=800;
const LIGHT=[ // sky top, sky bottom, one per part: morning to night
 ['#cfdcf6','#fdebd9'],['#c4e0f5','#fbf1dc'],['#b5dff0','#eef6ea'],['#bfe3ea','#f6f3d8'],['#d5e3ee','#fbe6b8'],['#e6dcec','#fcd3a6'],['#dccdec','#f8bfae'],['#c9c6ec','#eab6cb'],['#cfdcf6','#fdebd9']];
const rows=(x,y,n,m,w,h,gx,gy,f)=>Array.from({length:n*m},(_,i)=>`<rect x="${x+(i%n)*gx}" y="${y+Math.floor(i/n)*gy}" width="${w}" height="${h}" rx="3" fill="${f}"/>`).join('');
function house(x,w,h,c,roof,door=.5){const y=G-h,d=x+w*door-17;
  return `<g><path d="M${x-14} ${y+2}L${x+w/2} ${y-62}L${x+w+14} ${y+2}z" fill="${roof}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${d} ${G}v-52a17 17 0 0 1 34 0v52z" fill="${mix(roof,INK,.25)}"/>
  <g class="win" fill="#fff6cf">${door>.4?`<rect x="${x+18}" y="${y+24}" width="34" height="40" rx="3"/><rect x="${x+w-52}" y="${y+24}" width="34" height="40" rx="3"/>`:`<rect x="${x+w-62}" y="${y+26}" width="42" height="42" rx="3"/>`}</g></g>`}
const tree=(x,s=1,c='#7fbf9a')=>`<g transform="translate(${x} ${G}) scale(${s})"><rect x="-6" y="-60" width="12" height="60" fill="#a57c62"/><circle cy="-98" r="46" fill="${c}"/><circle cx="-28" cy="-74" r="28" fill="${c}"/><circle cx="28" cy="-72" r="30" fill="${mix(c,'#ffffff',.14)}"/></g>`;
const lamp=x=>`<g><path d="M${x} ${G}v-150q0-18 22-18" fill="none" stroke="#5d6184" stroke-width="6" stroke-linecap="round"/><path class="lampl" d="M${x+12} ${G-168}h26l-5 14h-16z" fill="#ffe9a3"/></g>`;
const bush=(x,s=1)=>`<path transform="translate(${x} ${G}) scale(${s})" d="M-44 0q-6-32 22-32q6-24 30-16q30-6 32 24q16 4 12 24z" fill="#8cc9a0"/>`;
const sheep=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16-4v14M14-4v14" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-30-14a12 12 0 0 1 4-18a14 14 0 0 1 22-8a14 14 0 0 1 24 4a13 13 0 0 1 10 22a12 12 0 0 1-12 12h-36a12 12 0 0 1-12-12z" fill="#fffdf6"/><ellipse cx="34" cy="-26" rx="11" ry="9" fill="#4b4866"/><circle cx="37" cy="-28" r="2" fill="#fff"/></g>`;
const fence=(a,b)=>`<path d="M${a} ${G-34}H${b}M${a} ${G-16}H${b}" stroke="#b08968" stroke-width="7"/>${Array.from({length:Math.floor((b-a)/70)+1},(_,i)=>`<rect x="${a+i*70-5}" y="${G-48}" width="10" height="50" rx="3" fill="#9c7657"/>`).join('')}`;
/* the part of town west of home: rights office, reservoir, common pasture */
function west(){
  let g=tree(-160,1.1,'#94c98c')+house(-560,200,150,'#cfe0ef','#7f93bd')+lamp(-300)+bush(-700)+house(-1080,220,140,'#f2e3c0','#cf9a55')+tree(-1220,1.1)+lamp(-1380);
  const o=-2760;
  g+=`<g><path d="M${o-20} ${G-196}L${o+230} ${G-256}L${o+480} ${G-196}z" fill="#9a6377"/><rect x="${o}" y="${G-196}" width="460" height="196" fill="#f6ebe4"/><text x="${o+230}" y="${G-206}" text-anchor="middle" font-size="25" font-weight="700" style="fill:#fff">Rights Office</text>${[0,1,2,4,5,6].map(i=>`<rect x="${o+24+i*62}" y="${G-178}" width="26" height="164" rx="4" fill="#e3cfc6"/>`).join('')}<path d="M${o+203} ${G}v-118a27 27 0 0 1 54 0v118z" fill="#9a6377"/><rect x="${o-20}" y="${G-14}" width="500" height="14" fill="#d9c2b8"/></g>`;
  g+=tree(-2960,1.1,'#94c98c')+lamp(-2150)+tree(-1960,1)+bush(-1800)+house(-1700,200,150,'#e7cfe0','#a2769f')+bush(-3200);
  g+=`<rect x="-4700" y="${G}" width="1230" height="400" fill="#b9a58a"/><path d="M-4560 ${G+4}H-3640L-3700 ${G+100}H-4500z" fill="#8f7d66"/><path d="M-4522 ${G+62}H-3676L-3700 ${G+100}H-4500z" fill="#7fc3cf"/><g stroke="#fffdf6" stroke-width="4">${[14,30,46,62].map(y=>`<path d="M-4120 ${G+y}h34"/>`).join('')}</g><path d="M-4103 ${G-30}V${G+100}" stroke="#fffdf6" stroke-width="7"/>`;
  g+=`<rect x="-8200" y="${G}" width="3510" height="400" fill="#a9cf95"/><rect x="-8200" y="${G}" width="3510" height="14" fill="#bfdfa9"/>`+fence(-7600,-6500)+fence(-5300,-4700)+tree(-7300,1.2)+tree(-4860,1);
  return g;
}
function world(){
  let g='';
  g+=`<rect x="-3480" y="${G}" width="8030" height="400" fill="#d9d2c6"/><rect x="-3480" y="${G}" width="8030" height="16" fill="#efe9dd"/>`;
  g+=west();
  // home
  g+=tree(60,1.1)+house(150,210,150,'#f3d3b0','#c97b63')+bush(420,.9);
  g+=`<g><path d="M520 ${G}v-74" stroke="#5d6184" stroke-width="9"/><path d="M488 ${G-72}v-26a17 17 0 0 1 17-17h42v43z" fill="#d95f54"/><path d="M547 ${G-72}v-43q18 2 18 20v23z" fill="#b94a42"/><path d="M553 ${G-112}v-22h16v10h-10" fill="none" stroke="#f3b32a" stroke-width="5"/></g>`;
  g+=house(760,180,130,'#cfe0ef','#7f93bd',.3)+house(960,200,165,'#f2e3c0','#cf9a55')+tree(1210,1,'#94c98c')+house(1290,190,140,'#e7cfe0','#a2769f',.3)+lamp(690)+bush(1520);
  // clinic
  const c=2000;
  g+=tree(1700,1.15,'#86c4a6')+lamp(1860);
  g+=`<g><rect x="${c}" y="${G-215}" width="430" height="215" rx="6" fill="#f7fbfc"/><rect x="${c}" y="${G-215}" width="430" height="50" rx="6" fill="#3f9d9b"/><text x="${c+215}" y="${G-182}" text-anchor="middle" font-size="26" font-weight="700" style="fill:#fff">Meridian Clinic</text>${rows(c+22,G-146,3,2,44,44,54,58,'#bfe4e6')}${rows(c+260,G-146,3,1,44,44,54,58,'#bfe4e6')}<path d="M${c+190} ${G}v-86h50v86z" fill="#7cc4c4"/><path d="M${c+178} ${G-88}h74" stroke="#3f9d9b" stroke-width="8" stroke-linecap="round"/></g>`;
  g+=bush(2480)+tree(2600,1,'#94c98c')+lamp(2720);
  // laboratory
  const l=2950;
  g+=`<g><rect x="${l}" y="${G-180}" width="330" height="180" fill="#dfe0f2"/><rect x="${l+330}" y="${G-120}" width="120" height="120" fill="#cfd1ea"/><rect x="${l-8}" y="${G-190}" width="346" height="14" rx="4" fill="#7c7fb8"/><text x="${l+165}" y="${G-146}" text-anchor="middle" font-size="21" font-weight="700">City Genetics Laboratory</text>${rows(l+24,G-122,2,1,48,48,64,0,'#fff6cf')}${rows(l+246,G-122,1,1,48,48,64,0,'#fff6cf')}<path d="M${l+168} ${G}v-88h44v88z" fill="#7c7fb8"/><path d="M${l+368} ${G-120}v-46a26 26 0 0 1 52 0v46" fill="#b9bbe0"/></g>`;
  g+=tree(3530,1.1)+bush(3640,.9)+house(3700,190,140,'#f3d3b0','#c97b63',.3)+lamp(3960);
  // harbor
  g+=`<rect x="4100" y="${G+14}" width="3600" height="400" fill="#7fc3cf"/><path d="M4100 ${G+44}q60-12 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0" fill="none" stroke="#a9dbe2" stroke-width="7"/><rect x="4060" y="${G-4}" width="1550" height="20" fill="#b08968"/>${Array.from({length:11},(_,i)=>`<rect x="${4120+i*146}" y="${G+14}" width="16" height="90" fill="#8f6c50"/>`).join('')}`;
  g+=`<g transform="translate(5860 ${G+20})"><path d="M-90 0h190l-28 42h-130z" fill="#d95f54"/><path d="M0-4v-130l78 118z" fill="#fff"/><path d="M-6-20v-96l-50 96z" fill="#fdebd9"/></g>`;
  return g;
}
const hills=`<path d="M-2600 ${G}q420-200 800-90t600 0q300-190 640-90t700-40t700 40t760-60t760 50t800-40t900 90v300h-6000z" fill="#a9d3c4" opacity=".55"/><path d="M-2600 ${G}q420-90 800-40t600 0q400-90 800-40t900-10t900 0t900-20t900 20t1200 50v300h-6000z" fill="#8fc7b0" opacity=".5"/>`;
const cloud=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-80 0a30 30 0 0 1 14-56a46 46 0 0 1 84-14a36 36 0 0 1 54 34a20 20 0 0 1 2 36z" fill="#fff" opacity=".5"/>`;
let root,host;
function build(){
  host=document.querySelector('#street');
  host.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><g class="far">${cloud(-1300,110,1.1)+cloud(-600,80,.9)+cloud(260,120,1)+cloud(1380,90,1.3)+cloud(2050,150,.9)+cloud(2700,80,1.1)}${hills}</g><g class="near">${world()}<g class="crowd fade"></g><g class="sam">${fig(3,0,0,1.3)}</g></g></svg>`;
  root=host.firstChild;
}
/* scene = {cam:[x, lift], sam:x|null} ; lift tilts the camera up to leave open sky */
function set(part,s={}){
  if(!root)build();
  const [a,b]=LIGHT[part]||LIGHT[0],r=document.documentElement.style;r.setProperty('--sky1',a);r.setProperty('--sky2',b);
  const [x,y]=s.cam||[0,0];
  root.querySelector('.near').style.transform=`translate(${-x}px,${y||0}px)`;
  root.querySelector('.far').style.transform=`translate(${-x*.3}px,${(y||0)*.55}px)`;
  host.dataset.part=part;
  const cr=root.querySelector('.crowd');cr.innerHTML=(s.crowd||[]).map(([i,cx,k])=>fig(i,cx,G,k||1.15)).join('');
  const m=root.querySelector('.sam');if(s.sam!=null){m.style.transform=`translate(${s.sam}px,${G}px)`;m.style.opacity=1}else m.style.opacity=0;
}
/* a full-size drawing layer that lines up with the street; on phones it becomes a normal picture */
const phone=()=>matchMedia('(max-width:820px)').matches;
const layer=(inner,crop=[0,470,1600,430],label='')=>`<svg class="layer" ${phone()?`viewBox="${crop.join(' ')}"`:'viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"'} ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${inner}</svg>`;
window.Street={set,layer,phone,G,sheep};
})();
