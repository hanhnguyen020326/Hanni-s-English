/* ---------- Viết ---------- */
const wc=t=>(t.trim().match(/\S+/g)||[]).length;
/* bankD: 1.000 đề mỗi trình độ, mỗi kỹ năng (de-them-*.js): "## chủ đề|w hoặc s", "# nhóm|số từ|4 mẫu câu" (nhóm nói không có số từ), rồi 10 dòng "tên|đề" hoặc "câu hỏi". Mã theo vị trí: chỉ sửa tại chỗ.
   bank: 100 đề cũ (de-1.js, de-2.js). Mã đề = trình độ + kỹ năng + số thứ tự */
const DB_={},bankD=k=>DB_[S.lv+k]||=(window.DX?.[S.lv]||'').split(/^## /m).filter(x=>x.trim()).map(x=>x.trim().split(/^# /m)).filter(x=>x[0].trim().endsWith('|'+k)).flatMap(([hd,...gs],ti)=>gs.flatMap((g,gi)=>{const L=g.trim().split(/\r?\n/).filter(Boolean),[cat,...ph]=L[0].trim().split('|'),n=k==='w'?+ph.shift():90;
 return L.slice(1).map((l,i)=>{const p=l.trim().split('|'),task=p.pop();return{id:`${S.lv}-${k}x-${ti}-${gi}-${i}`,no:i+1,top:hd.trim().slice(0,-2),cat,title:p[0]||task,task,ph,n}})}));
const BANK={},bank=k=>BANK[S.lv+k]||=(window.DE?.[S.lv]?.[k]||'').split(/\r?\n/).filter(Boolean).map((l,i)=>{const p=l.split('|'),task=p.pop();return{id:`${S.lv}-${k}-${i}`,no:i+1,top:'Bộ 100 đề cũ',cat:DE.cats[Math.floor(i/10)],title:p[0]||task,task,ph:DE.ph[S.lv],n:DE.n[S.lv]}});
const topics=()=>[...bankD('w'),...bank('w'),...S.custom.map(x=>({...x,top:'Khác',cat:'Đề của tôi'})),...TOPICS.map(x=>({...x,top:'Khác',cat:'Bộ đề ban đầu'}))];
const asks=()=>[...bankD('s'),...bank('s'),...TALKS.map((q,i)=>({id:String(i),top:'Khác',cat:'Bộ câu hỏi ban đầu',title:q,task:q}))];
const curOf=(all,k,old)=>all.find(x=>x.id===S.tp[S.lv+k])||all.find(x=>x.id===old)||all[0];
const setCur=(k,id)=>{S.tp[S.lv+k]=id;save();render()};
/* Giữ 30 kết quả gần nhất trong trình duyệt; bản đầy đủ nằm ở Sổ tay */
const keep=(o,k,v)=>{delete o[k];o[k]=v;for(const x of Object.keys(o).slice(0,-30))if(x!==k)delete o[x]};
/* Tiến độ theo chủ đề: tên kèm số đã học trong thanh chọn, và thanh ngang cho phần đang chọn */
/* Ba trạng thái: done = xong hết, mid = đang học, new = chưa bắt đầu. Có cả ký hiệu lẫn màu, vì danh sách chọn trên điện thoại không hiện màu nền */
const MARK={done:'✅ ',mid:'🟡 ',new:'⚪ '},stOf=(n,m,some)=>n&&n===m?'done':n||some?'mid':'new';
/* Bài đang dở của từng phần; S.begun nhớ bài học, hội thoại đã bắt đầu mà chưa xong, kể cả khi chuyển sang bài khác */
const begun=(k,x)=>k==='w'?!!(S.drafts[x.id]||'').trim():k==='s'?!!S.talk[x.id]?.text:!!S.begun?.[x.id];
const noteBegun=()=>{const b=S.begun||={},l=S.les,c=S.chat;if(l?.id&&(l.step>0||l.d>0))b[l.id]=1;if(c?.sid&&c.turns?.some(t=>t.who==='me'))b[c.sid]=1};
/* Thanh tiến độ kèm nút ? để mở chú thích màu */
const progress1=(n,m,label)=>[h('div',{class:'mrow'},meter(n,m,label),icon('help','Chú thích màu',()=>{S.lg=!S.lg;save();render()},'t')),S.lg&&legend()];
const topicSt=(a,done,mid)=>stOf(a.filter(done).length,a.length,mid&&a.some(mid));
const withCount=(name,a,done,mid)=>MARK[topicSt(a,done,mid)]+name+' ('+a.filter(done).length+'/'+a.length+')';
const topicOpt=(value,selected,name,a,done,mid)=>h('option',{value,selected,class:'st-'+topicSt(a,done,mid)},withCount(name,a,done,mid));
const legend=()=>h('div',{class:'legend'},[['done','Đã xong'],['mid','Đang học'],['new','Chưa bắt đầu']].map(([k,l])=>h('span',{class:'st-'+k},MARK[k]+l)));
const meter=(n,m,label)=>h('div',{class:'pg st-'+stOf(n,m),role:'progressbar','aria-valuenow':n,'aria-valuemin':0,'aria-valuemax':m,'aria-label':label},h('i',{style:'width:'+(n?Math.max(1.5,n/m*100):0)+'%'}));
const picker=(k,all,cur,done,pick,w='Đề')=>{noteBegun();const mid=k==='n'?null:x=>!done(x)&&begun(k,x),one=x=>done(x)?'done':mid?.(x)?'mid':'new',cats=[...new Set(all.map(x=>x.cat))],f=cur.cat===S['f'+k]?cur.cat:'',list=f?all.filter(x=>x.cat===f):all,opt=x=>h('option',{value:x.id,selected:x.id===cur.id,class:'st-'+one(x)},MARK[one(x)]+(x.no?x.no+'. ':'')+x.title);
 const go=d=>{if(!M)pick(list[(list.indexOf(cur)+d+list.length)%list.length].id)},rnd=()=>{if(M)return;const o=list.filter(x=>x!==cur),a=o.filter(x=>!done(x)),p=a.length?a:o;if(p.length)pick(p[Math.floor(Math.random()*p.length)].id)};
 return h('div',{class:'picker'},h('select',{id:'cat'+k,class:'st-'+topicSt(list,done,mid),'aria-label':'Chủ đề',on:{change(e){if(M){e.target.value=f;return}const c=e.target.value;S['f'+k]=c;const a=all.filter(x=>x.cat===c);if(c&&cur.cat!==c)pick((a.find(x=>!done(x))||a[0]).id);else{save();render()}}}},topicOpt('',!f,'Tất cả chủ đề',all,done,mid),all[0]?.top?[...new Set(all.map(x=>x.top))].map(t=>h('optgroup',{label:withCount(t,all.filter(x=>x.top===t),done,mid),class:'st-'+topicSt(all.filter(x=>x.top===t),done,mid)},[...new Set(all.filter(x=>x.top===t).map(x=>x.cat))].map(c=>topicOpt(c,c===f,c,all.filter(x=>x.cat===c),done,mid)))):cats.map(c=>topicOpt(c,c===f,c,all.filter(x=>x.cat===c),done,mid))),
  h('div',{class:'pick'},icon('prev',w+' trước',()=>go(-1)),h('select',{id:'item'+k,class:'st-'+one(cur),'aria-label':'Chọn '+w.toLowerCase(),on:{change(e){if(M){e.target.value=cur.id;return}pick(e.target.value)}}},f?list.map(opt):(all.length>300?[cur.cat]:cats).map(c=>h('optgroup',{label:c},all.filter(x=>x.cat===c).map(opt)))),icon('next',w+' tiếp',()=>go(1)),icon('mix',w+' ngẫu nhiên',rnd)),
  progress1(list.filter(done).length,list.length,'Tiến độ: '+(f||'tất cả chủ đề')))};
