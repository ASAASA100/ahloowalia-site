/* PPX-P1 v1.3 — AIOS diagrams: 3D layer stack + city map, industry use cases with narrated city journeys. Educational illustrations, not a live system view. */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* ---------- 1. Layer stack ---------- */
var ANA={
 "Skyscraper":["Bedrock","Foundations and ground","Plumbing and wiring","Safety systems and fire code","Floor plan and build sequence","Tenant training and welcome","Occupied building and rent roll"],
 "Mountain ascent":["The mountain itself","Base camp and supplies","Route and equipment","Ropes, weather and safety rules","Stage-by-stage climb plan","Guides and training","Summit and the view"],
 "Factory line":["Power supply","Raw materials store","Machines and conveyors","Quality control and regulation","Production sequence","Operator training","Shipped product and customer"]};
var LAY=[
 ["Any foundation model (LLM)","GPT, Claude, Gemini, Llama, Mistral or a private model. Interchangeable: the layers above do not depend on one vendor.","Model cards; vendor terms; EU AI Act GPAI duties sit with the provider","Generate and reason over language.","Raw capability, not yet a business result"],
 ["Data and knowledge","Your documents, decisions and data, organised and searchable, with where each fact came from","GDPR; DAMA-DMBOK; ISO 27001","Know what we know and where it came from.","Trusted, reusable knowledge instead of guesswork"],
 ["AIOS platform","Skills, agents, model routing, tools and scheduled jobs","ISO/IEC 42001; NIST AI RMF; security by design","Run AI work reliably, the same way every time.","Faster, consistent delivery at lower cost per task"],
 ["Governance and control","Approval gates, risk checks, audit trail, ethics review","EU AI Act; COBIT 2019; DORA; PMI Trustworthy AI","Stay inside the rules and prove it.","Defensible AI for boards and regulators"],
 ["Delivery engine","Discover, design, deliver: PMO, change and benefits tracking","APQC PCF; PMBOK; DMAIC; CMMI","Move from idea to live outcome in the right order.","Programmes land on time and on value"],
 ["Enablement","Role-based training, playbooks and guided use in the tools","Role-based training; CPMAI","Build the skills to run it.","Capable people and real adoption"],
 ["Outcomes and jobs to be done","Use cases, KPIs and benefits, measured before and after","Balanced Scorecard; OKR","Show the job done and the value realised.","Measured business outcomes"]];
var LC=["#334155","#312E81","#1E3A8A","#0E7490","#047857","#B45309","#9D174D"];

