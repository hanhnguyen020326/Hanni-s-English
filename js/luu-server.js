/* Chọn nơi lưu dữ liệu, chép dữ liệu về trình duyệt, rồi mới nạp app (các dòng type="app" trong index.html).
   - localhost (chay-app.bat): server/index.js và SQLite trên máy.
   - trên web, khi js/cau-hinh.js đã điền: Supabase, có đăng nhập (js/tai-khoan.js).
   - claude.ai: dùng kho dữ liệu có sẵn ở đó.
   Hai phần: 1. localStorage: mọi khóa của app được gửi đi sau khi thay đổi.
   2. window.mayChu.use('db'): cùng cách gọi với kho dữ liệu của claude.ai, nên app không cần đổi. */
(async()=>{
const PRE='vo-tieng-anh-1',DIRTY='hanni-chua-luu',OWNER='hanni-tai-khoan';
const chay=()=>{for(const x of document.querySelectorAll('script[type=app]')){const s=document.createElement('script');s.src=x.getAttribute('src');s.async=false;document.body.append(s)}};
const note=t=>{const d=document.createElement('div');d.setAttribute('role','alert');d.className='canh-bao';d.textContent=t;document.body.prepend(d)};
if(window.claude)return chay();
if(location.protocol==='file:'){note('Đang mở trực tiếp file index.html nên dữ liệu không lưu vào database. Hãy mở bằng chay-app.bat.');return chay()}

/* ---------- nơi lưu ---------- */
const api=async(m,p,o)=>{const get=m!=='PUT',r=await fetch('/api/'+p+(get&&o?'?'+new URLSearchParams(o):''),get?{method:m}:{method:m,headers:{'content-type':'application/json'},body:JSON.stringify(o),keepalive:!!o.last});if(!r.ok)throw Object.assign(new Error('Server trả về '+r.status),{code:'server'});return r.json()};
const MAY={uid:'may',state:()=>api('GET','state'),putState:(key,value,last)=>api('PUT','state',{key,value,last}),list:c=>api('GET','documents',{collection:c}),put:(collection,id,data)=>api('PUT','documents',{collection,id,data}),del:(collection,id)=>api('DELETE','documents',{collection,id})};
const local=['localhost','127.0.0.1'].includes(location.hostname),web=!local&&!!(window.CAU_HINH?.url&&window.CAU_HINH.key);
let kho,state;
try{kho=web?await window.moTaiKhoan():MAY;state=await kho.state()}
catch(e){console.error(e);
 /* Trên web không cho học khi chưa tải được dữ liệu, để bản cũ không ghi đè bản mới */
 if(web){const b=document.createElement('button');b.textContent='Thử lại';b.onclick=()=>location.reload();note('Không tải được dữ liệu của bạn. Hãy kiểm tra mạng. ');document.querySelector('.canh-bao').append(b);return}
 note(local?'Không nối được với server, nên dữ liệu chỉ lưu tạm trong trình duyệt này.':'Trang này chưa có database, nên dữ liệu chỉ lưu tạm trong trình duyệt này.');return chay()}

/* ---------- 1. trạng thái trong localStorage ---------- */
const raw=Storage.prototype.setItem,put=(k,v)=>raw.call(localStorage,k,v);
const mine=k=>k.startsWith(PRE);
/* Máy dùng chung: tài khoản khác đăng nhập thì bỏ dữ liệu của tài khoản trước */
const wipe=()=>{for(const k of Object.keys(localStorage))if(mine(k)||k===DIRTY)localStorage.removeItem(k)};
const owner=localStorage.getItem(OWNER);if(web&&owner&&owner!==kho.uid)wipe();if(web)put(OWNER,kho.uid);
/* dirty: khóa đã đổi mà server chưa nhận. Giữ trong localStorage để lần mở sau gửi lại */
let dirty;try{dirty=new Set(JSON.parse(localStorage.getItem(DIRTY)||'[]'))}catch{dirty=new Set()}
const mark=()=>put(DIRTY,JSON.stringify([...dirty]));
for(const k in state)if(mine(k)&&!dirty.has(k))put(k,state[k]);
for(const k of Object.keys(localStorage))if(mine(k)&&!(k in state))dirty.add(k);
let timer,busy=false,closing=false,ended=false;
const send=(k,v,last)=>kho.putState(k,v,last);
const push=async()=>{if(ended)return;if(busy)return later();busy=true;let bad=false;
 for(const k of[...dirty]){const v=localStorage.getItem(k);if(v==null){dirty.delete(k);continue}
  try{await send(k,v);if(localStorage.getItem(k)===v)dirty.delete(k)}catch{bad=true}}
 mark();busy=false;if(dirty.size)later(bad?5000:400)};
const later=(ms=400)=>{clearTimeout(timer);timer=setTimeout(push,ms)};
Storage.prototype.setItem=function(k,v){if(ended&&this===localStorage&&mine(String(k)))return;raw.call(this,k,v);if(this===localStorage&&mine(String(k))){dirty.add(String(k));mark();closing?send(String(k),String(v),true).catch(()=>{}):later()}};
/* Khi đóng trang: gửi nốt. Trình duyệt chỉ cho gửi gói nhỏ lúc này; gói lớn vẫn còn trong dirty cho lần mở sau */
const bye=()=>{if(ended)return;for(const k of dirty){const v=localStorage.getItem(k);if(v!=null)send(k,v,true).catch(()=>{})}};
/* App lưu lần cuối trong pagehide của nó, chạy sau hàm này: closing cho phép gửi ngay lúc đó */
addEventListener('pagehide',()=>{closing=true;bye()});addEventListener('pageshow',()=>closing=false);
if(dirty.size){mark();later()}

/* ---------- 2. kho dữ liệu: hồ sơ, nhật ký, sổ tay, lịch ---------- */
const cols=new Map();
const col=p=>{let c=cols.get(p);if(!c){c={docs:new Map(),subs:new Set()};c.ready=kho.list(p).then(a=>{for(const x of a)c.docs.set(x.id,x.data)});c.ready.catch(()=>cols.delete(p));cols.set(p,c)}return c};
const tell=c=>{for(const f of[...c.subs])f()};
const query=(p,ord,lim)=>({orderBy:(f,d)=>query(p,[f,d],lim),limit:n=>query(p,ord,n),
 onSnapshot(ok,fail){const c=col(p);let live=true;const f=()=>{if(!live)return;let a=[...c.docs];if(ord){const s=ord[1]==='desc'?-1:1;a.sort((x,y)=>s*((+x[1][ord[0]]||0)-(+y[1][ord[0]]||0)))}if(lim)a=a.slice(0,lim);
   ok({docs:a.map(([id,d])=>({id,data:()=>structuredClone(d)})),empty:!a.length,metadata:{fromCache:false}})};
  c.ready.then(()=>{if(live){c.subs.add(f);f()}},e=>live&&fail?.(e));return()=>{live=false;c.subs.delete(f)}}});
const doc=path=>{const i=path.lastIndexOf('/'),p=path.slice(0,i),id=path.slice(i+1);return{
 async set(d){const data=JSON.parse(JSON.stringify(d));await kho.put(p,id,data);const c=cols.get(p);if(c){await c.ready;c.docs.set(id,data);tell(c)}},
 async delete(){await kho.del(p,id);const c=cols.get(p);if(c){await c.ready;c.docs.delete(id);tell(c)}}}};
const dv={db:{doc,collection:p=>query(p)},user:{id:async()=>'nha'}};
window.mayChu={web,use:async n=>dv[n]||null};
if(web){
 /* ended: chặn app ghi lại dữ liệu cũ vào trình duyệt trong lúc trang tải lại */
 kho.onGone(()=>{ended=true;location.reload()});
 const b=document.createElement('button');b.type='button';b.id='dang-xuat';b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/></svg><span>Đăng xuất</span>';b.setAttribute('aria-label','Đăng xuất');b.title='Đăng xuất '+kho.email;
 b.onclick=async()=>{b.disabled=true;for(let i=0;i<15&&(i<2||dirty.size||busy);i++)await new Promise(r=>setTimeout(r,300));
  if(dirty.size&&!confirm('Một phần bài vừa làm chưa gửi được lên mạng và sẽ mất nếu đăng xuất. Vẫn đăng xuất?')){b.disabled=false;return}
  ended=true;await kho.out();wipe();localStorage.removeItem(OWNER);location.reload()};
 document.getElementById('vc').after(b)}
chay();
})();