const write=()=>{const all=topics(),t=curOf(all,'w',S.drafts[S.topic]&&S.topic),last=S.res[t.id],made={has:x=>!!S.wrote[x]};S.wrote||={};for(const x of lists.log)if(x.kind==='write')S.wrote[x.topic]=1;
 const cnt=h('span',{class:'soft'}),upd=()=>cnt.textContent=`${wc(S.drafts[t.id]||'')} / khoảng ${t.n} từ`;upd();
 const ta=h('textarea',{id:'draft',class:'sheet',lang:'en',spellcheck:false,value:S.drafts[t.id]||'',placeholder:'Start writing here…','aria-label':'Bài viết của bạn',on:{input(){S.drafts[t.id]=ta.value;upd();save()}}});
 const idea=h('input',{id:'idea',class:'grow',placeholder:'Chủ đề bạn muốn, ví dụ: du lịch',value:S.idea||'',on:{input(){S.idea=idea.value;save()}},'aria-label':'Chủ đề cho đề mới'});
 const hist=lists.log.filter(x=>x.kind==='write'&&x.topic===t.id).sort((a,b)=>a.at-b.at).slice(-5);
 const grade=async()=>{const text=(S.drafts[t.id]||'').trim();if(wc(text)<5)return toast('Hãy viết ít nhất 5 từ trước khi chấm.');
  const r=await gradeHere('w',text,{task:t.task,want:t.n,kind:'write'});if(!r)return;const id=newLog();keep(S.res,t.id,{text,r,id,stage:arr(r.edits).length?'try':'done'});save();render();if(innerWidth<=1000)$('result')?.scrollIntoView();if(await put('log',{id,kind:'write',topic:t.id,at:Date.now(),title:t.title,score:num(r.overall),text,res:r}))if(!DB)render()};
 const deep=async()=>{const text=last.text;
  const r=await ask('w',`${BASE()}\nTask: ${t.task}\n<learner>${text}</learner>\nJSON: {"overall":0-10,${CEFR},"scores":{"task":0-10,"coherence":0-10,"vocabulary":0-10,"grammar":0-10},"summary":"1-2 câu: điểm tốt nhất và điều cần sửa trước",${EDITS.replace('"why":','"type":"loại lỗi, 1-4 từ tiếng Việt, ví dụ: Thì của động từ","hint":"gợi ý tiếng Việt giúp người học tự sửa, KHÔNG nêu đáp án","why":')},"improved":"the learner's text rewritten naturally in English, same ideas, one level up","upgrades":[{"word":"from the text","better":"stronger choice","example":"English example sentence"}] (max 4)}`);
  if(!r)return;const id=last.id||newLog();keep(S.res,t.id,{text,r,id,stage:'done'});save();render();if(innerWidth<=1000)$('result')?.scrollIntoView();if(await put('log',{id,kind:'write',topic:t.id,at:Date.now(),title:t.title,score:num(r.overall),text,res:r}))if(!DB)render()};
 const trying=last?.stage==='try';
 const reveal=()=>{last.stage='done';save();render()};
 const recheck=async()=>{const text=(S.drafts[t.id]||'').trim();if(text===last.text)return toast('Hãy sửa các chỗ gạch chân trong khung bài viết trước.');const ed=arr(last.r.edits);
  const res=await local1('w',()=>CHAM.recheck(last.text,ed,text));if(!res)return;last.fix={res};reveal();if(innerWidth<=1000)$('result')?.scrollIntoView()};
 const fresh=async()=>{const r=await ask('n',`${BASE()}\nCreate one new writing task for this learner. Topic wish: <learner>${(S.idea||'any everyday or work topic').slice(0,200)}</learner>\nJSON: {"title":"tên ngắn bằng tiếng Việt","task":"English task, 1-2 sentences","phrases":["3 useful English sentence starters"],"words":number}`);
  if(!r||!r.task)return;const n={id:'c'+Date.now(),cat:'Đề của tôi',title:str(r.title)||'Đề mới',task:str(r.task),ph:(Array.isArray(r.phrases)?r.phrases:[]).map(str).slice(0,4),n:+r.words||120};S.custom=[n,...S.custom].slice(0,20);setCur('w',n.id)};
 return h('div',{class:'two'},h('section',{},
  picker('w',all,t,x=>made.has(x.id),id=>setCur('w',id)),
  h('p',{lang:'en',style:'margin-top:14px;font-weight:500'},t.task),ta,
  h('div',{class:'row gap'},btn(busy.w?working('w','Đang chấm…'):trying?'Kiểm tra bản sửa':last?'Chấm lại':'Chấm bài',trying?recheck:grade,'main',{disabled:!!busy.w}),trying&&btn('Xem đáp án',reveal,'',{disabled:!!busy.w}),cnt,h('span',{class:'grow'}),
   btn('Viết lại từ đầu',()=>{const o=S.drafts[t.id];if(!o)return;S.drafts[t.id]='';save();render();toast('Đã xóa bản nháp.','Hoàn tác',()=>{S.drafts[t.id]=o;save();render()})},'link')),
  hist.length>1&&h('p',{},'Điểm các lần chấm: ',h('b',{},hist.map(x=>String(x.score).replace('.',',')).join(' → '))),
  frames(t),
  h('details',{},h('summary',{},'Tạo đề mới bằng Claude (có dùng hạn mức)'),h('div',{class:'row'},idea,btn(busy.n?'Đang tạo…':'Tạo đề',fresh,'',{disabled:!!busy.n})))),
 h('section',{id:'result'},h('h2',{},busy.w?'Đang chấm bài của bạn…':trying?'Tự sửa trước khi xem đáp án':last?'Bài đã chấm':'Bài mẫu đã chấm'),
  !last&&h('p',{class:'soft'},'Ví dụ minh họa. Bài của bạn sẽ hiện ở đây: bạn tự sửa theo gợi ý trước, rồi mới xem đáp án.'),
  trying&&h('p',{},'Sửa ngay trong khung bài viết, rồi bấm "Kiểm tra bản sửa".'),
  last?trying?hints(last.text,last.r):[last.fix&&fixed(last),review(last.text,last.r),deeper(last.r,'w',deep)]:review(SAMPLE.text,SAMPLE.res,true)))};

