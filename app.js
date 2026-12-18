/* ECC Équin — web-app (iPhone + ordinateur). Contenu : documents de D:\CPE */
'use strict';
const D = window.CONTENT || {}, IM = window.IMAGES || {g:{},c:{}}, QB = window.QCM || {}, AN = window.ANAT || {figs:[],cats:{}}, VD = window.VIDEOS || [];
const $ = s => document.querySelector(s);
const esc = s => String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const nl = s => esc(s).replace(/\n/g,'<br>');
const el = h => { const t=document.createElement('template'); t.innerHTML=h.trim(); return t.content.firstElementChild; };
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const uniq = a => a.filter((x,i)=>a.indexOf(x)===i);
function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove('on'),1800); }

/* ---------- stockage ---------- */
const LS='ecc_equin_v5'; let store={sessions:[]}, canSave=true;
try{ const r=localStorage.getItem(LS); if(r){ const p=JSON.parse(r); if(p&&Array.isArray(p.sessions)) store=p; } }catch(e){ canSave=false; }
function save(){ if(!canSave) return; try{ localStorage.setItem(LS,JSON.stringify(store)); }catch(e){ canSave=false; } }
function logS(r){ r.date=new Date().toISOString(); store.sessions.unshift(r); save(); }

/* ---------- icônes ---------- */
const ICO = {
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 st:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
 quiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></svg>',
 vid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="5" width="15" height="14" rx="3"/><path d="m17 10 5-3v10l-5-3z"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
 bone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 4a2.5 2.5 0 0 0-2.4 3.2A2.5 2.5 0 1 0 7.8 10L14 16.2a2.5 2.5 0 1 0 3.2 3.2A2.5 2.5 0 1 0 20 17l-6.2-6.2A2.5 2.5 0 1 0 10.6 7.6 2.5 2.5 0 0 0 7 4z"/></svg>',
 hand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V6a1.5 1.5 0 0 1 3 0v7c0 4-3 7-6.5 7S5 17 4 15l-1.5-3a1.5 1.5 0 0 1 2.6-1.5L8 13"/></svg>',
 needle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a1 1 0 0 1-1.4 0L4.7 16.7a1 1 0 0 1 0-1.4L15 5M9 11l4 4M5 19l-3 3"/></svg>',
 pill:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="m9 8 6 8" /></svg>',
 shoe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 21V11a6 6 0 0 1 12 0v10"/><path d="M6 15h2M16 15h2M6 19h2M16 19h2"/></svg>',
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
 flow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="16" width="7" height="5" rx="1.5"/><path d="M6.5 8v4h11v4"/></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v3h16v-3"/></svg>',
 tooth:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 5 2 8 .4 2.6 1 5.5 2.5 5.5S9 18 10 15.5c.5-1.2 1.5-1.2 2 0C13 18 14 21 15.5 21S17.6 18.1 18 15.5c.5-3 2-5 2-8C20 5 18.5 3 16 3c-1.6 0-2.6 1-4 1S8.6 3 7 3z"/></svg>',
};
const NTECH=(window.TECH||[]).length, NCAS=(window.TECH||[]).reduce((a,r)=>a+r.cases.length,0);
const TABS=[['home','Accueil',ICO.home],['stations','Stations',ICO.st],['quiz','Quiz',ICO.quiz],['videos','Vidéos',ICO.vid],['plus','Plus',ICO.more]];
const TABOF={home:'home',stations:'stations',st0:'stations',st1:'stations',st2:'stations',quiz:'quiz',qcm:'quiz',anat:'quiz',videos:'videos',plus:'plus',palpation:'plus',blocs:'plus',medic:'plus',affections:'plus',diagrammes:'plus',journal:'plus',offline:'plus'};

/* ---------- photos + descriptions ---------- */
const LB={items:[],i:0};
function lbShow(){ const it=LB.items[LB.i]; if(!it) return; $('#lbi').src=it.src; $('#lbn').textContent=LB.items.length>1?(LB.i+1)+' / '+LB.items.length:'';
  $('#lbc').innerHTML=(it.t?'<b>'+esc(it.t)+'</b>':'')+(it.d?esc(it.d):'')+(it.s?'<i>Source : '+esc(it.s)+'</i>':''); $('#lbp').style.visibility=$('#lbx2').style.visibility=LB.items.length>1?'visible':'hidden'; }
function lbOpen(items,i){ LB.items=items; LB.i=i||0; $('#lb').classList.add('on'); lbShow(); }
function lbClose(){ $('#lb').classList.remove('on'); $('#lbi').removeAttribute('src'); }
$('#lbx').onclick=lbClose; $('#lbp').onclick=()=>{ LB.i=(LB.i-1+LB.items.length)%LB.items.length; lbShow(); }; $('#lbx2').onclick=()=>{ LB.i=(LB.i+1)%LB.items.length; lbShow(); };
document.addEventListener('keydown',e=>{ if(!$('#lb').classList.contains('on')) return; if(e.key==='Escape') lbClose(); if(e.key==='ArrowLeft') $('#lbp').click(); if(e.key==='ArrowRight') $('#lbx2').click(); });
(function(){ let x0=null; const z=$('#lb'); z.addEventListener('touchstart',e=>{ if(e.touches.length===1) x0=e.touches[0].clientX; },{passive:true});
  z.addEventListener('touchend',e=>{ if(x0===null) return; const dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)>60 && LB.items.length>1){ dx>0?$('#lbp').click():$('#lbx2').click(); } }); })();
function photoItems(keys){ const out=[]; (Array.isArray(keys)?keys:[keys]).forEach(k=>(IM.g[k]||[]).forEach(f=>{ const c=IM.c[f]||{}; out.push({src:'images/'+f,t:c.t||'',d:c.d||'',s:c.s||''}); })); return out; }
function gallery(keys,max){
  const items=photoItems(keys); if(!items.length) return null; max=max||6;
  const box=el('<div><div class="gal"></div></div>'), g=box.firstChild;
  items.forEach((it,i)=>{ const c=el('<div class="ph'+(i>=max?' hidden x':'')+'"><div class="im"><img loading="lazy" alt=""></div><div class="cp"><b></b><span></span><i></i></div></div>');
    c.querySelector('img').src=it.src; c.querySelector('img').alt=it.t; c.querySelector('b').textContent=it.t; c.querySelector('span').textContent=it.d; c.querySelector('i').textContent=it.s;
    c.querySelector('img').onerror=()=>c.classList.add('hidden'); c.onclick=()=>lbOpen(items,i); g.append(c); });
  if(items.length>max){ const b=el('<button class="btn sm more">Voir les '+items.length+' photos</button>'); b.onclick=()=>{ g.querySelectorAll('.x').forEach(x=>x.classList.toggle('hidden')); b.textContent=b.textContent.startsWith('Voir')?'Réduire':'Voir les '+items.length+' photos'; }; box.append(b); }
  return box;
}
function diag(id){ return el('<div>'+window.diagHTML(id)+'</div>'); }

