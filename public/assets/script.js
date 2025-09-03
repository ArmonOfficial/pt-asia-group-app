// ================== Firebase Init ==================
const firebaseConfig = {
  apiKey: "AIzaSyAYTHO8SNM3XMAGA-jIkIEBnP6Gbu9iIYQ",
  authDomain: "pt-makmur-moderator.firebaseapp.com",
  projectId: "pt-makmur-moderator",
  storageBucket: "pt-makmur-moderator.firebasestorage.app",
  messagingSenderId: "103427256653",
  appId: "1:103427256653:web:bdeecddbf1492fb3954704"
};

if (firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db   = firebase.firestore();
const googleProvider = new firebase.auth.GoogleAuthProvider();

// ================== Base ==================
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle?.addEventListener('click', ()=>{
  const html = document.documentElement;
  html.setAttribute('data-theme', html.getAttribute('data-theme')==='dark' ? 'light' : 'dark');
});

// Simple SPA view switch
const views = document.querySelectorAll('section[id^="view-"]');
function showView(name){
  views.forEach(v=>v.classList.add('hidden'));
  document.getElementById('view-'+name).classList.remove('hidden');
  document.querySelectorAll('nav.sidebar a').forEach(a=> a.classList.toggle('active', a.dataset.view===name));
}
document.querySelectorAll('nav.sidebar a').forEach(a=> a.addEventListener('click',(e)=>{ 
  e.preventDefault(); 
  showView(a.dataset.view); 
}));

// Tabs on login
document.querySelectorAll('.tab').forEach(btn=> btn.addEventListener('click', ()=>{
  document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.add('hidden'));
  document.getElementById('tab-'+btn.dataset.tab).classList.remove('hidden');
}));

// ================== Elements ==================
const adminEmailEl = document.getElementById('adminEmail');
const logoutBtn = document.getElementById('logoutBtn');
const loginMsg = document.getElementById('loginMsg');

// ================== Auth Listeners ==================
auth.onAuthStateChanged(async (user)=>{
  if(user){
    adminEmailEl.textContent = user.email || user.phoneNumber || 'Moderator';
    logoutBtn.classList.remove('hidden');
    await checkIfAdmin(user);
  } else {
    adminEmailEl.textContent = '';
    logoutBtn.classList.add('hidden');
    showView('login');
  }
});

logoutBtn.addEventListener('click', ()=> auth.signOut());

// ================== Login Methods ==================

// Email/Password
document.getElementById('btnLogin').addEventListener('click', async ()=>{
  loginMsg.textContent='';
  const email = document.getElementById('loginEmail').value.trim();
  const pw = document.getElementById('loginPassword').value;
  if(!email || !pw) return loginMsg.textContent='Isi email & password';
  try{
    const cred = await auth.signInWithEmailAndPassword(email,pw);
    await checkIfAdmin(cred.user);
  }catch(err){
    loginMsg.textContent = err.message;
  }
});

// Reset Password
document.getElementById('btnResetPw').addEventListener('click', async ()=>{
  const email = document.getElementById('loginEmail').value.trim();
  if(!email) return loginMsg.textContent = 'Masukkan email untuk reset';
  try{ 
    await auth.sendPasswordResetEmail(email); 
    loginMsg.style.color='lightgreen'; 
    loginMsg.textContent='Link reset dikirim'; 
  }catch(e){ 
    loginMsg.style.color='tomato'; 
    loginMsg.textContent=e.message; 
  }
});

// Google Sign-In
document.getElementById('btnGoogle').addEventListener('click', async ()=>{
  loginMsg.textContent='';
  try{ 
    const cred = await auth.signInWithPopup(googleProvider); 
    await checkIfAdmin(cred.user); 
  }
  catch(e){ loginMsg.textContent = e.message; }
});

// Phone (SMS OTP)
let confirmationResult = null;
window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha', { size: 'normal' });
document.getElementById('btnPhoneSend').addEventListener('click', async ()=>{
  const phone = document.getElementById('phoneNumber').value.trim();
  if(!phone) return loginMsg.textContent='Masukkan nomor (format +62...)';
  try{ 
    confirmationResult = await auth.signInWithPhoneNumber(phone, window.recaptchaVerifier);
    document.getElementById('otpArea').classList.remove('hidden');
    loginMsg.style.color='inherit'; 
    loginMsg.textContent='OTP dikirim via SMS';
  }catch(e){ loginMsg.textContent = e.message; }
});
document.getElementById('btnPhoneVerify').addEventListener('click', async ()=>{
  const code = document.getElementById('otpCode').value.trim();
  if(!code || !confirmationResult) return;
  try{ 
    const cred = await confirmationResult.confirm(code); 
    await checkIfAdmin(cred.user); 
  }
  catch(e){ loginMsg.textContent = e.message; }
});

