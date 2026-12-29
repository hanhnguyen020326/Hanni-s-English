/* ---------- Bài học: mẫu câu, tự nói, hội thoại ---------- */
const LESSONS=[
{id:'l1',t:'Nhờ vả lịch sự',r:'a busy but kind colleague. The learner needs a few favours from you today',o:'Hi! You look busy. Is there anything I can do for you?',pats:[
 {p:'Could you possibly…?',vi:'Nhờ việc một cách rất lịch sự',ex:'Could you possibly send me the file today?',d:[['Bạn có thể kiểm tra báo cáo này giúp tôi được không?','Could you possibly check this report for me?'],['Bạn có thể gọi lại cho tôi sau bữa trưa được không?','Could you possibly call me back after lunch?']]},
 {p:'Would you mind + V-ing…?',vi:'Hỏi xem người kia có phiền không',ex:'Would you mind opening the window?',d:[['Bạn có phiền đợi vài phút không?','Would you mind waiting a few minutes?'],['Bạn có phiền giải thích lại lần nữa không?','Would you mind explaining that again?']]},
 {p:'I was wondering if…',vi:'Mở lời nhờ thật nhẹ nhàng',ex:'I was wondering if you could help me with this.',d:[['Tôi muốn hỏi liệu chúng ta có thể gặp nhau vào ngày mai không.','I was wondering if we could meet tomorrow.'],['Tôi muốn hỏi liệu bạn có rảnh chiều nay không.','I was wondering if you were free this afternoon.']]}]},
{id:'l2',t:'Báo trễ và đưa giải pháp',r:'a client who expected the work to be finished today. The learner is the project lead',o:'Hello. I was expecting the final version today. Is everything on track?',pats:[
 {p:'I am afraid…',vi:'Báo tin không vui một cách lịch sự',ex:'I am afraid we need two more days.',d:[['Tôi e là báo cáo chưa sẵn sàng.','I am afraid the report is not ready yet.'],['Tôi e là chúng tôi đã phát hiện một vấn đề.','I am afraid we have found a problem.']]},
 {p:'This is because…',vi:'Nêu lý do ngắn gọn',ex:'This is because the test took longer than planned.',d:[['Đó là vì chúng tôi vẫn đang chờ dữ liệu.','This is because we are still waiting for the data.'],['Đó là vì một đồng nghiệp bị ốm.','This is because a colleague is ill.']]},
 {p:'What we can do is…',vi:'Chuyển sang giải pháp',ex:'What we can do is send you the first part today.',d:[['Điều chúng tôi có thể làm là gửi bản nháp tối nay.','What we can do is send a draft tonight.'],['Điều chúng tôi có thể làm là sắp xếp một cuộc gọi ngắn vào ngày mai.','What we can do is arrange a short call tomorrow.']]}]},
{id:'l3',t:'Nêu ý kiến và phản đối nhẹ nhàng',r:'a colleague who thinks everyone should work in the office five days a week',o:'I really think we should all come to the office every day. Do you agree?',pats:[
 {p:'The way I see it, …',vi:'Mở đầu ý kiến của mình',ex:'The way I see it, we need more time.',d:[['Theo cách tôi nhìn nhận, chất lượng quan trọng hơn tốc độ.','The way I see it, quality matters more than speed.'],['Theo cách tôi nhìn nhận, đây là một ý tưởng hay.','The way I see it, this is a good idea.']]},
 {p:'I see your point, but…',vi:'Công nhận rồi mới phản đối',ex:'I see your point, but it may cost too much.',d:[['Tôi hiểu ý bạn, nhưng chúng ta không có đủ người.','I see your point, but we do not have enough people.'],['Tôi hiểu ý bạn, nhưng khách hàng muốn cách khác.','I see your point, but the client wants something different.']]},
 {p:'What if we…?',vi:'Đề xuất một hướng khác',ex:'What if we tried a smaller test first?',d:[['Nếu chúng ta bắt đầu tuần sau thì sao?','What if we started next week?'],['Nếu chúng ta hỏi ý kiến cả nhóm thì sao?','What if we asked the whole team?']]}]},
{id:'l4',t:'Kể một trải nghiệm',r:'a new friend who loves hearing travel stories',o:'I love travelling! Have you been anywhere interesting?',pats:[
 {p:'I have always wanted to…',vi:'Nói điều mình luôn muốn làm',ex:'I have always wanted to see snow.',d:[['Tôi luôn muốn học bơi.','I have always wanted to learn to swim.'],['Tôi luôn muốn đến thăm Nhật Bản.','I have always wanted to visit Japan.']]},
 {p:'It turned out that…',vi:'Kể kết quả bất ngờ',ex:'It turned out that the hotel was closed.',d:[['Hóa ra chúng tôi đã lên nhầm tàu.','It turned out that we had taken the wrong train.'],['Hóa ra anh ấy sống gần nhà tôi.','It turned out that he lived near my house.']]},
 {p:'The best part was…',vi:'Nêu điều đáng nhớ nhất',ex:'The best part was the food.',d:[['Phần tuyệt nhất là gặp gỡ người địa phương.','The best part was meeting the local people.'],['Phần tuyệt nhất là khung cảnh từ đỉnh núi.','The best part was the view from the top of the mountain.']]}]}];