/* ---------- QCM ---------- */
const SRC_BO='Boiterie_Chevaux_FR.pdf', SRC_SI='CPE_Chevaux_Sites_anatomiques_FR.pdf';
const cut=(s,n)=>{ s=(s||'').replace(/\s*\n\s*/g,' ').trim(); return s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s; };
function others(arr,ex,n){ return shuffle(uniq(arr.filter(x=>x&&x!==ex))).slice(0,n); }
function autoQ(k){ const out=[];
  if(k==='palpation'&&D.sites){ const fr=D.sites.map(s=>s.fr); D.sites.forEach(s=>out.push({q:'Quelle structure correspond à ce repère : « '+cut(s.repere,170)+' » ?',a:s.fr,d:others(fr,s.fr,3),e:s.mnemo,s:SRC_SI})); }
  if(k==='blocs'&&D.blocs){ const nm=D.blocs.map(b=>b.nom); D.blocs.forEach(b=>{ out.push({q:'Quel bloc désensibilise : « '+cut(b.zone,180)+' » ?',a:b.nom,d:others(nm,b.nom,3),e:'Repères : '+b.reperes,s:SRC_BO});
      const am=cut(b.ameliore,150); out.push({q:'Quelles lésions s\'améliorent après le '+b.nom+' ?',a:am,d:others(D.blocs.map(x=>cut(x.ameliore,150)),am,3),e:'Zone : '+cut(b.zone,180),s:SRC_BO}); }); }
  if(k==='affections'&&D.conditions){ const nm=D.conditions.map(c=>c.nom); D.conditions.forEach(c=>{ const p=cut(c.presentation||c.etiologie,220); if(p) out.push({q:'Quelle affection ? « '+p+' »',a:c.nom,d:others(nm,c.nom,3),e:'Examen(s) : '+cut(c.examens,150)+(c.traitement?' · Traitement : '+cut(c.traitement,150):''),s:SRC_BO}); }); }
  if(k==='videos'&&D.aaep){ D.aaep.forEach(r=>out.push({q:'Quel grade AAEP correspond à : « '+r[1]+' » ?',a:'Grade '+r[0],d:others(D.aaep.map(x=>'Grade '+x[0]),'Grade '+r[0],3),e:'Échelle AAEP de 0 à 5.',s:SRC_BO})); }
  return out; }
const QNAMES={st0:'Station 1 · médecine et élevage',st1:'Station 2 · procédures',st2:'Station 3 · boiterie',videos:'Lecture des boiteries',palpation:'Palpation',blocs:'Blocs nerveux',medic:'Médicaments',affections:'Affections de boiterie'};
function pool(k){
  const P=x=>(QB[x]||[]);
  if(k==='st1') return P('st1').concat(P('medic'));
  if(k==='st2') return P('st2').concat(P('videos'),P('blocs'),autoQ('blocs'));
  if(k==='tout'){ const seen={},all=[]; Object.keys(QNAMES).forEach(s=>pool(s).forEach(q=>{ if(!seen[q.q]){ seen[q.q]=1; all.push(Object.assign({sec:QNAMES[s]},q)); } })); return all; }
  return P(k).concat(autoQ(k)); }
function qcmRun(box,key,nmax,forced){
  let qs=forced?forced.slice():shuffle(pool(key)); if(nmax&&qs.length>nmax) qs=qs.slice(0,nmax);
  qs=qs.map(q=>Object.assign({},q,{o:shuffle([q.a].concat((q.d||[]).slice(0,3)))}));
  let i=0,good=0; const miss=[], L='ABCDE', title=key==='tout'?'Examen blanc mélangé':(QNAMES[key]||key);
  function show(){ box.innerHTML=''; if(i>=qs.length) return fin(); const q=qs[i];
    const c=el('<div class="card"><div class="q-head"><b style="color:#0d47a1;font-size:14px">'+esc(title)+'</b><span class="n">'+(i+1)+' / '+qs.length+' · '+good+' ✓</span></div><div class="q-prog"><i style="width:'+(i/qs.length*100)+'%"></i></div>'
      +(q.sec?'<span class="tag">'+esc(q.sec)+'</span>':'')+'<div class="q-q">'+esc(q.q)+'</div><div class="opts"></div><div class="fbz"></div></div>');
    const o=c.querySelector('.opts');
    q.o.forEach((t,j)=>{ const b=el('<button class="opt"><span class="l">'+L[j]+'</span><span>'+esc(t)+'</span></button>');
      b.onclick=()=>{ const ok=t===q.a; ok?good++:miss.push(q); o.querySelectorAll('.opt').forEach((x,k)=>{ x.disabled=true; if(q.o[k]===q.a) x.classList.add('good'); }); if(!ok) b.classList.add('wrong');
        const fb=el('<div class="fb '+(ok?'ok':'ko')+'"><b>'+(ok?'Bonne réponse':'Réponse : '+esc(q.a))+'</b>'+(q.e?'<div style="margin-top:4px">'+esc(q.e)+'</div>':'')+(q.s?'<div class="src">Source : '+esc(q.s)+'</div>':'')
          +'<div style="margin-top:12px"><button class="btn pri nx">'+(i+1<qs.length?'Question suivante':'Voir le résultat')+'</button></div></div>');
        fb.querySelector('.nx').onclick=()=>{ i++; show(); window.scrollTo({top:box.offsetTop-80,behavior:'smooth'}); }; c.querySelector('.fbz').append(fb); };
      o.append(b); });
    box.append(c); }
  function fin(){ const p=Math.round(good/qs.length*100);
    const r=el('<div class="card"><b style="color:#0d47a1">'+esc(title)+'</b><div class="result-big '+(p>=60?'pass':'fail')+'">'+good+' / '+qs.length+' · '+p+' %</div><div style="color:#7b90a8;font-size:13px">Seuil indicatif : 60 %</div><div class="mz"></div><div class="row" style="margin-top:12px"><button class="btn pri ag">Nouveau quiz</button>'+(miss.length?'<button class="btn bad rd">Refaire mes '+miss.length+' erreur(s)</button>':'')+'</div></div>');
    miss.forEach(q=>r.querySelector('.mz').append(el('<div class="miss">'+esc(q.q)+'<div style="color:#1b8a4b;font-weight:700;margin-top:3px">→ '+esc(q.a)+'</div></div>')));
    r.querySelector('.ag').onclick=()=>qcmRun(box,key,nmax); const rd=r.querySelector('.rd'); if(rd) rd.onclick=()=>qcmRun(box,key,0,miss);
    box.innerHTML=''; box.append(r); logS({module:'QCM',titre:title,score:good,total:qs.length,note:miss.map(q=>q.q).join(' | ')}); }
  show(); }
