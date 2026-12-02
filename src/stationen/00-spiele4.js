/* ---------- Passwort-Spiele auf dem Laptop (Station 5, seit 03.12.2026) ----------
   Gleiche Regeln wie die anderen Laptop-Spiele: Auftrag oben, wenig Text, sofort sichtbare Folge, Merksatz erst nach dem Lösen.
   Spielarten: hackerRoboter, daumenCheck, knackSortieren, kontoLabor, satzMaschine, satzTippen, hackerDetektiv,
   handyChat, wimmelZimmer, schluesselBund, passwortAendern. Eingetippte Passwörter werden nie gespeichert. */
const PW_WARN=`<div class="pw-warn">⚠️ Nicht dein echtes Passwort – denk dir eins aus!</div>`;
const pwStufe=sek=>sek<1?0:sek<86400?1:sek<3.15e10?2:3;   // sofort · Stunden · Jahre · über 1000 Jahre
const PW_STUFEN=[["⚡","Sofort"],["⏰","Stunden"],["📅","Jahre"],["🦕","Ewig – über 1000 Jahre"]];
const PW_ROBO=["😈","😏","😐","😰","😵"];
const pwRobo=(sek,leer)=>leer?"🤖":PW_ROBO[sek<1?0:sek<86400?1:sek<3.15e7?2:sek<3.15e10?3:4];
const pwInput=(id,ph="Passwort")=>`<input id="${id}" class="pw-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${ph}">`;

/* ===== 1. Hacker-Roboter: erst PIN (sofort geknackt), dann langes Passwort (Roboter gibt auf) ===== */
function hackerRoboter({titel,punkte=10,merke,auftrag,art="Hacker"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ph=d.ph||0;let lauf=0;
  const zeichne=()=>{
    const links=d.ph===0?`<div class="hr-handy"><div class="hr-schloss">🔒</div><div class="hr-pin" id="hrp">${"<i></i>".repeat(4)}</div>
        <div class="hr-tasten">${[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map(z=>z===""?"<span></span>":`<button data-z="${z}">${z}</button>`).join("")}</div></div>`
      :d.ph===1?`${lpFenster("Anmelden","🔑",`${PW_WARN}<label class="pw-lab">Langes Passwort (mind. 12 Zeichen)</label>${pwInput("hri","z. B. Mein!Hund7tanzt")}<button class="btn" id="hrlos" disabled>Hacker los!</button>`,{cls:"auf hr-fenster",farbe:"#7a5af5"})}`
      :`<div class="os-alles">Der Roboter gibt auf! 😵</div>`;
    el.innerHTML=laptop(`<div class="kb-feld hr">${links}
      <div class="hr-robo"><div class="hr-blase" id="hrb">${d.ph===0?"Gib eine PIN ein. Ich knacke sie! 😈":d.ph===1?"Und jetzt? Ein langes Passwort? 😏":"Zu lang für mich … 💤"}</div><div class="hr-figur" id="hrf">${d.ph===2?"😵":"🤖"}</div><div class="hr-zahl" id="hrz"></div></div></div>`,{leiste:"Hacker-Roboter",fort:[d.ph,2]});
    const fx=lpFx(el),b=el.querySelector("#hrb"),f=el.querySelector("#hrf"),z=el.querySelector("#hrz");
    if(d.ph===0){let pin="";const zeige=()=>el.querySelectorAll("#hrp i").forEach((x,i)=>x.classList.toggle("voll",i<pin.length));
      el.querySelectorAll(".hr-tasten button").forEach(t=>t.onclick=()=>{if(lauf)return;const v=t.dataset.z;if(v==="⌫")pin=pin.slice(0,-1);else if(pin.length<4)pin+=v;zeige();
        if(pin.length===4){const ziel=+pin;let i=0;b.textContent="Ich probiere alles durch …";f.classList.add("rechnet");
          lauf=setInterval(()=>{i=Math.min(ziel,i+Math.max(37,Math.ceil(ziel/40)));z.textContent=String(i).padStart(4,"0");
            if(i>=ziel){clearInterval(lauf);lauf=0;f.classList.remove("rechnet");f.textContent="😈";z.classList.add("rot");el.querySelector(".hr-schloss").textContent="🔓";el.querySelector(".hr-handy").classList.add("offen");
              b.innerHTML="Geknackt! In <b>0,001 Sekunden</b>.";fx.banner("Geknackt! 🔓");d.ph=1;ctx.speichern();setTimeout(()=>{if(d.ph===1)zeichne()},2600)}},28)}})}
    else if(d.ph===1){const inp=el.querySelector("#hri"),btn=el.querySelector("#hrlos");inp.focus();
      inp.oninput=()=>{btn.disabled=inp.value.length<12;btn.textContent=inp.value.length<12?`Noch ${12-inp.value.length} Zeichen`:"Hacker los!"};inp.oninput();
      btn.onclick=()=>{const pw=inp.value,[sek,t]=knackzeit(pw);inp.disabled=true;btn.disabled=true;f.classList.add("rechnet");b.textContent="Ich probiere alles durch …";
        const zeichen="abcdefghijkABCDEFGH0123456789!#?&";let n=0;
        lauf=setInterval(()=>{z.textContent=Array.from({length:Math.min(pw.length,10)},()=>zeichen[Math.floor(Math.random()*zeichen.length)]).join("");
          if(++n>55){clearInterval(lauf);lauf=0;f.classList.remove("rechnet");
            if(sek<3.15e7){f.textContent="😏";b.innerHTML=`Das dauert nur <b>${t}</b>. Mach es stärker!`;inp.disabled=false;inp.value="";inp.oninput();z.textContent="";agentSag("Misch Groß, klein, Zahlen und Zeichen!","oops")}
            else{f.textContent="😵";f.classList.add("aufgabe");z.textContent="💤";b.innerHTML=`Das dauert <b>${t}</b>! Ich gebe auf …`;fx.banner("Sicher! 🛡️");d.ph=2;ctx.speichern();ctx.geschafft(punkte)}}},45)}}};
  ctx.beimVerlassen(()=>clearInterval(lauf));
  zeichne();
  ctx.pruefer=()=>{if(d.ph>=2){ctx.geschafft(punkte);return true}meldung(el,false,"Lass zuerst den Hacker-Roboter arbeiten.");return false};
  ctx.loesung=()=>{d.ph=2;zeichne()};
}}}