/* bankX: 1.000 bài mỗi trình độ (hoc-*.js). "## chủ đề", "# nhóm", 5 dòng mẫu câu, 10 dòng "123|tên|vai|câu mở đầu" (3 số = mẫu câu dùng trong bài). Mã theo vị trí: chỉ sửa tại chỗ.
   bankL: 100 bài mỗi trình độ (bai-*.js): 20 nhóm chức năng, mỗi nhóm 5 tình huống, 3 trong 5 mẫu theo PICK */
const patOf=x=>{const[p,vi,ex,...d]=x.split('|');return{p,vi,ex,d:d.map(y=>y.split('='))}},LX={};
const bankX=()=>LX[S.lv]||=(window.HX?.[S.lv]||'').split(/^## /m).filter(x=>x.trim()).flatMap((tp,ti)=>{const[top,...gs]=tp.trim().split(/^# /m);return gs.flatMap((g,gi)=>{const L=g.trim().split(/\r?\n/).filter(Boolean),pats=L.slice(1,6).map(patOf);
 return L.slice(6).map((x,i)=>{const[k,t,r,o]=x.split('|');return{id:`${S.lv}-lx-${ti}-${gi}-${i}`,no:i+1,top:top.trim(),cat:L[0].trim(),t,title:t,r,o,pats:[...k].map(n=>pats[n-1])}})})});
const PICK=[[0,1,2],[2,3,4],[0,1,3],[1,2,4],[0,3,4]],LB={};
const bankL=()=>LB[S.lv]||=(window.BAI?.[S.lv]?.l||'').split(/^# /m).filter(x=>x.trim()).flatMap((g,gi)=>{const L=g.trim().split(/\r?\n/),pats=L.slice(1,6).map(patOf);
 return L.slice(6).map((x,i)=>{const[t,r,o]=x.split('|');return{id:`${S.lv}-l-${gi*5+i}`,no:gi*5+i+1,top:'Nhóm chức năng chung',cat:L[0],t,title:t,r,o,pats:PICK[i].map(j=>pats[j])}})});
