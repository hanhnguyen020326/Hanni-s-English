/* ---------- hồ sơ và phân quyền ----------
   Mọi hồ sơ nằm trong cùng một tài khoản Claude. Vai trò: qt = quản trị, lon = người lớn, be = bé.
   Hồ sơ 'me' là hồ sơ chính: giữ dữ liệu cũ, luôn là quản trị, không xóa được.
   Mã PIN chỉ ngăn bấm nhầm hồ sơ, không phải bảo mật: ai dùng được tài khoản Claude này đều đọc được dữ liệu. */
const ROLE={qt:['Quản trị','Học mọi phần, thêm hồ sơ, đổi quyền, xem số liệu của cả nhà'],lon:['Người lớn','Học mọi phần, chỉ sửa được hồ sơ của mình'],be:['Bé','Chỉ vào thế giới cho bé, ở các cấp được mở']};
const FACES=['🦊','🐰','🐻','🐼','🦁','🐸','🐵','🦄','🐶','🐱','🐨','🐧','👩','👨','👵','👴'],FCOL=['#ffd9b8','#ffd9e2','#ead9c4','#dfe6ee','#ffe7a3','#cdeec4','#ecd9c6','#e6dcff'];
const MAXP=20;
const ME0={id:'me',n:'Hồ sơ chính',a:'👩',r:'qt',ai:true};
const all=()=>{const l=P.l.some(p=>p.id==='me')?P.l:[ME0,...P.l];return[...l].sort((a,b)=>(a.id==='me'?0:+a.at||1)-(b.id==='me'?0:+b.at||1))};
const act=()=>all().filter(p=>!p.off),meP=()=>all().find(p=>p.id===PID)||ME0,roleOf=p=>p.id==='me'?'qt':ROLE[p.r]?p.r:'be';
const lvOf=p=>{const a=Object.keys(KLV).filter(k=>Array.isArray(p.lv)&&p.lv.includes(k));return a.length?a:['st']};
const may=x=>{const p=meP(),r=roleOf(p);return x==='admin'?r==='qt':x==='adult'?r!=='be':x==='ai'?r!=='be'&&p.ai!==false:false};
const kMay=k=>may('adult')||lvOf(meP()).includes(k);
/* Hồ sơ bé luôn ở trong thế giới cho bé, đúng cấp được mở */
const fixKid=()=>{if(!may('adult')&&!lvOf(meP()).includes(S.kid)){S.kid=lvOf(meP())[0];save()}};
let AI0=null,AI0off=false;const syncAI=()=>{AI=may('ai')?AI0:null;aiOff=AI0off};
const pinHash=async(id,pin)=>{const t='he|'+id+'|'+pin;try{return[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{let n=7;for(const c of t)n=(n*31+c.charCodeAt(0))>>>0;return'f'+n}};

/* ----- lưu danh sách và số liệu ----- */
const cacheP=()=>{try{localStorage.setItem(KEY+'-ho-so',JSON.stringify({l:P.l,st:P.st}))}catch{}};
const putP=async p=>{const i=P.l.findIndex(x=>x.id===p.id);i<0?P.l.push(p):P.l[i]=p;cacheP();syncAI();face();if(DB){const{id,...d}=p;try{await DB.doc(ROOT+'/lists/profiles/'+id).set(d)}catch{toast('Chưa lưu được hồ sơ lên tài khoản. Hãy thử lại.');return false}}return true};
const today0=()=>back(0);
const statNow=()=>{const L=lists.log,sc=L.filter(x=>SKILL[x.kind]&&Number.isFinite(+x.score)).slice().sort((a,b)=>b.at-a.at).slice(0,10),kd=S.kd||[],ds=new Set([...L.map(x=>day(x.at)),...kd]);let sk=0;
 if(!may('adult')){let i=ds.has(back(0))?0:1;while(ds.has(back(i))){sk++;i++}}else sk=L.length?streak():0;
 return{n:L.length,av:sc.length?Math.round(sc.reduce((a,x)=>a+ +x.score,0)/sc.length*10)/10:null,sk,d7:[0,1,2,3,4,5,6].filter(i=>ds.has(back(i))).length,last:Math.max(0,...L.map(x=>+x.at||0),+S.kat||0),stars:kTotal(),kd:kd.slice(-60),at:Date.now()}};
let statT=0;const statSave=async()=>{clearTimeout(statT);statT=0;if(DB&&!LD)return;const x=statNow(),id=PID;P.st[id]=x;cacheP();if(DB)try{await DB.doc(ROOT+'/lists/stats/'+id).set(x)}catch{}};
const statLater=()=>{clearTimeout(statT);statT=setTimeout(statSave,1200)};
/* Ghi ngày bé có chơi, vì trò của bé không nằm trong nhật ký bài làm */
const kDay=()=>{const d=today0();S.kat=Date.now();S.kd=[...new Set([...(S.kd||[]),d])].slice(-60);statLater()};

/* ----- nối với tài khoản ----- */
let subs=[];
const openDB=()=>{subs.forEach(f=>f());subs=[];LD=false;base=PID==='me'?ROOT:ROOT+'/hs/'+PID;const seen=new Set(),db=DB;
 const timer=setTimeout(()=>{toast('Chưa tải được Sổ tay. Trang vẫn đang thử lại.');readyOK()},10000);
 subs.push(()=>clearTimeout(timer),db.collection(planPath()).onSnapshot(gotPlan,()=>{}),db.collection(kCol()).onSnapshot(gotKids,()=>{}));
 for(const k of['log','notes'])subs.push(db.collection(path(k)).orderBy('at','desc').limit(1000).onSnapshot(s=>{lists[k]=s.docs.map(d=>({...d.data(),id:d.id}));if(!s.metadata.fromCache){seen.add(k);if(seen.size===2){LD=true;clearTimeout(timer);readyOK()}}if(tab==='so-tay'||tab==='hom-nay'&&(!S.td||S.td.done||S.td.day!==back(0)))render()},()=>{clearTimeout(timer);readyOK();toast('Mất kết nối với Sổ tay. Hãy tải lại trang.')}))};
const watchP=()=>{DB.collection(ROOT+'/lists/profiles').onSnapshot(s=>{if(s.metadata.fromCache&&s.empty)return;
  if(s.empty&&P.l.length){P.l.forEach(p=>putP(p));return}
  P.l=s.docs.map(d=>({...d.data(),id:d.id}));cacheP();syncAI();face();
  if(meP().id!==PID||meP().off||act().length>1&&!W.in){W.in=false;if(!W.v)openWho()}
  else if(!W.v)S.kid||!may('adult')?(fixKid(),kMode()):idleP()&&render();
  if(W.v==='pick'||W.v==='manage')drawWho()},()=>{});
 DB.collection(ROOT+'/lists/stats').onSnapshot(s=>{for(const d of s.docs)P.st[d.id]=d.data();const o=P.st[PID];if(o?.kd?.some(x=>!(S.kd||[]).includes(x))){S.kd=[...new Set([...(S.kd||[]),...o.kd])].sort((a,b)=>a-b).slice(-60);S.kat=Math.max(+S.kat||0,+o.last||0);save()}cacheP();if(W.v==='manage')drawWho()},()=>{})};
const idleP=()=>!M&&!Object.values(busy).some(Boolean);

/* Đổi hồ sơ: chờ mọi thứ của hồ sơ cũ lưu xong rồi mới đổi vùng dữ liệu, để bài không lẫn sang người khác */
const switchTo=async id=>{if(id===PID)return true;if(Object.values(busy).some(Boolean)){toast('Đang chấm bài. Hãy đợi xong rồi đổi hồ sơ.');return false}
 if(M){D?.stop().catch(()=>{});M=null}hush();clearTimeout(K.tm);
 const t0=Date.now();while(PEND||Date.now()-TCH<1800){if(Date.now()-t0>8000){toast('Bài vừa làm chưa lưu xong. Hãy thử lại sau vài giây.');return false}await new Promise(r=>setTimeout(r,120))}
 if(statT)await statSave();clearTimeout(saveT);flush();
 PID=id;try{localStorage.setItem(KEY+'-ai',id)}catch{}
 S=loadS();lists.log=[];lists.notes=[];shadow=null;open=null;find='';pday=null;loaded=false;for(const k in dayT)delete dayT[k];
 Object.assign(K,{v:'map',t:null,g:'',R:null,sg:null,sel:null,msg:'',o:null});newReady();
 if(DB)openDB();else{lists.log=S.log;lists.notes=S.notes;readyOK()}
 ready.then(()=>{loaded=true;if(!W.v)render();else if(W.v==='manage')drawWho()});syncAI();tab='hom-nay';if(location.hash.length>1)history.replaceState(null,'',location.pathname+location.search);return true};

/* ----- màn hình ----- */
const W={v:'',p:null,next:'',in:false,bad:0,till:0,msg:'',wait:false};
const face=()=>{const p=meP(),b=$('pf');b.replaceChildren(h('span',{'aria-hidden':'true',class:'kemo'},p.a),h('span',{class:'nm'},P.l.length?p.n:'Hồ sơ'));b.title='Đổi hoặc quản lý hồ sơ';b.setAttribute('aria-label','Hồ sơ: '+p.n+'. Đổi hoặc quản lý')};
const openWho=(v='pick',p=null)=>{if(M){D?.stop().catch(()=>{});M=null}hush();Object.assign(W,{v,p,msg:'',wait:false});drawWho(true)};
const closeWho=()=>{W.v='';W.next='';$('who').hidden=true;for(const e of[document.querySelector('.wrap'),$('kids')])e.inert=false;document.documentElement.style.overflow='';fixKid();$('lv').value=S.lv;rain();sfxBtn();face();kMode();if(!S.kid)render()};
const enter=async(p,ok)=>{if(p.pin&&!ok&&!(p.id===PID&&W.in))return openWho('pin',p);W.wait=true;drawWho();if(!await switchTo(p.id)){W.wait=false;return drawWho()}W.wait=false;W.in=true;
 if(W.next==='manage'&&may('admin')){W.next='';return openWho('manage')}closeWho()};
const toManage=()=>{if(W.in&&may('admin')||act().length<2)return W.in=true,openWho('manage');W.next='manage';const a=act().filter(p=>roleOf(p)==='qt');a.length===1?enter(a[0]):drawWho(true)};
const avatar=(p,c='')=>{const e=h('span',{class:'av '+c,'aria-hidden':'true'},h('span',{class:'kemo'},p.a||'🦊'));e.style.background=FCOL[Math.max(0,FACES.indexOf(p.a))%FCOL.length];return e};
const wh=t=>h('h2',{tabIndex:-1,style:'outline:0'},t);
const digits=(id,l)=>{const i=h('input',{id,type:'password',inputMode:'numeric',autocomplete:'off',maxLength:4,'aria-label':l,placeholder:'4 chữ số'});i.addEventListener('input',()=>i.value=i.value.replace(/\D/g,''));return i};

const pickView=()=>{const l=W.next?act().filter(p=>roleOf(p)==='qt'):act();return[wh(W.wait?'Đang mở hồ sơ…':W.next?'Chọn hồ sơ quản trị':'Ai đang học?'),
 h('div',{class:'tiles'},l.map(p=>btn([avatar(p,'xl'),h('b',{},p.n),h('small',{},(p.pin?'🔒 ':'')+ROLE[roleOf(p)][0])],()=>enter(p),'tile',{disabled:W.wait}))),
 h('div',{class:'row mid'},W.next?btn('Quay lại',()=>{W.next='';drawWho(true)}):btn('Quản lý hồ sơ',toManage,'',{disabled:W.wait}),W.in&&!W.next&&btn('Đóng',closeWho,'link'))]};

const DAY1=864e5,pinView=()=>{const p=W.p,i=digits('pin','Mã PIN của '+p.n),qt=roleOf(p)==='qt',due=p.rs&&Date.now()-p.rs>DAY1;
 const go=async e=>{e.preventDefault();if(Date.now()<W.till)return say2(`Sai nhiều lần. Đợi ${Math.ceil((W.till-Date.now())/1000)} giây rồi thử lại.`);
  if(await pinHash(p.id,i.value)===p.pin){W.bad=0;if(p.rs){const at=p.rs;await putP({...p,rs:0});toast('Có người đã bấm "Quên mã PIN" lúc '+new Date(at).toLocaleString('vi-VN')+'.')}return enter(p,true)}
  i.value='';if(++W.bad>=5){W.bad=0;W.till=Date.now()+30000}say2('Mã PIN chưa đúng.');i.focus()};
 const m=h('p',{role:'status',class:'nope'}),say2=t=>m.textContent=t;
 return[avatar(p,'xl'),wh(p.n),h('form',{class:'row mid',on:{submit:go}},i,h('button',{class:'main'},'Vào')),m,
  due?h('div',{},h('p',{},'Đã qua 24 giờ từ khi báo quên mã PIN.'),btn('Gỡ mã PIN và vào',async()=>{const q={...p,pin:'',rs:0};await putP(q);enter(q,true)},'main'))
   :p.rs?h('p',{class:'soft'},'Đã báo quên mã PIN. Bạn gỡ được mã sau '+new Date(p.rs+DAY1).toLocaleString('vi-VN')+'.')
   :btn('Quên mã PIN',async()=>{if(!qt)return say2('Nhờ người quản trị đặt lại mã trong Quản lý hồ sơ.');W.p={...p,rs:Date.now()};await putP(W.p);drawWho(true)},'link'),
  btn('Quay lại',()=>{W.next='';openWho()})]};

const ago=t=>{if(!t)return'Chưa học';const n=Math.round((back(0)-day(t))/DAY1);return n<=0?'Hôm nay':n===1?'Hôm qua':n+' ngày trước'};
const cells=(p,x)=>{const c=roleOf(p)==='be'?[['Sao',x.stars],['7 ngày qua',x.d7+' ngày'],['Chuỗi',x.sk+' ngày'],['Lần cuối',ago(x.last)]]:[['Bài đã làm',x.n>=1000?'1000+':x.n],['Điểm gần đây',x.av??'–'],['7 ngày qua',x.d7+' ngày'],['Chuỗi',x.sk+' ngày'],['Lần cuối',ago(x.last)]];
 /* Số liệu lưu từ trước: chuỗi và số ngày chỉ còn đúng nếu vừa học gần đây */
 return h('dl',{class:'nums'},c.map(([a,b])=>h('div',{},h('dt',{},a),h('dd',{},String(b)))))};
const statOf=p=>{if(p.id===PID&&(!DB||LD))return statNow();const x=P.st[p.id];if(!x)return null;const late=(back(0)-day(x.last||0))/DAY1;return{...x,sk:late>1.5?0:x.sk,d7:late<.5?x.d7:Math.max(0,x.d7-Math.round((back(0)-day(x.at||0))/DAY1))}};
const manageView=()=>{if(!may('admin'))return pickView();const kid=act().some(p=>roleOf(p)==='be'),off=all().filter(p=>p.off);
 return[wh('Quản lý hồ sơ'),kid&&!meP().pin&&h('div',{class:'note'},h('p',{},'Hồ sơ quản trị của bạn chưa có mã PIN, nên bé vẫn bấm vào được.'),btn('Đặt mã PIN',()=>openWho('edit',{...meP()}),'main')),
 h('div',{class:'pl'},act().map(p=>{const x=statOf(p);return h('section',{class:'pc'},avatar(p),h('div',{class:'g'},h('h3',{},p.n,p.id===PID&&h('small',{},' (đang dùng)')),h('p',{class:'soft'},ROLE[roleOf(p)][0]+(roleOf(p)==='be'?': '+lvOf(p).map(k=>KLV[k][0]).join(', '):p.ai===false&&p.id!=='me'?', không dùng Claude':'')+(p.pin?' · có mã PIN':''))),btn('Sửa',()=>openWho('edit',{...p}),'',{ariaLabel:'Sửa hồ sơ '+p.n}),x?cells(p,x):h('p',{class:'soft w'},'Chưa có số liệu.'))})),
 h('div',{class:'row mid'},act().length<MAXP&&btn('Thêm hồ sơ',()=>openWho('edit',{id:'',n:'',a:FACES[act().length%12],r:'be',lv:['st'],ai:true}),'main'),btn('Xong',()=>act().length>1?openWho():closeWho())),h('p',{class:'soft',style:'text-align:center'},'Đang dùng '+act().length+' / '+MAXP+' hồ sơ'),
 off.length>0&&h('details',{},h('summary',{},'Hồ sơ đã ẩn ('+off.length+')'),off.map(p=>h('div',{class:'row'},avatar(p,'sm'),h('span',{class:'grow'},p.n),btn('Khôi phục',async()=>{if(act().length>=MAXP)return toast('Đã đủ '+MAXP+' hồ sơ. Hãy ẩn bớt một hồ sơ trước.');await putP({...p,off:0});drawWho()})))),
 h('details',{},h('summary',{},'Vai trò và quyền riêng tư'),h('ul',{},Object.values(ROLE).map(([a,b])=>h('li',{},h('b',{},a),': '+b+'.'))),h('p',{},'Quản trị chỉ thấy số liệu tổng hợp ở đây. Bài viết, bài nói và Sổ tay của người khác không hiện ra.'),h('p',{},window.mayChu?.web?'Mã PIN chỉ để tránh vào nhầm. Ai đăng nhập được tài khoản này đều có thể tìm cách xem dữ liệu của mọi hồ sơ trong đó.':window.mayChu?'Mã PIN chỉ để tránh vào nhầm. Ai dùng được máy này đều có thể tìm cách xem dữ liệu.':'Mã PIN chỉ để tránh vào nhầm. Mọi hồ sơ dùng chung một tài khoản Claude, nên ai mở được tài khoản đó đều có thể tìm cách xem dữ liệu.'),h('p',{},window.mayChu?.web?'Hồ sơ được lưu trong tài khoản của bạn và dùng được trên thiết bị khác.':window.mayChu?'Hồ sơ được lưu trong database của app trên máy này.':DB?'Hồ sơ được lưu trong tài khoản Claude của bạn và dùng được trên thiết bị khác.':'Ở đây hồ sơ chỉ lưu trong trình duyệt này.'))]};

const editView=()=>{const p=W.p,neu=!p.id,mine=p.id===PID,adm=may('admin'),main=p.id==='me',r=main?'qt':p.r,sync=()=>{p.n=nm.value};
 if(!adm&&!mine)return pickView();
 const nm=h('input',{id:'pn',value:p.n,maxLength:20,autocomplete:'off',placeholder:'Ví dụ: Bé Na',on:{input:sync}}),pin=digits('pnew','Mã PIN mới'),m=h('p',{role:'status',class:'nope'}),cp=neu&&r==='be'&&kTotal()>0;
 const box=(on,l,f,id)=>h('label',{class:'ck'},h('input',{type:'checkbox',id,checked:on,on:{change:f}}),l);
 const ok=async e=>{e.preventDefault();const n=nm.value.trim();if(!n){m.textContent='Hãy nhập tên hồ sơ.';return nm.focus()}if(all().some(x=>x.id!==p.id&&!x.off&&x.n.toLowerCase()===n.toLowerCase())){m.textContent='Tên này đã có. Hãy chọn tên khác.';return nm.focus()}
  if(pin.value&&pin.value.length<4){m.textContent='Mã PIN cần đủ 4 chữ số.';return pin.focus()}if(r==='be'&&!(p.lv||[]).length){m.textContent='Hãy mở ít nhất một cấp cho bé.';return}
  const id=p.id||'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),o={id,n,a:p.a,r,lv:p.lv||['st'],ai:p.ai!==false,pin:pin.value?await pinHash(id,pin.value):p.pin||'',rs:0,off:0,at:p.at||(main?1:Date.now())};
  if(neu&&cp&&$('pcopy')?.checked){const k={ks:S.ks||{},kb:S.kb||{},kbt:S.kbt||0,ksc:S.ksc||{}};try{localStorage.setItem(keyOf(id),JSON.stringify({...k,kid:o.lv[0]}))}catch{}if(DB)try{await DB.doc(ROOT+'/hs/'+id+'/lists/kids/p').set({s:k.ks,b:k.kb,bt:k.kbt,c:k.ksc,at:Date.now()})}catch{toast('Chưa chép được sao và sticker lên tài khoản.')}
   P.st[id]={n:0,av:null,sk:0,d7:0,last:0,stars:kTotal(),kd:[],at:Date.now()};cacheP()}
  if(await putP(o)){toast(neu?'Đã thêm hồ sơ '+n+'.':'Đã lưu hồ sơ '+n+'.')}adm?openWho('manage'):closeWho()};
 return[wh(neu?'Thêm hồ sơ':'Sửa hồ sơ'),h('form',{class:'ed',on:{submit:ok}},h('label',{htmlFor:'pn'},'Tên'),nm,
  h('fieldset',{},h('legend',{},'Hình đại diện'),h('div',{class:'faces'},FACES.map((f,i)=>{const b=btn(h('span',{class:'kemo'},f),()=>{sync();p.a=f;drawWho()},'',{id:'fc'+i,ariaLabel:'Hình '+(i+1),'aria-pressed':String(f===p.a)});b.style.background=FCOL[i%8];return b}))),
  adm&&!main&&h('fieldset',{},h('legend',{},'Vai trò'),mine?h('p',{class:'soft'},ROLE[r][0]+'. Hãy đổi vai trò này từ một hồ sơ quản trị khác.'):Object.entries(ROLE).map(([k,[a,b]])=>h('label',{class:'ck'},h('input',{type:'radio',name:'prole',id:'ro-'+k,checked:k===r,on:{change(){sync();p.r=k;drawWho()}}}),h('span',{},h('b',{},a),h('small',{},b))))),
  adm&&r==='be'&&h('fieldset',{},h('legend',{},'Cấp được mở'),Object.entries(KLV).map(([k,[a,b]])=>box((p.lv||[]).includes(k),`${a} (${b})`,e=>{p.lv=Object.keys(KLV).filter(x=>x===k?e.target.checked:(p.lv||[]).includes(x))},'lv-'+k))),
  adm&&!main&&r!=='be'&&h('fieldset',{},h('legend',{},'Claude'),box(p.ai!==false,'Được dùng Claude (tính vào hạn mức của bạn)',e=>p.ai=e.target.checked,'pai'),h('p',{class:'soft'},'Tắt đi thì vẫn học và tự chấm được, nhưng không trò chuyện hay nhờ Claude chấm.')),
  cp&&box(true,`Chép ${kTotal()} sao và tranh sticker đang có sang hồ sơ này`,()=>{},'pcopy'),
  h('label',{htmlFor:'pnew'},p.pin?'Đổi mã PIN (để trống nếu giữ nguyên)':'Mã PIN (không bắt buộc)'),h('div',{class:'row'},pin,p.pin&&btn('Gỡ mã PIN',()=>{sync();p.pin='';drawWho()})),
  h('p',{class:'soft'},'Đừng dùng lại mã PIN ngân hàng hay điện thoại.'),m,
  h('div',{class:'row gap'},h('button',{class:'main'},'Lưu'),btn('Hủy',()=>adm?openWho('manage'):closeWho()),adm&&!neu&&!main&&!mine&&btn('Ẩn hồ sơ',async()=>{const o=all().find(x=>x.id===p.id);await putP({...o,off:Date.now()});toast('Đã ẩn hồ sơ '+o.n+'. Tiến độ vẫn được giữ.','Hoàn tác',async()=>{await putP({...o,off:0});if(W.v)drawWho()});openWho('manage')},'link')))]};
const WV={pick:pickView,pin:pinView,manage:manageView,edit:editView};
function drawWho(top){const r=$('who'),id=r.contains(document.activeElement)?document.activeElement.id:'';r.hidden=false;for(const e of[document.querySelector('.wrap'),$('kids')])e.inert=true;document.documentElement.style.overflow='hidden';
 const pv=$('pnew')?.value,cb=$('pcopy')?.checked;r.replaceChildren(h('div',{class:'wb '+W.v},WV[W.v]().flat().filter(Boolean)));if(!top&&pv&&$('pnew'))$('pnew').value=pv;if(!top&&cb===false&&$('pcopy'))$('pcopy').checked=false;
 if(top){r.scrollTop=0;(W.v==='pin'?$('pin'):r.querySelector('h2'))?.focus({preventScroll:true})}else if(id)$(id)?.focus({preventScroll:true})}
$('who').addEventListener('keydown',e=>{if(e.key==='Escape'&&W.in&&!W.wait)closeWho()});
$('pf').addEventListener('click',()=>{if(act().length<2){W.in=true;openWho('manage')}else{W.in=true;openWho()}});
