/* ---------- Spiel-Bausteine (seit 02.12.2026) ----------
   Wunsch von Talib: weniger Liste und Text, mehr Spiel wie in der Maus-Mission, aber ruhig und hochwertig.
   Immer nur EIN Ding auf einmal, große Ziele, sofortige Rückmeldung, die Handlung selbst ist die Übung. */

/* Ordner als Zeichnung: Rückwand mit Reiter, vorne die Klappe, darauf ein Symbol. offen = Klappe kippt nach vorn */
const ORDNER_FARBE={b:["#ff8fab","#e8668a"],v:["#ff9966","#e5743f"],m:["#a98bff","#8566e6"],d:["#6fb1ff","#4a8fe6"],x:["#9aa6bd","#7a86a0"]};
const ORDNER_ICO={
  b:'<rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fff"/><circle cx="-6" cy="-3" r="3.2" fill="#e8668a"/><path d="M-12 8 L-3 0 L3 5 L7 1 L12 8Z" fill="#e8668a"/>',
  v:'<rect x="-14" y="-10" width="28" height="20" rx="4" fill="#fff"/><path d="M-4 -6 L7 0 L-4 6Z" fill="#e5743f"/>',
  m:'<circle cx="-6" cy="6" r="5" fill="#fff"/><circle cx="8" cy="3" r="5" fill="#fff"/><path d="M-1.5 6 V-10 L12.5 -13 V3" stroke="#fff" stroke-width="3.5" fill="none"/>',
  d:'<rect x="-11" y="-13" width="22" height="26" rx="3" fill="#fff"/><path d="M-6 -6 H6 M-6 -1 H6 M-6 4 H3" stroke="#4a8fe6" stroke-width="2.6" stroke-linecap="round"/>',
  x:''};
function ordnerBild(art){const [hell,dunkel]=ORDNER_FARBE[art]||ORDNER_FARBE.x;
  return`<svg viewBox="0 0 120 96" aria-hidden="true"><path d="M8 18 Q8 10 16 10 H44 L52 18 H104 Q112 18 112 26 V82 Q112 88 106 88 H14 Q8 88 8 82Z" fill="${dunkel}"/>
    <rect class="o-blatt" x="20" y="16" width="80" height="50" rx="4" fill="#fff" opacity=".9"/>
    <g class="o-klappe"><path d="M6 34 Q6 28 12 28 H108 Q114 28 114 34 L110 82 Q110 88 104 88 H16 Q10 88 10 82Z" fill="${hell}"/>
    <g transform="translate(60 58)">${ORDNER_ICO[art]||""}</g></g></svg>`}

/* Datei als echtes Symbol: weißes Blatt mit Eselsohr, unten ein farbiges Band mit der Endung */
const ENDUNG_FARBE={jpg:"#e8668a",png:"#e8668a",mp4:"#e5743f",mp3:"#8566e6",docx:"#4a8fe6",pdf:"#d9463b",txt:"#6b7280",exe:"#374151"};
function dateiBild(name){const e=name.split(".").pop().toLowerCase(),f=ENDUNG_FARBE[e]||"#6b7280";
  return`<svg viewBox="0 0 64 76" aria-hidden="true"><path d="M8 4 H42 L58 20 V70 Q58 74 54 74 H10 Q6 74 6 70 V8 Q6 4 10 4Z" fill="#fff" stroke="#c9cfdd" stroke-width="1.5"/>
    <path d="M42 4 V16 Q42 20 46 20 H58" fill="#e6eaf2" stroke="#c9cfdd" stroke-width="1.5"/>
    <rect x="6" y="46" width="52" height="18" fill="${f}"/><text x="32" y="59.5" text-anchor="middle" font-size="12" font-weight="700" font-family="Fredoka,system-ui,sans-serif" fill="#fff">.${e}</text></svg>`}

/* Datei-Sortier-Spiel: unten vier große Ordner, oben fällt immer EINE Datei herein.
   Das Kind zieht sie in den passenden Ordner (oder klickt auf den Ordner). Richtig: Datei fliegt hinein, Ordner zählt hoch.
   Falsch: Datei wackelt und bleibt, kostet einen Versuch. */