/* ===== 2. Daumen-Check: Passwort-Karte → 👎 schwach oder 👍 stark (auch mit ← →) ===== */
function daumenCheck({titel,punkte=10,merke,auftrag,karten,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;let warte=false;
  const fertig=()=>d.i>=karten.length;
  const zeichne=()=>{const k=karten[d.i];
    el.innerHTML=laptop(`<div class="kb-feld dc">
      <button class="dc-knopf schwach" data-w="0"><span>👎</span>schwach</button>
      <div class="dc-stapel">${fertig()?"":`<div class="dc-karte" id="dck"><small>Passwort</small><b>${esc(k[0])}</b><div class="dc-grund" id="dcg"></div></div><div class="dc-hinten"></div>`}</div>
      <button class="dc-knopf stark" data-w="1"><span>👍</span>stark</button></div>`,{leiste:"Daumen-Check",fort:[d.i,karten.length]});
    if(fertig()){tfFertig(el,"Alle geprüft! 🔍");return}
    el.querySelectorAll(".dc-knopf").forEach(b=>b.onclick=()=>wahl(+b.dataset.w))};
  const wahl=w=>{if(warte||fertig())return;const k=karten[d.i],ok=(w===1)===k[1],c=el.querySelector("#dck"),fx=lpFx(el);
    el.querySelector("#dcg").innerHTML=k[2]||"";
    if(ok){warte=true;c.classList.add(w?"rechts":"links");fx.popAn(c,w?"Stark! 💪":"Erkannt! 🔓",w?"#0f7a5f":"#c23b2e",0,-60);d.i++;ctx.speichern();
      setTimeout(()=>{warte=false;zeichne();if(fertig())ctx.geschafft(punkte)},1100)}
    else{ctx.fehler();c.classList.add("zeigt");fx.wackel(c);agentSag(k[1]?"Das ist stark – schau, wie lang!":"Das knackt der Hacker sofort!","oops")}};
  const t=e=>{if(e.key==="ArrowLeft")wahl(0);if(e.key==="ArrowRight")wahl(1)};document.addEventListener("keydown",t);ctx.beimVerlassen(()=>document.removeEventListener("keydown",t));
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Prüf zuerst alle Passwörter.");return false};
  ctx.loesung=()=>{d.i=karten.length;zeichne()};
}}}