function qcmCard(key,label){ const n=pool(key).length;
  const c=el('<div class="card" style="border:1.5px solid #bbdefb"><h3>'+esc(label||('Quiz · '+(QNAMES[key]||key)))+'</h3><div style="color:#3f5a78;font-size:14px;margin-bottom:10px">'+n+' questions médicales, corrigées et expliquées.</div><div class="row"><button class="btn pri q10">10 questions</button><button class="btn qa">Toutes ('+n+')</button></div><div class="qz" style="margin-top:12px"></div></div>');
  const z=c.querySelector('.qz'); c.querySelector('.q10').onclick=()=>qcmRun(z,key,10); c.querySelector('.qa').onclick=()=>qcmRun(z,key,0); return c; }

/* ---------- quiz anatomique ---------- */
function anatPool(cat){ const out=[]; AN.figs.forEach(f=>{ if(cat==='tout'||f.cat===cat) f.items.forEach((it,k)=>out.push({f,k,it})); }); return out; }
function anatRun(box,cat,nmax){
  let qs=shuffle(anatPool(cat)); if(nmax&&qs.length>nmax) qs=qs.slice(0,nmax);
  let i=0,good=0; const miss=[], L='ABCDE';
  function opts(q){ const same=q.f.items.map(x=>x.n).filter(n=>n!==q.it.n), cat=[]; AN.figs.forEach(f=>{ if(f.cat===q.f.cat) f.items.forEach(x=>cat.push(x.n)); });
    let d=shuffle(uniq(same)).slice(0,3); d=uniq(d.concat(shuffle(cat.filter(n=>n!==q.it.n&&d.indexOf(n)<0)))).slice(0,4); return shuffle([q.it.n].concat(d)); }
  function show(){ box.innerHTML=''; if(i>=qs.length) return fin(); const q=qs[i], o=opts(q), b=q.it.box;
    const c=el('<div class="card"><div class="q-head"><span class="tag">'+esc(AN.cats[q.f.cat]||'')+'</span><span class="n">'+(i+1)+' / '+qs.length+' · '+good+' ✓</span></div><div class="q-prog"><i style="width:'+(i/qs.length*100)+'%"></i></div>'
      +'<div class="q-q" style="font-size:16.5px">Identifiez la structure marquée « ? »</div><div style="font-size:13px;color:#7b90a8;margin:-8px 0 10px">'+esc(q.f.t)+'</div>'
      +'<div class="fig"><img alt="Figure à identifier"><div class="mark" style="left:'+b[0]+'%;top:'+b[1]+'%;width:'+(b[2]-b[0])+'%;height:'+(b[3]-b[1])+'%">?</div></div><div class="opts"></div><div class="fbz"></div></div>');
    const img=c.querySelector('.fig img'); img.src=q.f.q; img.onclick=()=>lbOpen([{src:q.f.q,t:q.f.t,d:'Repère orange sur la figure du quiz.',s:q.f.src}],0);
    const oz=c.querySelector('.opts');
    o.forEach((t,j)=>{ const bt=el('<button class="opt"><span class="l">'+L[j]+'</span><span>'+esc(t)+'</span></button>');
      bt.onclick=()=>{ const ok=t===q.it.n; ok?good++:miss.push(q); oz.querySelectorAll('.opt').forEach((x,k)=>{ x.disabled=true; if(o[k]===q.it.n) x.classList.add('good'); }); if(!ok) bt.classList.add('wrong');
        c.querySelector('.mark').textContent='✓'; c.querySelector('.mark').style.animation='none';
        const fb=el('<div class="fb '+(ok?'ok':'ko')+'"><b>'+(ok?'Bonne réponse : ':'Réponse : ')+esc(q.it.n)+'</b><div class="aff"><b>Affections à connaître</b><br>'+esc(q.it.aff)+'</div><div class="src">Figure : '+esc(q.f.src)+'</div>'
          +'<div class="row" style="margin-top:12px"><button class="btn pri nx">'+(i+1<qs.length?'Structure suivante':'Voir le résultat')+'</button><button class="btn sm lab">Voir la figure annotée</button></div></div>');
        fb.querySelector('.nx').onclick=()=>{ i++; show(); window.scrollTo({top:box.offsetTop-80,behavior:'smooth'}); };
        fb.querySelector('.lab').onclick=()=>{ const on=img.dataset.lab==='1'; img.src=on?q.f.q:q.f.a; img.dataset.lab=on?'0':'1'; c.querySelector('.mark').style.display=on?'flex':'none'; fb.querySelector('.lab').textContent=on?'Voir la figure annotée':'Revenir au quiz'; };
        c.querySelector('.fbz').append(fb); };
      oz.append(bt); });
    box.append(c); }
  function fin(){ const p=Math.round(good/qs.length*100);
    const r=el('<div class="card"><b style="color:#0d47a1">Quiz anatomique · '+esc(cat==='tout'?'toutes catégories':(AN.cats[cat]||cat))+'</b><div class="result-big '+(p>=60?'pass':'fail')+'">'+good+' / '+qs.length+' · '+p+' %</div><div class="mz"></div><div class="row" style="margin-top:12px"><button class="btn pri ag">Recommencer</button></div></div>');
    miss.forEach(q=>r.querySelector('.mz').append(el('<div class="miss"><b>'+esc(q.it.n)+'</b><div style="font-size:13px;color:#3f5a78;margin-top:2px">'+esc(q.it.aff)+'</div></div>')));
    r.querySelector('.ag').onclick=()=>anatRun(box,cat,nmax); box.innerHTML=''; box.append(r);
    logS({module:'Anatomie',titre:AN.cats[cat]||'Toutes catégories',score:good,total:qs.length,note:miss.map(q=>q.it.n).join(' | ')}); }
  show(); }

/* ---------- vues ---------- */
const V={};
function page(title,lead){ const m=$('#main'); m.innerHTML=''; if(title) m.append(el('<div><h2 class="t">'+esc(title)+'</h2>'+(lead?'<p class="lead">'+lead+'</p>':'')+'</div>')); return m; }
function tile(go,ic,col,t,s){ return '<div class="tile" data-go="'+go+'"><div class="ic" style="background:'+col+'">'+ic+'</div><b>'+t+'</b><small>'+s+'</small></div>'; }
const SHOE='<svg class="shoe" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M6 21V11a6 6 0 0 1 12 0v10"/><path d="M6 15h2M16 15h2M6 19h2M16 19h2"/></svg>';

