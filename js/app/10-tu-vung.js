/* ---------- Từ vựng: 1.000 từ mỗi trình độ, 10 chủ đề x 10 phần x 10 từ.
   Phần 1 lấy từ tu-vung-1/2.js (mã theo vị trí); phần 2-10 từ tu-vung-them-*.js (mã theo từ, dòng "# chủ đề" mở chủ đề mới) ---------- */
const POS={n:'danh từ',v:'động từ',adj:'tính từ',adv:'trạng từ',phr:'cụm từ'},WB={};
const wordOf=(l,id,t,p)=>{const[w,pos,vi,ex,tr]=l.split('|'),[pre,form,post]=ex.split('*');return{id,w,pos,vi,tr,pre,form,post,ex:pre+form+post,t,p}};
const words=()=>{if(WB[S.lv])return WB[S.lv];const a=(window.TV?.[S.lv]||'').split(/\r?\n/).filter(Boolean).map((l,i)=>wordOf(l,`${S.lv}-v-${i}`,Math.floor(i/10),0));let t=-1,n=0;
 for(const l of(window.TVX?.[S.lv]||'').split(/\r?\n/).filter(Boolean)){if(l[0]==='#'){t++;n=0;continue}a.push(wordOf(l,`${S.lv}-x-${l.split('|')[0]}`,t,1+Math.floor(n++/10)))}return WB[S.lv]=a};
