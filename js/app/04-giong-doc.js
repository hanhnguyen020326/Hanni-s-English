/* ---------- giọng đọc, micro ---------- */
/* Giọng đọc: ưu tiên giọng nữ có sẵn trong trình duyệt vì bắt đầu gần như ngay; giọng Claude phải tạo qua mạng nên chờ lâu hơn.
   S.vc = '' (tự chọn) | 'd:tên giọng máy' | 'c:tên giọng Claude'. Giọng máy nào không phát được thì bỏ qua đến khi tải lại trang */
const FEM=[/\b(Aria|Jenny|Ava|Emma|Michelle)\b.*Natural/,/^(Samantha|Allison|Ava|Nicky|Joelle|Zoe)\b/,/^Google US English$/,/\b(Sonia|Libby|Maisie|Natasha|Ana)\b.*Natural/,/^Google UK English Female$/,/^(Kate|Serena|Martha|Karen|Catherine)\b/,/\bZira\b/,/\b(Hazel|Susan|Catherine)\b/];
const CLV=['airy','buttery','glassy','rounded'],SY='speechSynthesis'in window?speechSynthesis:null,badV=new Set();
const femRank=v=>FEM.findIndex(r=>r.test(v.name.replace(/^Microsoft /,'')));
const femList=()=>(SY?SY.getVoices():[]).filter(v=>/^en\b/i.test(v.lang)&&femRank(v)>=0&&!badV.has(v.name)).sort((a,b)=>femRank(a)-femRank(b));
const devVoice=()=>{const L=femList();return L.find(v=>S.vc==='d:'+v.name)||L[0]||null};
let sayOff=false,sayN=0,sayB=null,sayAt=0,sayU=[];
const canSay=()=>!sayOff&&!!(T||devVoice()||ttsOff&&SY);
addEventListener('click',e=>{sayB=e.target.closest?.('button')||null;sayAt=Date.now()},true);
const sayWait=on=>{document.querySelectorAll('.dl').forEach(x=>x.classList.remove('dl'));if(on&&sayB&&Date.now()-sayAt<700)sayB.classList.add('dl')};
/* Âm báo kết quả, tạo bằng Web Audio nên không cần tệp: ok = hai nốt đi lên, near = một nốt giữa, no = hai nốt trầm đi xuống. Giọng đọc chờ âm báo xong rồi mới đọc (xem say) */
const TONES={ok:[[659,0,.14],[988,.11,.32]],near:[[587,0,.26]],no:[[294,0,.16],[220,.14,.3]]};
let AC=null,sfxEnd=0,sayT;
const sfx=k=>{if(S.sfx===false||!TONES[k])return;try{AC||=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume().catch(()=>{});const t0=AC.currentTime+.02;
 for(const[f,at,len]of TONES[k]){const o=AC.createOscillator(),g=AC.createGain();o.type=k==='no'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+at);g.gain.exponentialRampToValueAtTime(.16,t0+at+.015);g.gain.exponentialRampToValueAtTime(.0001,t0+at+len);o.connect(g).connect(AC.destination);o.start(t0+at);o.stop(t0+at+len+.03)}
 sfxEnd=Date.now()+440}catch{}};
const toneOf=(target,heard)=>{if(!heard)return'';const p=compare(target,heard).pct;return p===100?'ok':p>=70?'near':'no'};
const hush=()=>{clearTimeout(sayT);sayN++;sayWait(false);try{SY?.cancel()}catch{}try{T?.stop()?.catch?.(()=>{})}catch{}};
/* Câu dài được cắt theo câu: vài giọng của Chrome tự ngắt sau khoảng 15 giây */
const devSay=(text,rate,v)=>{const id=++sayN,parts=text.length<180?[text]:text.match(/[^.!?]+[.!?]*\s*/g)||[text];let on=false;
 const fail=()=>{if(id!==sayN||on)return;sayN++;try{SY.cancel()}catch{}if(v){badV.add(v.name);say(text,rate)}else sayWait(false)};
 if(SY.speaking||SY.pending)SY.cancel();if(SY.paused)SY.resume();
 sayU=parts.map((t,i)=>{const u=new SpeechSynthesisUtterance(t);if(v)u.voice=v;u.lang=v?.lang||'en-US';u.rate=rate;u.onstart=()=>{on=true;if(id===sayN)sayWait(false)};u.onend=()=>{if(!on)fail()};u.onerror=e=>{if(e.error==='not-allowed'){if(id===sayN){sayN++;sayWait(false)}}else if(!['canceled','interrupted'].includes(e.error))fail()};return u});
 sayU.forEach(u=>SY.speak(u));setTimeout(fail,2500)};