V.home=function(){ const m=page();
  const n=store.sessions.length, last=store.sessions[0];
  m.append(el('<div class="hero">'+SHOE+'<div style="font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:.9;margin-bottom:4px">DMV Briheche</div><h2>Pratique équine · ECC</h2><p>3 stations de 45 minutes, notées sur 100 (seuil 60). Une erreur fatale fait échouer toute la section équine.</p></div>'));
  m.append(el('<div class="sec">S\'entraîner</div>'));
  m.append(el('<div class="grid">'
    +tile('st0',ICO.st,'linear-gradient(135deg,#1565c0,#42a5f5)','Station 1','Cas clinique · examen complet')
    +tile('st1',ICO.needle,'linear-gradient(135deg,#00897b,#4db6ac)','Station 2','8 interventions')
    +tile('st2',ICO.shoe,'linear-gradient(135deg,#6a3fc1,#9575cd)','Station 3','Boiterie · vidéos · blocs')
    +tile('anat',ICO.bone,'linear-gradient(135deg,#ef6c00,#ffb74d)','Quiz anatomique',AN.figs.reduce((a,f)=>a+f.items.length,0)+' structures, 5 choix')
    +tile('qcm',ICO.quiz,'linear-gradient(135deg,#0d47a1,#1e88e5)','Quiz médical',pool('tout').length+' questions')
    +tile('videos',ICO.vid,'linear-gradient(135deg,#c62828,#ef5350)','Vidéos','13 cas · voix française · corrigé')
    +tile('tech',ICO.tooth,'linear-gradient(135deg,#2e7d32,#66bb6a)','Techniques cliniques',NTECH+' rubriques · '+NCAS+' cas simulés')
    +tile('tech_dent',ICO.tooth,'linear-gradient(135deg,#ef6c00,#ffb74d)','Dentisterie','âge · Triadan · râpage')
    +'</div>'));
  m.append(el('<div class="sec">Réviser</div>'));
  m.append(el('<div class="grid">'
    +tile('palpation',ICO.hand,'#1e88e5','Palpation','20 structures, 5 tirées')
    +tile('blocs',ICO.needle,'#5c6bc0','Blocs nerveux','4 blocs, zones, arbre')
    +tile('medic',ICO.pill,'#00897b','Médicaments','voies et complications')
    +tile('affections',ICO.book,'#8e24aa','Affections','13 affections du pied au canon')
    +tile('diagrammes',ICO.flow,'#ef6c00','Diagrammes','13 schémas')
    +tile('journal',ICO.chart,'#546e7a','Journal',n+' séance(s)')
    +'</div>'));
  if(last) m.append(el('<div class="card" style="margin-top:14px"><div style="font-size:13px;color:#7b90a8">Dernière séance</div><b>'+esc(last.module)+' · '+esc(last.titre||'')+'</b> — '+last.score+' / '+last.total+'</div>'));
};
V.stations=function(){ const m=page('Stations','Simulation chronométrée avec la grille officielle 2024. Cochez au fur et à mesure.');
  m.append(el('<div class="grid">'+tile('st0',ICO.st,'#1565c0','Station 1 · Cas clinique','45 min · /100')+tile('st1',ICO.needle,'#00897b','Station 2 · Interventions','45 min · /100')+tile('st2',ICO.shoe,'#6a3fc1','Station 3 · Boiterie','45 min · /100')+'</div>')); };
V.plus=function(){ const m=page('Plus');
  m.append(el('<div class="grid">'+tile('tech',ICO.tooth,'#2e7d32','Techniques cliniques',NTECH+' rubriques · fiches + cas')+tile('palpation',ICO.hand,'#1e88e5','Palpation','20 structures')+tile('blocs',ICO.needle,'#5c6bc0','Blocs nerveux','')+tile('medic',ICO.pill,'#00897b','Médicaments','')+tile('affections',ICO.book,'#8e24aa','Affections','')+tile('diagrammes',ICO.flow,'#ef6c00','Diagrammes','')+tile('journal',ICO.chart,'#546e7a','Journal','')+tile('offline',ICO.dl,'#0d47a1','Hors connexion','tout télécharger sur l\'iPhone')+'</div>')); };
V.quiz=function(){ const m=page('Quiz','Deux types de quiz : questions médicales et identification anatomique.');
  m.append(el('<div class="grid">'+tile('anat',ICO.bone,'linear-gradient(135deg,#ef6c00,#ffb74d)','Quiz anatomique','os · tendons · ligaments · muscles · régions')+tile('qcm',ICO.quiz,'linear-gradient(135deg,#0d47a1,#1e88e5)','Quiz médical','par section ou examen blanc')+'</div>')); };

/* ----- stations ----- */
let TIMER=null;
function timerCard(min){ let left=min*60, run=false; const c=el('<div class="card"><div class="row"><div class="timer">'+fmt(left)+'</div><button class="btn pri go">Démarrer</button><button class="btn rs">Remettre</button></div></div>');
  function fmt(s){ const a=Math.abs(s); return (s<0?'-':'')+String(Math.floor(a/60)).padStart(2,'0')+':'+String(a%60).padStart(2,'0'); }
  const t=c.querySelector('.timer'); const paint=()=>{ t.textContent=fmt(left); t.className='timer'+(left<=0?' bad':left<=300?' warn':''); };
  c.querySelector('.go').onclick=function(){ run=!run; this.textContent=run?'Pause':'Démarrer'; this.classList.toggle('pri',!run); clearInterval(TIMER); if(run) TIMER=setInterval(()=>{ left--; paint(); },1000); };
  c.querySelector('.rs').onclick=()=>{ left=min*60; paint(); }; return c; }
function extras(idx,bi,body){
  const add=n=>{ if(n) body.append(n); };
  const gals=list=>list.forEach(([k,t])=>{ const g=gallery(k,4); if(g){ body.append(el('<div style="font-weight:700;color:#1565c0;margin:12px 4px 0;font-size:14px">'+esc(t)+'</div>')); body.append(g); } });
  if(idx===0){ if(bi===1) add(gallery('s1_contention')); if(bi===2){ add(diag('circuit')); add(diag('normales'));
      gals([['s1_distance','Examen à distance'],['s1_etat_corporel','État corporel'],['s1_mesures','Mesures objectives'],['s1_tete','Tête et encolure'],['s1_coeur','Cœur'],['s1_poumons','Poumons'],['s1_digestif','Appareil digestif'],['s1_musculo','Appareil locomoteur']]); } }
  if(idx===1){ if(bi===1) add(diag('voies')); if(bi===2) add(diag('dents')); if(bi===4) add(diag('rectal')); add(gallery('proc_'+(bi+1))); }
  if(idx===2){ if(bi===1){ add(diag('lire')); add(diag('aaep')); body.append(el('<div style="margin:8px 0"><button class="btn pri" data-go="videos">Ouvrir les 13 vidéos</button></div>')); add(gallery('boi_allures',4)); }
    if(bi===2){ add(diag('arbre')); add(diag('blocs')); gals([['boi_repos','À l\'arrêt'],['boi_membre_ant','Examen de l\'antérieur'],['boi_membre_post','Examen du postérieur'],['boi_pouls','Pouls digités'],['boi_pince','Pince à sabot'],['boi_flexion','Épreuves de flexion'],['boi_bloc1','Bloc digital palmaire'],['boi_bloc2','Bloc abaxial'],['boi_bloc3','Bloc palmaire bas'],['boi_bloc4','Bloc palmaire haut'],['boi_imagerie','Imagerie']]); }
    if(bi===3) add(gallery('pal_apercu')); } }
