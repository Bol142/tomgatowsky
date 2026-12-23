const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const svg=$("#thread"),line=$("#tline"),halo=$("#thalo"),ghost=$("#ghost"),ball=$("#ball");
let L=1,H=1;
const TAVOLE=[
 {tag:"fisica",slug:"croccantini-ed-entropia",title:"Croccantini ed entropia",who:"Tom e Albert",img:"assets/tavola-1.jpg",alt:"Tom, furioso per i croccantini, parla con Albert tra nuvole di polvere",lines:[
  ["Tom","Il mio stupido umano mi ha comprato dei croccantini diversi. Non sono più al salmone, sono al pollo!! Che stress... come farò a sopravvivere?"],
  ["Albert","Un organismo vivente aumenta continuamente la sua entropia, fino ad arrivare alla morte."],
  ["Albert","Per ritardare questo momento, bisogna trarre dall'ambiente esterno entropia negativa."],
  ["Tom","Mmm... questa entropia negativa la fanno anche al salmone?"]]},
 {tag:"amore",slug:"qui-e-ora",title:"Qui e ora",who:"Jenny e Tom",img:"assets/tavola-2.jpg",alt:"Jenny pensa al tempo mentre Tom la guarda con gli occhi a cuore",lines:[
  ["Tom","Jenny, cosa stai pensando?"],
  ["Jenny","Pensavo al fatto che nello spazio ci spostiamo nelle 3 dimensioni, ma nel tempo possiamo andare solo avanti."],
  ["Jenny","Se tutti i luoghi esistono nello stesso momento, la stessa cosa potrebbe essere vera anche per gli istanti?"],
  ["Tom","So solo che ti vorrei qui e ora!"]]},
 {tag:"fisica",slug:"bernoulli-e-lidraulico",title:"Bernoulli e l'idraulico",who:"Albert e Tom",img:"assets/tavola-3.jpg",alt:"Un'apparecchiatura da laboratorio con tubi, il gufo Albert e Tom sopra un blocco",lines:[
  ["Albert","Bernoulli aveva ragione: la pressione è inversamente proporzionale alla velocità."],
  ["Albert","Un fluido all'interno di una cisterna ha una velocità bassa e una pressione alta, quando entra in un condotto e il passaggio si fa stretto aumenta la velocità e diminuisce la pressione."],
  ["Albert","Capita la stessa cosa alle persone. All'università sai che puoi prendere qualsiasi direzione, diventare qualsiasi cosa, senza sapere bene cosa si è, e questo crea molta pressione."],
  ["Albert","Anni dopo una direzione la si è presa, giusta o sbagliata che sia, e il tempo scorre in fretta, ma si è più liberi dal peso di sapere chi si è."],
  ["Tom","Mi stai dicendo che dovrei farmi vedere da un bravo idraulico?"]]},
 {tag:"esistenza",slug:"il-senso-di-tutto-questo",title:"Il senso di tutto questo",who:"Tom e Albert",img:"assets/tavola-4.jpg",alt:"Tom e Albert davanti a un muro di mattoni, una lattina rovesciata in basso",lines:[
  ["Tom","Alle volte mi chiedo quale sia il senso di tutto questo..."],
  ["Albert","Questa domanda, come tanti altri meccanismi complessi della nostra mente, altro non sono che effetti collaterali di un sistema nervoso che ha come obiettivo principale quello di permettere la vita all'interno di un corpo complesso."],
  ["Tom","Il tuo è un bel modo di dire che è una domanda del cazzo?"]]},
 {tag:"fisica",slug:"il-gatto-nella-scatola",title:"Il gatto nella scatola",who:"Tom, Albert e Schrödinger",img:"assets/tavola-5.jpg",alt:"Sopra la terra Tom osserva una lucertola, sotto una rete di nodi e il gatto di Schrödinger",lines:[
  ["Albert","Tom... stai ancora cercando di catturare quella povera lucertola?"],
  ["Tom","Esattamente, sono qui a guardare quando esce per capire le sue abitudini."],
  ["Albert","Ma la tua osservazione influenzerà il suo comportamento!"],
  ["Dalla scatola","Per favore Albert, smettila con questa storia..."],
  ["Dalla scatola","Schroëdinger era solo un sadico psicopatico, fidati!"]]},
 {tag:"amore",slug:"il-tocco-impossibile",title:"Il tocco impossibile",who:"Tom e Albert",img:"assets/tavola-6.jpg",alt:"Albert ai piedi di un albero, un ingrandimento mostra gli elettroni che si respingono",lines:[
  ["Tom","Hey Albert, cosa stai facendo?"],
  ["Albert","Stavo pensando al fatto che in realtà non puoi mai veramente toccare qualcosa... quello che senti è solamente la repulsione magnetica tra elettroni."],
  ["Albert","Forse è per questo che è difficile creare un contatto profondo con una persona."],
  ["Tom","A me sembra una cosa molto igienica!"]]}
];