/* ---------- 0. Industry use cases (illustrative) ---------- */
var USE={
 general:{name:"General",title:"A question becomes a governed, measured answer",layers:null,walk:null},
 bank:{name:"Retail banking",title:"Mortgage application to decision",
  layers:["A model reads payslips and statements and drafts the credit narrative.","Credit policy, affordability rules, product terms and the customer's history, each with its source.","Document extraction, routing and the underwriting assistant run the same way on every file.","Creditworthiness assessment is high-risk under the EU AI Act: a named underwriter decides, and every step is logged.","The lending journey is redesigned so the AI removes chasing and re-keying.","Underwriters and advisers are trained to challenge the draft, not just accept it.","Time to decision, approval quality and complaints, measured before and after."],
  walk:[["front","A customer applies for a mortgage through the app, and an adviser asks the system to prepare the file."],["hall","The command centre recognises a credit decision. That is high-risk, so a human approval step is added automatically."],["gate","Access control lets only the underwriting team see the customer's financial data, in line with GDPR."],["transit","The router sends document reading to a low-cost model and the credit narrative to a stronger one."],["library","The knowledge base supplies the bank's credit policy, affordability rules and product terms, each with its source."],["university","The underwriting skill drafts a decision memo with the evidence, in the same structure every time."],["records","The underwriter approves or declines. The memo, the sources and the approval are logged for audit and the regulator."],["expo","The dashboard tracks time to decision, approval quality and complaints against the baseline."]]},
 ins:{name:"Insurance",title:"Motor claim, from first notice to settlement",
  layers:["Models read the claim form and photos and summarise the damage.","Policy wordings, coverage rules, repair costs and past claims, each with its source.","Claim triage, document reading and the claims assistant run consistently on every claim.","Settlement stays with a named claims handler; fraud flags and decisions are logged and explainable.","The claims journey is redesigned so simple claims move quickly and complex ones get expert time.","Handlers learn to check the draft coverage position and spot when to escalate.","Claim cycle time, claims leakage and customer satisfaction, measured before and after."],
  walk:[["front","A policyholder reports a car accident by chat and uploads photos of the damage."],["hall","The command centre sorts the claim: simple and low value, or complex. Anything with fraud indicators goes to a specialist."],["gate","Access control limits the claim file to the claims team, with personal data protected."],["transit","The router sends the photos to an image model and the summary to a language model, each chosen for cost and quality."],["library","The knowledge base checks the policy wording and coverage, and pulls typical repair costs."],["university","The claims skill drafts the coverage position and a suggested reserve for the handler."],["records","The handler confirms the settlement. The evidence, the decision and the approval are logged for audit."],["expo","The dashboard shows claim cycle time, leakage and customer satisfaction against the baseline."]]},
 pharma:{name:"Pharmaceuticals",title:"Adverse-event report to safety submission",
  layers:["A model reads free-text reports and drafts a structured safety case.","Product labels, medical coding dictionaries, SOPs and previous cases, each with its source.","Case intake, coding and the case-processing assistant run the same way on every report.","Validated processes and a full audit trail support GxP and pharmacovigilance inspections; a safety physician signs off.","Case processing is redesigned so reviewers spend time on medical judgement, not data entry.","Safety staff are trained on where the AI helps and where human medical review is required.","On-time submission rate, case quality and backlog, measured before and after."],
  walk:[["front","A doctor reports a possible side effect by email to the medical information team."],["hall","The command centre recognises a possible adverse event and starts the regulatory reporting clock. Serious cases jump the queue."],["gate","Access control protects the patient's health data, a special category under GDPR."],["transit","The router picks a model suited to medical text for the extraction work."],["library","The knowledge base supplies the product label, medical coding terms and the case-processing SOP."],["university","The case-processing skill drafts a coded case for the safety reviewer to check."],["records","A safety physician reviews and signs off. Every change is recorded in a validated audit trail."],["expo","The dashboard tracks on-time submissions, case quality and backlog."]]},
 retail:{name:"Retail value chain",title:"Demand signal to replenished shelf",
  layers:["Models explain the forecast in plain language and draft supplier messages.","Sales history, promotions calendar, supplier lead times and stock positions, each with its source.","Overnight forecasts, replenishment proposals and exception alerts run on schedule.","Buyers approve purchase orders above agreed limits; supplier and pricing data stays permissioned.","Planning, buying and store operations work from one connected process, not separate spreadsheets.","Buyers and store managers learn to act on exceptions instead of building reports.","On-shelf availability, waste and working capital, measured before and after."],
  walk:[["front","A store manager asks why a fast-selling line keeps going out of stock."],["hall","The command centre ranks the issue by lost sales and passes it to the replenishment workflow."],["gate","Access control opens the sales, stock and supplier data this role is allowed to see."],["power","The overnight forecast job has already refreshed demand for every store and product."],["library","The knowledge base adds the promotions calendar and supplier lead times, with sources."],["university","The replenishment skill proposes order quantities and drafts a note to the supplier."],["records","The buyer approves the purchase order, and the approval is logged against the agreed limits."],["expo","The dashboard tracks on-shelf availability, waste and working capital."]]}
};
var useK="general";
var ana="Skyscraper",selL=3,rx=62,rz=-35,expl=1;
function drawStack(){var st=$("stack");if(!st)return;
 st.style.transform="rotateX("+rx+"deg) rotateZ("+rz+"deg)";
 st.innerHTML=LAY.map(function(l,i){return '<div class="layer'+(i===0?' base':'')+(i===selL?' sel':'')+'" data-l="'+i+'" style="background-color:'+LC[i]+';transform:translateZ('+((i-3)*52*expl)+'px)" tabindex="0" role="button" aria-label="Layer '+i+': '+esc(l[0])+'"><span>'+i+'. '+esc(ANA[ana][i])+'</span></div>'}).join("");
 var l=LAY[selL];
 $("ldet").innerHTML='<h3>'+selL+'. '+esc(l[0])+'</h3><p><b>'+esc(ana)+' analogy:</b> '+esc(ANA[ana][selL])+'</p><p><b>What it holds:</b> '+esc(l[1])+'</p><p><b>Aligns to:</b> '+esc(l[2])+'</p><p><b>Job to be done:</b> '+esc(l[3])+'</p><p><b>Business outcome:</b> '+esc(l[4])+'</p>'+(USE[useK].layers?'<p class="uc"><b>In '+esc(USE[useK].name.toLowerCase())+' ('+esc(USE[useK].title.toLowerCase())+'):</b> '+esc(USE[useK].layers[selL])+'</p>':'');}
