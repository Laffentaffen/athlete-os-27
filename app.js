const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const today=()=>new Date().toLocaleDateString('sv-SE');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let sessions=load('athlete_sessions',[]), knees=load('athlete_knees',[]);
let routines=load('athlete_routines',[
 {id:1,type:'morning',text:'Stå opp og få dagslys',done:false},
 {id:2,type:'morning',text:'Spis en ordentlig frokost',done:false},
 {id:3,type:'morning',text:'Se over dagens plan',done:false},
 {id:4,type:'morning',text:'Gjør deg klar til dagen',done:false},
 {id:5,type:'daily',text:'Gjennomfør planlagt aktivitet eller restitusjon',done:false},
 {id:6,type:'daily',text:'Spis regelmessig og få nok energi',done:false},
 {id:7,type:'daily',text:'Drikk vann gjennom dagen',done:false},
 {id:8,type:'daily',text:'Registrer økt og kneets respons',done:false},
 {id:9,type:'daily',text:'Forbered morgendagen',done:false}
]);
let routineDay=load('athlete_routine_day','');
if(routineDay!==today()){routines=routines.map(x=>({...x,done:false}));save('athlete_routine_day',today());save('athlete_routines',routines)}
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function showPage(id){$$('.page').forEach(p=>p.classList.toggle('active',p.id===id));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===id));window.scrollTo(0,0)}
$$('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
function weekStart(d){let x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function renderDashboard(){
 const now=new Date();$('#todayLabel').textContent=now.toLocaleDateString('no-NO',{weekday:'long'}).toUpperCase();$('#dateText').textContent=now.toLocaleDateString('no-NO',{day:'numeric',month:'short'});
 const start=weekStart(now),days=Array.from({length:7},(_,i)=>{let d=new Date(start);d.setDate(d.getDate()+i);return d});
 const current=sessions.filter(s=>new Date(s.date+'T12:00:00')>=start&&new Date(s.date+'T12:00:00')<=now);
 $('#weekSessions').textContent=current.length;$('#weekMinutes').innerHTML=current.reduce((a,s)=>a+(+s.duration||0),0)+' <small>min</small>';
 const labels=['M','T','O','T','F','L','S'],mins=days.map(d=>sessions.filter(s=>s.date===d.toLocaleDateString('sv-SE')).reduce((a,s)=>a+(+s.duration||0),0)),max=Math.max(60,...mins);
 $('#weekChart').innerHTML=mins.map((m,i)=>`<div class="bar-col"><div class="bar ${m?'active':''}" style="height:${Math.max(3,m/max*68)}px" title="${m} min"></div><small>${labels[i]}</small></div>`).join('');
}
function renderSessions(){
 $('#sessionCount').textContent=sessions.length+' økter';
 $('#sessionList').innerHTML=sessions.length?sessions.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(s=>`<div class="list-item"><div><b>${esc(s.activity)} · ${s.duration} min</b><small>${s.date}${s.rpe?' · Belastning '+s.rpe+'/10':''}${s.notes?' · '+esc(s.notes):''}</small></div><button class="delete-btn" data-del-session="${s.id}">Slett</button></div>`).join(''):'<div class="empty">Ingen økter registrert ennå.</div>';
 $$('[data-del-session]').forEach(b=>b.onclick=()=>{sessions=sessions.filter(s=>s.id!==b.dataset.delSession);save('athlete_sessions',sessions);renderAll()});
}
function renderKnees(){
 $('#kneeList').innerHTML=knees.length?knees.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,20).map(k=>`<div class="list-item"><div><b>${k.pain}/10 · ${esc(k.when)}</b><small>${k.date} · ${esc(k.activity)}${k.notes?' · '+esc(k.notes):''}</small></div><button class="delete-btn" data-del-knee="${k.id}">Slett</button></div>`).join(''):'<div class="empty">Ingen kne-registreringer ennå.</div>';
 $$('[data-del-knee]').forEach(b=>b.onclick=()=>{knees=knees.filter(k=>k.id!==b.dataset.delKnee);save('athlete_knees',knees);renderKnees()});
}
function renderRoutines(){
 for(const type of ['morning','daily']){let arr=routines.filter(x=>x.type===type),done=arr.filter(x=>x.done).length;$('#'+type+'Progress').textContent=done+'/'+arr.length;$('#'+type+'Checks').innerHTML=arr.map(x=>`<label class="check-row"><input type="checkbox" data-routine="${x.id}" ${x.done?'checked':''}><span>${esc(x.text)}</span></label>`).join('')}
 $$('[data-routine]').forEach(c=>c.onchange=()=>{routines=routines.map(x=>x.id==c.dataset.routine?{...x,done:c.checked}:x);save('athlete_routines',routines);renderRoutines()});
}
function renderStats(){
 $('#allSessions').textContent=sessions.length;$('#allMinutes').innerHTML=sessions.reduce((a,s)=>a+(+s.duration||0),0)+' <small>min</small>';
 let counts={};sessions.forEach(s=>counts[s.activity]=(counts[s.activity]||0)+1);let max=Math.max(1,...Object.values(counts));
 $('#activityBreakdown').innerHTML=Object.keys(counts).length?Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<div class="breakdown-row"><span>${esc(n)}</span><div class="track"><div class="fill" style="width:${v/max*100}%"></div></div><b>${v}</b></div>`).join(''):'<div class="empty">Registrer økter for å se statistikk.</div>';
}
function renderAll(){renderDashboard();renderSessions();renderKnees();renderRoutines();renderStats()}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#sessionDate').value=today();$('#kneeDate').value=today();
$('#sessionForm').addEventListener('submit',e=>{e.preventDefault();sessions.push({id:crypto.randomUUID(),activity:$('#activity').value,date:$('#sessionDate').value,duration:+$('#duration').value,rpe:$('#rpe').value,notes:$('#notes').value.trim()});save('athlete_sessions',sessions);e.target.reset();$('#sessionDate').value=today();renderAll();toast('Økten er lagret')});
$('#kneeForm').addEventListener('submit',e=>{e.preventDefault();knees.push({id:crypto.randomUUID(),date:$('#kneeDate').value,pain:+$('#pain').value,when:$('#kneeWhen').value,activity:$('#kneeActivity').value,notes:$('#kneeNotes').value.trim()});save('athlete_knees',knees);e.target.reset();$('#kneeDate').value=today();renderKnees();toast('Kne-registrering lagret')});
$$('[data-quick]').forEach(b=>b.onclick=()=>{showPage('log');$('#activity').value=b.dataset.quick;$('#sessionDate').value=today();$('#duration').focus()});
$('#addRoutine').onclick=()=>{let text=$('#newRoutine').value.trim();if(!text)return;routines.push({id:crypto.randomUUID(),type:$('#routineType').value,text,done:false});save('athlete_routines',routines);$('#newRoutine').value='';renderRoutines();toast('Vane lagt til')};
$('#exportBtn').onclick=()=>{let data={sessions,knees,routines,exported:new Date().toISOString()};let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='athlete-os-backup.json';a.click();URL.revokeObjectURL(url);toast('Sikkerhetskopi eksportert')};
renderAll();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
