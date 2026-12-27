(function(){
const {fig,look,INK,hue}=Cast,{layer,G}=Street;
const pillG=(x,y,s=1)=>`<g transform="translate(${x} ${y}) rotate(-35) scale(${s})"><rect x="-34" y="-17" width="68" height="34" rx="17" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M0-17h17a17 17 0 0 1 0 34H0z" fill="#6f78e4" stroke="${INK}" stroke-width="5"/></g>`;
const fur='#f6e3bd',cc='#d9702f';
const visitor=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><g stroke-linecap="round"><path d="M-9-38V-6M9-38V-6" stroke="#a9511f" stroke-width="14"/><path d="M-11-5h4M7-5h4" stroke="${fur}" stroke-width="13"/><path d="M-18-74L-35-60" stroke="${cc}" stroke-width="12"/><path d="M18-74L29-48" stroke="${cc}" stroke-width="12"/><path d="M-37 0V-124" stroke="${INK}" stroke-width="4.500"/></g><path d="M-23-72q0-15 15-15h16q15 0 15 15v34q0 8-8 8h-30q-8 0-8-8z" fill="${cc}"/><path d="M-20-33h40" stroke="${fur}" stroke-width="10" stroke-linecap="round"/><g fill="${fur}">${[...Array(12)].map((_,i)=>`<circle cx="${(27*Math.sin(i*Math.PI/6)).toFixed(1)}" cy="${(-110+27*Math.cos(i*Math.PI/6)).toFixed(1)}" r="9"/>`).join('')}</g><circle cy="-110" r="24" fill="#f3b48c"/><g class="pupils" fill="${INK}"><circle cx="-9" cy="-110" r="3.400"/><circle cx="9" cy="-110" r="3.400"/></g><path d="M-4-96a4 4 0 1 0 8 0a4 4 0 1 0-8 0" fill="${INK}"/></g>`;

Engine.chapter({n:1,title:'What is on offer?',accent:'#f39a3d',slides:[
{id:'1.1',next:'What would the clinic do?',scene:{cam:[-1000,0],sam:null},kind:'foot-go',
 render(el){
  const soc=[1,4,6].map((i,k)=>fig(i,250+k*78,G,1.08)).join(''),sp=[2,5,3,7,8].map((i,k)=>fig(i,660+k*68,G,1)).join('');
  el.innerHTML=layer(soc+sp+`<circle cx="1310" cy="${G-150}" r="72" fill="#fff" opacity=".6"/>`+fig(10,1310,G,1.3))+`<h1>An old project with a new target</h1>
   <p class="wide">The clinic’s offer sounds new. James Hughes, a sociologist and a transhumanist, places it in an old family: the <b>Enlightenment</b>, which trusted critical reason to improve human life (2010, pp. 622–623). What changes over time is the target of reason.</p>
   <div class="cols c3"><div><h2>1784: society</h2><p>Immanuel Kant sums up the movement as “dare to know.” Reason should free people from superstition and authoritarian rule.</p></div>
   <div><h2>1957: the species</h2><p>Biologist Julian Huxley names a new belief, transhumanism. Humanity can “transcend itself” as a whole (in Wolbring, 2008, p. 31).</p></div>
   <div><h2>2001: body and mind</h2><p>A US workshop joins nano-, bio-, and information technology with cognitive science (<b>NBIC</b>) to improve “human performance” (Wolbring, p. 25).</p></div></div>
   <p class="wide">With the project, transhumanists also inherited its quarrels. We will meet them on the way.</p><div class="go"></div>`;
 }},
{id:'1.2',next:'Does the line hold?',scene:{cam:[1420,0],sam:null},kind:'foot-go',
 render(el){
  const y0=G-118,ar=(x,a,b,c,l)=>`<g><path d="M${x} ${a}V${b+14}" stroke="${c}" stroke-width="17" stroke-linecap="round"/><path d="M${x-22} ${b+20}L${x} ${b-8}L${x+22} ${b+20}z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><text x="${x}" y="${a+42}" text-anchor="middle" font-size="25" font-weight="600">${l}</text></g>`;
  el.innerHTML=layer(`<rect x="250" y="${G-262}" width="1100" height="285" rx="10" fill="#fffdf6"/><path d="M290 ${y0}H1310" stroke="${INK}" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round"/><text x="800" y="${y0-14}" text-anchor="middle" font-size="25" font-weight="700">species-typical</text>`+ar(420,G-30,y0+12,'#2aa7a4','glasses')+ar(600,G-40,y0+12,'#2aa7a4','pacemaker')+ar(1010,G-88,G-226,'#c4559a','')+ar(1200,G-88,G-200,'#c4559a','')+`<g font-size="25" font-weight="600" text-anchor="middle"><text x="1010" y="${G-30}">night vision</text><text x="1200" y="${G-30}">no aging</text></g>`,[240,530,1120,300],'Glasses and a pacemaker bring an ability up to the species-typical line. Night vision and a body that does not age go past it.')+`<h1>Repairing or exceeding?</h1>
   <div class="cols"><div><h2>Treatment repairs</h2><p>It brings an ability back to the range that is normal for our species, or <b>species-typical</b>. Much of medicine works this way (Wolbring, 2008, p. 33).</p></div>
   <div><h2>Enhancement exceeds</h2><p>It lifts an ability beyond the species-typical range. This is what the clinic offers you: nothing is wrong, but more is possible.</p></div></div>
   <p class="wide">Many people accept treatment and hesitate about enhancement. That attitude only works if we can tell the two apart.</p><div class="go"></div>`;
 }},
{id:'1.3',next:'What lies beyond?',scene:{cam:[560,0],sam:null},kind:'foot-go',
 render(el){
  el.innerHTML=layer(fig(3,420,G,1.45)+pillG(535,G-105,1.15)+fig(4,1120,G,1.45)+pillG(1235,G-105,1.15),[300,560,1050,270],'Sam and a neighbor hold the same pill')+`<h1>One pill, two people</h1>
   <p class="wide">Take a pill that improves concentration. Two people on your street swallow it on the same evening. (This is our own example.)</p>
   <div class="cols"><div><h2>Sam</h2><p>Sam has an attention disorder. The pill lifts Sam’s concentration to a typical level. It is <b>treatment</b>.</p></div>
   <div><h2>Your neighbor</h2><p>Your neighbor is healthy and has an exam tomorrow. The same pill lifts concentration above the typical level. It is <b>enhancement</b>.</p></div></div>
   <p class="wide">The technology does not differ. What differs is where each person stands in relation to “normal.” So whoever defines normal also decides who is being cured. Gregor Wolbring, who studies ability and disability, warns that this definition is on the move (2008, pp. 33–34). A later letter will show how.</p><div class="go"></div>`;
 }},
{id:'1.4',next:'Has it happened before?',scene:{cam:[2500,0],sam:null},kind:'foot-go',
 render(el){
  el.innerHTML=layer(`<g fill="none" stroke="#f39a3d" stroke-width="5">${[0,1,2].map(r=>`<circle cx="300" cy="${G-90}" r="${92+r*17}" opacity="${.8-r*.22}"/>`).join('')}</g>`+fig(10,300,G,1.3)+`<g style="filter:blur(5px)"><circle cx="800" cy="${G-100}" r="105" fill="${hue(.72)}" opacity=".35"/>${fig(11,800,G,1.3)}</g><path d="M1130 ${G}h70v-38h70v-38h70v-38h90" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`+fig(6,1165,G,.95)+fig(7,1385,G-114,1.05),[150,520,1330,320])+`<h1>Three words for what comes next</h1>
   <div class="cols c3"><div><h2>Transhuman</h2><p>For the futurist F. M. Esfandiary, a “transitional human.” Technology, values, and lifestyle make this person a link to a posthuman age.</p></div>
   <div><h2>Posthuman</h2><p>For Esfandiary, a new species. For Bostrom, a being with abilities beyond our maximum, and possibly still a “type of human mode of being.”</p></div>
   <div><h2>Overhuman</h2><p>Nietzsche’s <i>Übermensch</i>. Exceptional people, the “higher humans,” prepare the way for a new species beyond ours.</p></div></div>
   <p class="wide">Stefan Lorenz Sorgner (2009, sec. 1.4) compares the three. The overhuman is close to Esfandiary’s posthuman, but not to Bostrom’s. So there is a real disagreement here: is the posthuman <b>a new species or a new way of being human</b>?</p><div class="go"></div>`;
 }},
{id:'1.5',next:'What have we learned?',scene:{cam:[3330,0],sam:null},
 render(el){
  el.innerHTML=layer(visitor(330,G,1.75)+fig(3,640,G,1.3)+`<g transform="translate(672 ${G-68}) rotate(-8)"><rect x="-24" y="-17" width="48" height="33" rx="3" fill="#fffdf6" stroke="${INK}" stroke-width="4"/><path d="M0-17v33" stroke="${INK}" stroke-width="3"/></g>`,[180,480,640,330],'A hunter-gatherer watches Sam read a book')+`<div class="split"><div style="align-self:start;padding-top:9vh"><div class="say" style="max-width:19em"><p>“They stare at scratches. Then they cry.”</p><p class="note">Our visitor from the Pleistocene, watching Sam read</p></div></div>
   <div class="stack"><h1>Are we posthuman already?</h1><p>Suppose a hunter-gatherer could visit your street. We read, drive cars, and live about three times as long. In such eyes, Bostrom suggests, we might already look posthuman (2005, p. 213).</p>
   <p>In this view, what we are depends on our DNA and on “our technological and social context.” Tools, cities, and writing are part of our <b>extended phenotype</b>. These changes did not cost us our dignity, so why should the next ones?</p>
   <p>On this point, transhumanists sound like Nietzsche, for whom nothing in nature is fixed forever. In Bostrom’s words, human nature is “a work-in-progress” (in Sorgner, 2009, sec. 1.1).</p><div class="go"></div></div></div>`;
  look(el.querySelector('.layer'),700);
 }},
{id:'1.6',next:'Next letter',scene:{cam:[900,0],sam:1640},kind:'foot-go',
 render(el){el.innerHTML=ArgumentMap(1)+'<div class="go"></div>'}}
]});
})();