// ================== Admin Gate ==================
async function checkIfAdmin(user){
  try{
    const q = await db.collection('admins').where('email','==', user.email || '').get();
    const phoneQ = user.phoneNumber ? await db.collection('admins').where('phone','==', user.phoneNumber).get() : { empty:true };
    if(q.empty && phoneQ.empty){
      await auth.signOut();
      loginMsg.style.color='tomato';
      loginMsg.textContent='Akun ini tidak memiliki akses moderator.';
      return;
    }
    loginMsg.textContent='';
    showView('dashboard');
    loadOverview(); loadUsers(); loadAttendance(); loadFinance(); loadRecentLogs();
  }catch(err){
    console.error(err);
    loginMsg.textContent='Error verifikasi admin.';
  }
}

// ================== Dashboard & Data ==================
async function loadOverview(){
  const usersSnap = await db.collection('users').get();
  document.getElementById('statCountUsers').textContent = usersSnap.size;
  const ships = new Set();
  usersSnap.forEach(d=>{ const x=d.data(); if(x.ship) ships.add(x.ship); });
  document.getElementById('statShips').textContent = ships.size;
  const now=new Date(); const y=now.getFullYear(), m=now.getMonth()+1;
  const f = await db.collection('finances').where('year','==',y).where('month','==',m).get();
  let sum=0; f.forEach(d=> sum += (d.data().amount||0));
  document.getElementById('statProfit').textContent = 'Rp '+sum.toLocaleString('id-ID');
}

async function loadRecentLogs(){
  const el = document.getElementById('recentLogs');
  const snap = await db.collection('logs').orderBy('ts','desc').limit(8).get();
  if(snap.empty) return el.textContent='—';
  let html='<ul class="small">';
  snap.forEach(d=>{ const o=d.data(); html+=`<li>${new Date(o.ts).toLocaleString()} — ${o.msg}</li>`; });
  html+='</ul>'; el.innerHTML=html;
}

// ================== Users ==================
const tblUsers = document.querySelector('#tblUsers tbody');
document.getElementById('btnAddUser').addEventListener('click', ()=> openUserModal());

async function loadUsers(){
  tblUsers.innerHTML='<tr><td colspan="5">Loading...</td></tr>';
  const snap = await db.collection('users').orderBy('name').get();
  if(snap.empty) return tblUsers.innerHTML='<tr><td colspan="5">Belum ada data</td></tr>';
  tblUsers.innerHTML='';
  snap.forEach(doc=>{
    const d=doc.data();
    const tr=document.createElement('tr');
    tr.innerHTML = `
      <td>${d.name||'—'}</td>
      <td>${d.email||d.phone||'—'}</td>
      <td>${d.origin||'—'}</td>
      <td>${d.status||'—'}</td>
      <td>
        <button class="btn btn-ghost" onclick="editUser('${doc.id}')">Edit</button>
        <button class="btn btn-primary" style="background:#ff6b6b" onclick="deleteUser('${doc.id}')">Hapus</button>
      </td>`;
    tblUsers.appendChild(tr);
  });
}

async function openUserModal(id){
  const isEdit = !!id;
  let current = null;
  if(isEdit) current = (await db.collection('users').doc(id).get()).data();
  const name = prompt((isEdit?'Edit':'Tambah')+' nama', current?.name||'');
  if(!name) return;
  const contact = prompt('Nomor WA / Email', current?.email||current?.phone||'');
  if(!contact) return;
  if(isEdit){
    await db.collection('users').doc(id).update({ name, email: contact });
    await addLog(`Edit ABK: ${name}`);
  } else {
    await db.collection('users').add({ name, email: contact, createdAt: Date.now() });
    await addLog(`Tambah ABK: ${name}`);
  }
  loadUsers();
}
window.editUser = (id)=> openUserModal(id);
window.deleteUser = async (id)=>{
  if(!confirm('Hapus data ABK ini?')) return;
  const doc = await db.collection('users').doc(id).get();
  await db.collection('users').doc(id).delete();
  await addLog('Hapus ABK: '+(doc.data()?.name||'—'));
  loadUsers();
};

