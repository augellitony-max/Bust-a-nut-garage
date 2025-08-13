const vehicles=[
  {year:2012,make:'Ford',model:'F-150',engine:'5.0L V8',vin:'1FTFX1EF1CFAAAAA'},
  {year:2015,make:'Honda',model:'Civic',engine:'1.8L I4',vin:'2HGFB2F50FHBBBBB'},
  {year:2018,make:'Chevrolet',model:'Silverado 1500',engine:'5.3L V8',vin:'3GCUKREC7JGCCCCC'}
];
let threads=[
  {id:1,title:'2008 F-150 • Engine misfire at idle',cat:'Engine'},
  {id:2,title:'2012 Civic • Blower motor not working',cat:'Electrical'},
  {id:3,title:'2015 Silverado • Hard 2–3 shift',cat:'Transmission'}
];
function go(id){document.querySelectorAll('main section').forEach(s=>s.classList.add('hidden'));document.getElementById(id).classList.remove('hidden');if(id==='search'){renderVehicles(vehicles)}if(id==='community'){renderThreads(threads)}}
function gate(target){go(target)}
function renderVehicles(list){const el=document.getElementById('results');el.innerHTML='';list.forEach(v=>{const d=document.createElement('div');d.className='item';d.innerHTML=`<b>${v.year} ${v.make} ${v.model}</b><div class="note">Engine: ${v.engine} • VIN: ${v.vin}</div><div style="margin-top:8px"><button class="btn" onclick='viewVehicle(${JSON.stringify({vin:'VINPLACE'}).replace("VINPLACE",v.vin)})'>Open</button></div>`;el.appendChild(d)})}
function filterVehicles(){const q=document.getElementById('q').value.toLowerCase();renderVehicles(vehicles.filter(v=>(`${v.year} ${v.make} ${v.model}`).toLowerCase().includes(q)))}
function viewVehicle(key){const used=localStorage.getItem('bang_free_used')==='1';const credits=parseInt(localStorage.getItem('bang_ad_credits')||'0',10);if(!used){localStorage.setItem('bang_free_used','1');alert('Enjoy your free vehicle!')}else if(credits>0){localStorage.setItem('bang_ad_credits',String(credits-1));alert('Unlocked with ad credit.')}else{return openModal()}openVehicleDetail(key.vin)}
function openVehicleDetail(vin){const v=vehicles.find(x=>x.vin===vin);if(!v){alert('Vehicle not found');return}document.getElementById('vd-title').textContent=`${v.year} ${v.make} ${v.model}`;document.getElementById('vd-engine').textContent=v.engine;document.getElementById('vd-vin').textContent=v.vin;go('vehicleDetail')}
function openModal(){document.getElementById('modal').classList.remove('hidden')}function closeModal(){document.getElementById('modal').classList.add('hidden')}
function watchAd(){const credits=parseInt(localStorage.getItem('bang_ad_credits')||'0',10);localStorage.setItem('bang_ad_credits',String(credits+1));closeModal();alert('Ad watched. You now have one unlock credit.')}
function renderThreads(list){const el=document.getElementById('threads');el.innerHTML='';list.forEach(t=>{const d=document.createElement('div');d.className='item';d.innerHTML=`<b>${t.title}</b><div class="note">${t.cat}</div><div style='margin-top:8px'><button class="btn" onclick='openThreadDetail(${t.id})'>Open</button></div>`;el.appendChild(d)})}
function filterThreads(){const q=document.getElementById('csearch').value.toLowerCase();renderThreads(threads.filter(t=>t.title.toLowerCase().includes(q)))}
function openThreadDetail(id){const t=threads.find(x=>x.id===id);if(!t){alert('Thread not found');return}document.getElementById('td-title').textContent=t.title;document.getElementById('td-cat').textContent=t.cat;go('threadDetail')}
function fakePost(){const val=document.getElementById('td-reply').value.trim();if(!val){alert('Enter a reply first');return}document.getElementById('td-reply').value='';alert('Reply posted (demo).')}
document.addEventListener('click',e=>{if(e.target&&e.target.id==='vd-spec-link'){go('specSheet')}});
function submitCheckout(){const plan=[...document.getElementsByName('plan')].find(r=>r.checked)?.value||'monthly';const name=document.getElementById('co-name').value.trim();const email=document.getElementById('co-email').value.trim();if(!name||!email){alert('Enter your name and email to continue.');return}alert(`Thanks ${name}! Your ${plan} plan is confirmed (demo).`);go('home')}
function createThread(){const title=document.getElementById('nt-title').value.trim();const cat=document.getElementById('nt-cat').value;const body=document.getElementById('nt-body').value.trim();if(!title||!body){alert('Add a title and details first.');return}const id=(threads[0]?.id||0)+1;threads=[{id,title,cat},...threads];document.getElementById('nt-title').value='';document.getElementById('nt-body').value='';alert('Thread posted (demo).');go('community');renderThreads(threads)}
go('home');