/* ---------- Nói ---------- */
const norm=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
/* So từ khi nhại: coi là một các cách ghi khác nhau của máy (7 / seven, color / colour, well known / well-known) */
const NUMS='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),TENS=',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(','),
 numW=n=>n<20?NUMS[n]:n<100?TENS[Math.floor(n/10)]+(n%10?'-'+NUMS[n%10]:''):n===100?'hundred':n===1000?'thousand':String(n),
 same=w=>{w=norm(w.replace(/é/g,'e'));return w.length<5?w:w.replace(/our(s|ed|ing|ite|ites|ful|able|hoods?)?$/,'or$1').replace(/is(e|ed|es|er|ing|ations?)$/,'iz$1').replace(/ll(ed|ing|ers?)$/,'l$1').replace(/([bt])re(s?)$/,'$1er$2').replace(/^programme/,'program').replace(/^practic/,'practis').replace(/^grey$/,'gray')};
/* I'm / I am, don't / do not: đổi lời nghe được theo dạng của câu mẫu */
const EXP=w=>{const l=w.toLowerCase().replace(/’/g,"'"),m=l.match(/^(\w+)('m|'re|'ve|'ll|n't)[^\w]*$/);if(!m)return/^(it|that|he|she|there|what|here|who|where|how|let)'s[^\w]*$/.test(l)?[l.split("'")[0]+(l[0]==='l'?' us':' is'),l.split("'")[0]+' has']:/^\w+'d[^\w]*$/.test(l)?[l.split("'")[0]+' would',l.split("'")[0]+' had']:[];
 if(l.startsWith('can'))return['cannot','can not'];if(l.startsWith('won'))return['will not'];return[m[1]+({"'m":' am',"'re":' are',"'ve":' have',"'ll":' will',"n't":' not'})[m[2]]]};
const compare=(target,heard)=>{const a=target.split(/\s+/),x=a.map(same),set=new Set(x),flat=' '+x.join(' ')+' ';heard=heard.replace(/’/g,"'").replace(/\S*'\S*/g,w=>set.has(same(w))?w:EXP(w).find(e=>flat.includes(' '+e.split(' ').map(same).join(' ')+' '))||w);
 for(const w of a)for(const e of EXP(w))if(!new RegExp('\\b'+w.replace(/[^\w']/g,'')+'\\b','i').test(heard))heard=heard.replace(new RegExp('\\b'+e+'\\b','i'),w);
 heard=heard.replace(/(\d):(\d\d)/g,'$1 $2').replace(/\b\d{1,4}\b/g,n=>numW(+n)).replace(/\S+-\S+/g,w=>set.has(same(w))?w:w.replace(/-/g,' '));
 for(const w of a)if(/\w-\w/.test(w)){const p=w.replace(/[^\w-]/g,'').split('-');heard=heard.replace(new RegExp('\\b'+p.join('[ -]?')+'\\b','gi'),p.join('-'))}
 const y=heard.split(/\s+/).map(same).filter(Boolean),L=x.map(()=>Array(y.length+1).fill(0));L.push(Array(y.length+1).fill(0));
 for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)L[i][j]=x[i]===y[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const ok=a.map(()=>false);let i=0,j=0;while(i<x.length&&j<y.length){if(x[i]===y[j]){ok[i]=true;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
 return{a,ok,pct:Math.round(100*ok.filter(Boolean).length/a.length)}};
let shadow=null;
/* Câu nhại mỗi trình độ: 1.000 câu có bản dịch theo 10 chủ đề (nhai-*.js, dòng "# chủ đề" rồi 100 dòng "câu|dịch", mã theo vị trí nên chỉ sửa tại chỗ),
   cộng 100 câu tổng hợp (bai-*.js) và 8 câu ban đầu */
const SENT={},sents=()=>SENT[S.lv]||=[...(window.NH?.[S.lv]||'').split(/^# /m).filter(x=>x.trim()).flatMap((g,gi)=>{const[c,...L]=g.trim().split(/\r?\n/);return L.filter(Boolean).map((l,i)=>{const[t,vi]=l.split('|');return{id:`${S.lv}-nx-${gi}-${i}`,no:i+1,cat:c.trim(),title:t,task:t,vi}})}),...(window.BAI?.[S.lv]?.n||'').split(/\r?\n/).filter(Boolean).map((t,i)=>{const p=Math.floor(i/20)*20;return{id:`${S.lv}-n-${i}`,no:i+1,cat:`Tổng hợp, câu ${p+1}–${p+20}`,title:t,task:t}}),...SAY[S.lv].map((t,i)=>({id:`${S.lv}-n0-${i}`,cat:'Bộ câu ban đầu',title:t,task:t}))];
/* Nói 3 lượt: cùng nội dung, thời gian ngắn dần, sửa lỗi sau lượt 1 */
const ROUNDS=[90,60,45],wpmOf=x=>x.secs>5?Math.round(wc(x.text)/x.secs*60):0;
const timed=(limit,label,live,done)=>{const left=h('div',{class:'count'},limit+' giây'),b=micBtn(label,live,done);
 b.addEventListener('click',()=>{const m=M;if(!m||m.stop)return;const iv=setInterval(()=>{if(M!==m){clearInterval(iv);left.textContent=limit+' giây';return}if(!m.on)return;const s=Math.max(0,limit-(Date.now()-m.t0)/1000);left.textContent=Math.ceil(s)+' giây';if(s<=0){clearInterval(iv);if(!m.stop)b.click()}},200)});return[left,b]};
/* Đề đã làm: S.wrote giữ mã đề viết, S.spoke giữ câu hỏi nói trên máy này, nên dấu ✓ còn cả khi nhật ký vượt 1.000 bản ghi */
const spoken=()=>{S.spoke||={};for(const x of lists.log)if(x.kind==='talk'||x.kind==='three')S.spoke[x.title]=1;return x=>!!S.spoke[x.task]};
const frames=x=>x.ph?.length>0&&h('details',{open:true},h('summary',{},'Mẫu câu gợi ý'),h('ul',{lang:'en',style:'margin:0;padding-left:20px'},x.ph.map(y=>h('li',{},y))));
const three=()=>{const all=asks(),c=S.r3||(S.r3={q:all[0].id,runs:[],fb:null,sum:null});if(c.q==null)c.q=String(c.i||0);
 if(!all.some(x=>x.id===c.q)&&!c.runs.length)c.q=all[0].id;
 const cur=all.find(x=>x.id===c.q)||{id:c.q,cat:'',title:c.text,task:c.text},q=cur.task,n=c.runs.length,live=h('p',{class:'soft',lang:'en',style:'min-height:3em'});c.text=q;
 const fresh=id=>{const o=S.r3;S.r3={q:id,runs:[],fb:null,sum:null};save();render();if(o.runs.length)toast('Đã bắt đầu bài mới.','Hoàn tác',()=>{S.r3=o;save();render()})};
 const add=(text,secs)=>{if(wc(text)<5)return toast('Lượt này quá ngắn. Hãy nói ít nhất 5 từ.');c.runs.push({text,secs});save();render()};
 const SPOKEN='These are automatic speech transcripts: ignore punctuation, capitals and likely recognition mistakes, and never comment on pronunciation.';
 const feedback=async()=>{const x=c.runs[0],ed=await local1('r',()=>CHAM.errors(x.text,{heard:x.secs>0}));if(!ed)return;const w=wpmOf(x),um=(x.text.match(/\b(um+|uh+|er+|erm|you know|i mean|like,)\b/gi)||[]).length;
  c.fb={edits:ed.slice(0,4).map(({raw,...e})=>e),tip:um>3?`Bạn dùng ${um} từ đệm. Lượt sau hãy ngừng một nhịp thay vì nói "um".`:wc(x.text)<60?'Lượt đầu còn ngắn. Hãy thêm một lý do và một ví dụ, rồi giữ nguyên các ý đó.':w>0&&w<90?'Giữ nguyên các ý chính và nói liền từng cụm từ thay vì từng từ.':'Giữ các ý chính, bớt chi tiết phụ để vừa thời gian.'};if(!ed.length)toast('Chưa tìm thấy lỗi nào trong lượt 1.');save();render()};
 const compareHere=async()=>{const x=c.runs[2],w=c.runs.map(wpmOf),r=await gradeHere('r',x.text,{task:q,want:70,kind:'three',heard:x.secs>0,wpm:w[2]});if(!r)return;const old=arr(c.fb?.edits),again=old.filter(e=>r.edits.some(y=>y.id===e.id&&norm(str(y.from))===norm(str(e.from))));
  r.summary=(w[0]&&w[2]?`Tốc độ từ ${w[0]} lên ${w[2]} từ mỗi phút. `.replace('lên',w[2]>=w[0]?'lên':'xuống'):'')+(old.length?again.length?`Còn lặp lại ${again.length} / ${old.length} lỗi đã nhắc. `:`Không lặp lại lỗi nào trong ${old.length} lỗi đã nhắc. `:'')+r.summary;
  c.sum=r;c.lid=newLog();save();render();if(await put('log',{id:c.lid,kind:'three',at:Date.now(),title:q,score:num(r.overall),text:x.text,res:r}))if(!DB)render()}; const compareAll=async()=>{const r=await ask('r',`${BASE()}\n${SPOKEN}\nThe learner gave the same talk three times with shrinking time limits and got corrections after the first. Score the THIRD talk. In "summary" say in Vietnamese what improved from talk 1 to 3 and which corrected errors came back, if any.\nQuestion: ${q}\nCorrections given: ${JSON.stringify(arr(c.fb?.edits).map(e=>[str(e.from),str(e.to)]))}\n<learner>Talk 1: ${c.runs[0].text}\nTalk 2: ${c.runs[1].text}\nTalk 3: ${c.runs[2].text}</learner>\nJSON: {"overall":0-10,${CEFR},"scores":{"task":0-10,"fluency":0-10,"vocabulary":0-10,"grammar":0-10,"naturalness":0-10},"summary":"2-3 câu tiếng Việt",${EDITS} (edits from Talk 3 only),"improved":"a natural spoken version of Talk 3"}`);
  if(!r)return;c.sum=r;c.lid=c.lid||newLog();save();render();if(await put('log',{id:c.lid,kind:'three',at:Date.now(),title:q,score:num(r.overall),text:c.runs[2].text,res:r}))if(!DB)render()};
 const max=Math.max(1,...c.runs.map(wpmOf)),typed=h('textarea',{id:'r3text',class:'sheet short',lang:'en','aria-label':'Gõ phần trả lời',placeholder:'Gõ phần trả lời của lượt này'});
 const needFb=n===1&&!c.fb;
 return h('div',{class:'two'},h('section',{},all.includes(cur)&&picker('s',all,cur,spoken(),fresh),h('div',{class:'say',lang:'en',style:'font-size:clamp(22px,3vw,30px)'},q),
  frames(cur),h('ol',{class:'steps'},ROUNDS.map((s,j)=>h('li',{class:j<n?'past':j===n?'now':''},h('b',{},`Lượt ${j+1}`),h('span',{},s+' giây')))),
  n<3?needFb?[h('p',{},'Xem vài lỗi quan trọng trước khi nói lại, để không lặp lỗi thành thói quen.'),h('div',{class:'row'},btn(busy.r?working('r','Đang xem bài nói…'):'Xem lỗi cần sửa',feedback,'main',{disabled:!!busy.r}),btn('Bỏ qua',()=>{c.fb={edits:[]};save();render()},'link',{disabled:!!busy.r}))]
   :[h('p',{},['Nói hết ý của bạn, chưa cần nhanh.','Nói lại đúng nội dung đó, gọn hơn và dùng các câu đã sửa.','Lần cuối: cùng nội dung, trôi chảy nhất có thể.'][n]),micOff?[typed,btn('Xong lượt này',()=>add(typed.value.trim(),0),'main')]:timed(ROUNDS[n],`Bắt đầu lượt ${n+1}`,t=>live.textContent=t,(t,s)=>t?add(t,s):toast('Chưa nghe được gì. Hãy nói gần micro hơn.')),live]
   :!c.sum&&btn(busy.r?working('r','Đang so sánh…'):'So sánh 3 lượt',compareHere,'main',{disabled:!!busy.r}),
  h('div',{class:'row gap'},ear(q,'Nghe câu hỏi'),n>0&&n<3&&btn('Nói lại lượt trước',()=>{if(M)return;const x=c.runs.pop();if(!c.runs.length)c.fb=null;save();render();toast('Đã bỏ lượt vừa rồi.','Hoàn tác',()=>{c.runs.push(x);save();render()})}),n>0&&btn('Làm lại từ lượt 1',()=>M||fresh(c.q)))),
 h('section',{},n===0?[h('h2',{},'Vì sao nói 3 lượt'),h('p',{},'Lặp lại cùng nội dung trong thời gian ngắn dần giúp bạn bớt phải nghĩ ý và chú ý hơn vào cách nói. Bài tập phỏng theo kỹ thuật 4/3/2 dùng trong lớp học ngoại ngữ.')]:[
  h('h2',{},n===3?'Tốc độ qua 3 lượt':'Các lượt đã nói'),c.runs.map((x,j)=>h('div',{class:'bar'},h('span',{},`Lượt ${j+1}`),h('i',{},h('b',{style:`width:${wpmOf(x)/max*100}%`})),h('span',{},wpmOf(x)||'–'))),h('p',{class:'soft'},'Số từ mỗi phút. Nói nhanh hơn chỉ tốt khi ý vẫn đủ và rõ.'),
  c.fb&&!c.sum&&[c.fb.tip&&h('p',{class:'hand'},str(c.fb.tip)),arr(c.fb.edits).length>0&&h('h3',{},'Nhớ khi nói lại'),h('ul',{class:'list'},arr(c.fb.edits).map(e=>h('li',{},h('div',{},h('del',{},str(e.from)),' → ',h('b',{},str(e.to)),h('div',{class:'soft'},str(e.why))),btn('Lưu',()=>addNotes([{front:str(e.from),back:str(e.to),why:str(e.why)}])))))],
  c.sum&&[review(c.runs[2].text,c.sum),deeper(c.sum,'r',compareAll)]]))};
/* Mỗi ngày một bản ghi cho phần nhại (ids: mã câu, n: số lần), để hàng nghìn câu không đẩy bài viết cũ ra khỏi 1.000 bản ghi được tải.
   S.said giữ mã câu đã luyện trên máy này; bản ghi kiểu cũ (mỗi câu một bản, có title) vẫn được tính. */
const saidSet=()=>{S.said||={};const s=new Set();for(const x of lists.log)if(x.kind==='shadow'){if(Array.isArray(x.ids))for(const i of x.ids)S.said[i]=1;else s.add(x.title)}return{has:c=>!!S.said[c.id]||s.has(c.task)}};
let shT=null;const putShadow=cid=>{const d=new Date(),k='nhai-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 if(S.sh?.k!==k)S.sh={k,ids:[],n:0};if(!S.sh.ids.includes(cid))S.sh.ids.push(cid);S.sh.n++;(S.said||={})[cid]=1;save();
 clearTimeout(shT);shT=setTimeout(async()=>{await ready;const x=S.sh,old=lists.log.find(y=>y.id===x.k),ids=[...new Set([...(Array.isArray(old?.ids)?old.ids:[]),...x.ids])];x.ids=ids;x.n=Math.max(x.n,+old?.n||0);put('log',{id:x.k,kind:'shadow',at:Date.now(),title:'Nhại câu',ids,n:x.n})},1500)};
/* Như putShadow, cho các dạng bài khác: mỗi ngày một bản ghi */
const dayT={},putDay=(kind,pre,title,cid)=>{const d=new Date(),k=pre+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),A=S.dayrec||={};let x=A[kind];if(x?.k!==k)x=A[kind]={k,ids:[],n:0};if(!x.ids.includes(cid))x.ids.push(cid);x.n++;save();
 clearTimeout(dayT[kind]);dayT[kind]=setTimeout(async()=>{await ready;const old=lists.log.find(y=>y.id===k);x.ids=[...new Set([...(Array.isArray(old?.ids)?old.ids:[]),...x.ids])];x.n=Math.max(x.n,+old?.n||0);put('log',{id:k,kind,at:Date.now(),title,ids:x.ids,n:x.n})},1500)};
const speak=()=>{const sw=h('div',{class:'row seg fit'},[['nhai','Nhại câu'],['chep','Nghe chép'],['tudo','Nói tự do'],['ba','Nói 3 lượt']].map(([k,l])=>btn(l,()=>{if(M)return;S.mode=k;save();render()},S.mode===k?'main':'',{ariaPressed:String(S.mode===k)})));
 if(S.mode==='nhai'){const L=sents(),cur=curOf(L,'n'),s=cur.task,said=saidSet(),go=id=>{shadow=null;setCur('n',id)},live=h('p',{class:'soft',style:'min-height:1.6em'}),r=shadow&&shadow.s===s?shadow:null;
  const check=t=>{if(!t)return toast('Chưa nghe được gì. Hãy nói gần micro hơn.');const c=compare(s,t);shadow={s,t,...c};sfx(toneOf(s,t));putShadow(cur.id,s);render()};
  const typed=h('input',{id:'typed',class:'grow',placeholder:'Nghe rồi gõ lại câu',lang:'en','aria-label':'Gõ lại câu'});
  return h('div',{},sw,picker('n',L,cur,x=>said.has(x),go,'Câu'),
   h('div',{class:'say',lang:'en'},r?r.a.flatMap((w,i)=>[h('span',{class:r.ok[i]?'ok':'no'},w),' ']):s),
   cur.vi&&h('p',{style:'margin:-6px 0 14px'},S.hideVi?btn('Hiện bản dịch',()=>{S.hideVi=false;save();render()},'link'):[h('span',{class:'soft'},cur.vi+' '),btn('Ẩn bản dịch',()=>{S.hideVi=true;save();render()},'link')]),
   h('div',{class:'row gap'},ear(s,'Nghe câu mẫu'),ear(s,'Nghe chậm',.75)),
   h('div',{class:'row gap'},micBtn('Ghi âm câu này',t=>live.textContent=t,check)),live,
   micOff&&h('form',{class:'row gap',on:{submit(e){e.preventDefault();check(typed.value.trim())}}},typed,h('button',{class:'main'},'Kiểm tra')),
   r&&h('div',{},h('div',{class:'mark'},h('div',{class:'big',style:'font-size:40px'},r.pct+'%'),h('div',{},h('div',{class:'hand'},r.pct===100?'Đủ mọi từ. Thử câu tiếp theo.':r.pct>=70?'Gần đủ rồi. Luyện lại các từ gạch đỏ.':'Nghe chậm một lần nữa rồi nói lại.'),h('div',{class:'soft'},'Máy nghe được: ',h('span',{lang:'en'},r.t)))),
    r.pct<100&&h('div',{class:'row'},h('span',{},'Nghe từng từ:'),r.a.filter((w,i)=>!r.ok[i]).map(w=>ear(w.replace(/[^\w'-]/g,''),w,.8)))),
   r&&h('div',{class:'row gap'},btn('Sang câu tiếp',()=>{if(M)return;const a=S.fn===cur.cat?L.filter(x=>x.cat===cur.cat):L;go(a[(a.indexOf(cur)+1)%a.length].id)},'main')),
   r&&h('p',{class:'soft'},'Tỷ lệ tính theo số từ máy nhận ra đúng. Đây không phải điểm phát âm từng âm.'))}
 if(S.mode==='chep')return h('div',{},sw,dictate());
 if(S.mode==='ba')return h('div',{},sw,three());
 const all=asks(),cur=curOf(all,'s',S.talk[S.ti]&&String(S.ti)),i=cur.id,q=cur.task,k=S.talk[i]||{text:'',secs:0},last=S.tres[i];
 const ta=h('textarea',{id:'talk',class:'sheet short',lang:'en',value:k.text,placeholder:'Lời nói của bạn sẽ hiện ở đây. Bạn cũng có thể gõ.','aria-label':'Lời nói của bạn',on:{input(){S.talk[i]={text:ta.value,secs:0};save()}}});
 const grade=async()=>{const {text,secs}=S.talk[i]||{text:''};if(wc(text||'')<5)return toast('Hãy nói ít nhất 5 từ trước khi chấm.');const wpm=secs>5?Math.round(wc(text)/secs*60):0;
  const r=await gradeHere('t',text,{task:q,want:90,kind:'talk',heard:secs>0,wpm});if(!r)return;const id=newLog();keep(S.tres,i,{text,r,wpm,id});save();render();if(await put('log',{id,kind:'talk',at:Date.now(),title:q,score:num(r.overall),text,res:r}))if(!DB)render()};
 const deep=async()=>{const {text,wpm}=last;
  const r=await ask('t',`${BASE()}\nThis is a speech transcript from automatic recognition, so ignore punctuation, capitals and likely recognition mistakes, and never comment on pronunciation. ${wpm?`Speed: ${wpm} words per minute.`:''}\nQuestion: ${q}\n<learner>${text}</learner>\nJSON: {"overall":0-10,${CEFR},"scores":{"task":0-10,"fluency":0-10,"vocabulary":0-10,"grammar":0-10,"naturalness":0-10},"summary":"1-2 câu nhận xét",${EDITS},"improved":"a natural spoken English version with the same ideas","upgrades":[{"word":"from the text","better":"more natural choice","example":"English example sentence"}] (max 4)}`);
  if(!r)return;const id=last.id||newLog();keep(S.tres,i,{text,r,wpm,id});save();render();if(await put('log',{id,kind:'talk',at:Date.now(),title:q,score:num(r.overall),text,res:r}))if(!DB)render()};
 return h('div',{},sw,h('div',{class:'two'},h('section',{},picker('s',all,cur,spoken(),id=>setCur('s',id)),h('div',{class:'say',lang:'en',style:'font-size:clamp(22px,3vw,30px)'},q),
  frames(cur),h('div',{class:'row gap'},ear(q,'Nghe câu hỏi')),
  h('div',{class:'row gap'},micBtn('Bắt đầu nói',t=>ta.value=t,(t,s)=>{if(!t){ta.value=S.talk[i]?.text||'';return toast('Chưa nghe được gì. Hãy nói gần micro hơn.')}S.talk[i]={text:t,secs:s};save();render()})),ta,
  h('div',{class:'row gap'},btn(busy.t?working('t','Đang nhận xét…'):'Nhận xét bài nói',grade,'main',{disabled:!!busy.t}),k.secs>0&&h('span',{class:'soft'},`${Math.round(k.secs)} giây, ${wc(k.text)} từ`)),
  h('p',{class:'soft'},'Mục tiêu: nói liền 60 giây. Ghi lần mới sẽ thay lần cũ.')),
 h('section',{},last?[h('h2',{},'Nhận xét'),last.wpm>0&&h('p',{},`Tốc độ nói: khoảng ${last.wpm} từ mỗi phút.`),review(last.text,last.r),deeper(last.r,'t',deep)]:[h('h2',{},'Dàn ý cho 60 giây'),h('ol',{style:'padding-left:22px'},[['Trả lời thẳng câu hỏi','I would say that…'],['Đưa lý do','The main reason is…'],['Kể một ví dụ thật','For example, last month…'],['Kết lại một câu','So, overall, …']].map(([a,b])=>h('li',{style:'margin-bottom:14px'},h('b',{},a),h('div',{class:'hand',lang:'en'},b))))])))};

