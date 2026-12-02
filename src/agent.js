/* ---------- Agenten-Stil (Pilot seit 02.12.2026, zuerst nur Station 3) ----------
   Vorbild ist die Maus-Mission: bunte Farben, runde Schrift, das eigene Tier als Agent mit Hut,
   eine Sprechblase statt langer Hinweise, ein großes „GESCHAFFT!“ mit Konfetti nach jedem Teil.
   Bewusst NICHT übernommen: Countdown, Blitz-Timer, Bestzeiten (kein zusätzlicher Zeitdruck, kein Vergleich).
   Welche Stationen den Stil haben, steht in AGENT_STATIONEN. Alles hängt an der Klasse body.agent (src/agent.css). */
const AGENT_STATIONEN=new Set(["ordner"]);
const agentAn=st=>!!st&&AGENT_STATIONEN.has(st.id);
const AO="#1b1f3b";
/* Info5-Tiername → gezeichnete Agenten-Figur. Tiere ohne eigene Zeichnung bekommen Kopf mit Emoji, Hut und Mantel. */
const AGENT_FIGUR={Fuchs:"fuchs",Panda:"panda","Löwe":"loewe",Tiger:"tiger",Koala:"koala",Pinguin:"pinguin",Eule:"eule",Papagei:"papagei",
  Wolf:"wolf","Bär":"baer",Igel:"igel",Zebra:"zebra","Eichhörnchen":"hoernchen","Waschbär":"waschbaer"};
const AGENT_TIERE={
 fuchs:{fur:"#f07b2d",ear:"point",in:"#ffe2c4",lid:"#f07b2d"},
 eule:{fur:"#8a6a4f",ear:"tuft",in:"#8a6a4f",lid:"#8a6a4f"},
 panda:{fur:"#ffffff",ear:"round",earc:AO,in:AO,lid:AO},
 pinguin:{fur:"#2b3350",ear:"none",lid:"#2b3350"},
 tiger:{fur:"#ff9a2e",ear:"round",earc:"#ff9a2e",in:"#ffe2c4",lid:"#ff9a2e"},
 koala:{fur:"#9aa3b5",ear:"fluff",in:"#eef0f6",lid:"#9aa3b5"},
 waschbaer:{fur:"#8e939e",ear:"point",in:"#f1f2f5",lid:AO},
 loewe:{fur:"#f6b33c",ear:"mane",mane:"#c9711c",lid:"#f6b33c"},
 baer:{fur:"#9a6a3f",ear:"round",earc:"#9a6a3f",in:"#d9a877",lid:"#9a6a3f"},
 zebra:{fur:"#ffffff",ear:"point",in:"#cfd3dc",lid:"#ffffff"},
 igel:{fur:"#ecd1a8",ear:"spikes",mane:"#7a5634",lid:"#ecd1a8"},
 hoernchen:{fur:"#c8642b",ear:"point",in:"#ffd9b8",lid:"#c8642b"},
 wolf:{fur:"#6f7d99",ear:"point",in:"#d9deea",lid:"#6f7d99"},
 papagei:{fur:"#e8463c",ear:"none",lid:"#fff"}};