/* ===== 3. Knack-Zeit: Passwörter in die richtige Sanduhr ziehen ===== */
function knackSortieren({titel,punkte=10,merke,auftrag,karten,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const st=pw=>pwStufe(knackzeit(pw)[0]);
  const zeichne=()=>{const rest=karten.filter(k=>!d.ok.includes(k));
    el.innerHTML=laptop(`<div class="kb-feld ks"><div class="ks-stapel">${rest.map(k=>`<button class="ks-pw" data-k="${esc(k)}">${esc(k)}</button>`).join("")||"&nbsp;"}</div>
      <div class="ks-zonen">${PW_STUFEN.map(([i,t],s)=>`<div class="ks-zone" data-s="${s}"><b>${i}</b><span>${t}</span><div class="ks-drin">${d.ok.filter(k=>st(k)===s).map(k=>`<i>${esc(k)}<small>${knackzeit(k)[1]}</small></i>`).join("")}</div></div>`).join("")}</div></div>`,
      {leiste:"Knack-Zeit",fort:[d.ok.length,karten.length]});
    if(!rest.length){tfFertig(el,"Richtig sortiert! ⏳");return}
    const fx=lpFx(el),zonen=[...el.querySelectorAll(".ks-zone")];
    el.querySelectorAll(".ks-pw").forEach(b=>{const k=b.dataset.k;const z=lpZiehbar(b,{ziele:()=>zonen,beimLoslassen:t=>{
      if(+t.dataset.s===st(k)){z.einsaugen(t,()=>{d.ok.push(k);ctx.speichern();zeichne();if(d.ok.length>=karten.length)ctx.geschafft(punkte)});fx.jubel(t,knackzeit(k)[1]);return true}
      ctx.fehler();fx.nein(t,+t.dataset.s<st(k)?"Länger!":"Schneller!");return false}})})};
  zeichne();
  ctx.pruefer=()=>{if(d.ok.length>=karten.length){ctx.geschafft(punkte);return true}meldung(el,false,"Zieh jedes Passwort in eine Sanduhr.");return false};
  ctx.loesung=()=>{d.ok=[...karten];zeichne()};
}}}

/* ===== 4. Konto-Labor: Konto anlegen, Regeln haken sich ab, Hacker-Gesicht reagiert ===== */
function kontoLabor({titel,punkte=15,merke,auftrag,app=["PixelPlay","🎮","#7a5af5"],tipp="",art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});
  el.innerHTML=laptop(`<div class="kb-feld kl">${lpFenster("Neues Konto – "+app[0],app[1],`${PW_WARN}
      <label class="pw-lab">Benutzername</label><div class="pw-fest">pixel_kid</div>
      <label class="pw-lab">Passwort${tipp?` <em>${tipp}</em>`:""}</label>${pwInput("kli")}
      <div class="kl-balken"><i id="klb"></i></div>
      <button class="btn" id="klok" disabled>Konto erstellen</button>`,{cls:"auf kl-fenster",farbe:app[2]})}
    <div class="kl-seite"><div class="kl-robo"><span id="klr">🤖</span><small id="klz">Hacker wartet …</small></div>
      <ul class="kl-regeln">${PW_REGELN.map(([r],i)=>`<li data-i="${i}"><i></i>${r}</li>`).join("")}</ul></div></div>`,{leiste:app[0]});
  const inp=el.querySelector("#kli"),btn=el.querySelector("#klok"),fx=lpFx(el);let vorher=[];
  const pruef=()=>{const p=inp.value,ok=PW_REGELN.map(([,f])=>f(p)),n=ok.filter(Boolean).length,[sek,t]=knackzeit(p);
    el.querySelectorAll(".kl-regeln li").forEach((li,i)=>{li.classList.toggle("ok",ok[i]&&!!p);if(ok[i]&&p&&!vorher[i])fx.hopp(li)});vorher=ok.map(x=>x&&!!p);
    const b=el.querySelector("#klb");b.style.width=(p?Math.max(8,n/6*100):0)+"%";b.style.background=n>=6?"#19b48f":n>=4?"#f5c518":"#ff6b5e";
    el.querySelector("#klr").textContent=pwRobo(sek,!p);el.querySelector("#klz").innerHTML=p?`Knacken dauert: <b>${t}</b>`:"Hacker wartet …";
    btn.disabled=n<6;return n>=6};
  inp.oninput=pruef;pruef();
  if(d.ok){inp.value="●●●●●●●●●●●●";inp.disabled=true;btn.disabled=true;btn.textContent="Konto erstellt ✓"}
  btn.onclick=()=>{if(!pruef())return;d.ok=true;ctx.speichern();inp.disabled=true;btn.textContent="Konto erstellt ✓";btn.disabled=true;fx.banner("Konto sicher! 🛡️");ctx.geschafft(punkte)};
  ctx.pruefer=()=>{if(d.ok||pruef()){d.ok=true;ctx.speichern();ctx.geschafft(punkte);return true}meldung(el,false,"Dein Passwort schafft noch nicht alle Regeln.");return false};
  ctx.loesung=()=>{inp.value="Mein!Hund7Bello";pruef()};
}}}

