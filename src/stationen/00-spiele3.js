/* ---------- Tipp-Spiele auf dem Laptop (Station 4, seit 02.12.2026) ----------
   Gleiche Regeln wie die Laptop-Spiele: Auftrag oben im Bildschirm, kaum Text, sofortige Rückmeldung, Merksatz nach dem Lösen.
   Tastatur auf dem Bildschirm mit Finger-Farben (links und rechts gleich: kleiner Finger rosa, Ring orange, Mittel gelb, Zeige grün, Daumen lila). */
const TF_FARBE=["#ff9fb8","#ffbf7a","#ffe07a","#8fe0a8","#8fe0a8","#ffe07a","#ffbf7a","#ff9fb8","#c3a6ff"];
const TF_NAME=[...FINGER_NAME,"Daumen"];
const TF_SHIFT={"!":"1","?":"ß",":":".",";":",","\"":"2"};   // Zeichen, die man mit ⇧ + Taste bekommt
const tfBasis=c=>TF_SHIFT[c]||(c||"").toLowerCase();
const tfGross=c=>!!TF_SHIFT[c]||(c!==c.toLowerCase()&&/\p{L}/u.test(c));
const tfFinger=c=>c===" "?8:FINGER[tfBasis(c)];
const tfHilfe=c=>c==null?"&nbsp;":`<i class="nt-punkt" style="background:${TF_FARBE[tfFinger(c)]}"></i><b>${TF_NAME[tfFinger(c)]??""}</b>${tfGross(c)?" + <b>⇧</b> mit der anderen Hand":""}`;
const tfStrafe=(punkte,f)=>Math.max(Math.ceil(punkte/2),punkte-Math.floor(f/4));
/* Bildschirm-Tastatur. opt: naechst (Zeichen), leucht (Liste Zeichen), neutral (keine Finger-Farben), blind (abgedeckt) */
function tfTastatur({naechst="",leucht=[],neutral=false,blind=false,rot=""}={}){
  const k=tfBasis(naechst),gross=naechst&&tfGross(naechst),fk=tfFinger(naechst);
  const shiftSeite=gross?(fk<=3?"r":"l"):"";   // Großbuchstabe links → Umschalt rechts drücken und umgekehrt
  const taste=c=>{const f=FINGER[c],an=c===k||leucht.includes(c);
    return`<span class="tk${an?" an":""}${c===rot?" rot":""}${c==="f"||c==="j"?" huegel":""}" data-c="${esc(c)}" style="--f:${neutral?"#eef1f7":TF_FARBE[f]}">${c==="ß"?"ß":c.toUpperCase()}</span>`};
  return`<div class="tf-tast${blind?" blind":""}">
    ${TAST_REIHEN.map((r,ri)=>`<div class="tk-r" style="margin-left:${ri*14}px">${ri===3?`<span class="tk sh${shiftSeite==="l"?" an":""}" style="--f:${neutral?"#eef1f7":TF_FARBE[0]}">⇧</span>`:""}${[...r].map(taste).join("")}${ri===3?`<span class="tk sh${shiftSeite==="r"?" an":""}" style="--f:${neutral?"#eef1f7":TF_FARBE[7]}">⇧</span>`:""}</div>`).join("")}
    <div class="tk-r"><span class="tk leer${naechst===" "||leucht.includes(" ")?" an":""}${rot===" "?" rot":""}" style="--f:${neutral?"#eef1f7":TF_FARBE[8]}">Leertaste</span></div>
    ${blind?`<div class="tf-decke">🙈 Nicht hingucken – deine Finger wissen es!</div>`:""}</div>`}
/* Tastendruck auf dem ganzen Dokument; liefert eine Abmelde-Funktion */
function tfHoeren(ctx,fn){const h=e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.key.length!==1)return;if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;e.preventDefault();fn(e)};
  document.addEventListener("keydown",h);ctx.beimVerlassen(()=>document.removeEventListener("keydown",h))}