function agentAuge(x,y,lid,r=12){return `<ellipse cx="${x}" cy="${y}" rx="${r+1}" ry="${r}" fill="#fff" stroke="${AO}" stroke-width="3"/><circle cx="${x+3}" cy="${y+2}" r="${r*.5}" fill="${AO}"/><circle cx="${x+5}" cy="${y}" r="2" fill="#fff"/>
 <path d="M${x-r-3} ${y-r-3}H${x+r+3}V${y-2}Q${x} ${y-6} ${x-r-3} ${y-2}Z" fill="${lid}"/><path d="M${x-r} ${y-2}Q${x} ${y-7} ${x+r} ${y-2}" stroke="${AO}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
/* Hut und Mantel sind für alle Tiere gleich */
const AGENT_MANTEL=`<ellipse cx="100" cy="226" rx="62" ry="6" fill="rgba(0,0,0,.14)"/>
 <path d="M40 228 Q42 180 100 176 Q158 180 160 228Z" fill="#d8b47a" stroke="${AO}" stroke-width="4" stroke-linejoin="round"/>
 <path d="M100 178 L78 228 M100 178 L122 228 M74 184 L92 206 M126 184 L108 206" stroke="${AO}" stroke-width="3.5" fill="none"/>
 <path d="M88 186 L100 178 L112 186 L100 228Z" fill="#fff" stroke="${AO}" stroke-width="3"/><path d="M96 190 L104 190 L106 222 L94 222Z" fill="#ff6b5b"/>`;
const AGENT_HUT=`<g transform="rotate(-8 100 70)"><ellipse cx="100" cy="72" rx="62" ry="12" fill="#2b2d42" stroke="${AO}" stroke-width="4"/>
 <path d="M64 72 Q62 30 100 26 Q138 30 136 72Z" fill="#2b2d42" stroke="${AO}" stroke-width="4" stroke-linejoin="round"/>
 <path d="M84 32 Q100 44 116 32" stroke="#454866" stroke-width="4" fill="none"/>
 <path d="M64 60 Q100 66 136 60 L136 70 Q100 76 64 70Z" fill="#ff6b5b"/>
 <path d="M72 40 Q74 34 80 32" stroke="#5a5e80" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
function agentFigur(tierName,cls=""){
  const k=AGENT_FIGUR[tierName],a=k&&AGENT_TIERE[k];
  if(!a){const t=tierInfo(tierName);   // Tier ohne eigene Zeichnung: Emoji als Gesicht
    return `<svg class="${cls}" viewBox="0 0 200 232" aria-hidden="true">${AGENT_MANTEL}
      <circle cx="100" cy="124" r="60" fill="#fff6e3" stroke="${AO}" stroke-width="4"/>
      <text x="100" y="152" text-anchor="middle" font-size="84" font-family="'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif">${t.emoji}</text>${AGENT_HUT}</svg>`}
  let ears="",face="",nose="";
  if(a.ear==="point")ears=`<path d="M46 108 L34 44 L84 74Z" fill="${a.fur}" stroke="${AO}" stroke-width="4" stroke-linejoin="round"/><path d="M48 96 L42 58 L72 76Z" fill="${a.in}"/><path d="M154 108 L166 44 L116 74Z" fill="${a.fur}" stroke="${AO}" stroke-width="4" stroke-linejoin="round"/><path d="M152 96 L158 58 L128 76Z" fill="${a.in}"/>`;
  if(a.ear==="tuft")ears=`<path d="M50 100 L40 52 L80 78Z" fill="#6b4f39" stroke="${AO}" stroke-width="4" stroke-linejoin="round"/><path d="M150 100 L160 52 L120 78Z" fill="#6b4f39" stroke="${AO}" stroke-width="4" stroke-linejoin="round"/>`;
  if(a.ear==="round")ears=`<circle cx="50" cy="78" r="22" fill="${a.earc}" stroke="${AO}" stroke-width="4"/><circle cx="50" cy="78" r="11" fill="${a.in}"/><circle cx="150" cy="78" r="22" fill="${a.earc}" stroke="${AO}" stroke-width="4"/><circle cx="150" cy="78" r="11" fill="${a.in}"/>`;
  if(a.ear==="fluff")ears=`<circle cx="40" cy="96" r="32" fill="${a.fur}" stroke="${AO}" stroke-width="4"/><circle cx="42" cy="98" r="18" fill="${a.in}"/><circle cx="160" cy="96" r="32" fill="${a.fur}" stroke="${AO}" stroke-width="4"/><circle cx="158" cy="98" r="18" fill="${a.in}"/>`;
  if(a.ear==="mane")ears=Array.from({length:16},(_,i)=>{const t=i/16*Math.PI*2;return `<circle cx="${(100+Math.cos(t)*68).toFixed(1)}" cy="${(124+Math.sin(t)*64).toFixed(1)}" r="22" fill="${a.mane}" stroke="${AO}" stroke-width="4"/>`}).join("")+`<ellipse cx="100" cy="124" rx="74" ry="70" fill="${a.mane}"/>`;
  if(a.ear==="spikes")ears=Array.from({length:18},(_,i)=>{const t=Math.PI*(.92+i/17*1.16),c=Math.cos(t),d=Math.sin(t),tw=.17;
    return `<path d="M${(100+Math.cos(t-tw)*58).toFixed(1)} ${(124+Math.sin(t-tw)*54).toFixed(1)} L${(100+c*92).toFixed(1)} ${(124+d*86).toFixed(1)} L${(100+Math.cos(t+tw)*58).toFixed(1)} ${(124+Math.sin(t+tw)*54).toFixed(1)}Z" fill="${a.mane}" stroke="${AO}" stroke-width="3.5" stroke-linejoin="round"/>`}).join("");
  let lid=a.lid;
  const smirk=`<path d="M84 156 Q102 166 120 150" stroke="${AO}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  const brows=`<path d="M64 98 L90 100" stroke="${AO}" stroke-width="5" stroke-linecap="round"/><path d="M110 98 L136 92" stroke="${AO}" stroke-width="5" stroke-linecap="round"/>`;
  switch(k){
   case "fuchs":face=`<path d="M40 128 Q72 124 100 168 Q128 124 160 128 Q152 178 100 182 Q48 178 40 128Z" fill="#fff"/>`;nose=`<ellipse cx="100" cy="146" rx="9" ry="7" fill="${AO}"/>`+smirk;break;
   case "eule":face=`<circle cx="78" cy="118" r="25" fill="#e8d3b5"/><circle cx="122" cy="118" r="25" fill="#e8d3b5"/><path d="M70 160 Q100 176 130 160" stroke="#6b4f39" stroke-width="4" fill="none"/>`;lid="#e8d3b5";nose=`<path d="M92 136 L108 136 L100 154Z" fill="#ffb020" stroke="${AO}" stroke-width="3" stroke-linejoin="round"/>`;break;
   case "panda":face=`<ellipse cx="76" cy="120" rx="20" ry="16" fill="${AO}" transform="rotate(-20 76 120)"/><ellipse cx="124" cy="120" rx="20" ry="16" fill="${AO}" transform="rotate(20 124 120)"/>`;nose=`<ellipse cx="100" cy="146" rx="10" ry="7" fill="${AO}"/>`+smirk;break;
   case "pinguin":face=`<path d="M100 104 Q74 84 54 108 Q44 150 100 180 Q156 150 146 108 Q126 84 100 104Z" fill="#fff"/>`;lid="#fff";nose=`<path d="M86 140 Q100 132 114 140 Q100 156 86 140Z" fill="#ffb020" stroke="${AO}" stroke-width="3"/>`;break;
   case "tiger":face=`<path d="M100 72 l-6 18 l12 0z M62 82 l12 14 M138 82 l-12 14 M42 120 l20 4 M44 136 l18 -2 M158 120 l-20 4 M156 136 l-18 -2" stroke="${AO}" stroke-width="5" stroke-linecap="round" fill="${AO}"/><ellipse cx="86" cy="152" rx="18" ry="14" fill="#fff"/><ellipse cx="114" cy="152" rx="18" ry="14" fill="#fff"/>`;nose=`<path d="M92 140 Q100 136 108 140 L100 150Z" fill="#ff7a8a" stroke="${AO}" stroke-width="2.5"/>`+smirk;break;
   case "koala":nose=`<ellipse cx="100" cy="144" rx="14" ry="19" fill="#3a3f55" stroke="${AO}" stroke-width="3"/><path d="M92 170 Q104 176 114 166" stroke="${AO}" stroke-width="4" fill="none" stroke-linecap="round"/>`;break;
   case "loewe":face=`<ellipse cx="88" cy="152" rx="16" ry="12" fill="#fff3d6"/><ellipse cx="112" cy="152" rx="16" ry="12" fill="#fff3d6"/>`;nose=`<path d="M90 140 Q100 134 110 140 L100 150Z" fill="#8a4a1f" stroke="${AO}" stroke-width="2.5"/>`+smirk;break;
   case "baer":face=`<ellipse cx="100" cy="152" rx="28" ry="20" fill="#e3c19a"/>`;nose=`<ellipse cx="100" cy="142" rx="10" ry="7" fill="${AO}"/>`+smirk;break;
   case "zebra":face=`<path d="M84 72 Q80 90 88 100 M116 72 Q120 90 112 100 M100 72 V96 M46 112 Q58 116 62 126 M154 112 Q142 116 138 126 M44 136 Q56 136 60 146 M156 136 Q144 136 140 146" stroke="${AO}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="158" rx="34" ry="22" fill="#4a5068"/>`;nose=`<ellipse cx="88" cy="154" rx="4" ry="5" fill="${AO}"/><ellipse cx="112" cy="154" rx="4" ry="5" fill="${AO}"/><path d="M90 168 Q102 174 112 166" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;break;
   case "igel":nose=`<ellipse cx="100" cy="146" rx="10" ry="8" fill="${AO}"/>`+smirk;break;
   case "hoernchen":face=`<path d="M46 76 l-6 -18 M154 76 l6 -18" stroke="${AO}" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="156" rx="30" ry="22" fill="#ffd9b8"/><rect x="93" y="162" width="14" height="12" rx="3" fill="#fff" stroke="${AO}" stroke-width="2.5"/>`;nose=`<ellipse cx="100" cy="146" rx="8" ry="6" fill="${AO}"/>`;break;
   case "wolf":face=`<path d="M44 130 Q72 128 100 166 Q128 128 156 130 Q150 178 100 182 Q50 178 44 130Z" fill="#d9deea"/>`;nose=`<ellipse cx="100" cy="146" rx="10" ry="7" fill="${AO}"/>`+smirk;break;
   case "papagei":face=`<ellipse cx="78" cy="118" rx="22" ry="20" fill="#fff"/><ellipse cx="122" cy="118" rx="22" ry="20" fill="#fff"/><path d="M60 170 Q100 186 140 170" stroke="#ffb020" stroke-width="8" fill="none" stroke-linecap="round"/>`;nose=`<path d="M86 134 Q100 124 116 136 Q118 160 100 168 Q104 152 86 146Z" fill="#ffd23f" stroke="${AO}" stroke-width="3.5" stroke-linejoin="round"/><path d="M90 150 Q98 156 104 158" stroke="${AO}" stroke-width="3" fill="none"/>`;break;
   case "waschbaer":face=`<path d="M44 118 Q70 98 100 118 Q130 98 156 118 Q150 138 124 134 Q100 126 76 134 Q50 138 44 118Z" fill="#3a3f55"/><ellipse cx="100" cy="156" rx="30" ry="22" fill="#fff"/>`;nose=`<ellipse cx="100" cy="146" rx="9" ry="7" fill="${AO}"/>`+smirk;break;
  }
  const augen=agentAuge(78,118,lid)+agentAuge(122,118,lid);
  return `<svg class="${cls}" viewBox="0 0 200 232" aria-hidden="true">${AGENT_MANTEL}
   ${ears}<ellipse cx="100" cy="124" rx="62" ry="58" fill="${a.fur}" stroke="${AO}" stroke-width="4"/>${face}${augen}${["eule","pinguin","koala","papagei"].includes(k)?"":brows}${nose}${AGENT_HUT}</svg>`}

