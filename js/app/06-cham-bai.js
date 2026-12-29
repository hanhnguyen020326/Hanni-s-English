/* ---------- phần chấm bài ---------- */
/* Vị trí từng lỗi: bộ chấm trên máy cho sẵn e.at; lỗi do Claude tìm thì dò theo chữ */
const spots=(text,edits)=>{const hits=[];arr(edits).forEach((e,n)=>{const f=str(e.from);if(!f)return;const clash=i=>hits.some(x=>i<x.i+x.f.length&&i+f.length>x.i);let i=Number.isInteger(e.at)&&text.substr(e.at,f.length)===f&&!clash(e.at)?e.at:-1;if(i<0)do{i=text.indexOf(f,i+1)}while(i>=0&&clash(i));if(i>=0)hits.push({i,f,to:str(e.to),n:n+1})});return hits.sort((a,b)=>a.i-b.i)};
const marked=(text,edits)=>{const hits=spots(text,edits),out=[];let p=0;for(const x of hits){out.push(text.slice(p,x.i),h('del',{},x.f),h('ins',{},x.to||'(bỏ)'));p=x.i+x.f.length}out.push(text.slice(p));return h('div',{class:'sheet'},out)};
const NAMES={task:'Đúng yêu cầu',coherence:'Mạch lạc',vocabulary:'Từ vựng',grammar:'Ngữ pháp',fluency:'Trôi chảy',naturalness:'Tự nhiên'};
const review=(text,r,example)=>{const ed=arr(r.edits),up=arr(r.upgrades);return h('div',{},
 h('div',{class:'mark'},h('div',{class:'big'},String(num(r.overall)).replace('.',',')),h('div',{class:'hand'},str(r.summary))),
 lvNum(r.cefr)!=null&&h('div',{class:'cefr'},h('b',{},lvName(lvNum(r.cefr))),h('div',{},'Ước lượng CEFR của bài này',h('div',{class:'soft'},str(r.cefr_why)))),
 Object.entries(r.scores||{}).filter(([k])=>NAMES[k]).map(([k,v])=>h('div',{class:'bar'},h('span',{},NAMES[k]),h('i',{},h('b',{style:`width:${num(v)*10}%`})),h('span',{},String(num(v)).replace('.',',')))),
 h('h3',{},'Bài đã sửa'),marked(text,ed),
 ed.length>0&&h('h3',{},'Vì sao sửa'),
 h('ul',{class:'list'},ed.map(e=>h('li',{},h('div',{},h('del',{},str(e.from)),' → ',h('b',{},str(e.to)||'(bỏ)'),h('div',{class:'soft'},str(e.why))),!example&&btn('Lưu',()=>addNotes([{front:str(e.from),back:str(e.to),why:str(e.why)}]))))),
 !example&&ed.length>1&&btn('Lưu tất cả lỗi vào Sổ tay',()=>addNotes(ed.map(e=>({front:str(e.from),back:str(e.to),why:str(e.why)})))),
 r.improved&&[h('h3',{},r.by==='may'?'Bản sạch sau khi sửa':'Cách viết tự nhiên hơn'),h('p',{},str(r.improved)),ear(str(r.improved),'Nghe đoạn này')],
 up.length>0&&[h('h3',{},'Nâng cấp từ vựng'),h('ul',{class:'list'},up.map(u=>h('li',{},h('div',{},str(u.word),' → ',h('b',{},str(u.better)),h('div',{class:'soft'},str(u.example))),!example&&btn('Lưu',()=>addNotes([{front:str(u.word),back:str(u.better),why:str(u.example)}])))))],
 !example&&h('p',{class:'soft',style:'margin-top:16px'},r.by==='may'?['Trang tự chấm, không dùng hạn mức Claude. Bộ luật có thể bỏ sót lỗi và không hiểu nội dung bài.',r.full===false&&' Lần này chưa tải được bộ kiểm tra chính tả, nên chỉ dùng luật có sẵn.']:'Điểm và nhận xét do Claude tạo, có thể sai. Hãy dùng để tham khảo.'))};
/* Chấm trên máy (cham.js). Claude chỉ được gọi khi người học bấm nút deeper */
const local1=async(key,f)=>{if(busy[key])return null;busy[key]=CHAM.state==='ready'?true:'load';render();try{await CHAM.load();return await f()}catch(e){console.warn(e);toast('Chưa chấm được bài. Hãy thử lại.');return null}finally{busy[key]=false;render()}};
const gradeHere=async(key,text,o)=>{const r=await local1(key,()=>CHAM.grade(text,{lv:S.lv,...o}));if(r?.bad){toast('Bài có vẻ chưa phải tiếng Anh nên chưa chấm được.');return null}return r};
const working=(k,t)=>busy[k]==='load'?'Đang tải bộ kiểm tra…':t;
const deeper=(r,key,f)=>r?.by==='may'&&AI&&h('div',{class:'row gap'},btn(busy[key]?'Đang hỏi Claude…':'Nhờ Claude chấm kỹ hơn',f,'',{disabled:!!busy[key]}),h('span',{class:'soft'},'Tùy chọn, có dùng hạn mức Claude'));
const newLog=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* Bước tự sửa: chỉ đánh số chỗ sai và gợi ý, chưa cho đáp án */
const hints=(text,r)=>{const ed=arr(r.edits),hits=spots(text,ed),out=[];let p=0;for(const x of hits){out.push(text.slice(p,x.i),h('u',{class:'spot'},x.f),h('sup',{class:'n'},x.n));p=x.i+x.f.length}out.push(text.slice(p));
 return h('div',{},h('div',{class:'mark'},h('div',{class:'big'},String(num(r.overall)).replace('.',',')),h('div',{class:'hand'},`Có ${ed.length} chỗ cần xem lại. Bạn tự sửa được bao nhiêu?`)),
  h('div',{class:'sheet'},out),h('h3',{},'Gợi ý cho từng chỗ'),h('ol',{class:'hints'},ed.map(e=>h('li',{},h('b',{},str(e.type)||'Cách dùng'),': ',str(e.hint)||'Đọc lại chỗ này và thử cách viết khác.'))))};
const fixed=x=>{const ed=arr(x.r.edits),ok=x.fix.res.filter(y=>y.ok).length;return h('div',{class:'card'},h('div',{class:'q'},`Bạn tự sửa được ${ok} / ${ed.length} chỗ`),h('ol',{class:'hints'},ed.map((e,i)=>{const y=x.fix.res[i];return h('li',{},h('b',{class:y.ok?'yes':'nope'},y.ok?'Đã sửa đúng':'Chưa đúng'),': ',str(e.from),y.note&&h('div',{class:'soft'},y.note))})))};

