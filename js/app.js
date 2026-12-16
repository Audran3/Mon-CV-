/* =========================================================
   CV Audran — Calendrier de l'Avent (chargé avec defer)
   ========================================================= */
(function () {
"use strict";

const GITHUB = 'https://github.com/Audran3';
const S={1:["Profil","ti-user",["18 ans, étudiant en BTS SIO SISR au CFAI de Saint-Étienne","Sérieux, motivé, autonome","Recherche une entreprise pour mon alternance en BTS SIO SISR"]],
3:["Expérience","ti-briefcase",["Desjoyaux — VM, switchs, Windows 11 (2025)","Police Nationale — masterisation, imprimantes (2024)","IUT Saint-Étienne — postes et réseau (2023)","SDIS — adressage IP (2023)"]],
6:["Formation","ti-school",["BTS SIO SISR — 2026-2028","Bac Pro CIEL — obtenu en 2026","Brevet — mention Bien (2022)"]],
9:["Compétences","ti-cpu",["Virtualisation","Réseaux TCP/IP, switch et routeur","Bases de la cybersécurité","Windows 10/11, Excel, Word"]],
12:["Langues","ti-language",["Français — C2","Espagnol — B2","Anglais — A2+"]],
15:["Centres d'intérêt","ti-bike",["Vélo en compétition","Natation","Voyages : Italie, Espagne, Angleterre"]],
18:["Contact","ti-brand-github",['<a href="'+GITHUB+'">Voir mon profil GitHub</a>','<a href="cv.md">Télécharger le CV au format Markdown</a>','Permis B']],
24:["Surprise du 24","ti-star",["Je recherche une entreprise pour mon alternance en BTS SIO SISR : contactez-moi via mon profil GitHub !"]]};
const X={2:["Astuce réseau","ti-network","ipconfig /all affiche toute la configuration réseau d'un poste Windows : adresse IP, passerelle, DNS, adresse MAC."],
4:["Le saviez-vous ?","ti-bulb","Une adresse IPv4 compte 32 bits, soit environ 4,3 milliards d'adresses possibles. C'est pour ça qu'IPv6 existe."],
5:["Flocon","ti-snowflake","Joyeux mois de décembre ! Il reste encore plein de cases à ouvrir avant Noël."],
7:["Raccourci Windows","ti-keyboard","Win + V ouvre l'historique du presse-papiers : pratique pour retrouver un texte copié plus tôt."],
8:["Étoile du jour","ti-star","Une étoile pour toi : tu avances bien dans le calendrier."],
10:["Astuce sécurité","ti-shield-lock","Un bon mot de passe est long : une phrase de plusieurs mots vaut mieux qu'un mot court plein de symboles."],
11:["Petit cadeau","ti-gift","Un emballage cadeau parfait, c'est comme un câble réseau bien rangé : ça ne se voit que quand c'est raté."],
13:["Commande utile","ti-terminal-2","ping vérifie qu'une machine répond sur le réseau ; tracert montre le chemin emprunté jusqu'à elle."],
14:["Raccourci Windows","ti-keyboard","Win + L verrouille la session en une seconde. Réflexe à prendre dès qu'on quitte son poste."],
16:["Clochette","ti-bell","Ding dong ! La grande case du 24 se rapproche."],
17:["Le saviez-vous ?","ti-bulb","Le modèle OSI découpe un réseau en 7 couches, de la couche physique (câbles) à la couche application."],
19:["Astuce virtualisation","ti-server","Un instantané (snapshot) d'une machine virtuelle permet de revenir en arrière après un test raté."],
20:["Raccourci Windows","ti-keyboard","Ctrl + Maj + Échap ouvre directement le gestionnaire des tâches."],
21:["Le saviez-vous ?","ti-lock","Le port 443 est celui du HTTPS : le petit cadenas dans la barre d'adresse du navigateur."],
22:["Bougie","ti-candle","Une bougie pour l'ambiance : prends une pause, Noël approche."],
23:["Veille de la veille","ti-moon-stars","Il ne reste plus que la plus grande case du calendrier."]};
const size={24:'big',1:'big',12:'big',6:'w2',18:'w2',9:'w2',15:'w2',3:'h2',20:'h2',7:'h2'};
const tint={2:'g',5:'b',8:'g',11:'b',14:'g',16:'b',19:'g',22:'b',23:'g',10:'g',13:'b'};
const deco={5:'ti-snowflake',16:'ti-bell',22:'ti-candle',11:'ti-gift',8:'ti-star'};
const order=[24,7,1,19,'tree',12,3,22,9,15,5,11,18,2,16,6,21,13,4,20,'gift',8,17,10,23,14];
const PENALTY=2000;
const $=id=>document.getElementById(id);
const g=$('grid'),p=$('panel'),cnt=$('cnt'),unl=$('unl'),cvb=$('cvb'),rst=$('rst'),cmp=$('cmp'),bestEl=$('best'),calView=$('calView'),cvView=$('cvView'),cal=$('cal'),santa=$('santa');
const holly='<svg class="holly" viewBox="0 0 46 34" aria-hidden="true"><ellipse cx="14" cy="14" rx="13" ry="6" fill="#2c6248" transform="rotate(-25 14 14)"/><ellipse cx="32" cy="14" rx="13" ry="6" fill="#1f4a35" transform="rotate(25 32 14)"/><circle cx="21" cy="20" r="4" fill="#c0392b"/><circle cx="27" cy="22" r="4" fill="#d9534f"/><circle cx="23" cy="26" r="4" fill="#a93226"/></svg>';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const doors={},seen=new Set(),open=new Set();let unlocked=false,cvOn=false;
const comp={on:false,ready:false,start:0,pen:0,errors:0,timers:[]};
let best=null;try{const v=localStorage.getItem('avent-best');if(v)best=+v;}catch(e){}

function fmt(ms){ms=Math.max(0,Math.round(ms/10));const cs=ms%100,s=Math.floor(ms/100)%60,m=Math.floor(ms/6000);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+'.'+String(cs).padStart(2,'0');}
function showBest(){bestEl.textContent=best?'Record : '+fmt(best):'';}
function nextDoor(){for(let i=1;i<=24;i++)if(!seen.has(i))return i;return 0;}
function setPanel(html){p.innerHTML=holly+html;p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop');}
function intro(){setPanel('<h3>Commence par la case 1</h3><p>Les cases s\'ouvrent dans l\'ordre, de 1 à 24 : la case suivante brille. Clique sur une case ouverte pour la refermer. Pressé ? « Tout débloquer » ouvre l\'ordre libre et « CV complet » affiche tout le CV. Envie de défi ? Lance le « Mode compétition ».</p>');}
function refresh(){const nx=nextDoor();
 if(!comp.on)cnt.textContent=seen.size+' / 24 cases découvertes';
 Object.entries(doors).forEach(([k,b])=>{k=+k;const s=seen.has(k),o=open.has(k);
  b.classList.toggle('seen',s);b.classList.toggle('open',o);
  b.classList.toggle('free',(unlocked||comp.on)&&!s);
  b.classList.toggle('next',!unlocked&&!comp.on&&k===nx);
  b.classList.toggle('wait',!unlocked&&!comp.on&&!s&&k!==nx);
  b.setAttribute('aria-label',comp.on?(o?'Case '+k+' ouverte':'Case '+k):o?'Refermer la case '+k:s?'Rouvrir la case '+k:(unlocked||k===nx)?'Ouvrir la case '+k:'Case '+k+', fermée');});
 unl.classList.toggle('gold',!unlocked);unl.classList.toggle('done',unlocked);
 unl.innerHTML=unlocked?'<i class="ti ti-lock-open" aria-hidden="true"></i>Tout est débloqué':'<i class="ti ti-lock-open" aria-hidden="true"></i>Tout débloquer';}
function show(n){document.querySelectorAll('.slot.cur').forEach(d=>d.classList.remove('cur'));doors[n].classList.add('cur');
 if(S[n]){setPanel('<h3>Case '+n+' · '+S[n][0]+' <span class="tag">CV</span></h3><ul>'+S[n][2].map(x=>'<li>'+x+'</li>').join('')+'</ul>');}
 else{setPanel('<h3>Case '+n+' · '+X[n][0]+' <span class="tag x">Bonus</span></h3><p></p>');p.querySelector('p').textContent=X[n][2];}
 if(seen.size===24)p.insertAdjacentHTML('beforeend','<p style="margin-top:8px;color:#7a1f24">Bravo, tu as découvert tout le calendrier. Joyeux Noël !</p>');
 p.insertAdjacentHTML('beforeend','<p class="hint">Clique à nouveau sur la case pour la refermer.</p>');}
function sparkle(b){if(reduce)return;const r=b.getBoundingClientRect(),c=cal.getBoundingClientRect();
 const cx=r.left-c.left+r.width/2,cy=r.top-c.top+r.height/2;
 for(let i=0;i<12;i++){const s=document.createElement('span');s.className='spark';s.style.left=cx+'px';s.style.top=cy+'px';cal.appendChild(s);
  const a=Math.random()*Math.PI*2,d=18+Math.random()*26;
  s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(.3)',opacity:0}],{duration:650+Math.random()*250,easing:'ease-out'}).onfinish=()=>s.remove();}}

/* ---------- Mode compétition ---------- */
function compPanel(msg){const nx=nextDoor();
 p.innerHTML=holly+'<h3>Mode compétition <span class="tag w">Chrono</span></h3>'+
  '<p>Trouve la case <span class="target">'+nx+'</span></p>'+
  '<div class="prog"><i style="width:'+(seen.size/24*100)+'%"></i></div>'+
  '<p style="font-size:16px;color:#5e5747">'+seen.size+' / 24 · Erreurs : '+comp.errors+' (+'+(comp.pen/1000)+' s)'+(msg?' · <span class="pen">'+msg+'</span>':'')+'</p>';}
function setCompUi(on){g.parentElement.classList.toggle('comp',on);
 cvb.classList.toggle('hide',on);unl.classList.toggle('hide',on);rst.classList.toggle('hide',on);
 cnt.classList.toggle('chrono',on);
 cmp.innerHTML=on?'<i class="ti ti-flag" aria-hidden="true"></i>Abandonner':'<i class="ti ti-stopwatch" aria-hidden="true"></i>Mode compétition';}
function clearTimers(){comp.timers.forEach(clearTimeout);comp.timers=[];}
function startComp(){if(cvOn)setCv(false);clearTimers();
 seen.clear();open.clear();unlocked=false;document.querySelectorAll('.slot.cur').forEach(d=>d.classList.remove('cur'));
 Object.assign(comp,{on:true,ready:false,pen:0,errors:0});setCompUi(true);refresh();
 cnt.innerHTML='<i class="ti ti-stopwatch" aria-hidden="true"></i>00:00.00';
 const steps=['3','2','1','Partez !'];
 steps.forEach((t,i)=>comp.timers.push(setTimeout(()=>{
  p.innerHTML=holly+'<h3>Mode compétition <span class="tag w">Chrono</span></h3><div class="big3">'+t+'</div><p style="text-align:center;font-size:16px;color:#5e5747">Ouvre les cases de 1 à 24 le plus vite possible. Mauvaise case = +2 s.</p>';
  if(i===steps.length-1){comp.ready=true;comp.start=performance.now();comp.timers.push(setTimeout(()=>{if(comp.on)compPanel();},500));}
 },i*700)));}
function stopComp(){clearTimers();comp.on=false;comp.ready=false;setCompUi(false);}
function abandon(){stopComp();seen.clear();open.clear();document.querySelectorAll('.slot.cur').forEach(d=>d.classList.remove('cur'));refresh();
 setPanel('<h3>Course abandonnée</h3><p>Pas de souci, tu peux relancer le « Mode compétition » quand tu veux.</p>');}
function finishComp(){const total=performance.now()-comp.start+comp.pen;stopComp();refresh();
 let rec=false;if(!best||total<best){best=total;rec=true;try{localStorage.setItem('avent-best',String(Math.round(best)));}catch(e){}}
 showBest();
 setPanel('<h3>Calendrier terminé ! '+(rec?'<span class="tag">Nouveau record</span>':'')+'</h3>'+
  '<div class="result">'+fmt(total)+'</div>'+
  '<p style="font-size:16px;color:#5e5747">Dont '+(comp.pen/1000)+' s de pénalités ('+comp.errors+' erreur'+(comp.errors>1?'s':'')+'). Record : '+fmt(best)+'</p>'+
  '<div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap"><button class="btn red" id="again"><i class="ti ti-reload" aria-hidden="true"></i>Rejouer</button><button class="btn" id="seecv" style="color:#7a1f24;border-color:#c9a14a"><i class="ti ti-file-text" aria-hidden="true"></i>Voir le CV complet</button></div>');
 $('again').onclick=startComp;$('seecv').onclick=()=>setCv(true);
 if(!reduce)Object.values(doors).forEach((b,i)=>setTimeout(()=>sparkle(b),i*40));}
cmp.onclick=()=>{if(comp.on)abandon();else startComp();};
(function tick(){if(comp.on&&comp.ready){cnt.innerHTML='<i class="ti ti-stopwatch" aria-hidden="true"></i>'+fmt(performance.now()-comp.start+comp.pen);}requestAnimationFrame(tick);})();

/* ---------- Construction des cases ---------- */
order.forEach(n=>{
 if(typeof n==='string'){const d=document.createElement('div');d.className='deco';d.setAttribute('aria-hidden','true');d.innerHTML='<i class="ti ti-'+(n==='tree'?'christmas-tree':'gift')+'" style="color:'+(n==='tree'?'#3d9a6a':'#c9a14a')+'"></i>';g.appendChild(d);return;}
 const isCv=!!S[n],ic=isCv?S[n][1]:X[n][1],lab=isCv?S[n][0]:X[n][0];
 const b=document.createElement('button');b.type='button';b.className='slot '+(size[n]||'')+' '+(tint[n]||'')+(isCv?' cv':'');
 b.innerHTML='<span class="inside" aria-hidden="true"><i class="ti '+ic+'"></i><small>'+lab+'</small></span>'+
  '<span class="leaf" aria-hidden="true"><span class="face front"><i class="ti ti-lock lk"></i><span class="n">'+n+'</span>'+(deco[n]&&!isCv?'<i class="ti '+deco[n]+' d"></i>':'')+'<span class="tab"></span></span><span class="face back"></span></span>';
 b.onclick=()=>{
  if(comp.on){
   if(!comp.ready||open.has(n))return;
   if(n===nextDoor()){seen.add(n);open.add(n);refresh();sparkle(b);if(seen.size===24)finishComp();else compPanel();}
   else{comp.pen+=PENALTY;comp.errors++;b.classList.remove('shake','bad');void b.offsetWidth;b.classList.add('shake','bad');setTimeout(()=>b.classList.remove('bad'),400);compPanel('Mauvaise case ! +2 s');}
   return;}
  if(open.has(n)){open.delete(n);b.classList.remove('cur');refresh();
   setPanel('<h3>Case '+n+' refermée</h3><p>Tu peux la rouvrir quand tu veux, son contenu reste découvert.</p>');return;}
  if(seen.has(n)){open.add(n);refresh();show(n);return;}
  if(unlocked||n===nextDoor()){seen.add(n);open.add(n);refresh();sparkle(b);show(n);return;}
  b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
  setPanel('<h3>Pas si vite ! <span class="tag w">Fermée</span></h3><p>La case '+n+' s\'ouvrira après les autres. Ouvre d\'abord la case '+nextDoor()+', celle qui brille, utilise « Tout débloquer », ou lis directement le « CV complet ».</p>');
 };
 doors[n]=b;g.appendChild(b);});

/* ---------- Bascule calendrier / CV complet ---------- */
function setCv(on){cvOn=on;calView.classList.toggle('hide',on);cvView.classList.toggle('hide',!on);
 cvb.innerHTML=on?'<i class="ti ti-calendar" aria-hidden="true"></i>Calendrier':'<i class="ti ti-file-text" aria-hidden="true"></i>CV complet';
 cvb.setAttribute('aria-pressed',String(on));
 unl.classList.toggle('hide',on);rst.classList.toggle('hide',on);cnt.classList.toggle('hide',on);cmp.classList.toggle('hide',on);bestEl.classList.toggle('hide',on);
 if(on){santa.style.opacity=0;document.querySelectorAll('.drop,.spark').forEach(d=>d.remove());}
 (on?cvView:calView).querySelector('h2').focus({preventScroll:false});}
cvb.onclick=()=>setCv(!cvOn);
$('back').onclick=()=>setCv(false);
unl.onclick=()=>{if(unlocked)return;unlocked=true;refresh();
 setPanel('<h3>Toutes les cases sont débloquées <span class="tag">Libre</span></h3><p>Ouvre les cases dans l\'ordre que tu veux. Les cases dorées contiennent le CV : Profil (1), Expérience (3), Formation (6), Compétences (9), Langues (12), Centres d\'intérêt (15), Contact (18) et la surprise du 24.</p>');};
rst.onclick=()=>{seen.clear();open.clear();unlocked=false;document.querySelectorAll('.slot.cur').forEach(d=>d.classList.remove('cur'));refresh();intro();};
intro();refresh();showBest();

/* ---------- CV complet : impression et PDF ---------- */
$('print').onclick=()=>window.print();
function loadHtml2pdf(){
 if(window.html2pdf)return Promise.resolve(window.html2pdf);
 return new Promise((res,rej)=>{const s=document.createElement('script');
  s.src='https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js';
  s.onload=()=>window.html2pdf?res(window.html2pdf):rej(new Error('html2pdf indisponible'));
  s.onerror=()=>rej(new Error('Chargement impossible'));document.head.appendChild(s);});}
$('pdf').onclick=async()=>{
 const b=$('pdf'),label=b.innerHTML,sheet=document.querySelector('.sheet');
 b.disabled=true;b.innerHTML='<i class="ti ti-loader-2" aria-hidden="true"></i>Création du PDF…';
 try{
  const h2p=await loadHtml2pdf();
  sheet.classList.add('pdf-mode');
  await h2p().set({margin:[10,10,10,10],filename:'CV-Audran.pdf',image:{type:'jpeg',quality:.98},
   html2canvas:{scale:2,backgroundColor:'#fffdf7',useCORS:true},
   jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css','avoid-all']}}).from(sheet).save();
 }catch(e){
  alert('Le PDF n\'a pas pu être créé. Utilise « Imprimer » puis choisis « Enregistrer au format PDF ».');
 }finally{sheet.classList.remove('pdf-mode');b.disabled=false;b.innerHTML=label;}
};

/* ---------- Rennes, neige et Père Noël ---------- */
function deer(x,cls,nose){
 return '<g transform="translate('+x+' 0)"><g class="'+cls+'"><g class="bob">'+
  '<g stroke="#6e4626" stroke-width="3" stroke-linecap="round">'+
   '<g class="leg legA"><path d="M7 33 L5 45"/></g><g class="leg legB"><path d="M12 34 L11 45"/></g>'+
   '<g class="leg legB"><path d="M23 34 L24 45"/></g><g class="leg legA"><path d="M28 33 L30 44"/></g></g>'+
  '<ellipse cx="17" cy="29" rx="15" ry="7" fill="#8a5a32"/>'+
  '<ellipse cx="4" cy="26" rx="3" ry="2.2" fill="#f3ead7"/>'+
  '<path d="M27 26 Q31 21 34 20" stroke="#8a5a32" stroke-width="6.5" stroke-linecap="round" fill="none"/>'+
  '<g stroke="#5a3a1e" stroke-width="2" fill="none" stroke-linecap="round"><path d="M33 15 L29 5 M30 8 L25 6 M36 14 L38 3 M37 7 L42 4"/></g>'+
  '<ellipse cx="37" cy="19" rx="6" ry="5" fill="#8a5a32"/>'+
  '<circle cx="36.5" cy="17" r="1.1" fill="#1a1a1a"/>'+
  '<circle cx="43" cy="20" r="'+(nose?2.8:2)+'" fill="'+(nose?'#e03b3b':'#5a3a1e')+'"/>'+
  '<path d="M10 25 Q17 22 24 25" stroke="#c9a14a" stroke-width="2" fill="none"/>'+
 '</g></g></g>';}
$('sleigh').insertAdjacentHTML('beforeend',deer(98,'dr1',false)+deer(146,'dr2',false)+deer(194,'dr3',true));
for(let i=0;i<18;i++){const s=document.createElement('i');s.className='ti ti-snowflake snow';s.setAttribute('aria-hidden','true');
 s.style.left=(Math.random()*100)+'%';s.style.fontSize=(9+Math.random()*9)+'px';s.style.animationDuration=(7+Math.random()*8)+'s';s.style.animationDelay=(-Math.random()*12)+'s';cal.appendChild(s);}
const giftColors=['#c0392b','#2c6248','#c9a14a','#3e5e95','#8e44ad'];
function dropGift(x,y){
 const d=document.createElement('div');d.className='drop';d.style.background=giftColors[Math.floor(Math.random()*giftColors.length)];
 d.style.left=x+'px';d.style.top=y+'px';cal.appendChild(d);
 const H=cal.clientHeight-y-34-Math.random()*14, dx=45+Math.random()*40, r=(Math.random()<.5?-1:1)*(180+Math.random()*260);
 const a=d.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:'translate('+dx+'px,'+H+'px) rotate('+r+'deg)',opacity:1,offset:.8},{transform:'translate('+(dx+6)+'px,'+H+'px) rotate('+r+'deg)',opacity:0}],{duration:2800,easing:'cubic-bezier(.35,0,.85,.55)'});
 a.onfinish=()=>d.remove();}
if(!reduce){
 const FLY=10000,PERIOD=45000,SW=245;let t0=null,lastDrop=0;
 function frame(ts){if(t0===null)t0=ts;const W=cal.clientWidth,e=(ts-t0)%PERIOD;
  if(e<FLY&&!cvOn&&!document.hidden){const k=e/FLY,x=-SW-10+(W+SW+30)*k,y=46+Math.sin(k*Math.PI*5)*6;
   santa.style.opacity=1;santa.style.transform='translate('+x+'px,'+y+'px)';
   if(ts-lastDrop>650&&x>10&&x<W-40){lastDrop=ts;dropGift(x+26,y+20);}}
  else santa.style.opacity=0;
  requestAnimationFrame(frame);}
 requestAnimationFrame(frame);}
})();