/* Welches Tier ist der Agent? Kind: sein eigenes Tier. Lehrer-Vorschau: der Fuchs. */
const agentTier=()=>VS||!sitzung?"Fuchs":sitzung.tier;
const agentName=()=>{const n=agentTier();return `${artikel(n)==="die"?"Agentin":"Agent"} ${n}`};

/* Helfer: das Tier mit Sprechblase. Breite Bildschirme: links neben dem Blatt; schmale: über der Aufgabe. */
const AG_LOB=["Stark gemacht!","Super, weiter so!","Klasse Arbeit!","Volltreffer!","Genau richtig!"];
const AG_OOPS=["Hmm, schau noch mal genau hin.","Fast! Lies den Auftrag noch einmal.","Kein Problem. Probier es noch mal.","Knapp daneben. Du schaffst das!"];
const agZufall=a=>a[Math.floor(Math.random()*a.length)];
function agentEinbauen(st,start){
  document.body.classList.add("agent");aufraeumListe.push(()=>{document.body.classList.remove("agent");document.querySelector(".ag-helfer")?.remove()});
  const h=document.createElement("aside");h.className="ag-helfer noprint";h.setAttribute("aria-live","polite");
  h.innerHTML=`<div class="ag-blase" id="agblase"></div><div class="ag-figur" id="agfigur">${agentFigur(agentTier())}</div><div class="ag-name">${esc(agentName())}</div>`;
  const ziel=$("#app h1");if(ziel)ziel.before(h);else $("#app").prepend(h);
  agentSag(start||"Los geht's!")}