const lessons=()=>[...bankX(),...bankL(),...S.lessons.map(x=>({...x,top:'Khác',cat:'Bài của tôi',title:x.t})),...LESSONS.map(x=>({...x,top:'Khác',cat:'Bộ bài ban đầu',title:x.t}))],drillsOf=l=>[0,1].flatMap(j=>l.pats.map(p=>p.d[j]).filter(Boolean));
/* Bài đã học nhận theo mã (ref); bản ghi cũ chưa có ref thì nhận theo tên, chỉ với bộ bài cũ. S.learnt giữ mã trên máy này */
const learntSet=()=>{S.learnt||={};const s=new Set();for(const x of lists.log)if(x.kind==='lesson'){if(x.ref)S.learnt[x.ref]=1;else s.add(x.title)}return{has:l=>!!S.learnt[l.id]||(!l.id.includes('-lx-')&&s.has(l.t))}};
const goLesson=id=>{S.les={id,step:0,d:0,ans:null,good:0,chat:null};save();render()};
const lesson=()=>{if(!S.les||!lessons().some(x=>x.id===S.les.id))S.les={id:lessons()[0].id,step:0,d:0,ans:null,good:0,chat:null};
 const s=S.les,all=lessons(),l=all.find(x=>x.id===s.id),learnt=learntSet(),D2=drillsOf(l);
 const to=n=>{if(M)return;s.step=n;if(n===1&&s.d>=D2.length){s.d=0;s.good=0;s.ans=null}if(n===2&&!s.chat){s.chat={turns:[{who:'ai',text:l.o}],used:[],sum:null};if(S.voice)say(l.o)}save();render()};
 const wish=h('input',{id:'lwish',class:'grow',placeholder:'Ví dụ: đàm phán giá, đi thuê nhà',value:S.lwish||'','aria-label':'Chủ đề cho bài học mới',on:{input(){S.lwish=wish.value;save()}}});
 const make=async()=>{const r=await ask('l',`${BASE()}\nCreate one short speaking lesson. Topic wish: <learner>${(S.lwish||'an everyday situation').slice(0,200)}</learner>\nExactly 3 reusable sentence patterns that fit one realistic conversation, each with exactly 2 drills.\nJSON: {"title":"tên ngắn tiếng Việt","role":"in English: who you will play and who the learner is","opener":"your first line in English","patterns":[{"p":"English pattern with …","vi":"khi nào dùng, tiếng Việt","ex":"English example","drills":[{"vi":"câu tiếng Việt tự nhiên","en":"English answer using the pattern"}]}]}`);
  if(!r)return;const pats=arr(r.patterns).map(x=>({p:str(x.p),vi:str(x.vi),ex:str(x.ex),d:arr(x.drills).map(y=>[str(y.vi),str(y.en)]).filter(y=>y[0]&&y[1]).slice(0,2)})).filter(x=>x.p&&x.d.length).slice(0,3);
  if(pats.length<3||!r.opener)return toast('Bài học chưa đủ nội dung. Hãy tạo lại.');const n={id:'cl'+Date.now(),t:str(r.title)||'Bài học mới',r:str(r.role)||'a friendly partner',o:str(r.opener),pats};S.lessons=[n,...S.lessons].slice(0,20);goLesson(n.id)};
 const top=[picker('l',all,l,x=>learnt.has(x),goLesson,'Bài'),h('div',{class:'row gap'},h('h2',{class:'grow',style:'margin:0'},l.t),btn('Học lại từ đầu',()=>M||goLesson(l.id),'link')),
  h('ol',{class:'steps'},['Học mẫu câu','Tự nói','Dùng thật'].map((x,i)=>h('li',{class:i===s.step?'now':i<s.step?'past':''},btn(x,()=>to(i),'',i===s.step?{'aria-current':'step'}:{}))))];
 let body;
 if(s.step===0)body=[h('div',{class:'pats'},l.pats.map(x=>h('div',{class:'card'},h('div',{class:'q',lang:'en'},x.p),h('p',{},x.vi),h('p',{class:'hand',lang:'en'},x.ex),ear(x.ex,'Nghe ví dụ')))),h('div',{class:'row gap'},btn('Sang phần tự nói',()=>to(1),'main')),
  h('details',{},h('summary',{},'Tạo bài học mới bằng Claude (có dùng hạn mức)'),h('div',{class:'row'},wish,btn(busy.l?'Đang tạo…':'Tạo bài học',make,'',{disabled:!!busy.l})))];
 else if(s.step===1){const x=D2[s.d];
  if(!x)body=[h('h2',{},`Bạn nói được ${s.good} / ${D2.length} câu`),h('p',{},s.good<D2.length?'Các câu chưa nói được đã vào Sổ tay để ôn lại.':'Bạn đã sẵn sàng dùng các mẫu này trong hội thoại.'),h('div',{class:'row gap'},btn('Sang phần dùng thật',()=>to(2),'main'),btn('Luyện lại',()=>to(1)))];
  else{const pat=l.pats.find(p=>p.d.includes(x)),live=h('p',{class:'soft',lang:'en',style:'min-height:1.6em'}),inp=h('input',{id:'drill',class:'grow',lang:'en',autocomplete:'off',placeholder:'Hoặc gõ câu tiếng Anh','aria-label':'Câu tiếng Anh của bạn'});
   const show=t=>{s.ans=t||'';sfx(toneOf(x[1],t));save();render();say(x[1])},next=ok=>{if(ok)s.good++;else addNotes([{front:x[0],back:x[1],why:'Mẫu câu: '+pat.p,q:true}]);s.d++;s.ans=null;save();render()};
   const c=s.ans?compare(x[1],s.ans):null;
   body=[h('p',{class:'soft'},`Câu ${s.d+1} / ${D2.length}. Nói bằng tiếng Anh trước, rồi mới nghe đáp án.`),h('div',{class:'say'},x[0]),
    s.ans==null?[h('div',{class:'row gap'},micBtn('Nói tiếng Anh',t=>live.textContent=t,t=>t?show(t):toast('Chưa nghe được gì. Hãy thử lại.'))),live,h('form',{class:'row gap',on:{submit(e){e.preventDefault();if(!inp.value.trim())return toast('Hãy nói hoặc gõ câu của bạn trước.');show(inp.value.trim())}}},inp,h('button',{},'Kiểm tra')),
     h('div',{class:'row'},h('details',{},h('summary',{},'Gợi ý mẫu câu'),h('p',{class:'hand',lang:'en'},pat.p)),btn('Tôi chưa nói được',()=>show(''),'link'))]
    :[s.ans&&h('p',{},'Bạn nói: ',h('span',{lang:'en'},s.ans)),h('div',{class:'say',lang:'en',style:'margin-top:8px'},c?c.a.flatMap((w,i)=>[h('span',{class:c.ok[i]?'ok':'no'},w),' ']):x[1]),
     s.ans&&h('p',{class:'soft'},'Từ gạch đỏ khác với câu mẫu. Cách nói khác vẫn có thể đúng, bạn tự đánh giá nhé.'),
     h('div',{class:'row gap'},btn('Cần ôn lại',()=>next(false)),btn('Tôi nói được',()=>next(true),'main'),ear(x[1],'Nghe đáp án'))]]}}
 else body=scene(s.chat||(s.chat={turns:[{who:'ai',text:l.o}],used:[],sum:null}),{t:l.t,r:l.r},l);
 return h('div',{},top,body)};