const tfTaste=(el,c)=>c===" "?el.querySelector(".tk.leer"):el.querySelector(`.tk[data-c="${CSS.escape(tfBasis(c))}"]`);
const tfRot=(el,c)=>{const t=tfTaste(el,c);if(t){t.classList.remove("rot");void t.offsetWidth;t.classList.add("rot");clearTimeout(t._r);t._r=setTimeout(()=>t.classList.remove("rot"),500)}};
const tfDrueck=(el,c)=>{const t=tfTaste(el,c);if(t){t.classList.remove("drueck");void t.offsetWidth;t.classList.add("drueck")}};
/* Hinweis bei Groß/Klein-Verwechslung */
function tfGrossHinweis(e,soll){if(e.key.toLowerCase()!==soll.toLowerCase()||e.key===soll)return"";
  const caps=e.getModifierState&&e.getModifierState("CapsLock");
  if(soll===soll.toLowerCase())return caps?"⇪ Feststelltaste ist an – einmal drücken!":"Klein! Lass ⇧ los.";
  return"Groß! Halte ⇧ mit der anderen Hand."}

/* ===== A. Finger finden: leuchtende Taste → richtigen Finger an den gezeichneten Händen antippen ===== */
function tfHaende(){
  const fi=(x,y,h,r,f)=>`<g class="tf-fi" data-f="${f}" transform="rotate(${r} ${x+15} ${y+h})"><rect x="${x}" y="${y}" width="30" height="${h}" rx="15" fill="${TF_FARBE[f]}" stroke="#1f2340" stroke-width="2.5"/><ellipse cx="${x+15}" cy="${y+14}" rx="8" ry="7" fill="#fff" opacity=".6"/></g>`;
  const hand=ids=>`${fi(14,62,72,-12,ids[0])}${fi(48,30,100,-4,ids[1])}${fi(82,14,114,0,ids[2])}${fi(116,32,96,7,ids[3])}${fi(132,116,66,38,8)}
    <rect x="10" y="104" width="146" height="98" rx="44" fill="#ffe2c8" stroke="#1f2340" stroke-width="2.5"/><path d="M40 150 Q60 162 82 156" stroke="#e9bf9c" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return`<svg class="tf-haende" viewBox="0 0 400 210"><g>${hand([0,1,2,3])}</g><g transform="translate(400 0) scale(-1 1)">${hand([7,6,5,4])}</g></svg>`}
function fingerFinden({titel,punkte=10,merke,auftrag,runden,art="Finger"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ff=d.ff||0;
  const zeichne=()=>{const fertig=d.ff>=runden.length,c=runden[d.ff];
    el.innerHTML=laptop(`<div class="kb-feld ff">${fertig?`<div class="os-alles">Finger-Profi! 🖐️</div>${tfTastatur()}`:`${tfTastatur({naechst:c,neutral:true})}
      <div class="ff-unten"><div class="ff-frage">Welcher Finger drückt <b>${c===" "?"Leertaste":c.toUpperCase()}</b>?</div>${tfHaende()}</div>`}</div>`,{leiste:"Finger finden",fort:[d.ff,runden.length]});
    if(fertig)return;
    const fx=lpFx(el),soll=tfFinger(c);
    el.querySelectorAll(".tf-fi").forEach(f=>f.addEventListener("click",()=>{const g=+f.dataset.f;
      if(g===soll){f.classList.add("richtig");fx.jubel(el.querySelector(".ff-frage"),TF_NAME[g]+"!");d.ff++;ctx.speichern();setTimeout(()=>{zeichne();if(d.ff>=runden.length)ctx.geschafft(punkte)},900)}
      else{ctx.fehler();f.classList.remove("falsch");void f.getBoundingClientRect();f.classList.add("falsch");fx.nein(el.querySelector(".ff-frage"),"Anderer Finger!")}}));
  };
  zeichne();
  ctx.pruefer=()=>{if(d.ff>=runden.length){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe den richtigen Finger an.");return false};
  ctx.loesung=()=>{d.ff=runden.length;zeichne()};
}}}

/* ===== B. Ballon-Tippen: Ballons mit Buchstaben steigen auf – Taste drücken, Ballon platzt. Wird immer schneller. ===== */
function ballonTippen({titel,punkte=15,merke,auftrag,buchstaben,ziel=24,art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.bp=d.bp||0;d.bf=d.bf||0;
  const B=[...buchstaben];let bahn=0,raf=0,ballons=[],naechst=0,letzt=performance.now(),aus=false;
  el.innerHTML=laptop(`<div class="kb-feld bt"><div class="bt-himmel" id="bth"></div><div class="bt-zahl" id="btz">🎈 <b>${Math.min(d.bp,ziel)}</b> / ${ziel}</div>${tfTastatur({leucht:[]})}</div>`,{leiste:"Ballons platzen lassen"});
  const fx=lpFx(el),h=el.querySelector("#bth");
  const tempo=()=>{const w=d.bp/ziel;return{v:42+w*50,abstand:1700-w*650}};   // Pixel pro Sekunde / ms zwischen Ballons
  const dots=()=>{const x=el.querySelector("#btz b");if(x){x.textContent=Math.min(d.bp,ziel);lpFx(el).hopp(x.parentNode)}};
  const leuchte=()=>el.querySelectorAll(".tf-tast .tk[data-c]").forEach(t=>t.classList.toggle("an",ballons.some(b=>b.c===t.dataset.c)));
  const neu=()=>{const frei=B.filter(c=>!ballons.some(b=>b.c===c));const c=lpZuf(frei.length?frei:B),e=document.createElement("div");
    const f=TF_FARBE[tfFinger(c)];e.className="bt-ballon";e.innerHTML=`<svg viewBox="0 0 60 90"><path d="M30 4 C48 4 56 18 56 32 C56 50 42 62 30 64 C18 62 4 50 4 32 C4 18 12 4 30 4Z" fill="${f}" stroke="#1f2340" stroke-width="2.5"/><path d="M14 22 Q18 12 28 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M26 64 L34 64 L30 70Z" fill="${f}" stroke="#1f2340" stroke-width="2"/><path d="M30 70 Q24 78 32 86" stroke="#1f2340" stroke-width="1.5" fill="none"/></svg><b>${c.toUpperCase()}</b>`;
    bahn=(bahn+3)%5;const b={c,e,x:12+bahn*19,y:120};e.style.left=b.x+"%";h.append(e);ballons.push(b);leuchte()};
  const schleife=t=>{if(aus)return;const dt=Math.min(50,t-letzt)/1000;letzt=t;const T=tempo(),H=h.clientHeight;
    if(t>naechst&&ballons.length<4){neu();naechst=t+T.abstand}
    for(const b of ballons.slice()){b.y+=T.v*dt;b.e.style.transform=`translate(-50%,${-b.y}px)`;
      if(b.y>H+90){b.e.remove();ballons=ballons.filter(x=>x!==b);leuchte()}}
    raf=requestAnimationFrame(schleife)};
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf)});
  if(d.bp>=ziel){h.innerHTML=`<div class="os-alles">Alle geplatzt! 🎈</div>`;aus=true}else{naechst=performance.now()+150;raf=requestAnimationFrame(schleife)}
  let welle=Math.floor(d.bp/(ziel/3));
  tfHoeren(ctx,e=>{if(aus)return;const c=e.key.toLowerCase(),b=ballons.filter(x=>x.c===c).sort((a,b)=>b.y-a.y)[0];tfDrueck(el,c);
    if(b){ballons=ballons.filter(x=>x!==b);b.e.classList.add("platzt");const r=fx.rel(b.e);fx.pop(r.x,r.y-20,lpZuf(["Plopp!","Peng!","Zack!"]),"#f2643b");setTimeout(()=>b.e.remove(),350);
      d.bp++;ctx.speichern();dots();leuchte();
      const w=Math.floor(d.bp/(ziel/3));if(w>welle&&d.bp<ziel){welle=w;fx.banner("Schneller!")}
      if(d.bp>=ziel){aus=true;cancelAnimationFrame(raf);ballons.forEach(x=>x.e.remove());ballons=[];h.innerHTML=`<div class="os-alles">Alle geplatzt! 🎈</div>`;ctx.geschafft(tfStrafe(punkte,d.bf))}}
    else{d.bf++;ctx.speichern();tfRot(el,c);fx.blitz();const g=tfGrossHinweis(e,(ballons[0]||{}).c||"");agentSag(g||"Kein Ballon mit "+(c===" "?"Leertaste":c.toUpperCase())+"!","oops")}});
  ctx.pruefer=()=>{if(d.bp>=ziel){ctx.geschafft(tfStrafe(punkte,d.bf));return true}meldung(el,false,"Lass zuerst alle Ballons platzen: Drück die Taste mit dem Buchstaben.");return false};
  ctx.loesung=()=>{d.bp=ziel;aus=true;h.innerHTML=`<div class="os-alles">Alle geplatzt! 🎈</div>`};
}}}

/* ===== C. Notizen-Tippen: echtes Schreibprogramm, Vorlage grau, getippte Buchstaben werden dunkel. Tastatur darunter zeigt die nächste Taste.
   fenster = [Titel, Symbol, Farbe] – so sieht nicht jede Aufgabe gleich aus (Notizen, Chat, Tagebuch …) ===== */
function notizTippen({titel,punkte=15,merke,auftrag,zeilen,blind=false,fenster=["Notizen","📝","#ffb347"],art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.z=d.z||0;d.p=d.p||0;d.f=d.f||0;
  const fertig=()=>d.z>=zeilen.length;
  const zeichne=()=>{const z=zeilen[d.z]||"",c=z[d.p];
    el.innerHTML=laptop(`<div class="kb-feld nt${blind?" blind":""}">
      ${lpFenster(fenster[0],fenster[1],`<div class="nt-alt">${zeilen.slice(0,d.z).slice(-1).map(x=>`<p><i>✓</i> ${esc(x)}</p>`).join("")}</div>
        ${fertig()?`<p class="nt-fertig">Alles getippt! ✍️</p>`:`<div class="nt-zeile">${[...z].map((x,i)=>`<span class="${i<d.p?"ok":i===d.p?"jetzt":""}">${x===" "?"&nbsp;":esc(x)}</span>`).join("")}</div>`}
        <div class="nt-hinweis">${!fertig()&&!blind?tfHilfe(c):"&nbsp;"}</div>`,{cls:"auf nt-fenster",farbe:fenster[2]})}
      ${tfTastatur({naechst:blind||fertig()?"":c,blind})}</div>`,{leiste:blind?"Blind tippen":fenster[0],fort:[d.z,zeilen.length]});
  };
  const markiere=c=>{const h=el.querySelector(".nt-hinweis");if(h)h.innerHTML=tfHilfe(c);
    el.querySelectorAll(".tf-tast .tk.an").forEach(t=>t.classList.remove("an"));tfTaste(el,c)?.classList.add("an");
    if(tfGross(c))el.querySelectorAll(".tk.sh")[tfFinger(c)<=3?1:0]?.classList.add("an")};
  zeichne();
  tfHoeren(ctx,e=>{if(fertig())return;const z=zeilen[d.z],soll=z[d.p];
    if(e.key===soll){tfDrueck(el,soll);d.p++;
      if(d.p>=z.length){d.z++;d.p=0;ctx.speichern();zeichne();lpFx(el).popAn(el.querySelector(".nt-fenster .lw-inhalt"),lpZuf(["Zack!","Super!","Weiter so!","Bäm!"]),"#0f7a5f",0,0);
        if(fertig())ctx.geschafft(tfStrafe(punkte,d.f))}
      else{ctx.speichern();const sp=el.querySelectorAll(".nt-zeile span");sp[d.p-1]?.classList.replace("jetzt","ok");sp[d.p]?.classList.add("jetzt");if(!blind)markiere(z[d.p])}}
    else{d.f++;ctx.speichern();if(!blind)tfRot(el,e.key);const zl=el.querySelector(".nt-zeile");if(zl){zl.classList.remove("nein");void zl.offsetWidth;zl.classList.add("nein")}
      const g=tfGrossHinweis(e,soll);agentSag(g||(soll===" "?"Leertaste – mit dem Daumen!":"Ups! Gesucht: "+soll),"oops")}});
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Tippe zuerst alle Zeilen ab.");return false};
  ctx.loesung=()=>{d.z=zeilen.length;zeichne()};
}}}

/* ===== D. Tempo-Rakete: Satz tippen, die Rakete fliegt mit, Stoppuhr läuft. Bestzeit auf diesem Gerät. ===== */
function tempoRakete({titel,punkte=10,merke,auftrag,satz,art="Tempo"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});let p=0,f=0,start=0,ende=d.zeit?1:0,uhrT=0,neuRekord=false;
  const sek=ms=>(ms/1000).toFixed(1).replace(".",",");
  const zeichne=()=>{const fertig=!!ende;
    el.innerHTML=laptop(`<div class="kb-feld tr">
      <div class="tr-bahn"><span class="tr-start">🏁</span><span class="tr-ziel">🌕</span><span class="tr-rakete" id="trr" style="left:${fertig?100:p/satz.length*100}%">🚀</span><i class="tr-spur" style="width:${fertig?100:p/satz.length*100}%"></i></div>
      <div class="tr-uhr" id="tru">⏱ ${sek(fertig?d.zeit:0)} s</div>
      ${fertig?`<div class="tr-ergebnis">Geschafft in <b>${sek(d.zeit)} Sekunden</b>${neuRekord?" – neuer Rekord! 🏆":""}<br><button class="btn" id="trnoch">Noch mal – schneller!</button></div>`
        :`<div class="nt-zeile tr-satz">${[...satz].map((x,i)=>`<span class="${i<p?"ok":i===p?"jetzt":""}">${x===" "?"&nbsp;":esc(x)}</span>`).join("")}</div><p class="tr-tipp">${start?"":"Los geht's, sobald du tippst!"}</p>`}
    </div>`,{leiste:"Tempo-Runde"});
    const n=el.querySelector("#trnoch");if(n)n.onclick=()=>{p=0;f=0;start=0;ende=0;zeichne()};
  };
  zeichne();
  const uhr=()=>{const u=el.querySelector("#tru");if(u&&start&&!ende)u.textContent=`⏱ ${sek(Date.now()-start)} s`;if(start&&!ende)uhrT=requestAnimationFrame(uhr)};
  ctx.beimVerlassen(()=>cancelAnimationFrame(uhrT));
  tfHoeren(ctx,e=>{if(ende)return;if(!start){start=Date.now();uhrT=requestAnimationFrame(uhr);el.querySelector(".tr-tipp")&&(el.querySelector(".tr-tipp").textContent="")}
    if(e.key===satz[p]){p++;const sp=el.querySelectorAll(".tr-satz span");sp[p-1]?.classList.replace("jetzt","ok");sp[p]?.classList.add("jetzt");
      const pr=p/satz.length*100;el.querySelector("#trr").style.left=pr+"%";el.querySelector(".tr-spur").style.width=pr+"%";
      if(p>=satz.length){ende=Date.now();d.zeit=ende-start;neuRekord=rekord("tempo-"+satz.length,d.zeit,true);ctx.speichern();zeichne();lpFx(el).banner("Gelandet! 🌕");ctx.geschafft(tfStrafe(punkte,f))}}
    else{f++;const z=el.querySelector(".tr-satz");if(z){z.classList.remove("nein");void z.offsetWidth;z.classList.add("nein")};agentSag(tfGrossHinweis(e,satz[p])||"Ups!","oops")}});
  ctx.pruefer=()=>{if(d.zeit){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe den Satz – die Rakete fliegt mit!");return false};
  ctx.loesung=()=>{d.zeit=d.zeit||12000;ende=1;zeichne()};
}}}