function agentSag(t,stimmung=""){const b=$("#agblase"),f=$("#agfigur");if(!b)return;
  b.className="ag-blase"+(stimmung?" "+stimmung:"");b.textContent=t;
  if(f&&stimmung){f.classList.remove("hops","wackel");void f.offsetWidth;f.classList.add(stimmung==="gut"?"hops":"wackel")}}

/* Großer Zwischenruf in der Bildmitte (wie in der Maus-Mission), klickt nicht weg, geht von selbst */
let agRuf=null;
function agentRuf(gross,klein="",farbe="",mini=false){if(agRuf)agRuf.remove();const el=document.createElement("div");el.className="ag-ruf"+(mini?" mini":"");el.setAttribute("aria-hidden","true");
  el.innerHTML=`<b${farbe?` style="color:${farbe}"`:""}>${gross}</b>${klein?`<span>${klein}</span>`:""}`;document.body.append(el);agRuf=el;
  setTimeout(()=>{el.remove();if(agRuf===el)agRuf=null},mini?1000:1500)}

/* Konfetti als Papierschnipsel (Canvas), respektiert „weniger Bewegung“ */
function agentKonfetti(n=120){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const c=document.createElement("canvas");c.className="ag-konfetti";c.width=innerWidth;c.height=innerHeight;document.body.append(c);
  const g=c.getContext("2d"),F=["#ff6b5b","#2f9bff","#22c493","#ffd23f","#a066ff"],r=(a,b)=>a+Math.random()*(b-a);
  let t=[];for(let k=0;k<n;k++)t.push({x:innerWidth/2+r(-90,90),y:innerHeight*.42,vx:r(-9,9),vy:r(-16,-5),s:r(6,11),c:F[k%5],a:r(0,6),l:0});
  const tick=()=>{g.clearRect(0,0,c.width,c.height);t=t.filter(p=>p.l<150&&p.y<c.height+20);
    for(const p of t){p.l++;p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=.15;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()}
    if(t.length)requestAnimationFrame(tick);else c.remove()};
  requestAnimationFrame(tick)}