function station(idx){ return function(){ const S=D.stations[idx]; const m=page(S.titre, esc(S.intro));
  m.append(timerCard(S.duree));
  if(idx===0) m.append(diag('st1')); if(idx===2) m.append(diag('st3'));
  const head=el('<div class="card sticky-score"><div class="row" style="justify-content:space-between"><div><div style="font-size:12px;color:#7b90a8">Score en direct</div><div class="score sc">0 / '+S.total+'</div></div><div class="row"><button class="btn bad sm ft">Erreur fatale</button><button class="btn pri sm fin">Terminer</button></div></div><div class="bar" style="margin-top:10px"><i style="width:0"></i></div><div class="fn"></div></div>');
  m.append(head); let fatal=false; const boxes=[];
  S.blocs.forEach((b,bi)=>{ const k=el('<div class="blk'+(bi===0?' open':'')+'"><header><b>'+esc(b.nom)+'</b><span class="tag">'+b.max+' pts</span><span class="chev">›</span></header><div class="body"></div></div>');
    k.querySelector('header').onclick=()=>k.classList.toggle('open'); const body=k.querySelector('.body');
    if(b.note) body.append(el('<div class="note">'+esc(b.note)+'</div>'));
    if(b.fatal) body.append(el('<div class="note danger"><b>Erreur fatale possible :</b> voie contre-indiquée (phénylbutazone IM, pénicilline procaïne IV) ou ponction carotidienne non reconnue.</div>'));
    b.items.forEach(it=>{ const l=el('<label class="item"><input type="checkbox"><span>'+esc(it[0])+'</span><span class="pts">'+it[1]+'</span></label>'); const cb=l.querySelector('input'); cb.dataset.p=it[1];
      cb.onchange=()=>{ l.classList.toggle('done',cb.checked); calc(); }; boxes.push(cb); body.append(l); });
    try{ extras(idx,bi,body); }catch(e){}
    m.append(k); });
  if(idx===0){ const c=el('<div class="card"><h3>Cheval sain : conseils d\'élevage</h3><p class="lead" style="margin:0">L\'examinateur choisit 3 des 5 thèmes : '+D.elevage.map(esc).join(' · ')+'.</p></div>'); m.append(c); m.append(diag('vaccins')); m.append(diag('vermif')); }
  m.append(qcmCard('st'+idx));
  function calc(){ let s=0; boxes.forEach(c=>{ if(c.checked) s+=parseFloat(c.dataset.p); }); s=Math.round(s*10)/10; head.querySelector('.sc').textContent=s+' / '+S.total;
    const i=head.querySelector('.bar i'); i.style.width=Math.min(100,s/S.total*100)+'%'; i.style.background=fatal?'#c62828':s>=60?'#1b8a4b':''; return s; }
  head.querySelector('.ft').onclick=()=>{ fatal=!fatal; head.querySelector('.fn').innerHTML=fatal?'<div class="note danger" style="margin-top:10px"><b>Erreur fatale déclarée :</b> zéro à la station et échec de la section équine.</div>':''; calc(); };
  head.querySelector('.fin').onclick=()=>{ const s=calc(), ok=!fatal&&s>=60; const r=el('<div class="card"><h3>Résultat</h3><div class="result-big '+(ok?'pass':'fail')+'">'+(fatal?'Échec · erreur fatale':s+' / '+S.total+(ok?' · réussi':' · échec'))+'</div><textarea placeholder="Ce que j\'ai oublié, ce que je referai autrement…"></textarea><div style="margin-top:10px"><button class="btn pri">Enregistrer au journal</button></div></div>');
    head.after(r); r.scrollIntoView({behavior:'smooth'}); r.querySelector('button').onclick=function(){ logS({module:'Station '+(idx+1),titre:S.titre,score:s,total:S.total,fatal,note:r.querySelector('textarea').value}); this.textContent='Enregistré ✓'; this.disabled=true; }; };
}; }
[0,1,2].forEach(i=>V['st'+i]=station(i));

