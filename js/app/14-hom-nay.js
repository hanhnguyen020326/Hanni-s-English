/* ---------- Hôm nay: một buổi ngắn trộn mục đến hạn, từ mới, nghe chép, tự nói và lỗi của chính người học ---------- */
const HN={note:'Ôn lại',learn:'Từ mới',cloze:'Nhớ lại từ mới',chep:'Nghe chép',say:'Nói bằng tiếng Anh',fix:'Sửa lỗi của bạn'};
/* số mục: ôn, từ mới, nghe chép, tự nói, sửa lỗi */
const HNSIZE={5:[4,2,1,1,1],10:[7,3,2,2,2],20:[14,5,4,4,3]};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const knownSet=()=>{S.known||={};for(const x of lists.log)if((x.kind==='word'||x.kind==='today')&&Array.isArray(x.ok))for(const id of x.ok)S.known[id]=1;return new Set(Object.keys(S.known))};
const dueNotes=()=>lists.notes.filter(n=>n.due<=Date.now()).map(n=>[recallNow(n),n]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
/* Lỗi trong các bài đã chấm 30 ngày qua, gộp theo loại */
const mistakes=()=>{const from=back(30),out=[];for(const x of lists.log)if(x.at>=from&&x.text)for(const e of arr(x.res?.edits)){const f=str(e.from),t=str(e.to),ty=str(e.type);if(f&&t&&ty&&ty!=='Viết hoa'&&f!==t)out.push({f,t,ty,why:str(e.why),text:str(x.text),at:x.at,i:Number.isInteger(e.at)?e.at:-1})}return out.sort((a,b)=>b.at-a.at)};
const weak=()=>{const m=new Map();for(const e of mistakes()){const x=m.get(e.ty)||{ty:e.ty,n:0,ex:e};x.n++;m.set(e.ty,x)}return[...m.values()].sort((a,b)=>b.n-a.n)};
const fixItems=()=>{const rank=new Map(weak().map((x,i)=>[x.ty,i])),seen=new Set(),done=S.fixd||={};return mistakes().filter(e=>{const k=e.f+'>'+e.t;if(seen.has(k)||done[k]||wc(e.t)>7||lists.notes.some(n=>n.front===e.f&&n.back===e.t))return false;seen.add(k);return true}).sort((a,b)=>rank.get(a.ty)-rank.get(b.ty)).map(e=>{
 const i=e.i>=0&&e.text.substr(e.i,e.f.length)===e.f?e.i:e.text.indexOf(e.f);if(i<0)return null;const L=e.text.slice(0,i),R=e.text.slice(i+e.f.length);return{k:'fix',f:e.f,t:e.t,ty:e.ty,why:e.why,pre:L.slice(Math.max(0,L.search(/[^.!?\n]*$/))).slice(-90),post:R.match(/^[^.!?\n]*[.!?]?/)[0].slice(0,90)}}).filter(Boolean)};
const buildDay=()=>{let[a,b,c,d,e]=HNSIZE[S.tm]||HNSIZE[10];const due=dueNotes().slice(0,a),fx=fixItems().slice(0,e),known=knownSet(),saved=new Set(lists.notes.map(n=>n.back)),W=words(),v=S.vp?.[S.lv]||{t:0,p:0};
 let i0=W.findIndex(x=>x.t===v.t&&x.p===(v.p||0));if(i0<0)i0=0;const nw=[...W.slice(i0),...W.slice(0,i0)].filter(x=>!known.has(x.id)&&!saved.has(x.w)).slice(0,b);
 let gap=a-due.length+e-fx.length;if(!canSay()){gap+=c;c=0}else{const k=Math.ceil(gap/2);c+=k;gap-=k}d+=gap;
 const ch=[],pool=c?dictPool():[];while(ch.length<c&&pool.length){const x=pickNew(pool,y=>S.heard[y.id]||ch.some(z=>z.id===y.id));if(ch.some(z=>z.id===x.id))break;ch.push({k:'chep',id:x.id,en:x.task,vi:x.vi})}
 const all=lessons(),L=learntSet(),mine=all.filter(l=>L.has(l)),src=mine.length>=3?mine:all.filter(l=>l.pats?.length),sy=[];for(let n=0;sy.length<d&&n<60;n++){const l=src[Math.floor(Math.random()*src.length)],p=l.pats[Math.floor(Math.random()*l.pats.length)],x=p.d[Math.floor(Math.random()*p.d.length)];if(x&&x[1]&&!sy.some(y=>y.en===x[1]))sy.push({k:'say',vi:x[0],en:x[1],p:p.p})}
 /* Trộn: mỗi lượt lấy từ dạng còn nhiều nhất, tránh lặp dạng vừa làm */
 const B=[due.map(n=>({k:'note',id:n.id,n:{front:n.front,back:n.back,why:n.why,q:n.q}})),ch,sy,fx].map(mix),q=[];let last=-1;while(B.some(x=>x.length)){let j=-1;B.forEach((x,i)=>{if(x.length&&i!==last&&(j<0||x.length>B[j].length))j=i});if(j<0)j=last;q.push(B[j].shift());last=j}
 /* Từ mới: xem trước, vài mục sau mới phải nhớ lại */
 nw.forEach((x,j)=>{q.splice(Math.min(q.length,j*3),0,{k:'learn',x});q.splice(Math.min(q.length,j*3+4),0,{k:'cloze',x})});return q};
const startDay=()=>{const q=buildDay();S.td={day:back(0),q,i:0,ans:null,good:0,tot:0,ok:[],by:{},done:false};save();render();cue();scrollTo({top:0})};
const cue=()=>{const it=S.td?.q[S.td.i];if(!it||S.td.done)return;if(it.k==='chep')say(it.en);else if(it.k==='learn')say(it.x.w+'. '+it.x.ex);$('tdin')?.focus({preventScroll:true})};
const endDay=()=>{const s=S.td;if(s.done)return;s.done=true;if(s.tot)put('log',{kind:'today',at:Date.now(),title:'Buổi học hôm nay',score:s.good,n:s.tot,ok:s.ok}).then(()=>{if(tab==='hom-nay')render()})};
/* Che từ cần nhớ trong câu ví dụ, để nghĩa tiếng Việt không gợi ra nhiều từ */
const blank=n=>{if(!n.q||!n.why||wc(n.back)>3)return'';const st=n.back.split(' ').map(w=>w.slice(0,Math.max(3,w.length-2)).replace(/[^\w'-]/g,'')),re=new RegExp('\\b'+st.map(x=>x+"[\\w'-]*").join(' '),'i');return re.test(n.why)?n.why.replace(re,'______'):''};
const hits=(t,a)=>compare(t,a).pct===100&&wc(a)<=wc(t)+1;
const today=()=>{const s=S.td;if(!s||s.day!==back(0))return home(dayStart);if(s.done)return home(dayEnd);const it=s.q[s.i];if(!it){endDay();return home(dayEnd)}
 const rate=(g,free)=>{if(M)return;const ok=g>1;if(!free&&!it.again){s.tot++;const b=s.by[it.k]||=[0,0];b[1]++;if(ok){s.good++;b[0]++}}
  if(it.k==='note'){const n=lists.notes.find(y=>y.id===it.id);if(n)put('notes',graded(n,g))}
  else if(it.k==='cloze'){if(ok&&!it.again)s.ok.push(it.x.id);noteNow(wordNote(it.x),g)}
  else if(it.k==='say'){if(!ok)noteNow({front:it.vi,back:it.en,why:'Mẫu câu: '+it.p,q:true},1)}
  else if(it.k==='fix'){(S.fixd||={})[it.f+'>'+it.t]=1;if(!ok)noteNow({front:it.f,back:it.t,why:it.why},1)}
  else if(it.k==='chep'){(S.heard||={})[it.id]=1;putDay('dict','chep-','Nghe chép',it.id)}
  if(!ok&&!it.again)s.q.push({...it,again:1});s.i++;s.ans=null;if(s.i>=s.q.length)endDay();save();render();cue()};
 const show=t=>{s.ans=t;if(t)sfx(hits(en,t)?'ok':wc(en)>1&&compare(en,t).pct>=70?'near':'no');save();render();if(it.k!=='fix')say(en)};
 const en={note:()=>it.n.back,cloze:()=>it.x.form,chep:()=>it.en,say:()=>it.en,fix:()=>it.t,learn:()=>''}[it.k](),long=wc(en)>4,a=s.ans;
 const live=h('p',{class:'soft',lang:'en',style:'min-height:1.6em'}),inp=h('input',{id:'tdin',class:'grow',lang:'en',autocomplete:'off',autocapitalize:'off',spellcheck:false,placeholder:it.k==='chep'?'Gõ lại câu bạn nghe được':it.k==='fix'?'Gõ lại chỗ gạch chân cho đúng':'Trả lời bằng tiếng Anh','aria-label':'Câu trả lời'});
 const head=h('div',{class:'row',style:'margin-bottom:6px'},h('b',{class:'grow'},HN[it.k]+(it.again?', làm lại':'')),h('span',{class:'soft'},`${s.i+1} / ${s.q.length}`),btn('Kết thúc sớm',()=>{if(M)return;endDay();save();render()},'link'));
 const bar=h('div',{class:'pg',role:'progressbar','aria-valuenow':s.i,'aria-valuemin':0,'aria-valuemax':s.q.length,'aria-label':'Tiến độ buổi học'},h('i',{style:`width:${s.i/s.q.length*100}%`}));
 if(it.k==='learn'){const x=it.x;return h('div',{class:'day'},head,bar,h('div',{class:'card'},h('div',{class:'say',lang:'en',style:'margin:0'},x.w),h('p',{},ipa(x.w),' ',h('span',{class:'soft'},POS[x.pos])),h('p',{style:'font-weight:500;font-size:18px'},x.vi),h('p',{class:'hand',lang:'en'},x.pre,h('mark',{},x.form),x.post),h('p',{class:'soft'},x.tr),ear(x.w+'. '+x.ex)),h('p',{class:'soft'},'Đọc to một lần. Lát nữa bạn sẽ phải tự nhớ lại từ này.'),h('div',{class:'row gap'},btn('Tiếp tục',()=>rate(3,true),'main')))}
 const ask1={note:()=>[h('p',{class:'soft'},it.n.q?'Nói hoặc viết bằng tiếng Anh':'Viết lại cho đúng hoặc hay hơn'),h('div',{class:'say',lang:it.n.q?'vi':'en'},it.n.front),it.n.q&&blank(it.n)&&h('p',{class:'hand',lang:'en'},blank(it.n))],
  cloze:()=>[h('p',{style:'font-size:18px;font-weight:500;margin:0'},it.x.vi),h('div',{class:'say',lang:'en'},it.x.pre,a==null?'______':h('span',{class:hits(en,a)?'ok':'no'},it.x.form),it.x.post)],
  chep:()=>[h('p',{class:'soft'},'Nghe rồi gõ lại cả câu'),h('div',{class:'row gap'},btn('Nghe câu',()=>say(it.en),a==null?'main':''),btn('Nghe chậm',()=>say(it.en,.75)))],
  say:()=>[h('p',{class:'soft'},'Nói bằng tiếng Anh trước khi xem đáp án'),h('div',{class:'say'},it.vi)],
  fix:()=>[h('p',{class:'soft'},'Trích từ bài của bạn. Loại lỗi: '+it.ty),h('div',{class:'say',lang:'en',style:'font-size:clamp(20px,3vw,28px)'},it.pre,h('u',{class:'spot'},it.f),it.post)]}[it.k]();
 let foot;
 if(a==null)foot=[h('form',{class:'row gap',on:{submit(e){e.preventDefault();const t=inp.value.trim();if(!t)return toast('Hãy thử trả lời trước, hoặc bấm "Tôi chưa biết".');show(t)}}},inp,h('button',{class:'main'},'Kiểm tra')),
  !['chep','fix'].includes(it.k)&&[h('div',{class:'row gap'},micBtn('Nói câu trả lời',t=>live.textContent=t,t=>t?show(t):toast('Chưa nghe được gì. Hãy thử lại.'))),live],
  h('div',{class:'row'},it.k==='say'&&h('details',{},h('summary',{},'Gợi ý mẫu câu'),h('p',{class:'hand',lang:'en'},it.p)),btn('Tôi chưa biết',()=>show(''),'link'))];
 else{const right=!!a&&hits(en,a),c=a&&wc(en)>1?compare(en,a):null,n=it.k==='note'&&lists.notes.find(y=>y.id===it.id);
  foot=[h('p',{class:right?'yes':'nope',style:'font-weight:700;margin-top:14px'},right?'Đúng rồi':a?(long?'Khác với câu mẫu':'Chưa đúng'):'Đáp án'),it.k!=='cloze'&&(c?colored(c):h('div',{class:'say',lang:'en'},en)),
   a&&!right&&h('p',{},'Bạn trả lời: ',h('span',{lang:'en'},a)),it.k==='cloze'&&h('p',{},h('b',{lang:'en'},it.x.w),' ',ipa(it.x.w)),it.k==='note'&&it.n.q&&ipa(it.n.back),h('p',{class:'soft'},{note:it.n?.why,cloze:it.x?.tr,chep:it.vi,say:'Mẫu câu: '+it.p,fix:it.why}[it.k]),it.k==='chep'&&c&&missed(c),
   h('div',{class:'row gap'},it.k==='chep'?btn('Tiếp tục',()=>rate(c&&c.pct>=80?3:1),'main'):
    n?right?rateBtns(n,rate,[2,3,4]):a&&long?rateBtns(n,rate,[1,2,3]):[btn('Tiếp tục, ôn lại sau',()=>rate(1),'main'),a&&btn('Câu của tôi vẫn đúng',()=>rate(3),'link')]:
    right?btn('Tiếp tục',()=>rate(3),'main'):[btn(it.again?'Tiếp tục':'Tiếp tục, làm lại sau',()=>rate(1),'main'),a&&btn('Câu của tôi vẫn đúng',()=>rate(3),'link')],ear(it.k==='cloze'?it.x.ex:en,'Nghe đáp án'))]}
 return h('div',{class:'day'},head,bar,ask1,foot)};
const weakBox=()=>{const w=weak().slice(0,3);return[h('h3',{},'Lỗi bạn hay gặp trong 30 ngày'),w.length?[h('ul',{class:'list'},w.map(x=>h('li',{},h('div',{},h('b',{},x.ty),` ${x.n} lần`,h('div',{class:'soft'},'Gần nhất: ',h('del',{lang:'en'},x.ex.f),' → ',h('span',{lang:'en'},x.ex.t)))))),h('p',{class:'soft'},'Buổi học lấy câu sửa lỗi từ những bài này.')]:h('p',{class:'soft'},'Chấm một bài viết hoặc bài nói, các loại lỗi hay gặp sẽ hiện ở đây và được đưa vào buổi học.')]};
const weekRow=()=>{const s=new Set(lists.log.map(x=>day(x.at))),n=streak();return[h('h2',{},n?`Chuỗi ${n} ngày học`:'Bắt đầu chuỗi ngày học'),h('div',{class:'week'},[6,5,4,3,2,1,0].map(i=>h('div',{class:s.has(back(i))?'on':''},h('i',{},s.has(back(i))?'✓':restDay(back(i))?'–':''),['CN','T2','T3','T4','T5','T6','T7'][new Date(back(i)).getDay()]))),h('p',{class:'soft'},S.plan?.d?'Ngày nghỉ (–) không làm mất chuỗi.':'Mỗi tuần được nghỉ một ngày mà không mất chuỗi.')]};
const dayStart=()=>{const due=dueNotes().length,[a,b]=HNSIZE[S.tm]||HNSIZE[10],pl=S.plan?.d&&taskList();if(pl)return h('div',{class:'two'},h('section',{},h('h2',{},DAYS[new Date().getDay()]+', '+planDay(new Date().getDay()).m+' phút'),pl),h('section',{},weekRow(),weakBox()));
 return h('div',{class:'two'},h('section',{},h('h2',{},S.plan?.d?'Hôm nay là ngày nghỉ':'Buổi học hôm nay'),S.plan?.d?h('p',{},'Theo lịch, hôm nay bạn được nghỉ. Nếu vẫn muốn học, bạn làm một buổi ngắn dưới đây.'):h('div',{class:'card'},h('p',{style:'margin-top:0'},'Đặt lịch theo tuần để trang đề xuất bài cho từng ngày.'),btn('Đặt lịch tuần',()=>{hnv='lich';render()})),h('p',{},due?`Có ${due} mục đến hạn ôn. Buổi này ôn ${Math.min(due,a)} mục bạn dễ quên nhất, thêm ${b} từ mới và vài câu nghe, nói, sửa lỗi.`:`Chưa có mục nào đến hạn. Buổi này có ${b} từ mới và các câu nghe, nói, sửa lỗi.`),
  h('div',{class:'row seg',role:'group','aria-label':'Độ dài buổi học'},[5,10,20].map(n=>btn(['','Ngắn','Vừa','Dài'][{5:1,10:2,20:3}[n]],()=>{S.tm=n;save();render()},(S.tm||10)===n?'main':'',{ariaPressed:String((S.tm||10)===n)}))),
  h('div',{class:'row gap'},btn('Bắt đầu',()=>ready.then(startDay),'main big1')),h('details',{},h('summary',{},'Vì sao buổi học được xếp như vậy'),h('ul',{style:'padding-left:20px;margin:0'},['Bạn phải tự nhớ ra câu trả lời trước khi xem đáp án, vì tự nhớ giúp nhớ lâu hơn đọc lại.','Các dạng bài được trộn lẫn thay vì làm hết dạng này mới sang dạng khác.','Mỗi mục quay lại vào lúc bạn sắp quên, theo thuật toán FSRS mà Anki đang dùng.','Câu sửa lỗi lấy từ chính bài bạn đã viết và nói.'].map(x=>h('li',{style:'margin-bottom:8px'},x))))),h('section',{},weekRow(),weakBox()))};
const dayEnd=()=>{const s=S.td,T1=new Date(back(-1)).getTime(),mai=lists.notes.filter(n=>n.due<T1+DAY).length,talkDay=new Date().getDate()%2;
 const go=k=>{const a=k==='s'?asks():topics(),f=k==='s'?spoken():x=>S.wrote?.[x.id],x=pickNew(a,f);S.tp[S.lv+k]=x.id;if(k==='s')S.mode='tudo';save();location.hash=k==='s'?'noi':'viet'};
 return h('div',{class:'two'},h('section',{},h('h2',{},'Xong buổi học'),s.tot>0&&h('div',{class:'mark'},h('div',{class:'big',style:'font-size:40px'},`${s.good}/${s.tot}`),h('div',{class:'hand'},s.good===s.tot?'Bạn trả lời đúng hết ngay lần đầu.':'Những câu chưa đúng sẽ quay lại để bạn ôn.')),
   Object.entries(s.by).map(([k,[g,n]])=>h('div',{class:'bar'},h('span',{},HN[k]),h('i',{},h('b',{style:`width:${g/n*100}%`})),h('span',{},g+'/'+n))),
   h('p',{class:'soft'},`Đến hết ngày mai có ${mai} mục cần ôn.`),...(S.plan?.d&&taskList()?[h('h3',{},'Lịch hôm nay'),taskList(),h('div',{class:'row gap'},btn('Học thêm một buổi',startDay))]:[h('h3',{},'Dùng thật những gì vừa ôn'),h('p',{},talkDay?'Nói một phút về một đề mới, rồi xem nhận xét.':'Viết một đoạn ngắn theo một đề mới, rồi tự sửa.'),
   h('div',{class:'row gap'},btn(talkDay?'Nói một đề':'Viết một đề',()=>go(talkDay?'s':'w'),'main'),btn(talkDay?'Viết một đề':'Nói một đề',()=>go(talkDay?'w':'s')),btn('Học thêm một buổi',startDay))])),h('section',{},weekRow(),weakBox()))};