/* TITOLO: le lettere si respingono dal puntatore, come gli elettroni della tavola 6 */
const rows=$$(".title .row");
rows.forEach(r=>{const t=r.textContent;r.textContent="";[...t].forEach(c=>{const s=document.createElement("span");s.className="ch";s.textContent=c;r.appendChild(s)})});
const chars=$$(".ch").map(el=>({el,x:0,y:0,vx:0,vy:0,bx:0,by:0}));
function measure(){
  chars.forEach(c=>c.el.style.transform="none");
  chars.forEach(c=>{const r=c.el.getBoundingClientRect();c.bx=r.left+r.width/2+scrollX;c.by=r.top+r.height/2+scrollY;c.x=c.y=c.vx=c.vy=0});
}
let px=-9999,py=-9999,run=false;
function step(){
  let moving=false;
  const R=Math.max(130,Math.min(220,innerWidth*.17));
  for(const c of chars){
    const dx=c.bx+c.x-px,dy=c.by+c.y-py,d=Math.hypot(dx,dy)||1;
    if(d<R){const f=Math.pow(1-d/R,2)*3.4;c.vx+=dx/d*f;c.vy+=dy/d*f}
    c.vx+=-c.x*.07;c.vy+=-c.y*.07;c.vx*=.84;c.vy*=.84;c.x+=c.vx;c.y+=c.vy;
    c.el.style.transform="translate("+c.x.toFixed(1)+"px,"+c.y.toFixed(1)+"px) rotate("+(c.x*.18).toFixed(1)+"deg)";
    if(Math.abs(c.x)+Math.abs(c.y)+Math.abs(c.vx)+Math.abs(c.vy)>.06)moving=true;
  }
  if(moving||px>-999)requestAnimationFrame(step);else run=false;
}
function kick(){if(!run&&!still){run=true;requestAnimationFrame(step)}}
addEventListener("pointermove",e=>{px=e.clientX+scrollX;py=e.clientY+scrollY;kick()},{passive:true});
document.addEventListener("pointerleave",()=>{px=py=-9999});
addEventListener("pointerup",e=>{if(e.pointerType!=="mouse"){px=py=-9999;kick()}});

/* RITAGLI trascinabili */
let z=10;
$$(".sticker").forEach(s=>{
  let sx,sy,ox,oy;
  s.addEventListener("pointerdown",e=>{
    s.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;
    const hr=s.offsetParent.getBoundingClientRect(),r=s.getBoundingClientRect();
    ox=r.left-hr.left;oy=r.top-hr.top;
    s.style.right="auto";s.style.bottom="auto";s.style.left=ox+"px";s.style.top=oy+"px";
    s.classList.add("drag");s.style.zIndex=++z;
  });
  s.addEventListener("pointermove",e=>{
    if(!s.hasPointerCapture(e.pointerId))return;
    s.style.left=(ox+e.clientX-sx)+"px";s.style.top=(oy+e.clientY-sy)+"px";
  });
  const up=()=>s.classList.remove("drag");
  s.addEventListener("pointerup",up);s.addEventListener("pointercancel",up);
});

/* PROTAGONISTI */
$$(".say").forEach(b=>b.addEventListener("click",()=>{
  const bub=b.nextElementSibling,open=bub.hidden;
  bub.hidden=!open;b.setAttribute("aria-expanded",open);
  b.textContent=(open?"Zitto, ":"Fai parlare ")+b.textContent.split(" ").pop();
}));