/* ----- vidéos ----- */
V.videos=function(){ const m=page('Vidéos de boiterie','13 cas cliniques commentés, <b>voix off en français</b>. Regardez, donnez votre réponse, puis comparez avec le corrigé.');
  const pl=el('<div class="card"><video controls playsinline preload="metadata"></video><div class="row" style="margin-top:10px"><button class="btn sm sl">Ralenti 0,5×</button><button class="btn sm nr">Vitesse normale</button><button class="btn sm rp">Revoir</button><a class="btn sm dlv" download>Enregistrer la vidéo</a></div>'
    +'<div style="margin-top:14px"><b style="color:#0d47a1" class="vt"></b></div>'
    +'<div class="row" style="margin-top:10px"><div style="flex:1;min-width:150px"><div style="font-size:12px;color:#7b90a8">Membre atteint</div><select class="lm"><option value="">— choisir —</option><option>Antérieur gauche</option><option>Antérieur droit</option><option>Postérieur gauche</option><option>Postérieur droit</option></select></div><div style="flex:1;min-width:120px"><div style="font-size:12px;color:#7b90a8">Grade AAEP</div><select class="gr"><option>1</option><option>2</option><option selected>3</option><option>4</option><option>5</option></select></div></div>'
    +'<textarea class="ju" style="margin-top:10px" placeholder="Justification : tête, bassin, foulée, dérive…"></textarea><div class="row" style="margin-top:10px"><button class="btn pri ck">Voir le corrigé</button><button class="btn sm tr">Texte du commentaire</button></div><div class="kz"></div><div class="trans hidden" style="margin-top:12px"></div></div>');
  m.append(pl); const v=pl.querySelector('video'); let cur=null;
  const list=el('<div class="vlist"></div>');
  function load(x){ cur=x; v.src='videos/'+x.file; v.poster='images/'+x.poster; pl.querySelector('.vt').textContent='Séquence '+x.name+' · '+Math.floor(x.dur/60)+':'+String(x.dur%60).padStart(2,'0');
    const a=pl.querySelector('.dlv'); a.href='videos/'+x.file; a.setAttribute('download',x.file);
    pl.querySelector('.kz').innerHTML=''; pl.querySelector('.lm').value=''; pl.querySelector('.ju').value=''; const tr=pl.querySelector('.trans'); tr.classList.add('hidden'); tr.innerHTML=x.fr.map(p=>'<p>'+esc(p)+'</p>').join('');
    list.querySelectorAll('.vc').forEach(c=>c.classList.toggle('on',c.dataset.f===x.file)); }
  VD.forEach(x=>{ const c=el('<div class="vc" data-f="'+x.file+'"><img loading="lazy" alt=""><div class="vb"><b>Séquence '+esc(x.name)+'</b><br><small>'+Math.floor(x.dur/60)+':'+String(x.dur%60).padStart(2,'0')+' · '+String(x.mo).replace('.',',')+' Mo</small></div></div>');
    c.querySelector('img').src='images/'+x.poster; c.onclick=()=>{ load(x); pl.scrollIntoView({behavior:'smooth'}); setTimeout(()=>{ try{ const p=v.play(); if(p&&p.catch) p.catch(()=>{}); }catch(e){} },300); }; list.append(c); });
  pl.querySelector('.sl').onclick=()=>v.playbackRate=.5; pl.querySelector('.nr').onclick=()=>v.playbackRate=1; pl.querySelector('.rp').onclick=()=>{ v.currentTime=0; v.play(); };
  pl.querySelector('.tr').onclick=()=>pl.querySelector('.trans').classList.toggle('hidden');
  pl.querySelector('.ck').onclick=()=>{ if(!cur) return; const k=cur.key, my=pl.querySelector('.lm').value;
    const want=k.membre.toLowerCase(), ok=my&&want.indexOf(my.toLowerCase())>=0;
    pl.querySelector('.kz').innerHTML='<div class="key" style="margin-top:12px">'+(my?'<div class="note '+(ok?'ok':'danger')+'" style="margin-top:0">'+(ok?'✓ Bon membre':'✗ Votre réponse : '+esc(my))+'</div>':'')
      +'<dl class="kv"><dt>Membre</dt><dd><b>'+esc(k.membre)+'</b></dd><dt>Grade</dt><dd>'+esc(k.grade)+'</dd><dt>Diagnostic</dt><dd>'+esc(k.dx)+'</dd><dt>Signes à voir</dt><dd>'+esc(k.signes)+'</dd></dl></div>';
    logS({module:'Vidéo',titre:'Séquence '+cur.name,score:ok?1:0,total:1,note:(my||'—')+' · AAEP '+pl.querySelector('.gr').value+' · '+pl.querySelector('.ju').value}); };
  m.append(el('<div class="sec">Les 13 séquences</div>')); m.append(list); if(VD.length) load(VD[0]);
  m.append(diag('lire')); m.append(diag('aaep')); m.append(qcmCard('videos'));
};

/* ----- palpation ----- */
V.palpation=function(){ const m=page('Palpation · 5 structures sur 20','À la station 3, 5 structures sont tirées au hasard. Deux ne sont pas palpables : montrez la zone à partir des repères osseux.');
  const ctl=el('<div class="row" style="margin-bottom:12px"><button class="btn pri dr">Tirer 5 structures</button><button class="btn al">Les 20 fiches</button><button class="btn ok qz">Quiz</button></div>'); m.append(ctl);
  const z=el('<div></div>'); m.append(z);
  function card(s,hide){ const c=el('<div class="card"><div style="font-size:18px;font-weight:800;color:#0d47a1">'+esc(s.fr)+(s.nonPalpable?' <span class="tag red">non palpable</span>':'')+'</div><div style="color:#7b90a8;font-size:13px;font-style:italic">'+esc(s.en)+' · '+esc(s.region)+'</div>'
      +'<div class="rv'+(hide?' hidden':'')+'" style="margin-top:10px"><dl class="kv"><dt>Repère / technique</dt><dd>'+esc(s.repere)+'</dd><dt>Clinique</dt><dd>'+esc(s.mnemo)+'</dd></dl></div></div>');
    const g=gallery('pal_'+s.ref,4); if(g) c.querySelector('.rv').append(g); return c; }
  function draw(){ z.innerHTML=''; let sc=0,n=0; const pick=shuffle(D.sites).slice(0,5); const h=el('<div class="card"><div class="score">0 / 10</div><div style="font-size:13px;color:#7b90a8">2 points par structure trouvée</div></div>'); z.append(h);
    pick.forEach(s=>{ const c=card(s,true); const r=el('<div class="row" style="margin-top:10px"><button class="btn sm">Révéler</button><button class="btn ok sm">Trouvée</button><button class="btn bad sm">Manquée</button></div>'); c.append(r);
      const [rv,okb,nob]=r.querySelectorAll('button'); rv.onclick=()=>c.querySelector('.rv').classList.remove('hidden');
      [okb,nob].forEach((b,j)=>b.onclick=()=>{ if(c.dataset.d) return; c.dataset.d=1; n++; if(j===0) sc+=2; c.querySelector('.rv').classList.remove('hidden'); c.style.borderColor=j===0?'#1b8a4b':'#c62828'; h.querySelector('.score').textContent=sc+' / 10'; if(n===5) logS({module:'Palpation',titre:'5 structures',score:sc,total:10,note:pick.map(p=>p.fr).join(' · ')}); });
      z.append(c); }); }
  ctl.querySelector('.dr').onclick=draw; ctl.querySelector('.al').onclick=()=>{ z.innerHTML=''; D.sites.forEach(s=>z.append(card(s,false))); };
  ctl.querySelector('.qz').onclick=()=>{ z.innerHTML=''; z.append(qcmCard('palpation')); z.querySelector('.q10').click(); };
  draw(); };
/* ----- blocs ----- */
V.blocs=function(){ const m=page('Blocs nerveux diagnostiques','Toujours du distal vers le proximal. À la station, vous les décrivez : repères, préparation, technique, produit, zone désensibilisée.');
  m.append(diag('blocs')); m.append(diag('arbre'));
  D.blocs.forEach((b,i)=>{ const c=el('<div class="card"><h3>'+(i+1)+'. '+esc(b.nom)+'</h3><dl class="kv"><dt>Nerfs</dt><dd>'+esc(b.nerfs)+'</dd><dt>Repères</dt><dd>'+esc(b.reperes)+'</dd><dt>Technique</dt><dd>'+esc(b.technique)+'</dd><dt>Aiguille</dt><dd>'+esc(b.aiguille)+'</dd><dt>Volume</dt><dd>'+esc(b.volume)+'</dd><dt>Zone</dt><dd>'+esc(b.zone)+'</dd><dt>S\'améliorent</dt><dd>'+esc(b.ameliore)+'</dd></dl></div>');
    const g=gallery('boi_bloc'+(i+1),4); if(g) c.append(g); m.append(c); });
  const t=el('<div class="card"><h3>Anesthésiques locaux</h3><div class="scroll-x"><table class="tb"><tr><th>Produit</th><th>Durée</th><th>Note</th></tr></table></div></div>');
  D.anesthesiques.forEach(a=>t.querySelector('table').append(el('<tr><td><b>'+esc(a.nom)+'</b></td><td>'+esc(a.duree)+'</td><td>'+esc(a.note)+'</td></tr>'))); m.append(t);
  m.append(qcmCard('blocs')); };