/* ===== 5. Satz-Trick-Maschine: Wörter antippen → erster Buchstabe fliegt ins Passwort ===== */
const pwStuecke=s=>s.match(/[\p{L}]+|\d+|[^\s\p{L}\d]/gu);
const pwAusSatz=s=>pwStuecke(s).map(w=>/^\d+$/.test(w)||!/\p{L}/u.test(w)?w:w[0]).join("");
function satzMaschine({titel,punkte=10,merke,auftrag,saetze,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;d.p=d.p||0;
  const fertig=()=>d.s>=saetze.length;
  const zeichne=()=>{const st=fertig()?[]:pwStuecke(saetze[d.s]),pw=fertig()?"":pwAusSatz(saetze[d.s]);
    el.innerHTML=laptop(`<div class="kb-feld sm5">${fertig()?"":`<div class="sm5-satz">${st.map((w,i)=>`<button class="sm5-w${i<d.p?" weg":""}" data-i="${i}">${/^\d+$/.test(w)||!/\p{L}/u.test(w)?`<b>${esc(w)}</b>`:`<b>${esc(w[0])}</b>${esc(w.slice(1))}`}</button>`).join("")}</div>
      <div class="sm5-pfeil">⬇</div>
      <div class="sm5-pw"><span class="sm5-lab">🔑 Passwort</span>${[...pw].map((c,i)=>`<i class="${i<d.p?"ok":""}">${i<d.p?esc(c):""}</i>`).join("")}</div>`}</div>`,{leiste:"Satz-Trick-Maschine",fort:[d.s,saetze.length]});
    if(fertig()){tfFertig(el,"Satz-Trick kann ich! 🧠");return}
    const fx=lpFx(el);
    el.querySelectorAll(".sm5-w").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i<d.p)return;
      if(i!==d.p){fx.nein(b,"Der Reihe nach!");return}
      const fl=document.createElement("b");fl.className="sm5-flug";fl.textContent=pw[i];const a=fx.rel(b.querySelector("b")),slot=el.querySelectorAll(".sm5-pw i")[i],z=fx.rel(slot);
      fl.style.left=a.x+"px";fl.style.top=a.y+"px";fx.schirm.append(fl);requestAnimationFrame(()=>{fl.style.transform=`translate(${z.x-a.x}px,${z.y-a.y}px) scale(1.2)`});
      b.classList.add("weg");d.p++;ctx.speichern();
      setTimeout(()=>{fl.remove();slot.textContent=pw[i];slot.classList.add("ok");
        if(d.p>=pw.length){fx.banner(pw);setTimeout(()=>{d.s++;d.p=0;ctx.speichern();zeichne();if(fertig())ctx.geschafft(punkte)},1500)}},420)})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Tippe die Wörter der Reihe nach an.");return false};
  ctx.loesung=()=>{d.s=saetze.length;zeichne()};
}}}

/* ===== 6. Satz-Trick tippen: Satz auf dem Zettel → im Anmelde-Fenster als Passwort eintippen ===== */
function satzTippen({titel,punkte=10,merke,auftrag,satz,hilfe=false,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={}),pw=pwAusSatz(satz);
  const zettel=hilfe?pwStuecke(satz).map(w=>/^\d+$/.test(w)||!/\p{L}/u.test(w)?`<b>${esc(w)}</b>`:`<b>${esc(w[0])}</b>${esc(w.slice(1))}`).join(" ").replace(/ (<b>[^\p{L}\d]<\/b>)/gu,"$1"):esc(satz);
  el.innerHTML=laptop(`<div class="kb-feld st5"><div class="st5-zettel">${zettel}</div>
    ${lpFenster("Anmelden","🔑",`<label class="pw-lab">Passwort aus dem Satz</label>${pwInput("sti","Passwort")}
      <div class="st5-slots">${[...pw].map(()=>"<i></i>").join("")}</div><button class="btn" id="stok">Anmelden</button>`,{cls:"auf st5-fenster",farbe:"#2f6fd6"})}</div>`,{leiste:"Anmelden"});
  const inp=el.querySelector("#sti"),fx=lpFx(el),slots=[...el.querySelectorAll(".st5-slots i")];
  const pruef=()=>{const v=inp.value;slots.forEach((s,i)=>{s.className=i<v.length?(v[i]===pw[i]?"ok":"no"):""});return v===pw};
  inp.oninput=pruef;
  const fertig=()=>{inp.value=pw;pruef();inp.disabled=true;el.querySelector("#stok").textContent="Angemeldet ✓";el.querySelector(".st5-fenster").classList.add("drin")};
  if(d.ok)fertig();else inp.focus();
  const los=()=>{if(d.ok)return;if(pruef()){d.ok=true;ctx.speichern();fertig();fx.banner("Willkommen! 🔓");ctx.geschafft(punkte);return}
    ctx.fehler();fx.wackel(el.querySelector(".st5-fenster"));const i=[...inp.value].findIndex((c,k)=>c!==pw[k]);
    agentSag(i>=0?`Das ${i+1}. Zeichen stimmt nicht.`:inp.value.length<pw.length?"Da fehlt noch was!":"Zu lang!","oops")};
  el.querySelector("#stok").onclick=los;inp.onkeydown=e=>{if(e.key==="Enter")los()};
  ctx.pruefer=()=>{if(d.ok){ctx.geschafft(punkte);return true}los();return d.ok};
  ctx.loesung=()=>{inp.value=pw;pruef()};
}}}