function initStack(){if(!$("stack"))return;
 var sa=$("sAna");sa.innerHTML=Object.keys(ANA).map(function(a){return '<option>'+esc(a)+'</option>'}).join("");
 sa.addEventListener("change",function(){ana=sa.value;drawStack()});
 var su=$("sUse");if(su){su.innerHTML=Object.keys(USE).map(function(k){return '<option value="'+k+'">'+esc(USE[k].name)+'</option>'}).join("");
  su.addEventListener("change",function(){useK=su.value;if(walkT||speaking)stopWalk();drawStack();cityLabel()})}
 $("sExp").addEventListener("input",function(e){expl=+e.target.value;drawStack()});
 $("bRot").addEventListener("click",function(){rx=62;rz=-35;expl=1;$("sExp").value=1;drawStack()});
 $("stack").addEventListener("click",function(e){var t=e.target.closest(".layer");if(t){selL=+t.dataset.l;drawStack()}});
 $("stack").addEventListener("keydown",function(e){var t=e.target.closest(".layer");if(t&&(e.key==="Enter"||e.key===" ")){e.preventDefault();selL=+t.dataset.l;drawStack();var n=document.querySelector('.layer[data-l="'+selL+'"]');if(n)n.focus()}});
 $("scene").addEventListener("pointerdown",function(e){if(e.target.closest(".layer")&&e.pointerType!=="mouse")return;var sx=e.clientX,sy=e.clientY;
  function mv(ev){rz+=(ev.clientX-sx)*.4;rx=Math.max(20,Math.min(85,rx-(ev.clientY-sy)*.3));sx=ev.clientX;sy=ev.clientY;$("stack").style.transform="rotateX("+rx+"deg) rotateZ("+rz+"deg)"}
  function up(){document.removeEventListener("pointermove",mv);document.removeEventListener("pointerup",up)}
  document.addEventListener("pointermove",mv);document.addEventListener("pointerup",up)});
 drawStack();}