/* Stern fliegt von der Mitte zur Punkte-Anzeige oben, die dann kurz hüpft */
const AG_STERN=`<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="#ffd23f" stroke="${AO}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
function agentStern(){const z=$(".leiste .pts");if(!z||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const f=document.createElement("div");f.className="ag-flieger";f.innerHTML=AG_STERN;document.body.append(f);
  const r=z.getBoundingClientRect(),x=innerWidth/2,y=innerHeight*.45,dx=r.left+r.width/2-x,dy=r.top+r.height/2-y;f.style.left=x+"px";f.style.top=y+"px";
  const an=f.animate([{transform:"translate(-50%,-50%) scale(2) rotate(0)"},{transform:`translate(calc(-50% + ${dx*.35}px),calc(-50% + ${dy*.35-110}px)) scale(1.5) rotate(180deg)`},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.6) rotate(360deg)`}],{duration:950,easing:"cubic-bezier(.45,0,.55,1)"});
  an.onfinish=()=>{f.remove();z.classList.remove("ag-bump");void z.offsetWidth;z.classList.add("ag-bump")}}

/* Ereignisse aus der Station */
function agentGeschafft(p){agentRuf("GESCHAFFT!",p>0?`+${p} Punkte`:"");agentKonfetti();setTimeout(agentStern,350);agentSag(agZufall(AG_LOB),"gut")}
function agentFehler(){agentSag(agZufall(AG_OOPS),"oops")}
function agentRunde(){agentRuf("RUNDE GESCHAFFT!","","#19c4a0",true);agentSag(agZufall(AG_LOB),"gut")}