/* ----- médicaments ----- */
V.medic=function(){ const m=page('Médicaments et voies','À la station 2, un des 5 médicaments est tiré au sort : voie, volume, méthode et complications.');
  m.append(diag('voies'));
  const dr=el('<div class="card"><h3>Entraînement : quelle voie ?</h3><div class="dz"></div></div>'); m.append(dr);
  (function drill(){ const z=dr.querySelector('.dz'); let order=shuffle(D.medicaments.concat(D.medicaments)), i=0, good=0;
    function show(){ z.innerHTML=''; if(i>=order.length){ z.append(el('<div class="result-big pass">'+good+' / '+order.length+'</div>')); logS({module:'Voies',titre:'Entraînement',score:good,total:order.length}); const b=el('<button class="btn pri">Recommencer</button>'); b.onclick=()=>{ order=shuffle(order); i=0; good=0; show(); }; z.append(b); return; }
      const d=order[i]; z.append(el('<div class="q-q">'+esc(d.nom)+'</div>')); const r=el('<div class="row"></div>'); z.append(r);
      ['IV','IM','SC'].forEach(v=>{ const b=el('<button class="btn">'+v+'</button>'); b.onclick=()=>{ const ok=d.voies.indexOf(v)>=0, ban=d.contre&&d.contre.indexOf(v)>=0; if(ok&&!ban) good++;
        r.querySelectorAll('button').forEach(x=>x.disabled=true); z.append(el('<div class="note '+(ban?'danger':ok?'ok':'')+'">'+(ban?'<b>ERREUR FATALE.</b> ':ok?'<b>Correct.</b> ':'<b>Non.</b> ')+'Voies : '+esc(d.voies)+'. '+esc(d.effets)+'<br><b>Intracarotidien :</b> '+esc(d.carotide)+'</div>'));
        const nx=el('<button class="btn pri">Suivant</button>'); nx.onclick=()=>{ i++; show(); }; z.append(nx); }; r.append(b); }); }
    show(); })();
  const g=gallery('proc_2'); if(g){ const c=el('<div class="card"><h3>Sites d\'injection</h3></div>'); c.append(g); m.append(c); }
  m.append(qcmCard('medic')); };
/* ----- affections ----- */
V.affections=function(){ const m=page('Affections de boiterie',D.conditions.length+' affections, du pied au canon.');
  m.append(qcmCard('affections'));
  const F=[['etiologie','Étiologie'],['presentation','Présentation'],['ddx','Diagnostics différentiels'],['examens','Examens'],['traitement','Traitement'],['pronostic','Pronostic'],['pearls','À retenir']];
  D.conditions.forEach((c,i)=>{ let dl='<dl class="kv">'; F.forEach(([k,l])=>{ if(c[k]) dl+='<dt>'+l+'</dt><dd>'+nl(c[k])+'</dd>'; }); dl+='</dl>';
    const k=el('<div class="blk"><header><b>'+(i+1)+'. '+esc(c.nom)+'</b><span class="chev">›</span></header><div class="body">'+dl+'</div></div>'); k.querySelector('header').onclick=()=>k.classList.toggle('open');
    const g=gallery('cond_'+i,4); if(g) k.querySelector('.body').append(g); m.append(k); }); };
/* ----- quiz médical ----- */
V.qcm=function(){ const m=page('Quiz médical','Questions médicales uniquement, tirées de vos documents et des cas vidéo. Correction et explication après chaque réponse.');
  const t=pool('tout').length; const c=el('<div class="card" style="border:1.5px solid #bbdefb"><h3>Examen blanc mélangé</h3><div style="color:#3f5a78;font-size:14px;margin-bottom:10px">'+t+' questions au total.</div><div class="row"><button class="btn pri a">20 questions</button><button class="btn b">40 questions</button><button class="btn cc">Toutes</button></div><div class="qz" style="margin-top:12px"></div></div>');
  const z=c.querySelector('.qz'); c.querySelector('.a').onclick=()=>qcmRun(z,'tout',20); c.querySelector('.b').onclick=()=>qcmRun(z,'tout',40); c.querySelector('.cc').onclick=()=>qcmRun(z,'tout',0); m.append(c);
  Object.keys(QNAMES).forEach(k=>m.append(qcmCard(k))); };
/* ----- quiz anatomique ----- */
V.anat=function(){ const m=page('Quiz anatomique','Chaque question montre une figure : identifiez la structure marquée « ? » parmi 5 choix. La correction donne le nom et les affections qui touchent cette structure.');
  const cats=[['tout','Tout']].concat(Object.keys(AN.cats).map(k=>[k,AN.cats[k]])); let cat='tout';
  const ch=el('<div class="chips"></div>'); cats.forEach(([k,l])=>{ const n=anatPool(k).length; const b=el('<button class="chip'+(k==='tout'?' on':'')+'">'+esc(l)+' · '+n+'</button>'); b.onclick=()=>{ cat=k; ch.querySelectorAll('.chip').forEach(x=>x.classList.remove('on')); b.classList.add('on'); }; ch.append(b); });
  m.append(ch);
  const c=el('<div class="row" style="margin-bottom:12px"><button class="btn pri a">15 structures</button><button class="btn b">30 structures</button><button class="btn cc">Toute la catégorie</button></div>'); m.append(c);
  const z=el('<div></div>'); m.append(z);
  c.querySelector('.a').onclick=()=>anatRun(z,cat,15); c.querySelector('.b').onclick=()=>anatRun(z,cat,30); c.querySelector('.cc').onclick=()=>anatRun(z,cat,0);
  m.append(el('<div class="sec">Les figures</div>'));
  const g=el('<div class="gal"></div>'); AN.figs.forEach(f=>{ const p=el('<div class="ph"><div class="im"><img loading="lazy" alt=""></div><div class="cp"><b></b><span></span></div></div>'); p.querySelector('img').src=f.a; p.querySelector('b').textContent=f.t; p.querySelector('span').textContent=(AN.cats[f.cat]||'')+' · '+f.items.length+' structures';
    p.onclick=()=>lbOpen([{src:f.a,t:f.t,d:f.items.map(x=>x.n).join(' · '),s:f.src}],0); g.append(p); }); m.append(g); };