/* ===== 7. Hacker-Detektiv: Profil lesen, erratbare Passwörter finden ===== */
function hackerDetektiv({titel,punkte=10,merke,auftrag,profil,karten,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const ziel=karten.filter(k=>k[1]).length;
  el.innerHTML=laptop(`<div class="kb-feld hd">${lpFenster(profil.name+" · Profil","👤",`<div class="hd-kopf"><span class="hd-bild">${profil.bild}</span><b>${esc(profil.name)}</b></div>
      <ul class="hd-info">${profil.infos.map(([i,t],n)=>`<li data-n="${n}"><span>${i}</span>${esc(t)}</li>`).join("")}</ul>`,{cls:"auf hd-profil",farbe:"#e86fa0"})}
    <div class="hd-rechts"><div class="hd-titel">🕵️ Welche kann ein Hacker erraten? <b id="hdz">${d.ok.length}/${ziel}</b></div>
      <div class="hd-karten">${karten.map(([pw,err,info],i)=>`<button class="hd-k${d.ok.includes(i)?" erwischt":""}" data-i="${i}">${esc(pw)}</button>`).join("")}</div></div></div>`,{leiste:"Hacker-Detektiv"});
  const fx=lpFx(el);
  if(d.ok.length>=ziel)tfFertig(el,"Alle durchschaut! 🕵️");
  el.querySelectorAll(".hd-k").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,[pw,err,info]=karten[i];if(d.ok.includes(i)||d.ok.length>=ziel)return;
    if(err){d.ok.push(i);ctx.speichern();b.classList.add("erwischt");fx.popAn(b,"Erratbar!","#c23b2e",0,-30);
      (info||[]).forEach(n=>{const li=el.querySelector(`.hd-info li[data-n="${n}"]`);li?.classList.remove("glueht");void li?.offsetWidth;li?.classList.add("glueht")});
      el.querySelector("#hdz").textContent=`${d.ok.length}/${ziel}`;
      if(d.ok.length>=ziel){setTimeout(()=>tfFertig(el,"Alle durchschaut! 🕵️"),600);ctx.geschafft(punkte)}}
    else{ctx.fehler();b.classList.add("sicher");fx.popAn(b,"Sicher! ✓","#0f7a5f",0,-30);agentSag("Das steht nirgends im Profil.","oops")}});
  ctx.pruefer=()=>{if(d.ok.length>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,"Finde alle Passwörter, die man aus dem Profil erraten kann.");return false};
  ctx.loesung=()=>{d.ok=karten.map((k,i)=>k[1]?i:-1).filter(i=>i>=0);ctx.speichern()};
}}}

