/* PPX briefings v1.10: code-gated briefings and private Office downloads. */
(function(){
'use strict';
var API='https://enkwzrurcvqhzsplvvnt.supabase.co/rest/v1/rpc/', KEY='sb_publishable_9ghwyNPw5C9Mc3q7fUQoaQ_37mBbbpa';
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rpc(fn,body){return fetch(API+fn,{method:'POST',headers:{'Content-Type':'application/json','apikey':KEY},body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})}
var S=null; // session {token, firstName, version, content}
function store(v){try{v?sessionStorage.setItem('ppx',JSON.stringify(v)):sessionStorage.removeItem('ppx')}catch(e){}}
function load(){try{return JSON.parse(sessionStorage.getItem('ppx')||'null')}catch(e){return null}}
function track(kind,page,value){if(!S)return;rpc('ppx_track',{p_token:S.token,p_kind:kind,p_page:page||null,p_value:value==null?null:value}).then(function(ok){if(ok===false&&kind==='page_view'){/* token expired */}}).catch(function(){})}
var ref=new URLSearchParams(location.search).get('r')||'';
if(ref){$('refRow').style.display='none';$('ref').value=ref}
$('loginForm').addEventListener('submit',function(e){e.preventDefault();var r=($('ref').value||'').trim(),c=($('code').value||'').trim(),m=$('msg'),b=$('go');
 if(!r||!c){m.textContent='Please enter '+(ref?'your access code.':'your briefing reference and access code.');return}
 b.disabled=true;b.textContent='Checking…';m.textContent='';
 rpc('ppx_login',{p_slug:r,p_code:c}).then(function(res){
  if(!res||!res.ok){m.textContent='This link or code is not active. Please contact Ajit at ajit@ahloowalia.com.';return}
  S=res;S.slug=r.toLowerCase();store(S);render();
 }).catch(function(){m.textContent='Could not reach the briefing service. Please try again in a moment.'})
 .then(function(){b.disabled=false;b.textContent='Open briefing'})});
var TABS0=[['overview','Overview'],['governance','Governance'],['responsible','Responsible AI'],['workflow','Workflow & Delivery'],['next','Next steps']],TABS=TABS0;
function secs(list){return (list||[]).map(function(x){return '<div class="card reveal in"><h3>'+esc(x.h)+'</h3><p>'+esc(x.p)+'</p></div>'}).join('')}
var officeTypes={
  pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};
function officeType(file){
  var match=file&&typeof file.name==='string'&&file.name.match(/^[a-z0-9][a-z0-9.-]{0,119}\.(pptx|docx)$/i);
  return match&&officeTypes[match[1].toLowerCase()];
}
function downloadsHTML(c){
  var files=(c.downloads||[]).filter(officeType);
  if(!files.length)return '';
  return '<h2 style="margin-top:34px">Downloads</h2><div class="grid g2">'+files.map(function(file,i){
    return '<div class="card"><h3>'+esc(file.title)+'</h3><p>'+esc(file.description)+'</p>'+
      '<button class="btn" type="button" data-office-download="'+i+'">Download '+esc(file.name.split('.').pop().toUpperCase())+'</button></div>';
  }).join('')+'</div><p id="downloadStatus" class="note" role="status"></p>';
}
function downloadOffice(file){
  var type=officeType(file);
  if(!type||typeof file.base64!=='string')throw new Error('Invalid attachment');
  var decoded=atob(file.base64);
  if(decoded.slice(0,4)!=='PK\x03\x04')throw new Error('Invalid Office package');
  var bytes=Uint8Array.from(decoded,function(ch){return ch.charCodeAt(0)});
  var url=URL.createObjectURL(new Blob([bytes],{type:type})),link=document.createElement('a');
  link.href=url;link.download=file.name;
  document.body.appendChild(link);
  try{link.click()}finally{link.remove();setTimeout(function(){URL.revokeObjectURL(url)},30000)}
}
function sourceList(pg){
  var links=(pg.sources||[]).map(function(src){
    try {
      var u=new URL(src.url);
      if(u.protocol==='https:')return '<li><a href="'+esc(u.href)+'">'+esc(src.label)+'</a></li>';
    }catch(e){}
    return '';
  }).join('');
  return links?'<h3 style="margin-top:22px">Primary sources</h3><ul class="heard">'+links+'</ul>':'';
}
function roadmapHTML(c){var h='';var R=c.roadmap||{},TR=R.tracks||[],IT=R.items||[],MS=R.milestones||[];
  var pc=function(d){return ((d-1)/40*100).toFixed(3)};
  h+='<h2>'+esc(R.title||'Your 40-day roadmap')+'</h2><p style="margin-bottom:16px">'+esc(R.intro||'')+'</p>';
  h+='<div class="rmx-tools"><label for="rmday">Day</label><input type="range" id="rmday" min="1" max="40" value="1"><output id="rmdayo">Day 1</output></div>';
  h+='<div class="rmx" id="rmx"><div class="rmx-in"><div class="rmx-row rmx-head"><div class="rmx-lab">Stage</div><div class="rmx-st">'+[['Learn','1–10'],['Explore','11–20'],['Try','21–30'],['Show','31–40']].map(function(x){return '<div><b>'+x[0]+'</b><span>Days '+x[1]+'</span></div>'}).join('')+'</div></div>';
  TR.forEach(function(t){h+='<div class="rmx-row"><div class="rmx-lab"><i style="background:'+esc(t.c)+'"></i>'+esc(t.n)+'</div><div class="rmx-lane">'+IT.filter(function(x){return x.t===t.k}).map(function(x){return '<button class="rmx-bar" data-id="'+esc(x.id)+'" style="left:'+pc(x.s)+'%;width:calc('+((x.e-x.s+1)/40*100).toFixed(3)+'% - 3px);background:'+esc(t.c)+'" title="'+esc(x.n)+'">'+esc(x.n)+'</button>'}).join('')+'</div></div>'});
  h+='<div class="rmx-row"><div class="rmx-lab"><i style="background:var(--ink)"></i>Milestones</div><div class="rmx-lane">'+MS.map(function(m,i){return '<button class="rmx-ms" data-ms="'+i+'" style="left:calc('+pc(m.d)+'% + 1.1%)" title="'+esc(m.n)+'" aria-label="'+esc(m.n)+', day '+m.d+'"></button>'}).join('')+'</div></div>';
  h+='<div class="rmx-now" id="rmnow"></div></div></div>';
  h+='<div class="grid g2" style="margin-top:16px"><div class="card" id="rmdet" aria-live="polite"><h3>Select an item</h3><p>Choose a bar or milestone to see what happens, what you come away with and how I support you.</p></div><div class="card"><h3 id="rmacth">Active on day 1</h3><ul class="heard" id="rmact"></ul></div></div>';
return h}
function view(k){var c=S.content||{},h='';
 if(k==='overview'){
  h+='<h2>What I heard</h2><ul class="heard">'+(c.heard||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'+downloadsHTML(c);
  if(c.video&&c.video.url)h+='<h2 style="margin-top:34px">A short video for you</h2><video class="bvid" id="bvid" controls preload="metadata" src="'+esc(c.video.url)+'"></video>';
  if(c.principles){h+='<h2 style="margin-top:34px">How the 40 days work</h2><div class="grid g2">'+secs(c.principles)+'</div>';
   h+='<h2 style="margin-top:34px">How we will know it worked</h2><div class="tw"><table class="t"><thead><tr><th>Measure</th><th>How</th><th>Day-40 target</th></tr></thead><tbody>'+(c.measures||[]).map(function(x){return '<tr><td><strong style="color:var(--ink)">'+esc(x.name)+'</strong></td><td>'+esc(x.measure)+'</td><td>'+esc(x.target)+'</td></tr>'}).join('')+'</tbody></table></div>';
   return h}
  h+='<h2 style="margin-top:34px">How this makes your role more valuable</h2><div class="grid g2">'+secs(c.valueLevers)+'</div>';
  h+='<h2 style="margin-top:34px">The measures that matter</h2><div class="tw"><table class="t"><thead><tr><th>KPI</th><th>Where AI helps</th><th>How we would measure it</th></tr></thead><tbody>'+(c.kpis||[]).map(function(x){return '<tr><td><strong style="color:var(--ink)">'+esc(x.name)+'</strong></td><td>'+esc(x.lever)+'</td><td>'+esc(x.measure)+'</td></tr>'}).join('')+'</tbody></table></div>';
  h+='<h2 style="margin-top:34px">A 90-day plan</h2><ol class="steps grid g2">'+(c.proposal90||[]).map(function(x){return '<li><h3>'+esc(x.weeks)+' · '+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></li>'}).join('')+'</ol>';
 } else if(k==='plan'){
  if(c.roadmap&&c.roadmapInPlan)h+=roadmapHTML(c)+'<div style="height:34px"></div>';
  h+='<h2>The 40-day plan</h2><p style="margin-bottom:22px">Four ten-day stages. Each ends with something you keep.</p><div class="p40">'+(c.plan40||[]).map(function(x,i){return '<div class="card p40c"><div class="p40d">'+esc(x.days)+'</div><h3>'+(i+1)+'. '+esc(x.title)+'</h3><p><strong style="color:var(--ink)">Goal:</strong> '+esc(x.goal)+'</p><ul class="heard">'+(x.activities||[]).map(function(a){return '<li>'+esc(a)+'</li>'}).join('')+'</ul><p><strong style="color:var(--ink)">You come away with:</strong> '+esc(x.outcome)+'</p><p class="note"><strong>My support:</strong> '+esc(x.support)+'</p></div>'}).join('')+'</div>';
 } else if(k==='possible'){var po=c.possible||{};
  h+='<h2>'+esc(po.title)+'</h2><p style="margin-bottom:22px">'+esc(po.intro)+'</p><div class="grid g2">'+(po.items||[]).map(function(x){return '<div class="card"><h3>'+esc(x.h)+'</h3><p><strong style="color:var(--ink)">The pain:</strong> '+esc(x.pain)+'</p><p><strong style="color:var(--ink)">What AI does:</strong> '+esc(x.how)+'</p><p class="note"><strong>Helps:</strong> '+esc(x.kpi)+' · <strong>Measure:</strong> '+esc(x.measure)+'</p></div>'}).join('')+'</div><p class="note" style="margin-top:18px">'+esc(po.note)+'</p>';
 } else if(k==='roadmap'){h+=roadmapHTML(c);

 } else if(k==='principles'){var P=c.principlesPage||{},IT=P.items||[];
  h+='<h2>'+esc(P.title)+'</h2><p style="margin-bottom:18px">'+esc(P.intro)+'</p>';
  h+='<div class="pr" id="pr"><div class="pr-list" role="tablist" aria-label="Principles">'+IT.map(function(x,i){return '<button class="pr-it'+(i===0?' on':'')+'" role="tab" aria-selected="'+(i===0)+'" data-pi="'+i+'"><b>'+(i+1)+'</b><span>'+esc(x.h)+'</span></button>'}).join('')+'</div><div class="card pr-det" id="prdet" aria-live="polite"></div></div>';
  if(P.foundations){var F=P.foundations;
   h+='<h2 style="margin-top:40px">'+esc(F.title)+'</h2><p style="margin-bottom:16px">'+esc(F.intro)+'</p><div class="fd" id="fd"><div class="fd-roof">'+esc(F.roof)+'</div><div class="fd-cols">'+(F.pillars||[]).map(function(x,i){return '<button class="fd-col'+(i===0?' on':'')+'" data-fi="'+i+'"><b>'+esc(x.h)+'</b><span>'+esc(x.tag)+'</span></button>'}).join('')+'</div><div class="fd-base">'+esc(F.base)+'</div></div><div class="card" id="fddet" style="margin-top:14px" aria-live="polite"></div>';}
  if(P.smart){var M=P.smart;
   h+='<h2 style="margin-top:40px">'+esc(M.title)+'</h2><p style="margin-bottom:16px">'+esc(M.intro)+'</p><div class="sm" id="sm">'+(M.parts||[]).map(function(x,i){return '<button class="sm-l'+(i===0?' on':'')+'" data-si="'+i+'" style="--c:'+esc(x.c)+'"><b>'+esc(x.l)+'</b><span>'+esc(x.w)+'</span></button>'}).join('')+'</div><div class="card sm-goal"><p class="note" style="margin:0 0 10px">'+esc(M.goalLabel)+'</p><p class="sm-g" id="smg">'+(M.parts||[]).map(function(x,i){return '<span data-gi="'+i+'" style="--c:'+esc(x.c)+'">'+esc(x.g)+'</span>'}).join(' ')+'</p><p id="smdet" style="margin-top:12px"></p></div>';}
  if(P.note)h+='<p class="note" style="margin-top:22px">'+esc(P.note)+'</p>';
 } else if(k==='next'){var n=c.nextSteps||{};
  h+='<div class="card" style="padding:34px"><h2>'+esc(n.title)+'</h2><p style="margin:10px 0 18px">'+esc(n.text)+'</p><ul class="heard">'+(n.options||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><div class="btns" style="margin-top:20px"><a class="btn" id="cta" href="mailto:'+esc(n.email)+'?subject='+encodeURIComponent('Briefing '+((c.meta||{}).ref||'')+': '+(n.title||'next step'))+'">Reply to Ajit</a></div><p style="margin-top:10px">'+esc(n.email)+'</p></div>';
 } else {var pg=(c.pages||{})[k]||{};
  h+='<h2>'+esc(pg.title)+'</h2><p style="margin-bottom:22px">'+esc(pg.intro)+'</p>';
  if(pg.ladder&&pg.ladder.length){var L=pg.ladder;
   var nL=L.length;h+='<div class="lad" role="list" aria-label="Learning path: '+nL+' levels" style="--n:'+nL+'">'+L.map(function(x,i){return '<div class="lad-col" role="listitem"><div class="lad-step'+(x.beyond?' lad-beyond':'')+'" style="min-height:'+(nL>1?Math.round(300+i*260/(nL-1)):560)+'px"><div class="lad-day">'+esc(x.day)+'</div><div class="lad-lv">Level '+(i+1)+'</div><h3>'+esc(x.name)+'</h3><p>'+esc(x.can)+'</p><p class="lad-ev"><strong>Evidence:</strong> '+esc(x.evidence)+'</p></div><div class="lad-stage">'+esc(x.stage||'')+'</div></div>'}).join('')+'</div>';
   if(pg.ladderNote)h+='<p class="note" style="margin-top:14px">'+esc(pg.ladderNote)+'</p>';
  } else h+='<div class="grid g3">'+secs(pg.sections)+'</div>';
  h+='<div class="foryou"><h3>For you</h3><ul class="heard">'+(pg.forYou||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'+sourceList(pg);
  var pub={governance:'governance.html',responsible:'responsible-ai.html',workflow:'workflow-delivery.html'}[k];
  if(pub)h+='<p style="margin-top:18px">Background reading: <a href="../'+pub+'">the public guide</a>.</p>';
 }
 return h}
function render(){var c=S.content||{},m=c.meta||{},hero=c.hero||{};TABS=(c.tabs&&c.tabs.length)?c.tabs:TABS0;
 $('gate').style.display='none';var bz=$('bviz');if(bz)bz.style.display='none';var a=$('app');a.hidden=false;
 a.innerHTML='<section class="hero" style="padding-bottom:20px"><div class="wrap"><span class="eyebrow">'+esc(hero.eyebrow||'Briefing')+(S.firstName?' · '+esc(S.firstName):'')+'</span><h1>'+esc(hero.title)+'</h1><p class="lead">'+esc(hero.lead)+'</p>'+
  '<div class="bmeta"><span>Ref '+esc(m.ref)+'</span><span>Version '+esc(S.version)+'</span><span>Prepared '+esc(m.prepared)+'</span><span>Valid until '+esc(m.validUntil)+'</span><a href="#" id="out">Sign out</a></div></div></section>'+
  '<section style="padding-top:0"><div class="wrap"><div class="btabs" role="tablist">'+TABS.map(function(t,i){return '<button role="tab" data-k="'+t[0]+'" aria-selected="'+(i===0)+'">'+t[1]+'</button>'}).join('')+'</div><div id="bview"></div>'+
  '<p class="note" style="margin-top:34px">'+esc(c.privacy)+'</p></div></section>';
 function show(k){document.querySelectorAll('.btabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.k===k)});$('bview').innerHTML=view(k);track('page_view',k);bind();window.scrollTo({top:a.offsetTop,behavior:'smooth'})}
 a.querySelector('.btabs').addEventListener('click',function(e){var b=e.target.closest('button');if(b)show(b.dataset.k)});
 $('out').addEventListener('click',function(e){e.preventDefault();store(null);S=null;location.reload()});
 show('overview');}
var marks={};
function bind(){var cta=$('cta');if(cta)cta.addEventListener('click',function(){track('cta_click','next')});
 var status=$('downloadStatus');if(status){
  var files=(S.content.downloads||[]).filter(officeType);
  $('bview').querySelectorAll('[data-office-download]').forEach(function(button){
   button.addEventListener('click',function(){
    status.textContent='';
    try{downloadOffice(files[+button.dataset.officeDownload])}
    catch(e){status.textContent='This download could not be opened. Please contact Ajit.'}
   });
  });
 }
 var rx=$('rmx');if(rx){var c2=(S.content||{}).roadmap||{},IT2=c2.items||[],MS2=c2.milestones||[],TN={};(c2.tracks||[]).forEach(function(t){TN[t.k]=t.n});
  var det=function(x,lab){$('rmdet').innerHTML='<p class="note" style="margin:0 0 6px">'+esc(lab)+'</p><h3>'+esc(x.n)+'</h3><p><strong style="color:var(--ink)">What happens:</strong> '+esc(x.w)+'</p>'+(x.o?'<p><strong style="color:var(--ink)">You come away with:</strong> '+esc(x.o)+'</p>':'')+(x.sp?'<p><strong style="color:var(--ink)">My support:</strong> '+esc(x.sp)+'</p>':'')};
  rx.addEventListener('click',function(e){var b=e.target.closest('[data-id],[data-ms]');if(!b)return;
   if(b.dataset.id){var x=IT2.filter(function(i){return i.id===b.dataset.id})[0];if(x){det(x,(TN[x.t]||'')+' · days '+x.s+'–'+x.e);track('roadmap_item','roadmap')}}
   else{var m=MS2[+b.dataset.ms];if(m){det({n:m.n,w:m.w,o:m.o},'Milestone · day '+m.d);track('roadmap_item','roadmap')}}});
  var day=function(d){$('rmdayo').textContent='Day '+d;$('rmacth').textContent='Active on day '+d;var ln=rx.querySelector('.rmx-lane'),nw=$('rmnow');if(ln&&nw)nw.style.left=(ln.offsetLeft+ln.offsetWidth*((d-0.5)/40))+'px';
   var a=IT2.filter(function(x){return x.s<=d&&x.e>=d});$('rmact').innerHTML=a.length?a.map(function(x){return '<li>'+esc(x.n)+' <span class="note" style="display:inline;padding:0;border:0;background:none">('+esc(TN[x.t]||'')+')</span></li>'}).join(''):'<li>Working time on this week’s task.</li>'};
  $('rmday').addEventListener('input',function(){day(+this.value)});day(1)}

 var pr=$('pr');if(pr){var PP=(S.content||{}).principlesPage||{},PI=PP.items||[];
  var VIS={workflow:function(){return '<div class="pv-flow">'+['Map today','Remove waste','Redesign','Add AI','Measure'].map(function(t,i){return '<span><b>'+(i+1)+'</b>'+t+'</span>'}).join('<i aria-hidden="true">→</i>')+'</div>'},
   outcomes:function(){return '<div class="pv-flow">'+['Output: what we produce','Outcome: what changes','Business result: the number that moves'].map(function(t){return '<span>'+t+'</span>'}).join('<i aria-hidden="true">→</i>')+'</div>'},
   context:function(){return '<div class="pv-stack">'+['Role','Context and sources','Task','Format','What good looks like'].map(function(t,i){return '<span style="opacity:'+(0.72+i*0.07)+'">'+t+'</span>'}).join('')+'</div>'},
   voice:function(){return '<div class="pv-bar"><span style="width:90%">You speak it: AI drafts 90%</span><span style="width:10%" title="You refine and check">10%</span></div>'},
   onwork:function(){return '<div class="pv-flow"><span>Working in your work: doing the tasks</span><i aria-hidden="true">+</i><span>Working on your work: improving how the tasks get done</span></div>'},
   roi:function(){return '<div class="pv-flow"><span>Revenue up</span><span>Cost down</span><span>Risk down</span><span>Time to market faster</span></div>'},
   smart:function(){return '<p class="note" style="margin:0">See the SMART goal builder below.</p>'},foundations:function(){return '<p class="note" style="margin:0">See the foundations diagram below.</p>'}};
  var pd=function(i){var x=PI[i];if(!x)return;pr.querySelectorAll('.pr-it').forEach(function(b){var on=+b.dataset.pi===i;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
   $('prdet').innerHTML='<p class="note" style="margin:0 0 8px">Principle '+(i+1)+' of '+PI.length+'</p><h3>'+esc(x.h)+'</h3><p>'+esc(x.means)+'</p>'+(x.visual&&VIS[x.visual]?VIS[x.visual]():'')+'<div class="grid g2" style="margin-top:14px;gap:12px"><div><strong style="color:var(--ink)">Try this</strong><p>'+esc(x.try)+'</p></div><div><strong style="color:var(--ink)">What good looks like</strong><p>'+esc(x.wglw)+'</p></div></div><div class="btns" style="margin-top:12px"><button class="btn" data-step="-1"'+(i===0?' disabled':'')+'>Previous</button><button class="btn" data-step="1"'+(i===PI.length-1?' disabled':'')+'>Next</button></div>';cur=i};
  var cur=0;pr.addEventListener('click',function(e){var b=e.target.closest('[data-pi]');if(b){pd(+b.dataset.pi);track('principle','principles');return}var st=e.target.closest('[data-step]');if(st)pd(cur+(+st.dataset.step))});pd(0);
  var fd=$('fd'),FD=(PP.foundations||{}).pillars||[];if(fd){var fdd=function(i){fd.querySelectorAll('.fd-col').forEach(function(b){b.classList.toggle('on',+b.dataset.fi===i)});var x=FD[i];$('fddet').innerHTML='<h3>'+esc(x.h)+'</h3><p>'+esc(x.p)+'</p><p><strong style="color:var(--ink)">Check:</strong> '+esc(x.check)+'</p>'};fd.addEventListener('click',function(e){var b=e.target.closest('[data-fi]');if(b)fdd(+b.dataset.fi)});fdd(0)}
  var sm=$('sm'),SM=(PP.smart||{}).parts||[];if(sm){var sd=function(i){sm.querySelectorAll('.sm-l').forEach(function(b){b.classList.toggle('on',+b.dataset.si===i)});$('smg').querySelectorAll('[data-gi]').forEach(function(g){g.classList.toggle('on',+g.dataset.gi===i)});var x=SM[i];$('smdet').innerHTML='<strong style="color:var(--ink)">'+esc(x.w)+':</strong> '+esc(x.q)};sm.addEventListener('click',function(e){var b=e.target.closest('[data-si]');if(b)sd(+b.dataset.si)});$('smg').addEventListener('click',function(e){var g=e.target.closest('[data-gi]');if(g)sd(+g.dataset.gi)});sd(0)}}
 var v=$('bvid');if(v){v.addEventListener('play',function(){track('video_play','overview')});
  v.addEventListener('timeupdate',function(){if(!v.duration)return;var p=Math.floor(v.currentTime/v.duration*4)*25;if(p>0&&!marks[p]){marks[p]=1;track('video_progress','overview',p)}})}}
var prev=load();if(prev&&prev.token){
 var exp=+String(prev.token).split('.')[2]||0;
 if(exp*1000>Date.now()&&ref&&prev.slug===ref.trim().toLowerCase()){S=prev;render()}else store(null)
}
})();