/* ----- diagrammes ----- */
V.diagrammes=function(){ const m=page('Diagrammes','13 schémas à partir de vos documents.'); window.DIAG.forEach(d=>m.append(diag(d.id))); };
/* ----- journal ----- */
V.journal=function(){ const m=page('Journal','Vos séances, enregistrées sur cet appareil.');
  const c=el('<div class="row" style="margin-bottom:12px"><button class="btn pri csv">Exporter (CSV)</button><button class="btn bad clr">Tout effacer</button></div>'); m.append(c);
  if(!store.sessions.length) m.append(el('<div class="card">Aucune séance pour l\'instant.</div>'));
  else { const by={}; store.sessions.forEach(s=>(by[s.module]=by[s.module]||[]).push(s));
    m.append(el('<div class="grid">'+Object.keys(by).map(k=>{ const a=by[k], t=a.reduce((x,y)=>x+(+y.score||0),0), mx=a.reduce((x,y)=>x+(+y.total||0),0); return '<div class="card"><div style="font-size:12px;color:#7b90a8">'+esc(k)+'</div><div class="score">'+(mx?Math.round(t/mx*100):0)+' %</div><div style="font-size:12px;color:#7b90a8">'+a.length+' séance(s)</div></div>'; }).join('')+'</div>'));
    const t=el('<div class="card scroll-x"><table class="tb"><tr><th>Date</th><th>Module</th><th>Détail</th><th>Score</th></tr></table></div>');
    store.sessions.slice(0,200).forEach(s=>t.querySelector('table').append(el('<tr><td>'+new Date(s.date).toLocaleDateString('fr-CA')+'</td><td>'+esc(s.module)+'</td><td>'+esc(s.titre||'')+'</td><td>'+(s.fatal?'<span class="tag red">fatale</span> ':'')+s.score+' / '+s.total+'</td></tr>'))); m.append(t); }
  c.querySelector('.csv').onclick=()=>{ const rows=[['date','module','detail','score','total','fatale','notes']].concat(store.sessions.map(s=>[s.date,s.module,s.titre||'',s.score,s.total,s.fatal?'oui':'non',(s.note||'').replace(/\n/g,' ')]));
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(';')).join('\n')],{type:'text/csv'})); a.download='journal_ecc_equin.csv'; a.click(); };
  c.querySelector('.clr').onclick=()=>{ if(confirm('Effacer tout le journal ?')){ store={sessions:[]}; save(); V.journal(); } }; };
/* ----- hors connexion ----- */
function allAssets(){ const a=['./','index.html','app.css','app.js','tech.js','diagrams.js','manifest.webmanifest','data/content.js','data/images.js','data/qcm.js','data/anat.js','data/videos.js','data/tech_s1.js','data/tech_s2.js','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
  Object.values(IM.g).forEach(l=>l.forEach(f=>a.push('images/'+f))); VD.forEach(v=>{ a.push('images/'+v.poster); a.push('videos/'+v.file); }); AN.figs.forEach(f=>{ a.push(f.q); a.push(f.a); }); return uniq(a); }
V.offline=function(){ const m=page('Hors connexion','Téléchargez tout le contenu (photos, figures, vidéos : environ 60 Mo) pour utiliser l\'application sans internet, par exemple à la clinique.');
  const c=el('<div class="card"><div class="row"><button class="btn pri go">'+ICO.dl.replace('<svg','<svg width="20" height="20"')+' Tout télécharger</button></div><div class="bar" style="margin-top:14px"><i style="width:0"></i></div><div class="st" style="margin-top:8px;font-size:14px;color:#3f5a78"></div></div>'); m.append(c);
  const st=c.querySelector('.st'), bar=c.querySelector('.bar i');
  if(!('caches' in window) || location.protocol==='file:'){ st.textContent='Le téléchargement hors connexion fonctionne quand l\'application est ouverte depuis son adresse internet (https).'; c.querySelector('.go').disabled=true; }
  c.querySelector('.go').onclick=async function(){ this.disabled=true; const list=allAssets(); let n=0, err=0; const cache=await caches.open('ecc-equin-v7');
    for(const u of list){ try{ const hit=await cache.match(u); if(!hit){ const r=await fetch(u,{cache:'no-store'}); if(r.ok) await cache.put(u,r); else err++; } }catch(e){ err++; } n++; bar.style.width=(n/list.length*100)+'%'; st.textContent=n+' / '+list.length+' fichiers'; }
    st.textContent=err?('Terminé avec '+err+' erreur(s). Réessayez avec une meilleure connexion.'):'Tout est prêt hors connexion ✓'; this.disabled=false; };
  m.append(el('<div class="card"><h3>Installer sur l\'iPhone</h3><ol style="margin:0;padding-left:20px;font-size:14.5px;line-height:1.7"><li>Ouvrez cette page dans <b>Safari</b>.</li><li>Touchez le bouton <b>Partager</b> (carré avec une flèche).</li><li>Choisissez <b>« Sur l\'écran d\'accueil »</b>, puis <b>Ajouter</b>.</li><li>Ouvrez l\'application depuis son icône, puis revenez ici et touchez <b>Tout télécharger</b>.</li></ol></div>')); };

/* ---------- routeur ---------- */
const TITLES={home:'ECC Équin · DMV Briheche',stations:'Stations',st0:'Station 1',st1:'Station 2',st2:'Station 3',quiz:'Quiz',qcm:'Quiz médical',anat:'Quiz anatomique',videos:'Vidéos',plus:'Plus',palpation:'Palpation',blocs:'Blocs nerveux',medic:'Médicaments',affections:'Affections',diagrammes:'Diagrammes',journal:'Journal',offline:'Hors connexion'};
function render(){ const v=(location.hash.replace(/^#\/?/,'')||'home'); clearInterval(TIMER); lbClose();
  const t=TABOF[v]||'home'; document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  $('#ttl').textContent=TITLES[v]||'ECC Équin · DMV Briheche'; $('#back').classList.toggle('on',v!=='home'&&['stations','quiz','videos','plus'].indexOf(v)<0);
  try{ (V[v]||V.home)(); }catch(e){ $('#main').innerHTML='<div class="card"><h3>Cet écran a rencontré un problème</h3><p>'+esc(e.message)+'</p></div>'; }
  if(!canSave && !document.getElementById('nosave')) $('#main').prepend(el('<div id="nosave" class="note danger">Le stockage est bloqué : le journal sera perdu à la fermeture. Exportez-le en CSV.</div>'));
  window.scrollTo(0,0); }
function go(v){ if(location.hash==='#/'+v) render(); else location.hash='#/'+v; }
window.go=go;
$('#tabs').innerHTML=TABS.map(t=>'<button data-t="'+t[0]+'">'+t[2]+'<span>'+t[1]+'</span></button>').join('');
$('#tabs').onclick=e=>{ const b=e.target.closest('button'); if(b) go(b.dataset.t==='home'?'home':b.dataset.t); };
$('#main').addEventListener('click',e=>{ const t=e.target.closest('[data-go]'); if(t) go(t.dataset.go); });
$('#back').onclick=()=>{ if(history.length>1) history.back(); else go('home'); };
window.addEventListener('hashchange',render);
render();
if('serviceWorker' in navigator && location.protocol.indexOf('http')===0){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