/* ===== 8. Handy-Chat: Nachricht kommt, Antwort-Blase antippen ===== */
function handyChat({titel,punkte=15,merke,auftrag,szenen,art="Chat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;let warte=false;
  const fertig=()=>d.s>=szenen.length;
  const zeichne=()=>{const s=szenen[d.s]||{};
    el.innerHTML=laptop(`<div class="kb-feld hc">${fertig()?"":lpFenster(s.von,`<span class="ch-av">${s.ico}</span>`,`<div class="ch-verlauf" id="hcv"><p class="ch-b du neu">${s.text}</p></div>`,{cls:"auf hc-fenster",farbe:s.farbe||"#19b48f"})}
      ${fertig()?"":`<div class="hc-wahl">${s.optionen.map(([t],i)=>`<button class="hc-a" data-i="${i}">${t}</button>`).join("")}</div>`}</div>`,{leiste:"Nachrichten",fort:[d.s,szenen.length]});
    if(fertig()){tfFertig(el,"Passwort-Profi! 🛡️");return}
    const fx=lpFx(el);
    el.querySelectorAll(".hc-a").forEach(b=>b.onclick=()=>{if(warte)return;const [t,ok,reakt]=s.optionen[+b.dataset.i];
      if(ok){warte=true;const v=el.querySelector("#hcv");v.insertAdjacentHTML("beforeend",`<p class="ch-b ich neu">${t}</p>`);el.querySelector(".hc-wahl").classList.add("weg");
        setTimeout(()=>v.insertAdjacentHTML("beforeend",`<p class="ch-b du tippt"><i></i><i></i><i></i></p>`),400);
        setTimeout(()=>{v.querySelector(".tippt")?.remove();v.insertAdjacentHTML("beforeend",`<p class="ch-b du neu">${s.antwort||"👍"}</p>`);fx.jubel(el.querySelector(".hc-fenster .lw-kopf b"),"Richtig!");agentSag(reakt,"gut")},1300);
        setTimeout(()=>{d.s++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(punkte)},3300)}
      else{ctx.fehler();b.classList.add("falsch");fx.wackel(b);agentSag(reakt,"oops")}})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Beantworte zuerst alle Nachrichten.");return false};
  ctx.loesung=()=>{d.s=szenen.length;zeichne()};
}}}

/* ===== 9. Wimmelbild: Kinderzimmer – gefährliche Passwort-Verstecke finden ===== */
function wimmelZimmer({titel,punkte=10,merke,auftrag,art="Suchen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ok=d.ok||[];
  const DINGE=[
    {id:"zettel",x:30,y:20,gefahr:true,html:`<div class="wz-monitor"><div class="wz-bild"></div><span class="wz-zettel">PW:<br>Bello12</span></div>`,info:"Zettel am Bildschirm – jeder sieht ihn!"},
    {id:"handy",x:64,y:52,gefahr:true,html:`<div class="wz-handy"><span>Klassenchat</span><p>mein pw ist tiger7 😜</p></div>`,info:"Im Klassenchat lesen es alle!"},
    {id:"etui",x:12,y:66,gefahr:true,html:`<div class="wz-etui">✏️<span>pw: Bello12</span></div>`,info:"Auf dem Mäppchen – das sieht die ganze Klasse!"},
    {id:"heft",x:84,y:70,gefahr:false,html:`<div class="wz-schublade"><span>📒</span></div>`,info:"Passwort-Heft gut versteckt zu Hause – okay."},
    {id:"kopf",x:86,y:14,gefahr:false,html:`<div class="wz-kopf">🧠<span>Im Kopf</span></div>`,info:"Im Kopf ist es am sichersten!"},
    {id:"poster",x:8,y:12,gefahr:false,html:`<div class="wz-poster">⚽<b>BVB</b></div>`,info:"Nur ein Poster – kein Passwort."}];
  const ziel=DINGE.filter(x=>x.gefahr).length;
  el.innerHTML=laptop(`<div class="kb-feld wz"><div class="wz-raum"><div class="wz-wand"></div><div class="wz-boden"></div><div class="wz-tisch"></div><span class="wz-pflanze">🪴</span>
    ${DINGE.map(x=>`<button class="wz-d${d.ok.includes(x.id)?" gefunden":""}" data-id="${x.id}" style="left:${x.x}%;top:${x.y}%">${x.html}</button>`).join("")}
    <div class="ar-zahl" id="wzz">🔍 <b>${d.ok.length}</b> / ${ziel}</div></div></div>`,{leiste:"Zimmer-Check"});
  const fx=lpFx(el);if(d.ok.length>=ziel)tfFertig(el,"Alle Verstecke gefunden! 🔍");
  el.querySelectorAll(".wz-d").forEach(b=>b.onclick=()=>{const x=DINGE.find(q=>q.id===b.dataset.id);
    if(x.gefahr){if(d.ok.includes(x.id)||d.ok.length>=ziel)return;d.ok.push(x.id);ctx.speichern();b.classList.add("gefunden");fx.popAn(b,"Gefunden! ❌","#c23b2e",0,-20);agentSag(x.info,"gut");
      const z=el.querySelector("#wzz b");z.textContent=d.ok.length;fx.hopp(z.parentNode);
      if(d.ok.length>=ziel){setTimeout(()=>tfFertig(el,"Alle Verstecke gefunden! 🔍"),700);ctx.geschafft(punkte)}}
    else{b.classList.add("okay");fx.popAn(b,"Okay ✓","#0f7a5f",0,-20);agentSag(x.info,"gut")}});
  ctx.pruefer=()=>{if(d.ok.length>=ziel){ctx.geschafft(punkte);return true}meldung(el,false,`Finde alle ${ziel} gefährlichen Stellen.`);return false};
  ctx.loesung=()=>{d.ok=DINGE.filter(x=>x.gefahr).map(x=>x.id);ctx.speichern()};
}}}

