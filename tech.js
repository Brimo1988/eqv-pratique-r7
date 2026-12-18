/* ECC Équin — module « Techniques » : fiches + simulateurs de cas (stations 1 et 2).
   Contenu : data/tech_s2.js (CPE_chevaux_Procedures_FR.pdf) et data/tech_s1.js (CPE_Cheval_Station1_Evaluation_clinique_FR_2026.pdf).
   Chargé après app.js : réutilise el, esc, shuffle, page, gallery, diag, logS, lbOpen, V, TITLES, TABOF, QNAMES. */
'use strict';
(function(){
const T = window.TECH || [];
const BY = {}; T.forEach(r => BY[r.id] = r);
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

/* ---------- icônes ---------- */
const SV = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const TI = {
 auscult: SV('<path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M10 14v2a5 5 0 0 0 10 0v-3"/><circle cx="20" cy="11" r="2"/>'),
 inject: SV('<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a1 1 0 0 1-1.4 0L4.7 16.7a1 1 0 0 1 0-1.4L15 5M9 11l4 4M5 19l-3 3"/>'),
 dent: SV('<path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 5 2 8 .4 2.6 1 5.5 2.5 5.5S9 18 10 15.5c.5-1.2 1.5-1.2 2 0C13 18 14 21 15.5 21S17.6 18.1 18 15.5c.5-3 2-5 2-8C20 5 18.5 3 16 3c-1.6 0-2.6 1-4 1S8.6 3 7 3z"/>'),
 bandage: SV('<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M10 10h.01M14 14h.01M12 12h.01"/>'),
 rectal: SV('<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V6a1.5 1.5 0 0 1 3 0v7c0 4-3 7-6.5 7S5 17 4 15l-1.5-3a1.5 1.5 0 0 1 2.6-1.5L8 13"/>'),
 ophtalmo: SV('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
 abdo: SV('<path d="M12 2.5S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.5 12 2.5z"/>'),
 ident: SV('<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.5"/><path d="M14 10h5M14 14h4"/>'),
 contention: SV('<path d="M4 4c4 0 6 3 6 6v10"/><path d="M10 13c3 0 6-1 8-4"/><circle cx="18" cy="7" r="2"/>'),
 anamnese: SV('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>'),
 examen: SV('<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>'),
 alim: SV('<path d="M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 16-10 16"/><path d="M4 21c3-5 6-8 11-11"/>'),
 vaccin: SV('<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/><path d="M9 12h6M12 9v6"/>'),
 vermif: SV('<path d="M5 18c3 0 3-3 6-3s3 3 6 3 3-3 3-3M4 12c3 0 3-3 6-3s3 3 6 3 3-3 3-3"/>'),
 pieds: SV('<path d="M6 21V11a6 6 0 0 1 12 0v10"/><path d="M6 15h2M16 15h2M6 19h2M16 19h2"/>'),
 hub: SV('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M9 8h7M9 12h5"/>')
};

/* ---------- fiche ---------- */
function ficheEl(r){
  const box = el('<div></div>');
  let cur = null;
  r.fiche.forEach(s => {
    if (s.h || !cur){ cur = el('<div class="card tf"></div>'); if (s.h) cur.append(el('<h3>'+md(s.h)+'</h3>')); box.append(cur); }
    if (s.p) cur.append(el('<p class="tp">'+md(s.p)+'</p>'));
    if (s.l) cur.append(el('<ul class="tl2">'+s.l.map(x => '<li>'+md(x)+'</li>').join('')+'</ul>'));
    if (s.ol) cur.append(el('<ol class="tl2 ol">'+s.ol.map(x => '<li>'+md(x)+'</li>').join('')+'</ol>'));
    if (s.tb) cur.append(el('<div class="scroll-x"><table class="tb"><tr>'+s.tb.c.map(c => '<th>'+md(c)+'</th>').join('')+'</tr>'+s.tb.r.map(rw => '<tr>'+rw.map(c => '<td>'+md(c)+'</td>').join('')+'</tr>').join('')+'</table></div>'));
    if (s.n) cur.append(el('<div class="note'+(s.k ? ' '+s.k : '')+'">'+md(s.n)+'</div>'));
  });
  if (r.diag){ try{ const d = diag(r.diag); if (d) box.append(d); }catch(e){} }
  if (r.go) box.append(el('<div class="card"><button class="btn pri" data-go="'+r.go[0]+'">'+esc(r.go[1])+'</button></div>'));
  box.append(el('<div class="tsrc">Source : '+esc(r.src)+'</div>'));
  return box;
}
function photosEl(r){
  const keys = Array.isArray(r.gal) ? r.gal : (r.gal ? [r.gal] : []); const box = el('<div></div>');
  keys.forEach(k => { const g = gallery(k, 12); if (g) box.append(g); });
  return box.children.length ? box : null;
}

/* ---------- moteur de cas ---------- */
const L5 = 'ABCDEFGH';
function caseRun(box, r, cs, onEnd){
  const steps = cs.st; let i = 0, good = 0, fatal = false; const miss = [];
  function head(){ return '<div class="q-head"><span class="tag">'+esc(r.t)+'</span><span class="n">Étape '+(i+1)+' / '+steps.length+' · '+good+' ✓</span></div><div class="q-prog"><i style="width:'+(i/steps.length*100)+'%"></i></div>'; }
  function nextBtn(c){ const b = el('<div style="margin-top:12px"><button class="btn pri">'+(i+1 < steps.length ? 'Étape suivante' : 'Voir le bilan du cas')+'</button></div>');
    b.querySelector('button').onclick = () => { i++; show(); window.scrollTo({top: box.offsetTop - 80, behavior: 'smooth'}); }; c.querySelector('.fbz').append(b); }
  function fbEl(ok, title, txt, isF){ return el('<div class="fb '+(ok ? 'ok' : 'ko')+'">'+(isF ? '<div class="note danger" style="margin:0 0 8px"><b>ERREUR FATALE</b> : à l\'examen, la section équine est échouée.</div>' : '')+'<b>'+title+'</b>'+(txt ? '<div style="margin-top:4px">'+md(txt)+'</div>' : '')+'</div>'); }
  function show(){
    box.innerHTML = ''; if (i >= steps.length) return fin();
    const s = steps[i];
    const c = el('<div class="card cs">'+head()+(i === 0 ? '<div class="ctx"><b>'+esc(cs.t)+'</b><div>'+md(cs.c)+'</div></div>' : '<div class="ctx sm"><b>'+esc(cs.t)+'</b></div>')
      +'<div class="q-q">'+md(s.q)+'</div><div class="opts"></div><div class="fbz"></div></div>');
    const oz = c.querySelector('.opts');
    if (s.k === 'q'){
      const opts = shuffle(s.o);
      opts.forEach((o, j) => { const b = el('<button class="opt"><span class="l">'+L5[j]+'</span><span>'+md(o[0])+'</span></button>');
        b.onclick = () => { const ok = o[1] === 1, isF = o[1] === 'F'; if (ok) good++; else miss.push(cs.t+' — '+s.q); if (isF) fatal = true;
          oz.querySelectorAll('.opt').forEach((x, k) => { x.disabled = true; if (opts[k][1] === 1) x.classList.add('good'); }); if (!ok) b.classList.add('wrong');
          const right = s.o.find(x => x[1] === 1);
          c.querySelector('.fbz').append(fbEl(ok, ok ? 'Bonne réponse' : 'Réponse attendue : '+md(right[0]), (o[2] || '') + (s.e ? (o[2] ? ' ' : '') + s.e : ''), isF)); nextBtn(c); };
        oz.append(b); });
    } else if (s.k === 'm'){
      const opts = shuffle(s.o), sel = new Set();
      oz.append(el('<div class="hint">Plusieurs réponses possibles. Touchez pour cocher, puis validez.</div>'));
      opts.forEach((o, j) => { const b = el('<button class="opt chk"><span class="l">☐</span><span>'+md(o[0])+'</span></button>');
        b.onclick = () => { if (sel.has(j)){ sel.delete(j); b.classList.remove('sel'); b.querySelector('.l').textContent = '☐'; } else { sel.add(j); b.classList.add('sel'); b.querySelector('.l').textContent = '☑'; } };
        oz.append(b); });
      const v = el('<div style="margin-top:10px"><button class="btn pri">Valider</button></div>'); oz.append(v);
      v.querySelector('button').onclick = function(){ this.disabled = true; let ok = true;
        oz.querySelectorAll('.opt').forEach((x, k) => { x.disabled = true; const want = opts[k][1] === 1, has = sel.has(k); if (want !== has) ok = false;
          if (want) x.classList.add('good'); else if (has) x.classList.add('wrong'); });
        if (ok) good++; else miss.push(cs.t+' — '+s.q);
        c.querySelector('.fbz').append(fbEl(ok, ok ? 'Sélection exacte' : 'Les bonnes réponses sont en vert', s.e)); nextBtn(c); };
    } else if (s.k === 'o'){
      const items = shuffle(s.o.map((t, k) => ({t, k}))); const seq = [];
      const sz = el('<ol class="seq"></ol>'), pz = el('<div class="pool"></div>');
      oz.append(el('<div class="hint">Touchez les étapes dans le bon ordre.</div>')); oz.append(sz); oz.append(pz);
      const ctl = el('<div class="row" style="margin-top:10px"><button class="btn sm un">Annuler la dernière</button><button class="btn pri va" disabled>Valider l\'ordre</button></div>'); oz.append(ctl);
      function paint(){ sz.innerHTML = seq.map(x => '<li>'+md(x.t)+'</li>').join(''); pz.innerHTML = '';
        items.filter(x => seq.indexOf(x) < 0).forEach(x => { const b = el('<button class="pi">'+md(x.t)+'</button>'); b.onclick = () => { seq.push(x); paint(); }; pz.append(b); });
        ctl.querySelector('.va').disabled = seq.length !== items.length; }
      ctl.querySelector('.un').onclick = () => { seq.pop(); paint(); };
      ctl.querySelector('.va').onclick = function(){ this.disabled = true; ctl.querySelector('.un').disabled = true;
        const ok = seq.every((x, k) => x.k === k); if (ok) good++; else miss.push(cs.t+' — '+s.q);
        sz.innerHTML = seq.map((x, k) => '<li class="'+(x.k === k ? 'okk' : 'kok')+'">'+md(x.t)+'</li>').join('');
        const f = fbEl(ok, ok ? 'Ordre exact' : 'Ordre attendu :', ok ? (s.e || '') : '');
        if (!ok) f.append(el('<div><ol class="tl2 ol" style="margin:6px 0 0">'+s.o.map(t => '<li>'+md(t)+'</li>').join('')+'</ol>'+(s.e ? '<div style="margin-top:6px">'+md(s.e)+'</div>' : '')+'</div>'));
        c.querySelector('.fbz').append(f); nextBtn(c); };
      paint();
    }
    box.append(c);
  }
  function fin(){
    const p = Math.round(good / steps.length * 100), pass = !fatal && p >= 60;
    const rz = el('<div class="card"><span class="tag">'+esc(r.t)+'</span><h3 style="margin-top:8px">'+esc(cs.t)+'</h3>'
      +'<div class="result-big '+(pass ? 'pass' : 'fail')+'">'+(fatal ? 'Erreur fatale' : good+' / '+steps.length+' · '+p+' %')+'</div>'
      +(fatal ? '<div class="note danger">Une erreur fatale a été commise : à l\'examen, elle fait échouer toute la section équine. Revoyez la fiche.</div>' : '')
      +'<div class="mz"></div><div class="row" style="margin-top:12px"><button class="btn pri ag">Refaire ce cas</button><button class="btn nx">Autre cas</button></div></div>');
    miss.forEach(m => rz.querySelector('.mz').append(el('<div class="miss">'+md(m)+'</div>')));
    rz.querySelector('.ag').onclick = () => caseRun(box, r, cs, onEnd);
    rz.querySelector('.nx').onclick = () => onEnd && onEnd();
    box.innerHTML = ''; box.append(rz);
    logS({module: 'Techniques', titre: r.t+' · '+cs.t, score: good, total: steps.length, fatal, note: miss.join(' | ')});
  }
  show();
}
function simEl(r){
  const box = el('<div></div>');
  const run = el('<div></div>');
  const lst = el('<div class="card"><h3>Simulateur de cas · '+r.cases.length+' cas</h3><p class="tp" style="margin:0 0 10px">Chaque cas enchaîne des décisions comme à la station : choix unique, réponses multiples ou étapes à remettre dans l\'ordre. Une réponse marquée « erreur fatale » fait échouer le cas.</p><div class="row"><button class="btn pri rnd">Cas au hasard</button></div><div class="clist"></div></div>');
  r.cases.forEach((cs, k) => { const b = el('<button class="cbtn"><b>Cas '+(k+1)+' · '+esc(cs.t)+'</b><span>'+cs.st.length+' étapes</span></button>'); b.onclick = () => start(k); lst.querySelector('.clist').append(b); });
  lst.querySelector('.rnd').onclick = () => start(Math.floor(Math.random() * r.cases.length));
  function start(k){ caseRun(run, r, r.cases[k], () => start((k + 1) % r.cases.length)); run.scrollIntoView({behavior: 'smooth'}); }
  box.append(lst); box.append(run); return box;
}

/* ---------- outil : dentisterie (Triadan + âge) ---------- */
const TPOS = {1:['Pince','I1','incisive centrale'],2:['Mitoyenne','I2','incisive intermédiaire'],3:['Coin','I3','incisive de coin'],4:['Canine','C','crochet, surtout chez le mâle'],5:['Dent de loup','PM1','inconstante, surtout maxillaire'],6:['2e prémolaire','PM2','1re jugale'],7:['3e prémolaire','PM3','jugale'],8:['4e prémolaire','PM4','jugale'],9:['1re molaire','M1','jugale'],10:['2e molaire','M2','jugale'],11:['3e molaire','M3','dernière jugale']};
const TERU = {1:'2,5 ans',2:'3,5 ans',3:'4,5 ans',4:'4-5 ans',5:'5-6 mois',6:'2,5 ans',7:'3 ans',8:'4 ans',9:'≈ 1 an',10:'≈ 2 ans',11:'3,5-4 ans'};
const TERUL = {1:'≈ 8 jours',2:'≈ 8 semaines',3:'≈ 8 mois',6:'naissance à 2 sem (tombe ≈ 2,5 ans)',7:'naissance à 2 sem (tombe ≈ 3 ans)',8:'naissance à 2 sem (tombe ≈ 4 ans)'};
const TQ = {1:'maxillaire droit',2:'maxillaire gauche',3:'mandibulaire gauche',4:'mandibulaire droit',5:'maxillaire droit (lait)',6:'maxillaire gauche (lait)',7:'mandibulaire gauche (lait)',8:'mandibulaire droit (lait)'};
const LAIT = [1,2,3,6,7,8];
function tnum(q, p){ return q * 100 + p; }
function tinfo(n){ const q = Math.floor(n / 100), p = n % 100, d = TPOS[p], lait = q > 4;
  return {q, p, lait, nom: d[0]+(lait ? ' de lait' : ''), abr: (lait ? 'D' : '')+d[1], note: d[2], quad: TQ[q], eru: lait ? TERUL[p] : TERU[p], jug: p >= 6}; }
function triadanSVG(lait){
  const W = {1:26,2:26,3:26,4:18,5:14,6:40,7:40,8:40,9:40,10:40,11:40}, H = {1:40,2:40,3:40,4:30,5:22,6:52,7:52,8:52,9:52,10:52,11:52};
  const gap = 3, mid = 400; let s = '<svg viewBox="0 0 800 300" class="tsvg" xmlns="http://www.w3.org/2000/svg">';
  s += '<line x1="400" y1="18" x2="400" y2="282" stroke="#90a4ae" stroke-dasharray="5 5"/>';
  s += '<text x="200" y="22" class="tlab">Maxillaire droit · '+(lait ? '5' : '1')+'</text><text x="600" y="22" class="tlab">Maxillaire gauche · '+(lait ? '6' : '2')+'</text>';
  s += '<text x="200" y="292" class="tlab">Mandibule droite · '+(lait ? '8' : '4')+'</text><text x="600" y="292" class="tlab">Mandibule gauche · '+(lait ? '7' : '3')+'</text>';
  s += '<text x="400" y="150" class="tmid">ligne médiane</text><text x="16" y="150" class="tside">◄ droite du cheval</text><text x="784" y="150" class="tside" text-anchor="end">gauche du cheval ►</text>';
  [[lait ? 5 : 1, -1, 'up'], [lait ? 6 : 2, 1, 'up'], [lait ? 8 : 4, -1, 'lo'], [lait ? 7 : 3, 1, 'lo']].forEach(([q, dir, row]) => {
    let x = mid + dir * 6;
    for (let p = 1; p <= 11; p++){
      const w = W[p], h = H[p]; const x0 = dir > 0 ? x : x - w; x += dir * (w + gap);
      if (lait && LAIT.indexOf(p) < 0) continue;
      const y = row === 'up' ? 120 - h : 172; const cls = p <= 3 ? 'ti' : p === 4 ? 'tc' : p === 5 ? 'tw' : p <= 8 ? 'tp' : 'tm';
      const n = tnum(q, p);
      const small = p === 4 || p === 5, ty = small ? (row === 'up' ? y - 5 : y + h + 12) : y + h / 2 + 4;
      s += '<g class="tooth '+cls+'" data-n="'+n+'"><rect x="'+x0+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(p >= 6 ? 7 : 6)+'"/><text x="'+(x0 + w / 2)+'" y="'+ty+'" class="tn'+(small ? ' sm' : '')+'">'+n+'</text></g>';
    }
  });
  return s + '</svg>';
}
function dentTool(){
  const box = el('<div></div>');
  /* --- Triadan --- */
  const tc = el('<div class="card"><h3>Schéma de Triadan interactif</h3><p class="tp" style="margin:0 0 8px">Vue de face : la droite du cheval est à gauche de l\'écran. Touchez une dent pour l\'identifier.</p>'
    +'<div class="chips md"><button class="chip on" data-m="exp">Explorer</button><button class="chip" data-m="find">Trouver la dent</button><button class="chip" data-m="name">Donner le numéro</button></div>'
    +'<div class="chips dn"><button class="chip on" data-d="0">Dents permanentes</button><button class="chip" data-d="1">Dents de lait</button></div>'
    +'<div class="tq"></div><div class="tw"></div><div class="ti2"></div></div>');
  box.append(tc);
  let mode = 'exp', lait = false, qz = null;
  const wrap = tc.querySelector('.tw'), info = tc.querySelector('.ti2'), tq = tc.querySelector('.tq');
  function teeth(){ return Array.from(wrap.querySelectorAll('.tooth')).map(g => +g.dataset.n); }
  function draw(){ wrap.innerHTML = triadanSVG(lait); wrap.classList.toggle('hidenum', mode !== 'exp');
    wrap.querySelectorAll('.tooth').forEach(g => g.onclick = () => tap(+g.dataset.n, g)); }
  function showInfo(n){ const t = tinfo(n);
    info.innerHTML = '<div class="key" style="margin-top:10px"><div style="font-size:26px;font-weight:800;color:#e65100">'+n+'</div><dl class="kv"><dt>Dent</dt><dd><b>'+esc(t.nom)+'</b> ('+esc(t.abr)+') · '+esc(t.note)+'</dd><dt>Quadrant</dt><dd>'+t.q+' = '+esc(t.quad)+'</dd><dt>Position</dt><dd>'+String(t.p).padStart(2,'0')+' depuis la ligne médiane'+(t.jug ? ' · dent jugale' : '')+'</dd><dt>Éruption</dt><dd>'+esc(t.eru || '—')+'</dd></dl></div>'; }
  function mark(n, cls){ const g = wrap.querySelector('.tooth[data-n="'+n+'"]'); if (g) g.classList.add(cls); }
  function newQ(){
    if (!qz) return; wrap.querySelectorAll('.tooth').forEach(g => g.classList.remove('hl','okt','kot'));
    if (qz.i >= qz.n){ tq.innerHTML = '<div class="result-big '+(qz.good / qz.n >= .6 ? 'pass' : 'fail')+'">'+qz.good+' / '+qz.n+'</div><button class="btn pri rq">Recommencer</button>';
      tq.querySelector('.rq').onclick = () => startQ(); logS({module:'Triadan', titre: mode === 'find' ? 'Trouver la dent' : 'Donner le numéro', score: qz.good, total: qz.n}); return; }
    const all = teeth(); qz.cur = all[Math.floor(Math.random() * all.length)]; const t = tinfo(qz.cur);
    if (mode === 'find'){ tq.innerHTML = '<div class="tqh">Question '+(qz.i + 1)+' / '+qz.n+' · '+qz.good+' ✓</div><div class="q-q" style="margin:4px 0">Touchez la dent <span class="big">'+qz.cur+'</span></div>'; }
    else { mark(qz.cur, 'hl');
      const sameQ = all.filter(n => n !== qz.cur && Math.floor(n / 100) === t.q), sameP = all.filter(n => n !== qz.cur && n % 100 === t.p);
      const opts = shuffle([qz.cur].concat(shuffle(sameP).slice(0, 2), shuffle(sameQ).slice(0, 3)).filter((x, k, a) => a.indexOf(x) === k).slice(0, 4));
      if (opts.indexOf(qz.cur) < 0) opts[0] = qz.cur;
      tq.innerHTML = '<div class="tqh">Question '+(qz.i + 1)+' / '+qz.n+' · '+qz.good+' ✓</div><div class="q-q" style="margin:4px 0">Quel est le numéro de la dent en orange ?</div><div class="row nb"></div>';
      shuffle(opts).forEach(o => { const b = el('<button class="btn">'+o+'</button>'); b.onclick = () => answer(o); tq.querySelector('.nb').append(b); }); }
  }
  function answer(n){ if (qz.lock) return; qz.lock = true; const ok = n === qz.cur; if (ok) qz.good++;
    mark(qz.cur, 'okt'); if (!ok) mark(n, 'kot'); showInfo(qz.cur);
    tq.querySelectorAll('.nb .btn').forEach(b => { b.disabled = true; if (+b.textContent === qz.cur) b.classList.add('ok'); else if (+b.textContent === n) b.classList.add('bad'); });
    tq.append(el('<div class="note '+(ok ? 'ok' : 'danger')+'">'+(ok ? '✓ Exact' : '✗ C\'était la '+qz.cur+(mode === 'find' ? ' (vous avez touché la '+n+')' : ''))+'</div>'));
    const b = el('<button class="btn pri">Suivante</button>'); b.onclick = () => { qz.i++; qz.lock = false; info.innerHTML = ''; newQ(); }; tq.append(b); }
  function tap(n, g){ if (mode === 'exp'){ wrap.querySelectorAll('.tooth').forEach(x => x.classList.remove('hl')); g.classList.add('hl'); showInfo(n); } else if (mode === 'find' && qz && !qz.lock && qz.i < qz.n) answer(n); }
  function startQ(){ qz = {n: 10, i: 0, good: 0, lock: false}; info.innerHTML = ''; draw(); newQ(); }
  tc.querySelectorAll('.md .chip').forEach(b => b.onclick = () => { tc.querySelectorAll('.md .chip').forEach(x => x.classList.remove('on')); b.classList.add('on'); mode = b.dataset.m; tq.innerHTML = ''; info.innerHTML = '';
    if (mode === 'exp'){ qz = null; draw(); } else startQ(); });
  tc.querySelectorAll('.dn .chip').forEach(b => b.onclick = () => { tc.querySelectorAll('.dn .chip').forEach(x => x.classList.remove('on')); b.classList.add('on'); lait = b.dataset.d === '1'; if (mode === 'exp'){ info.innerHTML = ''; draw(); } else startQ(); });
  draw();
  tc.append(el('<div class="note">Règle du 4 et du 9 : la canine est toujours 04, la 1re molaire toujours 09. Jugales = 06 à 11.</div>'));

  /* --- simulateur d'âge --- */
  const AGES = [
    {a:'≈ 1 semaine', d:'Seules les pinces de lait (501, 601, 701, 801) sont sorties ; les prémolaires de lait sont présentes.'},
    {a:'≈ 2 mois', d:'Pinces et mitoyennes de lait présentes ; les coins de lait ne sont pas encore sortis.'},
    {a:'≈ 8 mois à 2 ans', d:'Bouche de lait complète : pinces, mitoyennes et coins de lait, petites et blanches. Aucune incisive permanente.'},
    {a:'≈ 2,5-3 ans', d:'Pinces permanentes (101, 201, 301, 401), plus larges et plus jaunes ; mitoyennes et coins encore de lait.'},
    {a:'≈ 3,5-4 ans', d:'Pinces et mitoyennes permanentes ; les coins sont encore des dents de lait.'},
    {a:'≈ 4,5-5 ans', d:'Les coins permanents (103, 203, 303, 403) sortent ; canines apparues chez le mâle. Bouche bientôt complète.'},
    {a:'5-9 ans', d:'Bouche permanente complète. Coin supérieur plus large que haut. Aucun sillon de Galvayne.'},
    {a:'≈ 10 ans', d:'Le sillon de Galvayne apparaît au bord de la gencive sur le coin supérieur ; le coin supérieur paraît carré.'},
    {a:'≈ 15 ans', d:'Le sillon de Galvayne descend jusqu\'à la mi-hauteur du coin supérieur, qui est plus haut que large.'},
    {a:'≈ 20 ans', d:'Le sillon de Galvayne couvre toute la hauteur du coin supérieur.'}
  ];
  const ac = el('<div class="card"><h3>Simulateur : estimer l\'âge</h3><p class="tp" style="margin:0 0 10px">Une bouche vous est décrite comme à la station : donnez l\'âge. 8 bouches par série.</p><button class="btn pri go">Commencer</button><div class="az" style="margin-top:12px"></div></div>');
  box.append(ac);
  ac.querySelector('.go').onclick = function(){ this.textContent = 'Nouvelle série'; const z = ac.querySelector('.az'); const qs = shuffle(AGES).slice(0, 8); let i = 0, good = 0;
    function show(){ z.innerHTML = ''; if (i >= qs.length){ z.append(el('<div class="result-big '+(good / qs.length >= .6 ? 'pass' : 'fail')+'">'+good+' / '+qs.length+'</div>')); logS({module:'Âge dentaire', titre:'Série de 8 bouches', score: good, total: qs.length}); return; }
      const q = qs[i]; const opts = shuffle([q.a].concat(shuffle(AGES.filter(x => x.a !== q.a)).slice(0, 4).map(x => x.a)));
      const c = el('<div><div class="tqh">Bouche '+(i + 1)+' / '+qs.length+' · '+good+' ✓</div><div class="ctx"><b>Ce que vous voyez</b><div>'+esc(q.d)+'</div></div><div class="opts"></div><div class="fbz"></div></div>');
      opts.forEach((o, j) => { const b = el('<button class="opt"><span class="l">'+L5[j]+'</span><span>'+esc(o)+'</span></button>');
        b.onclick = () => { const ok = o === q.a; if (ok) good++; c.querySelectorAll('.opt').forEach((x, k) => { x.disabled = true; if (opts[k] === q.a) x.classList.add('good'); }); if (!ok) b.classList.add('wrong');
          const f = el('<div class="fb '+(ok ? 'ok' : 'ko')+'"><b>'+(ok ? 'Exact' : 'Réponse : '+esc(q.a))+'</b><div style="margin-top:4px">Repères : lait 8 j / 8 sem / 8 mois · permanentes 2,5 / 3,5 / 4,5 ans · Galvayne 10 / 15 / 20 ans.</div><div style="margin-top:10px"><button class="btn pri">Suivante</button></div></div>');
          f.querySelector('button').onclick = () => { i++; show(); }; c.querySelector('.fbz').append(f); };
        c.querySelector('.opts').append(b); });
      z.append(c); }
    show(); };
  return box;
}

/* ---------- outil : quel tube ? ---------- */
const TUBES = [['violet','Violet / lavande · EDTA','#7e57c2'],['rouge','Rouge · tube sec','#d32f2f'],['gris','Gris · fluorure','#9e9e9e'],['jaune','Jaune · gel séparateur','#fbc02d'],['rose','Rose · EDTA (transfusion)','#f48fb1'],['vert','Vert · héparine de lithium','#43a047'],['bleu','Bleu · citrate','#1e88e5']];
const TQS = [
  ['Numération formule sanguine (NFS)',['violet'],'EDTA lavande.'],
  ['Test de Coggins (anémie infectieuse équine)',['rouge'],'Sérum : tube sec rouge.'],
  ['Biochimie sérique',['rouge','vert','jaune'],'Rouge (sérum), vert héparine (plasma) ou jaune à gel.'],
  ['Cytologie et protéines du liquide péritonéal',['violet'],'EDTA violet (vider le surplus pour ne pas trop remplir).'],
  ['Lactate',['gris'],'Fluorure de sodium (gris).'],
  ['Glucose',['gris'],'Fluorure de sodium (gris).'],
  ['Électrolytes',['rouge'],'Tube sec rouge.'],
  ['Épreuve de compatibilité pour transfusion',['rose'],'Rose.'],
  ['Gaz sanguins',['vert'],'Héparine de lithium (vert).'],
  ['Profil de coagulation',['bleu'],'Citrate de sodium (bleu).'],
  ['Sérologie virale',['jaune','rouge'],'Jaune à gel (ou rouge).'],
  ['Analyse des chromosomes (plasma)',['vert'],'Héparine de lithium.']
];
function tubeTool(){
  const c = el('<div class="card"><h3>Outil : quel tube ?</h3><p class="tp" style="margin:0 0 10px">Une analyse s\'affiche : touchez la bonne couleur de bouchon. 10 questions.</p><button class="btn pri go">Commencer</button><div class="tz" style="margin-top:12px"></div></div>');
  c.querySelector('.go').onclick = function(){ this.textContent = 'Nouvelle série'; const z = c.querySelector('.tz'); const qs = shuffle(TQS).slice(0, 10); let i = 0, good = 0;
    function show(){ z.innerHTML = ''; if (i >= qs.length){ z.append(el('<div class="result-big '+(good / qs.length >= .6 ? 'pass' : 'fail')+'">'+good+' / '+qs.length+'</div>')); logS({module:'Tubes', titre:'Quel tube ?', score: good, total: qs.length}); return; }
      const q = qs[i]; const d = el('<div><div class="tqh">Analyse '+(i + 1)+' / '+qs.length+' · '+good+' ✓</div><div class="q-q">'+esc(q[0])+'</div><div class="tubes"></div><div class="fbz"></div></div>');
      TUBES.forEach(t => { const b = el('<button class="tube"><i style="background:'+t[2]+'"></i><span>'+esc(t[1])+'</span></button>');
        b.onclick = () => { const ok = q[1].indexOf(t[0]) >= 0; if (ok) good++; d.querySelectorAll('.tube').forEach((x, k) => { x.disabled = true; if (q[1].indexOf(TUBES[k][0]) >= 0) x.classList.add('good'); }); if (!ok) b.classList.add('wrong');
          const f = el('<div class="fb '+(ok ? 'ok' : 'ko')+'"><b>'+(ok ? 'Exact' : 'Non')+'</b><div style="margin-top:4px">'+esc(q[2])+'</div><div style="margin-top:10px"><button class="btn pri">Suivante</button></div></div>');
          f.querySelector('button').onclick = () => { i++; show(); }; d.querySelector('.fbz').append(f); };
        d.querySelector('.tubes').append(b); });
      z.append(d); }
    show(); };
  return c;
}

/* ---------- outils : poids et ration ---------- */
function poidsTool(){
  const c = el('<div class="card"><h3>Calculateur de poids (Carroll et Huntington)</h3><p class="tp" style="margin:0 0 10px">Poids (kg) = périmètre thoracique² (cm) × longueur du corps (cm) ÷ 11 880. Longueur : pointe de l\'épaule → pointe de la fesse.</p>'
    +'<div class="row"><label class="fld">Périmètre thoracique (cm)<input type="number" class="pt" value="190" min="50" max="300" inputmode="decimal"></label><label class="fld">Longueur du corps (cm)<input type="number" class="lg" value="160" min="50" max="300" inputmode="decimal"></label></div><div class="out"></div></div>');
  const calc = () => { const pt = +c.querySelector('.pt').value, lg = +c.querySelector('.lg').value; const kg = pt > 0 && lg > 0 ? pt * pt * lg / 11880 : 0;
    c.querySelector('.out').innerHTML = kg ? '<div class="stats" style="margin-top:12px"><div class="stat" style="background:linear-gradient(135deg,#0d47a1,#1e88e5)"><div class="k">Poids estimé</div><div class="v">'+Math.round(kg)+' kg</div></div><div class="stat" style="background:linear-gradient(135deg,#2e7d32,#66bb6a)"><div class="k">Ration MS ≈ 2 %</div><div class="v">'+(kg * .02).toFixed(1)+' kg/j</div></div><div class="stat" style="background:linear-gradient(135deg,#00838f,#4dd0e1)"><div class="k">Eau ≈ 5 L/100 kg</div><div class="v">'+Math.round(kg * .05)+' L/j</div></div></div>' : ''; };
  c.querySelectorAll('input').forEach(x => x.oninput = calc); calc(); return c;
}
function rationTool(){
  const c = el('<div class="card"><h3>Calculateur de ration (cheval adulte)</h3><p class="tp" style="margin:0 0 10px">Repères du document : ration ≈ 2 % PV en MS/j ; fourrage minimum 1,5-2 % PV, jamais < 1,25 % ; fourrage ≥ 50 % de la ration ; concentré idéalement 20-30 %.</p>'
    +'<div class="row"><label class="fld">Poids vif (kg)<input type="number" class="pv" value="500" min="50" max="1200" inputmode="decimal"></label><label class="fld">Situation<select class="si"><option value="ent">Entretien / loisir</option><option value="obe">Obèse, SME : régime</option><option value="lac">Jument en lactation</option></select></label></div><div class="out"></div></div>');
  const calc = () => { const pv = +c.querySelector('.pv').value, si = c.querySelector('.si').value; if (!(pv > 0)){ c.querySelector('.out').innerHTML = ''; return; }
    const tot = pv * .02, fmin = pv * (si === 'obe' ? .0125 : .015), eau = si === 'lac' ? (pv * .12).toFixed(0)+'-'+(pv * .14).toFixed(0) : (pv * .042).toFixed(0)+'-'+(pv * .058).toFixed(0);
    const rows = [['Ration totale (MS)', tot.toFixed(1)+' kg/j', 'max ≈ 2,5 % PV = '+(pv * .025).toFixed(1)+' kg'],
      ['Fourrage minimum', fmin.toFixed(1)+' kg MS/j', si === 'obe' ? 'plancher absolu 1,25 % PV, foin pauvre en glucides, trempé' : 'idéal : foin de graminées à volonté'],
      ['Concentré', si === 'obe' ? '0 (supprimer le grain)' : '≤ '+(tot * .5).toFixed(1)+' kg (idéal '+(tot * .2).toFixed(1)+'-'+(tot * .3).toFixed(1)+' kg)', si === 'obe' ? 'cheval de loisir : pas besoin de céréales' : 'au-delà de 30 % : risque de colique et de fourbure'],
      ['Eau', eau+' L/j', si === 'lac' ? '12-14 L/100 kg/j en lactation' : '≈ 5 L/100 kg/j'],
      ['Protéines brutes', si === 'lac' ? '12-14 %' : '8-10 %', 'qualité protéique (lysine)']];
    c.querySelector('.out').innerHTML = '<div class="scroll-x" style="margin-top:12px"><table class="tb"><tr><th>Élément</th><th>Quantité</th><th>Remarque</th></tr>'+rows.map(r => '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</table></div>'; };
  c.querySelectorAll('input,select').forEach(x => { x.oninput = calc; x.onchange = calc; }); calc(); return c;
}
const TOOLS = {dent: ['Âge et Triadan', dentTool], tubes: ['Quel tube ?', tubeTool], poids: ['Calculateur de poids', poidsTool], ration: ['Calculateur de ration', rationTool]};

/* ---------- vues ---------- */
function rubric(r){ return function(){
  const m = page(r.t, '<span class="tag">'+(r.st === 2 ? 'Station 2' : 'Station 1')+'</span> '+esc(r.s));
  const tabs = [['fiche', 'Fiche technique'], ['sim', 'Simulateur de cas']];
  if (r.tool) tabs.push(['tool', TOOLS[r.tool][0]]);
  const ph = photosEl(r); if (ph) tabs.push(['ph', 'Photos']);
  const ch = el('<div class="chips tchips">'+tabs.map((t, k) => '<button class="chip'+(k === 0 ? ' on' : '')+'" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'</div>');
  const z = el('<div></div>'); m.append(ch); m.append(z);
  const views = {fiche: () => ficheEl(r), sim: () => simEl(r), tool: () => TOOLS[r.tool][1](), ph: () => ph};
  function go(t){ ch.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b.dataset.t === t)); z.innerHTML = ''; z.append(views[t]()); }
  ch.onclick = e => { const b = e.target.closest('.chip'); if (b) go(b.dataset.t); };
  go('fiche');
  const nav = el('<div class="row" style="margin-top:16px;justify-content:space-between"></div>'); const k = T.indexOf(r);
  if (k > 0) nav.append(el('<button class="btn sm" data-go="tech_'+T[k - 1].id+'">‹ '+esc(T[k - 1].t.split(' ').slice(0, 3).join(' '))+'</button>'));
  nav.append(el('<button class="btn sm" data-go="tech">Toutes les rubriques</button>'));
  if (k < T.length - 1) nav.append(el('<button class="btn sm" data-go="tech_'+T[k + 1].id+'">'+esc(T[k + 1].t.split(' ').slice(0, 3).join(' '))+' ›</button>'));
  m.append(nav);
}; }
function hub(){
  const nc = T.reduce((a, r) => a + r.cases.length, 0), ns = T.reduce((a, r) => a + r.cases.reduce((b, c) => b + c.st.length, 0), 0);
  const m = page('Techniques cliniques', 'Toutes les techniques des documents <b>Procédures</b> (station 2) et <b>Évaluation clinique</b> (station 1) : '+T.length+' rubriques, chacune avec sa fiche et son simulateur de cas ('+nc+' cas, '+ns+' décisions).');
  const mix = el('<div class="card" style="border:1.5px solid #bbdefb"><h3>Simulateur mélangé</h3><p class="tp" style="margin:0 0 10px">Un cas tiré au hasard dans toutes les rubriques, comme le jour de l\'examen.</p><div class="row"><button class="btn pri a">Tous les cas</button><button class="btn b">Station 2 seulement</button><button class="btn c">Station 1 seulement</button></div><div class="mz" style="margin-top:12px"></div></div>');
  m.append(mix); const mz = mix.querySelector('.mz');
  function rnd(st){ const pool = []; T.forEach(r => { if (!st || r.st === st) r.cases.forEach(c => pool.push([r, c])); }); const p = pool[Math.floor(Math.random() * pool.length)]; caseRun(mz, p[0], p[1], () => rnd(st)); mz.scrollIntoView({behavior: 'smooth'}); }
  mix.querySelector('.a').onclick = () => rnd(0); mix.querySelector('.b').onclick = () => rnd(2); mix.querySelector('.c').onclick = () => rnd(1);
  [[2, 'Station 2 · les 8 interventions'], [1, 'Station 1 · évaluation clinique et conseils d\'élevage']].forEach(([st, lab]) => {
    m.append(el('<div class="sec">'+lab+'</div>'));
    m.append(el('<div class="grid">'+T.filter(r => r.st === st).map(r => '<div class="tile" data-go="tech_'+r.id+'"><div class="ic" style="background:'+r.col+'">'+(TI[r.id] || TI.hub)+'</div><b>'+(st === 2 ? r.n+'. ' : '')+esc(r.t)+'</b><small>'+esc(r.s)+' · '+r.cases.length+' cas</small></div>').join('')+'</div>'));
  });
}

/* ---------- enregistrement ---------- */
V.tech = hub; TITLES.tech = 'Techniques'; TABOF.tech = 'plus';
T.forEach(r => { V['tech_'+r.id] = rubric(r); TITLES['tech_'+r.id] = r.t.length > 34 ? r.t.slice(0, 32).replace(/\s+\S*$/, '')+'…' : r.t; TABOF['tech_'+r.id] = 'plus'; });
window.TECH_ICON = TI.hub; window.TECH_ICONS = TI;

/* questions des cas → quiz médical (section « Techniques ») */
try {
  const QBk = window.QCM || (window.QCM = {}); const out = [];
  T.forEach(r => r.cases.forEach(c => c.st.forEach(s => { if (s.k !== 'q') return; const a = s.o.find(o => o[1] === 1); if (!a) return;
    const d = s.o.filter(o => o !== a).map(o => o[0]); if (d.length < 1) return;
    out.push({q: c.t+' — '+s.q.replace(/\*\*/g, ''), a: a[0], d, e: (a[2] || '') + (s.e ? ' '+s.e : ''), s: r.src}); })));
  QBk.tech = out; QNAMES.tech = 'Techniques (stations 1 et 2)';
} catch(e){}

if (typeof render === 'function') render();
})();