/* TAVOLE + filtri */
const pile=$("#pile");
TAVOLE.forEach((t,i)=>{
  const b=document.createElement("button");
  b.className="tile";b.dataset.tag=t.tag;
  b.setAttribute("aria-label","Leggi la tavola: "+t.title);
  b.innerHTML='<div class="page"><img src="'+t.img+'" alt="'+t.alt+'" width="1200" height="852" loading="lazy"></div><div class="ttl">'+t.title+'</div><div class="who2">'+t.who+'</div>';
  b.addEventListener("click",()=>openReader(i));
  pile.appendChild(b);
});
function applyFilter(f){
  let n=0;
  $$(".tile").forEach(t=>{const show=f==="all"||t.dataset.tag===f;t.hidden=!show;if(show)n++});
  $("#count").textContent=n===1?"1 tavola":n+" tavole";
  layout();
}
$$(".chip").forEach(c=>c.addEventListener("click",()=>{
  $$(".chip").forEach(x=>x.setAttribute("aria-pressed",x===c));
  applyFilter(c.dataset.f);
}));

/* LETTORE: una battuta alla volta */
const R_=$("#reader");let cur=0,shown=0;
function renderTalk(){
  const t=TAVOLE[cur],box=$("#talk");
  for(let k=box.children.length;k<shown;k++){
    const [who,txt]=t.lines[k];
    const d=document.createElement("div");
    d.className="bub"+(who==="Tom"||who==="Jenny"?"":" r");
    const b=document.createElement("b");b.textContent=who;
    d.append(b,document.createTextNode(txt));
    box.appendChild(d);
  }
  if(box.lastElementChild&&shown>1)box.lastElementChild.scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"});
  const done=shown>=t.lines.length;
  $("#rCount").textContent=shown+" di "+t.lines.length+" battute";
  $("#rMore").textContent=done?(cur<TAVOLE.length-1?"Tavola successiva":"Ricomincia"):"Prossima battuta";
  $("#rAll").hidden=done;
}
function load(i){
  cur=(i+TAVOLE.length)%TAVOLE.length;shown=1;
  const t=TAVOLE[cur];
  $("#rTitle").textContent=t.title;$("#rImg").src=t.img;$("#rImg").alt=t.alt;
  $("#talk").innerHTML="";renderTalk();R_.scrollTop=0;$("#rPage").href="tavola-"+t.slug+".html";
}
function openReader(i){load(i);R_.showModal()}
$("#rMore").onclick=()=>{const n=TAVOLE[cur].lines.length;if(shown<n){shown++;renderTalk()}else load(cur<TAVOLE.length-1?cur+1:0)};
$("#rAll").onclick=()=>{shown=TAVOLE[cur].lines.length;renderTalk()};
$("#rPrev").onclick=()=>load(cur-1);
$("#rNext").onclick=()=>load(cur+1);
$("#rClose").onclick=()=>R_.close();
R_.addEventListener("click",e=>{if(e.target===R_)R_.close()});
R_.addEventListener("keydown",e=>{if(e.key==="ArrowRight")load(cur+1);if(e.key==="ArrowLeft")load(cur-1)});

/* FILO di lana: si svolge scorrendo, il gomitolo è in punta */
function layout(){
  H=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight);
  const W=svg.getBoundingClientRect().width||40,cx=W*.5,amp=W*.3;
  svg.setAttribute("height",H);svg.setAttribute("viewBox","0 0 "+W+" "+H);
  let d="M"+cx+" 0",y=0,s=1,seed=7;
  while(y<H){
    seed=(seed*9301+49297)%233280;
    const step=140+(seed/233280)*160,ny=Math.min(H,y+step),m=(y+ny)/2;
    const nx=cx+s*amp*(.55+((seed%97)/97)*.6);
    d+=" C"+(cx+s*-amp*.2)+" "+m+" "+nx+" "+m+" "+nx+" "+ny;
    y=ny;s=-s;
  }
  [ghost,halo,line].forEach(p=>p.setAttribute("d",d));
  L=line.getTotalLength();
  [halo,line].forEach(p=>p.style.strokeDasharray=L);
  tick();measure();
}
function tick(){
  const f=Math.min(1,Math.max(0,(scrollY+innerHeight*.55)/H));
  [halo,line].forEach(p=>p.style.strokeDashoffset=L*(1-f));
  const p=line.getPointAtLength(L*f);
  ball.setAttribute("transform","translate("+p.x+" "+p.y+") rotate("+(f*L/9)+")");
}
addEventListener("scroll",tick,{passive:true});
addEventListener("resize",layout);
addEventListener("load",layout);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
new ResizeObserver(layout).observe(document.body);
applyFilter("all");
