/* Bản trên web: đăng nhập và lưu dữ liệu bằng Supabase. js/luu-server.js gọi moTaiKhoan().
   Mỗi tài khoản chỉ thấy dữ liệu của mình; database tự chặn theo supabase/cai-dat.sql. */
window.moTaiKhoan=async()=>{
const {url,key}=window.CAU_HINH;
await new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/thu-vien/supabase-2.121.0.js';s.onload=ok;s.onerror=()=>no(new Error('Không tải được thư viện'));document.head.append(s)});
const sb=window.supabase.createClient(url,key),home=location.origin+location.pathname+location.search;
let ses=null,recover=false,wake=()=>{},gone=()=>{};
sb.auth.onAuthStateChange((e,s)=>{const old=ses?.user.id;ses=s;if(e==='PASSWORD_RECOVERY')recover=true;if(old&&old!==s?.user.id)gone();wake()});
ses=(await sb.auth.getSession()).data.session;

/* ---------- màn hình đăng nhập ---------- */
const el=(t,p={},...k)=>{const e=document.createElement(t);Object.assign(e,p);e.append(...k);return e};
const LOI={invalid_credentials:'Email hoặc mật khẩu chưa đúng.',email_not_confirmed:'Email chưa được xác nhận. Hãy mở thư xác nhận trong hộp thư, kể cả mục Spam.',user_already_exists:'Email này đã có tài khoản. Hãy đăng nhập.',email_exists:'Email này đã có tài khoản. Hãy đăng nhập.',weak_password:'Mật khẩu quá dễ đoán. Hãy chọn mật khẩu dài hơn.',over_email_send_rate_limit:'Hệ thống đã gửi quá nhiều thư. Hãy thử lại sau ít phút.',over_request_rate_limit:'Bạn thử quá nhiều lần. Hãy đợi vài phút.',same_password:'Mật khẩu mới phải khác mật khẩu cũ.',signup_disabled:'Trang đang tạm ngừng nhận tài khoản mới.',email_address_invalid:'Email này không hợp lệ.'};
const loi=e=>LOI[e.code]||(e.name==='AuthRetryableFetchError'?'Không nối được với máy chủ. Hãy kiểm tra mạng.':'Chưa thực hiện được. Hãy thử lại.');
const MODES={vao:['Đăng nhập','Đăng nhập'],moi:['Tạo tài khoản','Tạo tài khoản'],quen:['Quên mật khẩu','Gửi thư đặt lại'],doi:['Đặt mật khẩu mới','Lưu mật khẩu']};
const login=()=>new Promise(done=>{
 const box=el('div',{id:'dang-nhap'});document.body.append(box);
 const draw=(m,text='',mail='')=>{const[title,action]=MODES[m];
  const email=el('input',{id:'dn-email',type:'email',required:true,autocomplete:'email',value:mail}),pass=el('input',{id:'dn-pass',type:'password',required:true,minLength:m==='vao'?1:8,autocomplete:m==='vao'?'current-password':'new-password'});
  const msg=el('p',{className:'dn-msg'},text);msg.setAttribute('role','status');const ok=el('button',{className:'main',type:'submit'},action);
  const link=(t,to)=>el('button',{type:'button',className:'link',onclick:()=>draw(to,'',email.value)},t);
  const form=el('form',{},el('h1',{},"Hanni's English"),el('h2',{},title),
   ...(m==='doi'?[]:[el('label',{htmlFor:'dn-email'},'Email'),email]),
   ...(m==='quen'?[]:[el('label',{htmlFor:'dn-pass'},m==='vao'?'Mật khẩu':'Mật khẩu (ít nhất 8 ký tự)'),pass]),msg,ok,
   el('div',{className:'dn-links'},...(m==='vao'?[link('Tạo tài khoản mới','moi'),link('Quên mật khẩu?','quen')]:m==='doi'?[]:[link('Quay lại đăng nhập','vao')])));
  form.onsubmit=async e=>{e.preventDefault();ok.disabled=true;msg.textContent='Đang xử lý…';const mail=email.value.trim();let r;
   try{r=m==='vao'?await sb.auth.signInWithPassword({email:mail,password:pass.value}):m==='moi'?await sb.auth.signUp({email:mail,password:pass.value,options:{emailRedirectTo:home}}):m==='quen'?await sb.auth.resetPasswordForEmail(mail,{redirectTo:home}):await sb.auth.updateUser({password:pass.value})}catch(x){r={error:x}}
   ok.disabled=false;if(r.error){msg.textContent=loi(r.error);return}
   if(m==='quen')return draw('vao','Nếu email này có tài khoản, thư đặt lại mật khẩu đã được gửi. Hãy xem cả mục Spam.',mail);
   if(m==='moi'&&!r.data.session)return draw('vao','Đã gửi thư xác nhận. Hãy bấm vào liên kết trong thư rồi đăng nhập. Nếu không thấy, xem mục Spam hoặc thử đăng nhập vì email có thể đã có tài khoản.',mail);
   if(m==='doi')recover=false;ses=r.data.session||ses;finish()};
  box.replaceChildren(form);(m==='doi'||mail&&m==='vao'?pass:email).focus()};
 const finish=()=>{if(!ses||recover)return;wake=()=>{};box.remove();done()};
 wake=()=>recover&&!box.querySelector('[data-doi]')?(box.dataset.doi='1',draw('doi')):finish();
 draw(recover?'doi':'vao')});
if(!ses||recover)await login();

/* ---------- kho dữ liệu ---------- */
const uid=ses.user.id,now=()=>new Date().toISOString(),ck=r=>{if(r.error)throw Object.assign(new Error(r.error.message),{code:'server'});return r.data};
return{uid,email:ses.user.email,
 state:async()=>Object.fromEntries(ck(await sb.from('app_state').select('key,value')).map(r=>[r.key,r.value])),
 /* last: trang đang đóng, nên gọi thẳng fetch với keepalive để trình duyệt gửi nốt */
 putState:async(k,v,last)=>{const row={user_id:uid,key:k,value:v,updated_at:now()};
  if(!last)return ck(await sb.from('app_state').upsert(row));
  await fetch(url.replace(/\/$/,'')+'/rest/v1/app_state',{method:'POST',keepalive:true,headers:{apikey:key,authorization:'Bearer '+ses?.access_token,'content-type':'application/json',prefer:'resolution=merge-duplicates'},body:JSON.stringify(row)})},
 list:async c=>ck(await sb.from('documents').select('id,data').eq('collection',c).order('updated_at',{ascending:false}).limit(1000)),
 put:async(c,id,data)=>ck(await sb.from('documents').upsert({user_id:uid,collection:c,id,data,updated_at:now()})),
 del:async(c,id)=>ck(await sb.from('documents').delete().eq('collection',c).eq('id',id)),
 onGone:f=>gone=f,
 out:async()=>{gone=()=>{};await sb.auth.signOut({scope:'local'})}}};