const clSay=(text,rate)=>{sayN++;T.speak(text.slice(0,2000),{rate,language:'en',...(S.vc?.startsWith('c:')?{voice:S.vc.slice(2)}:{})}).catch(e=>{sayWait(false);if(e?.code==='rate_limited')toast('Giọng đọc đang quá tải, hãy chờ một chút.');if(e?.code==='not_granted'){T=null;sayOff=true;render()}})};
const say=(text,rate=1)=>{if(M||!text||sayOff)return;clearTimeout(sayT);const wait=sfxEnd-Date.now();if(wait>0){sayT=setTimeout(()=>say(text,rate),wait);return}
 const cl=T&&S.vc?.startsWith('c:'),v=cl?null:devVoice();sayWait(true);
 if(v){try{if(T?.active?.())T.stop().catch(()=>{})}catch{}devSay(text,rate,v)}else if(T){try{SY?.cancel()}catch{}clSay(text,rate)}else if(ttsOff&&SY)devSay(text,rate,null);else sayWait(false)};
/* Bảng chọn giọng, dùng chung cho trang người lớn và mục Ba mẹ */
const voiceDlg=()=>{const d=$('vcd'),L=femList(),cur=T&&S.vc?.startsWith('c:')?S.vc:devVoice()?'d:'+devVoice().name:'c:',row=(k,l,sub)=>h('label',{},h('input',{type:'radio',name:'vc',value:k,checked:k===cur,on:{change:()=>{S.vc=k;save();say('Hello! Shall we practise English together?')}}}),h('span',{},l,h('small',{},sub)));
 d.replaceChildren(h('div',{},h('h2',{},'Giọng đọc'),h('p',{},'Chọn một giọng để nghe thử.'),
  L.map((v,i)=>row('d:'+v.name,v.name.replace(/^Microsoft | Desktop| Online \(Natural\)| - English.*$/g,''),(/GB/i.test(v.lang)?'Nữ, Anh-Anh':/AU/i.test(v.lang)?'Nữ, Anh-Úc':'Nữ, Anh-Mỹ')+(v.localService?', có sẵn trên máy':', cần mạng'))),
  T&&CLV.map(c=>row('c:'+c,'Claude '+c[0].toUpperCase()+c.slice(1),'Giọng Claude, thường chờ lâu hơn')),
  !L.length&&h('p',{},T?'Trình duyệt này không có giọng nữ tiếng Anh, nên trang dùng giọng Claude.':'Trình duyệt này không có giọng nữ tiếng Anh.'),
  h('div',{class:'row gap'},btn('Xong',()=>{hush();d.close()},'main'))));
 if(!d.open)d.showModal()};
let hadVoice=false;SY?.getVoices();
/* Nút hình nhỏ cho chức năng phụ; nhãn đọc được bằng trình đọc màn hình và khi rê chuột */
const ICONS={ear:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',prev:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',mix:'<path d="M3 7h3c5 0 6 10 11 10h4M3 17h3c2 0 3.3-1.6 4.5-3.5M13.5 9.5C14.6 8 15.7 7 17 7h4M18.5 4.5L21 7l-2.5 2.5M18.5 14.5L21 17l-2.5 2.5"/>',swap:'<path d="M20 11a8 8 0 0 0-14.500-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 4L20 15M20 20v-5h-5"/>',help:'<path d="M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 17.500v.1"/>'};
const icon=(name,label,f,c='')=>{const b=btn('',f,'ic '+c,{ariaLabel:label,title:label});b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[name]+'</svg>';return b};
/* Chỉ nghe câu mẫu, nghe chậm và nghe từng từ còn chữ; các nút nghe khác là hình loa */
const ear=(text,label='Nghe',rate=1)=>!canSay()?null:label.startsWith('Nghe')&&!['Nghe câu mẫu','Nghe chậm'].includes(label)?icon('ear',label,()=>say(text,rate)):btn(label,()=>say(text,rate));
const finish=()=>{const m=M;if(!m)return;M=null;m.done((m.text||m.part).trim(),((m.t1||Date.now())-m.t0)/1000)};
const micBtn=(label,live,done)=>{
 if(!D)return micOff?h('p',{class:'soft'},'Micro không dùng được ở đây (cần trình duyệt nhân Chromium hoặc ứng dụng Claude mới). Bạn vẫn có thể gõ câu trả lời.'):btn('Đang kiểm tra micro…',()=>{},'mic',{disabled:true});
 const b=btn(label,()=>{
  if(M){M.t1=Date.now();if(!M.stop){M.stop=true;D.stop().then(finish,finish)}return}
  hush();const m=M={text:'',part:'',t0:Date.now(),live,done(t,s){b.classList.remove('on');b.textContent=label;done(t,s)}};
  b.classList.add('on');b.textContent='Dừng ghi';
  D.start().catch(e=>{if(M===m)M=null;b.classList.remove('on');b.textContent=label;
   if(e?.code==='not_granted'){D=null;micOff=true;render()}else toast('Chưa bật được micro. Hãy bấm lại.')});
 },'mic');return b};