/* ===== 10. Schlüsselbund: ein Passwort für alles → Hacker kommt überall rein. Dann jedem Konto eigenen Schlüssel geben. ===== */
function schluesselBund({titel,punkte=10,merke,auftrag,art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.ph=d.ph||0;d.zu=d.zu||{};
  const APPS=[["spiel","🎮","Spiel"],["mail","📧","E-Mail"],["chat","💬","Chat"],["schule","🏫","Schul-Konto"]];
  const KEYS=[["a","#ff9fb8","Rot#Fuchs7"],["b","#8fe0a8","Mo&Di=2Tage"],["c","#ffe07a","Blau!Eis9x"],["e","#c3a6ff","7Zwerge_tanzen"]];
  const schl=(f,t)=>`<svg viewBox="0 0 60 30" class="sb-svg"><circle cx="13" cy="15" r="10" fill="${f}" stroke="#1f2340" stroke-width="2.5"/><circle cx="13" cy="15" r="3.5" fill="#fff" stroke="#1f2340" stroke-width="2"/><path d="M23 13 H56 V18 H50 V23 H45 V18 H23Z" fill="${f}" stroke="#1f2340" stroke-width="2.5" stroke-linejoin="round"/></svg>${t?`<small>${esc(t)}</small>`:""}`;
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld sb5"><div class="sb5-apps">${APPS.map(([id,i,t])=>{const k=d.ph===0?["x","#ffb347","Fussball10"]:KEYS.find(k=>k[0]===d.zu[id]);
        return`<div class="sb5-app${d.ph===1&&!k?" leer":""}" data-id="${id}"><span class="sb5-ico">${i}</span><b>${t}</b><div class="sb5-schloss">${k?schl(k[1],k[2]):"🔒 ?"}</div></div>`}).join("")}</div>
      ${d.ph===0?`<button class="btn sb5-hack" id="sbh">😈 Hacker knackt das Spiel …</button>`:d.ph===1?`<div class="sb5-bund">${KEYS.filter(k=>!Object.values(d.zu).includes(k[0])).map(k=>`<button class="sb5-k" data-k="${k[0]}">${schl(k[1],k[2])}</button>`).join("")}</div>`:""}</div>`,
      {leiste:"Schlüsselbund",fort:[d.ph,2]});
    const fx=lpFx(el);
    if(d.ph===0)el.querySelector("#sbh").onclick=e=>{e.target.disabled=true;const apps=[...el.querySelectorAll(".sb5-app")];
      apps.forEach((a,i)=>setTimeout(()=>{a.classList.add("gehackt");a.querySelector(".sb5-schloss").insertAdjacentHTML("beforeend","<em>🔓</em>");fx.popAn(a,i===0?"Geknackt!":"Auch offen!","#c23b2e",0,-30)},i*550));
      setTimeout(()=>{fx.banner("Überall drin! 😱");agentSag("Ein Passwort für alles = ein Schlüssel für alle Türen!","oops")},apps.length*550+200);
      setTimeout(()=>{d.ph=1;ctx.speichern();zeichne()},apps.length*550+2600)};
    if(d.ph===1){const apps=[...el.querySelectorAll(".sb5-app")];
      el.querySelectorAll(".sb5-k").forEach(b=>{const z=lpZiehbar(b,{ziele:()=>apps.filter(a=>!d.zu[a.dataset.id]),beimLoslassen:t=>{
        z.einsaugen(t,()=>{d.zu[t.dataset.id]=b.dataset.k;ctx.speichern();
          if(Object.keys(d.zu).length>=APPS.length){d.ph=2;ctx.speichern();zeichne();fx.banner("Jedes Konto eigenes Passwort! 🛡️");ctx.geschafft(punkte)}else zeichne()});return true}})})}
    if(d.ph===2)tfFertig(el,"Jedes Konto eigener Schlüssel! 🔑")};
  zeichne();
  ctx.pruefer=()=>{if(d.ph>=2){ctx.geschafft(punkte);return true}meldung(el,false,d.ph===0?"Lass zuerst den Hacker los.":"Gib jedem Konto einen eigenen Schlüssel.");return false};
  ctx.loesung=()=>{d.ph=2;APPS.forEach(([id],i)=>d.zu[id]=KEYS[i][0]);zeichne()};
}}}

/* ===== 11. Passwort ändern: echtes Einstellungs-Fenster durchklicken ===== */
function passwortAendern({titel,punkte=10,merke,auftrag,alt="Blau#Hund7",art="Passwort"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.s=d.s||0;
  const HINWEIS=["Öffne die <b>Einstellungen</b> ⚙️","Wähle <b>Passwort ändern</b>","Altes Passwort, dann zweimal ein neues starkes","Geschafft!"];
  const zeichne=()=>{const s=d.s;let inhalt;
    if(s===0)inhalt=`<div class="pa-start"><span class="pa-ico">🎮</span><b>Hallo pixel_kid!</b><small>Level 12 · 340 Münzen</small></div>`;
    else if(s===1)inhalt=`<div class="pa-menue">${[["👤","Profil"],["🔔","Benachrichtigungen"],["🔑","Passwort ändern","pw"],["🎨","Aussehen"],["❓","Hilfe"]].map(([i,t,id])=>`<button class="pa-m" data-id="${id||""}"><span>${i}</span>${t}<em>›</em></button>`).join("")}</div>`;
    else if(s===2)inhalt=`<div class="pa-form"><label class="pw-lab">Altes Passwort</label>${pwInput("pa1","steht auf dem Zettel")}<label class="pw-lab">Neues Passwort</label>${pwInput("pa2","stark: 10+ Zeichen, gemischt")}<label class="pw-lab">Neues Passwort wiederholen</label>${pwInput("pa3","noch einmal")}<button class="btn" id="paok">Speichern</button></div>`;
    else inhalt=`<div class="pa-start"><span class="pa-ico">✅</span><b>Passwort geändert!</b><small>Ab jetzt gilt das neue.</small></div>`;
    el.innerHTML=laptop(`<div class="kb-feld pa"><div class="pa-info">${HINWEIS[Math.min(s,3)]}</div><div class="pa-reihe">${s===2?`<div class="st5-zettel pa-zettel">Altes Passwort:<br><b>${esc(alt)}</b></div>`:""}
      ${lpFenster("PixelPlay","🎮",inhalt,{cls:"auf pa-fenster",farbe:"#7a5af5"}).replace('<i class="lw-kn">',`<button class="pa-zahn${s===0?" puls":""}" id="paz" title="Einstellungen">⚙️</button><i class="lw-kn">`)}</div></div>`,{leiste:"Einstellungen",fort:[Math.min(s,3),3]});
    const fx=lpFx(el);
    el.querySelector("#paz").onclick=()=>{if(d.s===0){d.s=1;ctx.speichern();zeichne()}};
    if(s===0)el.querySelector(".pa-start").onclick=()=>{fx.nein(el.querySelector(".pa-start"),"Oben: ⚙️");};
    if(s===1)el.querySelectorAll(".pa-m").forEach(b=>b.onclick=()=>{if(b.dataset.id==="pw"){d.s=2;ctx.speichern();zeichne()}else{ctx.fehler();fx.nein(b,"Nicht hier!")}});
    if(s===2){const [a,b,c]=["#pa1","#pa2","#pa3"].map(q=>el.querySelector(q));a.focus();
      el.querySelector("#paok").onclick=()=>{const fehl=(e,t)=>{ctx.fehler();fx.nein(e,t);e.focus()};
        if(a.value!==alt)return fehl(a,"Altes Passwort falsch!");
        if(PW_REGELN.filter(([,f])=>f(b.value)).length<6)return fehl(b,"Noch nicht stark!");
        if(b.value===alt)return fehl(b,"Das ist das alte!");
        if(c.value!==b.value)return fehl(c,"Nicht gleich!");
        d.s=3;ctx.speichern();zeichne();fx.banner("Gespeichert! 🔐");ctx.geschafft(punkte)}}
    if(s>=3)tfFertig(el,"Passwort geändert! 🔐")};
  zeichne();
  ctx.pruefer=()=>{if(d.s>=3){ctx.geschafft(punkte);return true}meldung(el,false,"Ändere zuerst das Passwort.");return false};
  ctx.loesung=()=>{d.s=3;zeichne()};
}}}