function ordnerSpiel({titel,punkte=10,merke,text,auftrag,ordner,dateien,art="Sortieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;if(!d.sp||d.sp.n!==dateien.length){d.sp={n:dateien.length,reihe:mischen(dateien.map((_,i)=>i)),fertig:0};ctx.speichern()}
  const S=d.sp,zahl=k=>S.reihe.slice(0,S.fertig).filter(i=>dateien[i][1]===k).length;
  const zeichne=()=>{
    const fertig=S.fertig>=dateien.length,i=fertig?-1:S.reihe[S.fertig];
    el.innerHTML=kopfText(text)+`<div class="os-buehne${fertig?" os-fertig":""}"><div class="os-schirm">
      <div class="os-ordner">${ordner.map(([k,name])=>`<button class="os-o" data-k="${k}" aria-label="Ordner ${esc(name)}"><span class="os-bild">${ordnerBild(k)}</span><span class="os-on">${esc(name)}</span>${zahl(k)?`<span class="os-anz">${zahl(k)}</span>`:""}</button>`).join("")}</div>
      <div class="os-mitte">${fertig?`<div class="os-alles">Alles aufgeräumt!</div>`
        :`<div class="os-datei" id="osd" tabindex="0" aria-label="Datei ${esc(dateien[i][0])}"><span class="os-dico">${dateiBild(dateien[i][0])}</span><span class="os-name">${esc(dateien[i][0])}</span></div>
          <div class="mld os-hilfe"></div>`}</div>
      <div class="os-leiste"><i></i><span>${fertig?"Alles ordentlich":`${dateien.length-S.fertig} ${dateien.length-S.fertig===1?"Datei liegt":"Dateien liegen"} noch herum`}</span></div>
    </div></div>${fertig?MLD:""}`;
    if(fertig)return;
    const f=el.querySelector("#osd"),os=[...el.querySelectorAll(".os-o")];
    const ablegen=o=>{const k=o.dataset.k;
      if(dateien[i][1]===k){f.style.pointerEvents="none";
        const a=f.getBoundingClientRect(),b=o.getBoundingClientRect();
        f.style.transition="transform .45s cubic-bezier(.5,0,.6,1),opacity .45s";f.style.transform=`translate(${b.left+b.width/2-(a.left+a.width/2)}px,${b.top+b.height*.45-(a.top+a.height/2)}px) scale(.2)`;f.style.opacity=".2";
        o.classList.add("schluckt");S.fertig++;ctx.speichern();
        setTimeout(()=>{zeichne();if(S.fertig>=dateien.length){meldung(el,true,"Alle Dateien sind im richtigen Ordner.");ctx.geschafft(punkte)}},480)}
      else{ctx.fehler();f.classList.remove("nein");o.classList.remove("nein");void f.offsetWidth;f.classList.add("nein");o.classList.add("nein");
        f.style.transform="";meldung(el,false,`<b>${esc(dateien[i][0].split(".").pop())}</b> gehört nicht in „${esc(o.querySelector(".os-on").textContent)}“. Schau auf das Ende des Namens.`)}};
    os.forEach(o=>o.onclick=()=>ablegen(o));
    /* Ziehen mit Maus oder Finger */
    let start=null,ueber=null;
    f.onpointerdown=e=>{e.preventDefault();start={x:e.clientX,y:e.clientY};f.setPointerCapture(e.pointerId);f.classList.add("zieht");f.style.transition="none"};
    f.onpointermove=e=>{if(!start)return;f.style.transform=`translate(${e.clientX-start.x}px,${e.clientY-start.y}px) rotate(-3deg)`;
      const t=os.find(o=>{const r=o.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom});
      if(t!==ueber){ueber?.classList.remove("offen");ueber=t;t?.classList.add("offen")}};
    f.onpointerup=e=>{if(!start)return;const weit=Math.hypot(e.clientX-start.x,e.clientY-start.y);start=null;f.classList.remove("zieht");
      if(ueber){const o=ueber;ueber=null;o.classList.remove("offen");ablegen(o)}
      else{f.style.transition="transform .3s cubic-bezier(.3,1.4,.5,1)";f.style.transform="";if(weit<6)meldung(el,null,"Halte die Maustaste gedrückt und zieh die Datei auf einen Ordner. Oder klick auf den Ordner.")}};
  };
  zeichne();
  ctx.pruefer=()=>{if(S.fertig>=dateien.length){ctx.geschafft(punkte);return true}meldung(el,false,"Räum zuerst alle Dateien ein.");return false};
  ctx.loesung=()=>{S.fertig=dateien.length;zeichne()};
  if(ctx.geloest)schonGeloest(el);
}}}