// ================== Attendance ==================
const tblAttendance = document.querySelector('#tblAttendance tbody');
async function loadAttendance(){
  tblAttendance.innerHTML='<tr><td colspan="4">Loading...</td></tr>';
  const snap = await db.collection('attendance').orderBy('ts','desc').limit(80).get();
  if(snap.empty) return tblAttendance.innerHTML='<tr><td colspan="4">Belum ada data</td></tr>';
  tblAttendance.innerHTML='';
  snap.forEach(d=>{
    const r=d.data();
    const tr=document.createElement('tr');
    tr.innerHTML = `
      <td>${r.name||r.userName||'—'}</td>
      <td>${r.type}</td>
      <td>${new Date(r.ts).toLocaleString()}</td>
      <td>${r.lat? r.lat.toFixed(5)+', '+r.lng.toFixed(5) : '—'}</td>`;
    tblAttendance.appendChild(tr);
  });
};

// ================== Finance ==================
const tblFinance = document.querySelector('#tblFinance tbody');
async function loadFinance(){
  const snap = await db.collection('finances').orderBy('ts','desc').limit(80).get();
  tblFinance.innerHTML = snap.empty ? '<tr><td colspan="4">Belum ada data</td></tr>' : '';
  snap.forEach(d=>{
    const o=d.data();
    const tr=document.createElement('tr');
    tr.innerHTML = `<td>${new Date(o.ts).toLocaleDateString()}</td><td>${o.type}</td><td>${o.desc||'—'}</td><td>Rp ${Number(o.amount||0).toLocaleString('id-ID')}</td>`;
    tblFinance.appendChild(tr);
  });
}
document.getElementById('btnAddFinance').addEventListener('click', async ()=>{
  const type = prompt('Tipe (income/expense)','income'); if(!type) return;
  const desc = prompt('Deskripsi','Laporan'); if(desc===null) return;
  const amount = Number(prompt('Jumlah (angka saja)','0')); if(isNaN(amount)) return alert('Jumlah tidak valid');
  const now=new Date();
  await db.collection('finances').add({ type, desc, amount, ts: now.getTime(), year: now.getFullYear(), month: now.getMonth()+1 });
  await addLog(`Tambah finance: ${type} Rp ${amount}`);
  loadFinance(); loadOverview();
});

// ================== Logs & Backup ==================
async function addLog(msg){ await db.collection('logs').add({ msg, ts: Date.now() }); }

async function exportCollectionToCSV(collectionName, filename){
  const snap = await db.collection(collectionName).get();
  if(snap.empty) return alert('Tidak ada data');
  const rows=[]; snap.forEach(d=> rows.push(Object.assign({id:d.id}, d.data())));
  const keys = Object.keys(rows[0]);
  const csv = [keys.join(',')].concat(rows.map(r => keys.map(k => `"${(r[k]??'').toString().replace(/"/g,'""')}"`).join(','))).join('\n');
  downloadText(csv, filename);
}

function downloadText(text, filename){
  const blob = new Blob([text], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); 
  a.href=url; 
  a.download=filename; 
  document.body.appendChild(a); 
  a.click(); 
  a.remove(); 
  URL.revokeObjectURL(url);
}

document.getElementById('exportUsers').addEventListener('click', ()=> exportCollectionToCSV('users','users_export.csv'));
document.getElementById('exportFinance').addEventListener('click', ()=> exportCollectionToCSV('finances','finance_export.csv'));
document.getElementById('backupBtn').addEventListener('click', async ()=>{
  await exportCollectionToCSV('users','backup_users.csv');
  await exportCollectionToCSV('attendance','backup_attendance.csv');
  await exportCollectionToCSV('finances','backup_finances.csv');
  alert('Backup selesai (downloaded)');
});

// ================== Refresh Buttons ==================
document.getElementById('refreshOverview').addEventListener('click', ()=> loadOverview());
document.getElementById('btnAttendanceRefresh').addEventListener('click', ()=> loadAttendance());

// ================== Start ==================
showView('login');