/* Phiên âm Anh-Anh (phien-am.js), tra theo từ nên mục cũ trong Sổ tay cũng có */
let IPAS;const ipa=w=>{IPAS||=new Map((window.IPA||'').split(/\r?\n/).filter(Boolean).map(l=>l.split('|')));for(const x of Object.values(window.TVX||{}))for(const l of x.split(/\r?\n/)){const p=l.split('|');if(p[5])IPAS.set(p[0],p[5])}const p=IPAS.get(w);return p?h('span',{class:'ipa',lang:'en-GB-fonipa'},'/'+p+'/'):null};
const wordNote=x=>({front:x.vi,back:x.w,why:x.ex,q:true});
const vocab=()=>{const all=words();if(!all.length)return h('p',{},'Chưa tải được bộ từ vựng. Hãy tải lại trang.');
 S.vp=S.vp||{};const v=S.vp[S.lv]||={t:0,step:0,q:[],d:0,ans:null,ok:[],miss:[],cur:0,sent:{},res:{}};
 v.p=v.p||0;const inTopic=all.filter(x=>x.t===v.t),parts=[...new Set(inTopic.map(x=>x.p))],list=inTopic.filter(x=>x.p===v.p),known=knownSet(),got=a=>a.filter(x=>known.has(x.id)).length,redraw=()=>{save();render()};
 const deal=()=>{const q=list.map((_,i)=>i);for(let i=q.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q[i],q[j]]=[q[j],q[i]]}Object.assign(v,{q,d:0,ans:null,ok:[],miss:[]})};
 const topic=(t,p=0)=>{if(M||busy.v)return;Object.assign(v,{t:(t+10)%10,p,step:0,q:[],d:0,ans:null,ok:[],miss:[],cur:0});redraw()};
 const to=n=>{if(M)return;v.step=n;if(n===1&&(!v.q.length||v.d>=v.q.length))deal();redraw()};
 const top=[h('div',{class:'picker'},h('div',{class:'pick'},icon('prev','Chủ đề trước',()=>topic(v.t-1)),h('select',{id:'vtopic',class:'st-'+stOf(got(inTopic),inTopic.length),'aria-label':'Chủ đề từ vựng',on:{change(e){if(M||busy.v){e.target.value=v.t;return}topic(+e.target.value)}}},DE.cats.map((c,i)=>topicOpt(i,i===v.t,c,all.filter(x=>x.t===i),x=>known.has(x.id)))),icon('next','Chủ đề tiếp',()=>topic(v.t+1))),progress1(got(inTopic),inTopic.length,'Đã nhớ trong chủ đề '+DE.cats[v.t]),
   parts.length>1&&h('div',{class:'parts',role:'group','aria-label':'Phần trong chủ đề'},h('span',{class:'soft'},'Phần'),parts.map(p=>{const a=inTopic.filter(x=>x.p===p),g=got(a);return btn(g===a.length?`${p+1} ✓`:String(p+1),()=>topic(v.t,p),'st-'+stOf(g,a.length,p===v.p&&(v.step>0||v.d>0)),{ariaPressed:String(p===v.p),ariaLabel:`Phần ${p+1}, đã nhớ ${g} trên ${a.length} từ`,title:`Đã nhớ ${g} / ${a.length}`})}))),
  h('ol',{class:'steps'},['Học từ','Điền từ','Đặt câu'].map((x,i)=>h('li',{class:i===v.step?'now':i<v.step?'past':''},btn(x,()=>to(i),'',i===v.step?{'aria-current':'step'}:{}))))];
 let body;
 if(v.step===0)body=[h('ul',{class:'words'},list.map(x=>h('li',{},h('div',{class:'w',lang:'en'},x.w),h('div',{},h('span',{title:'Phiên âm giọng Anh-Anh'},ipa(x.w)),' ',h('span',{class:'soft'},POS[x.pos]),known.has(x.id)&&h('span',{class:'yes'},' ✓ đã nhớ')),h('div',{style:'font-weight:500'},x.vi),h('div',{class:'hand',lang:'en'},x.pre,h('mark',{},x.form),x.post),h('div',{class:'soft'},x.tr),h('div',{class:'row'},ear(x.w+'. '+x.ex,'Nghe',.9),btn('Lưu',()=>addNotes([wordNote(x)])))))),
  h('div',{class:'row gap'},btn('Sang phần điền từ',()=>to(1),'main'),btn('Lưu cả phần',()=>addNotes(list.map(wordNote))),v.p<parts.length-1&&btn('Phần tiếp theo',()=>topic(v.t,v.p+1)))];
 else if(v.step===1){const x=list[v.q[v.d]];
  if(!x)body=[h('h2',{},`Bạn nhớ ngay ${v.ok.length} / ${list.length} từ`),v.miss.length?[h('p',{},'Các từ dưới đây đã vào Sổ tay để ôn lại.'),h('ul',{class:'list'},v.miss.map(i=>list[i]).map(y=>h('li',{},h('div',{},h('b',{lang:'en'},y.w),ipa(y.w),h('div',{class:'soft'},y.vi)),ear(y.w))))]:h('p',{},'Bạn đã sẵn sàng dùng các từ này trong câu của mình.'),h('div',{class:'row gap'},btn('Sang phần đặt câu',()=>to(2),'main'),btn('Điền lại',()=>to(1)),v.p<parts.length-1&&btn('Phần tiếp theo',()=>topic(v.t,v.p+1)))];
  else{const right=v.ans!=null&&[norm(x.form),norm(x.ex)].includes(norm(v.ans)),live=h('p',{class:'soft',lang:'en',style:'min-height:1.6em'}),inp=h('input',{id:'vword',class:'grow',lang:'en',autocomplete:'off',autocapitalize:'off',spellcheck:false,placeholder:'Gõ từ còn thiếu','aria-label':'Từ còn thiếu'});
   const show=t=>{v.ans=t;if(t)sfx([norm(x.form),norm(x.ex)].includes(norm(t))?'ok':'no');redraw();say(x.ex)};
   const next=()=>{const i=v.q[v.d];if(right){if(!v.miss.includes(i))v.ok.push(i)}else{if(!v.miss.includes(i))v.miss.push(i);v.q.push(i)}v.d++;v.ans=null;
    if(v.d>=v.q.length){const rec={kind:'word',at:Date.now(),title:`${S.lv}: ${DE.cats[v.t]}, phần ${v.p+1}`,score:v.ok.length,ok:v.ok.map(j=>list[j].id)},miss=v.miss.map(j=>wordNote(list[j]));put('log',rec).then(async()=>{if(miss.length)await addNotes(miss);if(tab==='tu-vung')render()})}
    redraw();$('vword')?.focus({preventScroll:true})};
   body=[h('p',{class:'soft'},`Còn ${v.q.length-v.d} từ. Từ trả lời sai sẽ quay lại ở cuối lượt.`),h('p',{style:'font-size:20px;font-weight:500;margin-bottom:0'},x.vi,' ',h('span',{class:'soft'},POS[x.pos])),
    h('div',{class:'say',lang:'en',style:'font-size:clamp(22px,3vw,32px);max-width:32ch'},x.pre,v.ans==null?h('span',{'aria-label':'chỗ trống'},'______'):h('span',{class:right?'ok':'no'},x.form),x.post),
    v.ans==null?[h('form',{class:'row gap',on:{submit(e){e.preventDefault();if(!inp.value.trim())return toast('Hãy nói hoặc gõ từ còn thiếu trước.');show(inp.value.trim())}}},inp,h('button',{class:'main'},'Kiểm tra')),
      h('div',{class:'row gap'},micBtn('Nói từ này',t=>live.textContent=t,t=>t?show(t):toast('Chưa nghe được gì. Hãy thử lại.'))),live,
      h('div',{class:'row'},h('details',{},h('summary',{},'Gợi ý chữ cái đầu'),h('p',{class:'hand',lang:'en'},x.form.split(' ').map(w=>w[0]+'…').join(' '))),btn('Tôi chưa nhớ',()=>show(''),'link'))]
     :[h('p',{class:right?'yes':'nope',style:'font-weight:700'},right?'Đúng rồi':v.ans?'Chưa đúng':'Đáp án'),!right&&v.ans&&h('p',{},'Bạn trả lời: ',h('span',{lang:'en'},v.ans)),h('p',{},h('b',{lang:'en'},x.w),ipa(x.w)),h('p',{class:'soft'},x.tr),h('div',{class:'row gap'},btn('Từ tiếp theo',next,'main'),ear(x.ex,'Nghe cả câu'))]]}}
 else{const x=list[v.cur],text=v.sent[x.id]||'',last=v.res[x.id];
  const ta=h('textarea',{id:'vsent',class:'sheet short',style:'min-height:132px',lang:'en',spellcheck:false,value:text,placeholder:'Viết một câu về chính bạn với từ này…','aria-label':'Câu của bạn',on:{input(){v.sent[x.id]=ta.value;save()}}});
  const check=async()=>{const t=(v.sent[x.id]||'').trim();if(wc(t)<3)return toast('Hãy viết một câu có ít nhất 3 từ.');
   const a=await local1('v',async()=>{const ed=(await CHAM.errors(t)).map(({raw,...e})=>e),has=CHAM.uses(x.w,x.form,t);return{by:'may',ok:has&&!ed.length,edits:ed,comment:!has?`Chưa thấy từ "${x.w}" trong câu. Hãy viết lại câu có dùng từ này.`:ed.length?`Câu đã có từ "${x.w}". Còn ${ed.length} chỗ cần sửa.`:`Câu đã có từ "${x.w}" và chưa tìm thấy lỗi. Hãy so với câu ví dụ để chắc là bạn dùng đúng nghĩa.`}});if(a){keep(v.res,x.id,{t,r:a});redraw()}};
  const deep=async()=>{const t=last.t;
   const r=await ask('v',`${BASE()}\nThe learner is practising the word "${x.w}" (${x.pos}; meaning: ${x.vi}) by writing their own sentence. It may be dictated, so ignore missing punctuation and capitals. Any inflected form of the word is fine.\n<learner>${t}</learner>\nJSON: {"ok":true if the word is used with the right meaning, form and collocation, otherwise false,"comment":"1-2 câu tiếng Việt về cách dùng từ này trong câu",${EDITS.replace('max 12','max 5')},"improved":"a more natural version of the same sentence, still using the word"}`);
   if(!r)return;keep(v.res,x.id,{t,r});redraw()};
  body=h('div',{class:'two'},h('section',{},h('div',{class:'row seg'},list.map((y,i)=>btn((v.res[y.id]?.r.ok===true?'✓ ':'')+y.w,()=>{if(M||busy.v)return;v.cur=i;redraw()},i===v.cur?'main':'',{lang:'en',ariaPressed:String(i===v.cur)}))),
    h('p',{},h('b',{lang:'en'},x.w),ipa(x.w),': ',x.vi),ta,h('div',{class:'row gap'},btn(busy.v?working('v','Đang kiểm tra…'):'Kiểm tra câu',check,'main',{disabled:!!busy.v}),v.cur<list.length-1&&btn('Từ tiếp theo',()=>{if(M||busy.v)return;v.cur++;redraw()})),
    micBtn('Nói câu này',t=>ta.value=t,t=>{if(!t){ta.value=v.sent[x.id]||'';return toast('Chưa nghe được gì. Hãy thử lại.')}v.sent[x.id]=t;redraw()})),
   h('section',{},last?[h('h2',{class:last.r.ok===true?'yes':'nope'},last.r.ok===true?(last.r.by==='may'?'Câu ổn':'Dùng từ đúng'):'Cần chỉnh lại câu'),h('p',{},str(last.r.comment)),marked(last.t,last.r.edits),
     h('ul',{class:'list'},arr(last.r.edits).map(e=>h('li',{},h('div',{},h('del',{},str(e.from)),' → ',h('b',{},str(e.to)||'(bỏ)'),h('div',{class:'soft'},str(e.why))),btn('Lưu',()=>addNotes([{front:str(e.from),back:str(e.to),why:str(e.why)}]))))),
     last.r.improved&&[h('h3',{},'Cách nói tự nhiên hơn'),h('p',{lang:'en'},str(last.r.improved)),ear(str(last.r.improved),'Nghe câu này')],h('p',{class:'soft',style:'margin-top:16px'},last.r.by==='may'?'Trang kiểm tra có dùng từ và lỗi ngữ pháp, chưa kiểm tra được nghĩa.':'Nhận xét do Claude tạo, có thể sai.'),deeper(last.r,'v',deep)]
    :[h('h2',{},'Câu ví dụ'),h('p',{class:'hand',lang:'en'},x.ex),h('p',{class:'soft'},x.tr),ear(x.ex,'Nghe câu ví dụ')]))}
 return h('div',{},top,body)};