/* Symbol für die Art des Teils (gelbe Auftrags-Leiste statt kleinem blauen Punkt) */
const AG_ICO={
 ziehen:'<svg viewBox="0 0 48 48"><rect x="4" y="4" width="26" height="38" rx="13" fill="#fff" stroke="#1b1f3b" stroke-width="3"/><path d="M17 4 V19 H4 V17 A13 13 0 0 1 17 4Z" fill="#ff6b5b" stroke="#1b1f3b" stroke-width="3"/><path d="M34 24 h10 m-4 -4 l4 4 -4 4" stroke="#1b1f3b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
 klick:'<svg viewBox="0 0 40 48"><rect x="6" y="4" width="28" height="40" rx="14" fill="#fff" stroke="#1b1f3b" stroke-width="3"/><path d="M20 4 V20 H6 V18 A14 14 0 0 1 20 4Z" fill="#ff6b5b" stroke="#1b1f3b" stroke-width="3"/><path d="M20 4V20M6 20H34" stroke="#1b1f3b" stroke-width="3"/></svg>',
 tasten:'<svg viewBox="0 0 56 40"><rect x="3" y="5" width="50" height="30" rx="6" fill="#fff" stroke="#1b1f3b" stroke-width="3"/><path d="M11 14h4M21 14h4M31 14h4M41 14h4M11 22h4M21 22h4M31 22h4M41 22h4M17 29h22" stroke="#1b1f3b" stroke-width="3" stroke-linecap="round"/></svg>',
 lupe:'<svg viewBox="0 0 48 48"><circle cx="20" cy="20" r="13" fill="#fff" stroke="#1b1f3b" stroke-width="4"/><path d="M30 30 L43 43" stroke="#1b1f3b" stroke-width="6" stroke-linecap="round"/></svg>',
 stift:'<svg viewBox="0 0 48 48"><path d="M8 40 L12 28 L34 6 L42 14 L20 36Z" fill="#ffd23f" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M8 40 L12 28 L20 36Z" fill="#fff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/></svg>'};
function agentArtIcon(art){const a=String(art||"").toLowerCase();
  const k=/sortier|zieh|ordnen|reihenfolge|paar/.test(a)?"ziehen":/tipp|text|feld|schreib|eingabe/.test(a)?"tasten":/fehler|such|find/.test(a)?"lupe":/probier|klick|wähl|quiz|antwort/.test(a)?"klick":"stift";
  return `<span class="ag-ico" aria-hidden="true">${AG_ICO[k]}</span>`}