/* ---------- 2. City map ---------- */
var GRP={know:["#2f6690","Knowledge and memory"],ctrl:["#9a6b16","Control and trust"],run:["#2e7d5b","Running the work"]};
var CITY=[
 ["front","Front desk","Voice and chat requests","People ask in plain language, by voice, chat or phone.","Less time lost to tools and forms","run","mast",0,0],
 ["power","Power station","Scheduler and job runner","Routine jobs start on time, unattended, and log proof they ran.","Reliable routines without manual effort","run","stacks",1,0],
 ["transit","Transit interchange","Model router","Sends each task to the best model for cost and quality. Swap models without rebuilding anything.","Lower cost per task, no vendor lock-in","run","",2,0],
 ["planning","Planning office","Change control","No change goes in without a version, a change-log entry and a check.","Fewer incidents from untracked change","ctrl","",3,0],
 ["depot","Off-site depot","Backup and version history","Work is copied off the machine every night.","Recovery in hours, not weeks","ctrl","",4,0],
 ["vault","Bank vault","Secrets vault","Passwords and keys live in one locked place, never in plain text.","Lower breach risk","ctrl","",5,0],
 ["observatory","Observatory","Memory consolidation","A night shift that tidies and condenses what the system has learned.","Answers improve over time","know","dome",0,1],
 ["hall","City Hall","Command centre","Where requests arrive, are prioritised and the day is run.","Leaders see priorities and status in one place","run","flag",1,1],
 ["records","Records office","System of record","The single record of truth: activity, approvals and proof.","Audit-ready by default","ctrl","",2,1],
 ["library","Central library","Knowledge base","Your knowledge is filed once and lent to every task (retrieval).","Answers grounded in your own facts","know","",3,1],
 ["reading","Reading room","Grounded research","Research that cites its sources so claims can be checked.","Fewer made-up answers","know","",4,1],
 ["university","University","Skills and agents","Repeatable capabilities are taught once and reused.","Consistent quality across people and teams","run","",5,1],
 ["fire","Fire station","Monitoring and alerts","Raises the alarm when a routine fails or misbehaves.","Problems caught before customers notice","ctrl","",0,2],
 ["gate","City gate","Access control","Who and what may enter, and with which permissions.","Least-privilege access","ctrl","",1,2],
 ["visitor","Visitor centre","Onboarding guides","Tells a newcomer, or a new AI session, how everything works.","Faster onboarding","know","",2,2],
 ["expo","Exhibition hall","Dashboards and KPIs","Results on show: status, value and benefits.","Value made visible to the board","run","",3,2],
 ["archive","Archive depot","Retention and archive","Old versions kept, nothing lost, clean working space.","Compliance with retention rules","know","",4,2],
 ["sandbox","Science park","Sandbox","Safe space to try new models and ideas away from live work.","Innovation without risk to operations","run","",5,2]
].map(function(a){return{key:a[0],name:a[1],stands:a[2],what:a[3],outcome:a[4],grp:a[5],roof:a[6],gx:a[7],gy:a[8]}});
var WALK=[["front","You ask a question in plain language."],["hall","The command centre works out what is being asked and whether it needs approval."],["gate","Access control checks the request is allowed."],["transit","The model router picks the right model for cost and quality."],["library","The knowledge base supplies your own facts, with sources."],["university","A tested skill shapes the answer the same way every time."],["records","The answer, sources and approval are logged."],["expo","The result shows up against the KPI it serves."]];
var NS="http://www.w3.org/2000/svg",walkT=null;
function sv(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function city(){var svg=$("city");if(!svg)return;var tip=$("ctip"),wrap=svg.parentNode;
 var A=68,B=34,OX=212,OY=112;window.__aiosCtr=function(k){var c=CITY.filter(function(x){return x.key===k})[0];var p=ctr(c.gx,c.gy);return[p[0],p[1]-30]};
 function pts(p){return p.map(function(q){return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" ")}
 function ctr(gx,gy){return[OX+(gx-gy)*A,OY+(gx+gy)*B]}
 function dia(c,f){return[[c[0],c[1]-B*f],[c[0]+A*f,c[1]],[c[0],c[1]+B*f],[c[0]-A*f,c[1]]]}
 [[60,40],[150,22],[330,18],[420,46],[505,28],[585,70],[40,120],[470,90],[560,150]].forEach(function(p){sv("circle",{cx:p[0],cy:p[1],r:.9,fill:"#a9b8c5",opacity:.6},svg)});
 for(var gy=0;gy<3;gy++)for(var gx=0;gx<6;gx++)sv("polygon",{points:pts(dia(ctr(gx,gy),.96)),fill:"#1c2a37",stroke:"#2a3a49","stroke-width":.6},svg);
 CITY.slice().sort(function(p,q){return(p.gx+p.gy)-(q.gx+q.gy)||p.gx-q.gx}).forEach(function(c){
  var col=GRP[c.grp][0],h=c.grp==="run"?54:c.grp==="ctrl"?46:40,d=dia(ctr(c.gx,c.gy),.5),N=d[0],E=d[1],S=d[2],W=d[3];
  function up(p){return[p[0],p[1]-h]}
  var g=sv("g",{class:"bld",tabindex:"0",role:"button","aria-label":c.name+": "+c.stands+". "+c.what+" Outcome: "+c.outcome,"data-k":c.key},svg),L=sv("g",{class:"lift"},g);
  function face(p,shade){sv("polygon",{points:pts(p),fill:col},L);if(shade)sv("polygon",{points:pts(p),fill:shade},L)}
  face([W,S,up(S),up(W)],"rgba(0,0,0,.12)");face([S,E,up(E),up(S)],"rgba(0,0,0,.36)");face([up(N),up(E),up(S),up(W)],"rgba(255,255,255,.2)");
  var rows=Math.max(1,Math.floor((h-8)/14));
  for(var r=rows-1;r>=0;r--)[[W,S],[S,E]].forEach(function(e){for(var k=0;k<3;k++){var u0=.16+k*.25,u1=u0+.17,v0=6+r*14,v1=v0+7;
   var pt=function(u,v){return[e[0][0]+(e[1][0]-e[0][0])*u,e[0][1]+(e[1][1]-e[0][1])*u-v]};
   sv("polygon",{points:pts([pt(u0,v0),pt(u1,v0),pt(u1,v1),pt(u0,v1)]),fill:(r+k)%3?"#ffd98a":"rgba(0,0,0,.42)"},L)}});
  var mid=[S[0],N[1]+(S[1]-N[1])/2-h],top=[mid[0],mid[1]-8];
  if(c.roof==="mast"){sv("line",{x1:top[0],y1:top[1],x2:top[0],y2:top[1]-24,stroke:"#a9b8c5","stroke-width":1.4},L);sv("circle",{cx:top[0],cy:top[1]-24,r:2.2,fill:"#e2695f"},L)}
  if(c.roof==="dome")sv("path",{d:"M"+(top[0]-17)+" "+top[1]+" a11 10 0 0 1 22 0 z",fill:"#c9d5df",opacity:.85},L);
  if(c.roof==="flag"){sv("line",{x1:top[0],y1:top[1],x2:top[0],y2:top[1]-22,stroke:"#a9b8c5","stroke-width":1.2},L);sv("polygon",{points:pts([[top[0],top[1]-22],[top[0]+13,top[1]-18],[top[0],top[1]-14]]),fill:"#d9a441"},L)}
  if(c.roof==="stacks")[-8,8].forEach(function(dx){sv("rect",{x:top[0]+dx-3.5,y:top[1]-20,width:7,height:22,fill:"#5d6d7a"},L);sv("ellipse",{cx:top[0]+dx,cy:top[1]-20,rx:3.5,ry:1.6,fill:"#2a3a49"},L)});
  sv("polygon",{class:"hi",points:pts([W,S,E,up(E),up(N),up(W)])},L);
  var w2=c.name.split(" "),ln=c.name.length>11&&w2.length>1?[w2[0],w2.slice(1).join(" ")]:[c.name],tx=sv("text",{x:mid[0],y:mid[1]+(c.roof?9:2.6)-(ln.length-1)*(c.roof?0:4)},L);
  ln.forEach(function(t,k){var s=sv("tspan",{x:mid[0],dy:k?8:0},tx);s.textContent=t});
  function show(x,y){var u=USE[useK],st=(u.walk||WALK).filter(function(w){return w[0]===c.key})[0];tip.innerHTML='<b>'+esc(c.name)+'</b><i>'+esc(c.stands)+'</i><span>'+esc(c.what)+'</span><span><b style="display:inline">Outcome:</b> '+esc(c.outcome)+'</span>'+(u.walk&&st?'<span class="tuc"><b style="display:inline">'+esc(u.name)+':</b> '+esc(st[1])+'</span>':'');tip.style.display="block";
   var w=wrap.clientWidth,tw=tip.offsetWidth,th=tip.offsetHeight;tip.style.left=Math.max(4,Math.min(w-tw-4,x+14))+"px";tip.style.top=Math.max(4,y-th-10<4?y+18:y-th-10)+"px"}
  g.addEventListener("pointermove",function(ev){var r=wrap.getBoundingClientRect();show(ev.clientX-r.left+wrap.scrollLeft,ev.clientY-r.top)});
  g.addEventListener("pointerleave",function(){tip.style.display="none"});
  g.addEventListener("focus",function(){var r=wrap.getBoundingClientRect(),b=g.getBoundingClientRect();show(b.left-r.left+wrap.scrollLeft+b.width/2,b.top-r.top)});
  g.addEventListener("blur",function(){tip.style.display="none"});
 });
 routeG=sv("g",{class:"route","aria-hidden":"true"},svg);
 var bw=$("bWalk");if(bw)bw.addEventListener("click",function(){walkT?stopWalk():startWalk()});}
function mark(key){document.querySelectorAll("#city .bld").forEach(function(b){var on=b.getAttribute("data-k")===key;b.classList.toggle("on",on);b.classList.toggle("dim",!!key&&!on)})}
/* ---------- 3. Narrated journey ---------- */
var routeG=null,speaking=false,soundOn=true,synth=window.speechSynthesis||null,voice=null,runId=0;
function pickVoice(){if(!synth)return;var v=synth.getVoices();voice=v.filter(function(x){return/en-IE/i.test(x.lang)})[0]||v.filter(function(x){return/en-GB/i.test(x.lang)})[0]||v.filter(function(x){return/^en/i.test(x.lang)})[0]||null}
if(synth){pickVoice();if(synth.addEventListener)synth.addEventListener("voiceschanged",pickVoice);else synth.onvoiceschanged=pickVoice}
function say(text,done){if(!soundOn||!synth){setTimeout(done,3200);return}
 var u;try{u=new SpeechSynthesisUtterance(text)}catch(e){setTimeout(done,3200);return}
 var fin=false,guard;u.rate=1;u.pitch=1;if(voice){u.voice=voice;u.lang=voice.lang}else u.lang="en-GB";
 function end(){if(fin)return;fin=true;clearTimeout(guard);setTimeout(done,450)}
 u.onend=end;u.onerror=end;guard=setTimeout(end,Math.max(4000,text.length*95));speaking=true;try{synth.speak(u)}catch(e){end()}}
function cityLabel(){var u=USE[useK],t=$("cityUse");if(t)t.textContent=u.walk?u.name+": "+u.title:"";var bw=$("bWalk");if(bw&&!walkT)bw.textContent=u.walk?"Play the "+u.name.toLowerCase()+" journey":"Follow a question through the city";
 var out=$("walkTxt");if(out&&!walkT)out.textContent=u.walk?"Press play to follow a "+u.name.toLowerCase()+" use case through the city: "+u.title.toLowerCase()+".":"Press the button to watch a request travel from question to governed, measured answer.";
 if(routeG)routeG.innerHTML=""}
function drawRoute(steps,upto){if(!routeG||!window.__aiosCtr)return;routeG.innerHTML="";var p=steps.slice(0,upto+1).map(function(s){return window.__aiosCtr(s[0])});
 if(p.length>1)sv("polyline",{points:p.map(function(q){return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" "),fill:"none",stroke:"#5fdcee","stroke-width":2,"stroke-dasharray":"5 4","stroke-linecap":"round",opacity:.9},routeG);
 p.forEach(function(q,i){var c=sv("circle",{cx:q[0],cy:q[1],r:i===p.length-1?7:5,fill:i===p.length-1?"#5fdcee":"#0a1017",stroke:"#5fdcee","stroke-width":1.5},routeG);var t=sv("text",{x:q[0],y:q[1]+2.4,class:"rn",fill:i===p.length-1?"#0a1017":"#5fdcee"},routeG);t.textContent=String(i+1)})}
function startWalk(){var u=USE[useK],steps=u.walk||WALK,i=0,bw=$("bWalk"),out=$("walkTxt"),id=++runId;bw.setAttribute("aria-pressed","true");bw.textContent="Stop the journey";
 if(synth)synth.cancel();
 function step(){if(id!==runId)return;if(i>=steps.length){var fin=u.walk?"Journey complete. "+u.title+": governed, sourced and measured.":"Done: a question became a governed, sourced, measured answer.";out.textContent=fin;say(fin,function(){if(id===runId)stopWalk(true)});return}
  var s=steps[i],b=CITY.filter(function(c){return c.key===s[0]})[0];mark(s[0]);drawRoute(steps,i);
  out.innerHTML='<b>Step '+(i+1)+' of '+steps.length+' · '+esc(b.name)+' ('+esc(b.stands)+')</b><br>'+esc(s[1]);
  var line=(i===0&&u.walk?u.name+". "+u.title+". ":"")+"Step "+(i+1)+", the "+b.name+". "+s[1];i++;
  walkT=1;say(line,function(){if(id===runId)walkT=setTimeout(step,250)})}
 step()}
function stopWalk(keepRoute){runId++;clearTimeout(walkT);walkT=null;speaking=false;if(synth)synth.cancel();mark(null);if(!keepRoute&&routeG)routeG.innerHTML="";var bw=$("bWalk");bw.setAttribute("aria-pressed","false");var u=USE[useK];bw.textContent=u.walk?"Play the "+u.name.toLowerCase()+" journey":"Follow a question through the city"}
function initSound(){var bs=$("bSound");if(!bs)return;if(!synth){bs.disabled=true;bs.textContent="Narration not supported in this browser";soundOn=false;return}
 bs.addEventListener("click",function(){soundOn=!soundOn;bs.setAttribute("aria-pressed",String(soundOn));bs.textContent=soundOn?"Narration: on":"Narration: off";if(!soundOn&&synth)synth.cancel()})}
window.addEventListener("pagehide",function(){if(synth)synth.cancel()});
initStack();city();initSound();cityLabel();
})();
