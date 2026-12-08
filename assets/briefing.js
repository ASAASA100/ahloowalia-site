/* PPX briefings v1.4: code-gated personal briefing. Content comes only from Supabase after a valid code. */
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
  S=res;store(S);render();
 }).catch(function(){m.textContent='Could not reach the briefing service. Please try again in a moment.'})
 .then(function(){b.disabled=false;b.textContent='Open briefing'})});
var TABS0=[['overview','Overview'],['governance','Governance'],['responsible','Responsible AI'],['workflow','Workflow & Delivery'],['next','Next steps']],TABS=TABS0;
function secs(list){return (list||[]).map(function(x){return '<div class="card reveal in"><h3>'+esc(x.h)+'</h3><p>'+esc(x.p)+'</p></div>'}).join('')}
function view(k){var c=S.content||{},h='';
 if(k==='overview'){
  h+='<h2>What I heard</h2><ul class="heard">'+(c.heard||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
  if(c.video&&c.video.url)h+='<h2 style="margin-top:34px">A short video for you</h2><video class="bvid" id="bvid" controls preload="metadata" src="'+esc(c.video.url)+'"></video>';
  if(c.principles){h+='<h2 style="margin-top:34px">How the 40 days work</h2><div class="grid g2">'+secs(c.principles)+'</div>';
   h+='<h2 style="margin-top:34px">How we will know it worked</h2><div class="tw"><table class="t"><thead><tr><th>Measure</th><th>How</th><th>Day-40 target</th></tr></thead><tbody>'+(c.measures||[]).map(function(x){return '<tr><td><strong style="color:var(--ink)">'+esc(x.name)+'</strong></td><td>'+esc(x.measure)+'</td><td>'+esc(x.target)+'</td></tr>'}).join('')+'</tbody></table></div>';
   return h}
  h+='<h2 style="margin-top:34px">How this makes your role more valuable</h2><div class="grid g2">'+secs(c.valueLevers)+'</div>';
  h+='<h2 style="margin-top:34px">The measures that matter</h2><div class="tw"><table class="t"><thead><tr><th>KPI</th><th>Where AI helps</th><th>How we would measure it</th></tr></thead><tbody>'+(c.kpis||[]).map(function(x){return '<tr><td><strong style="color:var(--ink)">'+esc(x.name)+'</strong></td><td>'+esc(x.lever)+'</td><td>'+esc(x.measure)+'</td></tr>'}).join('')+'</tbody></table></div>';
  h+='<h2 style="margin-top:34px">A 90-day plan</h2><ol class="steps grid g2">'+(c.proposal90||[]).map(function(x){return '<li><h3>'+esc(x.weeks)+' · '+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></li>'}).join('')+'</ol>';
 } else if(k==='plan'){
  h+='<h2>The 40-day plan</h2><p style="margin-bottom:22px">Four ten-day stages. Each ends with something you keep.</p><div class="p40">'+(c.plan40||[]).map(function(x,i){return '<div class="card p40c"><div class="p40d">'+esc(x.days)+'</div><h3>'+(i+1)+'. '+esc(x.title)+'</h3><p><strong style="color:var(--ink)">Goal:</strong> '+esc(x.goal)+'</p><ul class="heard">'+(x.activities||[]).map(function(a){return '<li>'+esc(a)+'</li>'}).join('')+'</ul><p><strong style="color:var(--ink)">You come away with:</strong> '+esc(x.outcome)+'</p><p class="note"><strong>My support:</strong> '+esc(x.support)+'</p></div>'}).join('')+'</div>';
 } else if(k==='possible'){var po=c.possible||{};
  h+='<h2>'+esc(po.title)+'</h2><p style="margin-bottom:22px">'+esc(po.intro)+'</p><div class="grid g2">'+(po.items||[]).map(function(x){return '<div class="card"><h3>'+esc(x.h)+'</h3><p><strong style="color:var(--ink)">The pain:</strong> '+esc(x.pain)+'</p><p><strong style="color:var(--ink)">What AI does:</strong> '+esc(x.how)+'</p><p class="note"><strong>Helps:</strong> '+esc(x.kpi)+' · <strong>Measure:</strong> '+esc(x.measure)+'</p></div>'}).join('')+'</div><p class="note" style="margin-top:18px">'+esc(po.note)+'</p>';
 } else if(k==='next'){var n=c.nextSteps||{};
  h+='<div class="card" style="padding:34px"><h2>'+esc(n.title)+'</h2><p style="margin:10px 0 18px">'+esc(n.text)+'</p><ul class="heard">'+(n.options||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><div class="btns" style="margin-top:20px"><a class="btn" id="cta" href="mailto:'+esc(n.email)+'?subject='+encodeURIComponent('Briefing '+((c.meta||{}).ref||'')+': '+(n.title||'next step'))+'">Reply to Ajit</a></div><p style="margin-top:10px">'+esc(n.email)+'</p></div>';
 } else {var pg=(c.pages||{})[k]||{};
  h+='<h2>'+esc(pg.title)+'</h2><p style="margin-bottom:22px">'+esc(pg.intro)+'</p><div class="grid g3">'+secs(pg.sections)+'</div>';
  h+='<div class="foryou"><h3>For you</h3><ul class="heard">'+(pg.forYou||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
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
 var v=$('bvid');if(v){v.addEventListener('play',function(){track('video_play','overview')});
  v.addEventListener('timeupdate',function(){if(!v.duration)return;var p=Math.floor(v.currentTime/v.duration*4)*25;if(p>0&&!marks[p]){marks[p]=1;track('video_progress','overview',p)}})}}
var prev=load();if(prev&&prev.token){var exp=+String(prev.token).split('.')[2]||0;if(exp*1000>Date.now()){S=prev;render()}else store(null)}
})();
