/* ---------- Sổ tay ---------- */
/* Lịch ôn FSRS-6 (open-spaced-repetition, tham số mặc định, mục tiêu nhớ 90%). s: độ bền (ngày), d: độ khó 1-10, last: lần ôn trước.
   g: 1 quên, 2 khó, 3 nhớ, 4 dễ. Mục cũ xếp theo hộp (box) được đổi sang: độ bền = khoảng chờ của hộp đó */
const DAY=864e5,WAIT=[0,1,3,7,16,35];
const FW=[.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,.1542],FK=Math.pow(.9,-1/FW[20])-1;
const recallAt=(t,s)=>Math.pow(1+FK*t/s,-FW[20]),dClamp=x=>Math.max(1,Math.min(10,x)),dInit=g=>FW[4]-Math.exp(FW[5]*(g-1))+1;
const memOf=n=>n.s>0?{s:n.s,d:n.d||5,last:n.last||n.at}:n.box>0?{s:WAIT[n.box]||1,d:5,last:n.due-(WAIT[n.box]||1)*DAY}:null;
const recallNow=n=>{const m=memOf(n);return m?recallAt(Math.max(0,(Date.now()-m.last)/DAY),m.s):0};
const fsrs=(n,g)=>{const now=Date.now(),m=memOf(n);let s,d;
 if(!m){s=FW[g-1];d=dClamp(dInit(g))}
 else{const t=Math.max(0,(now-m.last)/DAY),R=recallAt(t,m.s);s=m.s;d=m.d;
  if(t<.5){const k=Math.exp(FW[17]*(g-3+FW[18]))*Math.pow(s,-FW[19]);s*=g>1?Math.max(1,k):k}
  else if(g===1)s=Math.min(s,FW[11]*Math.pow(d,-FW[12])*(Math.pow(s+1,FW[13])-1)*Math.exp(FW[14]*(1-R)));
  else s*=1+Math.exp(FW[8])*(11-d)*Math.pow(s,-FW[9])*(Math.exp((1-R)*FW[10])-1)*(g===2?FW[15]:1)*(g===4?FW[16]:1);
  d=dClamp(FW[7]*dInit(4)+(1-FW[7])*(d-FW[6]*(g-3)*(10-d)/9))}
 s=Math.max(.1,Math.min(3650,s));const days=g===1?0:Math.max(1,Math.min(365,Math.round(s)));
 return{s:Math.round(s*1000)/1000,d:Math.round(d*1000)/1000,last:now,days,due:days?back(0)+days*DAY:now+6e5}};
const graded=(n,g)=>{const{days,...m}=fsrs(n,g);return{...n,...m}};
const waitName=(n,g)=>{const k=fsrs(n,g).days;return!k?'10 phút':k<60?k+' ngày':Math.round(k/30)+' tháng'};
const rateBtns=(n,f,gs=[1,2,3,4])=>gs.map(g=>h('button',{type:'button',class:'rate'+(g===3?' main':''),on:{click:()=>f(g)}},['','Quên','Khó','Nhớ','Dễ'][g],h('small',{},waitName(n,g))));
/* Lưu một mục rồi xếp lịch ngay, không hiện thông báo */
const noteNow=async(x,g)=>{await ready;const old=lists.notes.find(y=>y.front===x.front&&y.back===x.back),n=old||{front:x.front,back:x.back,why:x.why||'',q:!!x.q,box:0,at:Date.now()};return put('notes',graded(n,g))};
let open=null,find='';
const day=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()};
const back=n=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()-n).getTime()};
const restDay=t=>{if(!S.plan?.d)return false;const x=S.plan.d[new Date(t).getDay()];return!x?.m||!x.a?.length};
/* Cho nghỉ một ngày trong mỗi 7 ngày mà không mất chuỗi */
const streak=()=>{const s=new Set(lists.log.map(x=>day(x.at)));const first=Math.min(...s);let n=0,i=s.has(back(0))?0:1,g=-7;for(;;i++){if(back(i)<first)return n;if(s.has(back(i)))n++;else if(restDay(back(i)))continue;else if(s.has(back(i+1))&&i-g>=7)g=i;else return n}};
const KIND={write:'Viết',talk:'Nói tự do',chat:'Hội thoại',three:'Nói 3 lượt',lesson:'Bài học'};
/* Biểu đồ tiến bộ: mỗi chấm là một bài, xếp theo thứ tự làm */
const SKILL={write:'w',talk:'s',three:'s',chat:'s',lesson:'s'},SK={w:{n:'Viết',c:'var(--s1)',min:50},s:{n:'Nói',c:'var(--s2)',min:40}};
const ro=new ResizeObserver(es=>es.forEach(e=>e.target.draw?.()));
const sv=(t,a,x)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e};
const dm=t=>{const d=new Date(t);return d.getDate()+'/'+(d.getMonth()+1)};
const level=k=>{const a=lists.log.filter(x=>SKILL[x.kind]===k&&lvNum(x.res?.cefr)!=null&&wc(str(x.text))>=SK[k].min).sort((a,b)=>b.at-a.at).slice(0,5).map(x=>lvNum(x.res.cefr)).sort((a,b)=>a-b);return{n:a.length,v:a.length>=3?a[Math.floor((a.length-1)/2)]:null}};
const progress=()=>{const isLv=S.metric!=='score';
 const val=x=>isLv?lvNum(x.res?.cefr):x.score;
 let pts=lists.log.filter(x=>SKILL[x.kind]&&val(x)!=null).sort((a,b)=>a.at-b.at);if(S.span!=='all')pts=pts.slice(-20);
 pts=pts.map((x,i)=>({x,i,v:+val(x)||0,k:SKILL[x.kind],short:wc(str(x.text))<SK[SKILL[x.kind]].min}));
 const text=p=>isLv?lvName(p.v):String(p.v).replace('.',',');
 const pick=(id,label,opts,cur,key)=>h('select',{id,'aria-label':label,on:{change(e){S[key]=e.target.value;save();render()}}},opts.map(([v,l])=>h('option',{value:v,selected:v===cur},l)));
 const tip=h('div',{class:'tip',hidden:true}),svg=sv('svg',{class:'plot',tabindex:0,role:'img','aria-label':`Biểu đồ ${isLv?'trình độ CEFR':'điểm'} của ${pts.length} bài. Dùng phím mũi tên để xem từng bài; danh sách đầy đủ nằm ở mục Bài đã làm.`});
 const lo=isLv?-.3:0,hi=isLv?5.3:10,H=250,T=14,B=28,Lf=34,R=14;let cur=-1,W=0;
 const X=i=>pts.length<2?(Lf+W-R)/2:Lf+8+i*(W-Lf-R-16)/(pts.length-1),Y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
 const show=i=>{cur=i;const old=svg.querySelector('.cross');old?.remove();const p=pts[i];if(!p){tip.hidden=true;return}
  svg.prepend(sv('line',{class:'cross',x1:X(i),x2:X(i),y1:T,y2:H-B,stroke:'var(--soft)','stroke-width':1}));
  tip.replaceChildren(h('b',{},text(p)),h('div',{},h('i',{class:'key',style:`background:${SK[p.k].c}`}),SK[p.k].n+', '+dm(p.x.at)),h('div',{},str(p.x.title)),p.short?h('div',{},'Bài ngắn, ước lượng kém tin cậy'):'');
  tip.hidden=false;const w=tip.offsetWidth;tip.style.left=Math.max(0,Math.min(W-w,X(i)+(X(i)>W/2?-w-12:12)))+'px';tip.style.top=T+'px'};
 svg.draw=()=>{W=svg.clientWidth;if(!W)return;svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  for(const t of isLv?[0,1,2,3,4,5]:[0,2,4,6,8,10])svg.append(sv('line',{x1:Lf,x2:W-R,y1:Y(t),y2:Y(t),stroke:'var(--line)'}),sv('text',{x:Lf-8,y:Y(t)+5,'text-anchor':'end'},isLv?LV[t]:t));
  const step=Math.max(1,Math.ceil(pts.length/Math.max(2,Math.floor(W/90))));let last='';pts.forEach((p,i)=>{if(i%step)return;const s=dm(p.x.at);if(s!==last)svg.append(sv('text',{x:X(i),y:H-6,'text-anchor':'middle'},s));last=s});
  for(const k of['w','s']){const a=pts.filter(p=>p.k===k);if(a.length>1)svg.append(sv('path',{d:a.map((p,j)=>(j?'L':'M')+X(p.i)+' '+Y(p.v)).join(''),fill:'none',stroke:SK[k].c,'stroke-width':2,'stroke-linejoin':'round'}));
   for(const p of a)svg.append(sv('circle',{cx:X(p.i),cy:Y(p.v),r:5,fill:p.short?'var(--paper)':SK[k].c,stroke:p.short?SK[k].c:'var(--paper)','stroke-width':2}))}
  if(cur>=0)show(cur)};
 const near=e=>{if(!pts.length)return;const x=e.clientX-svg.getBoundingClientRect().left;let b=0;pts.forEach((p,i)=>{if(Math.abs(X(i)-x)<Math.abs(X(b)-x))b=i});show(b)};
 svg.addEventListener('pointermove',near);svg.addEventListener('pointerdown',near);svg.addEventListener('pointerleave',()=>show(-1));svg.addEventListener('focus',()=>{if(cur<0&&svg.matches(':focus-visible'))show(pts.length-1)});svg.addEventListener('blur',()=>show(-1));
 svg.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d)return;e.preventDefault();show(Math.max(0,Math.min(pts.length-1,(cur<0?pts.length:cur)+d)))});
 ro.disconnect();if(pts.length)ro.observe(svg);
 return h('div',{class:'prog'},h('h2',{},'Tiến bộ của bạn'),
  h('div',{class:'levels'},['w','s'].map(k=>{const l=level(k);return h('div',{},h('span',{},h('i',{class:'key',style:`background:${SK[k].c}`}),SK[k].n),h('b',{},l.v==null?'–':lvName(l.v)),h('div',{class:'soft'},l.v==null?`Cần thêm ${3-l.n} bài từ ${SK[k].min} từ trở lên`:`Trung vị của ${l.n} bài đủ dài gần nhất`)) })),
  h('div',{class:'row gap'},pick('metric','Số đo',[['cefr','Trình độ CEFR'],['score','Điểm 0–10']],isLv?'cefr':'score','metric'),pick('span','Phạm vi',[['20','20 bài gần nhất'],['all','Tất cả']],S.span==='all'?'all':'20','span')),
  pts.length?h('div',{class:'plotbox'},svg,tip):h('div',{class:'card'},isLv?'Chấm một bài viết hoặc bài nói để có điểm đầu tiên trên biểu đồ. Các bài chấm trước đây chưa có ước lượng CEFR; chọn "Điểm 0–10" để xem chúng.':'Chấm một bài viết hoặc bài nói để có điểm đầu tiên trên biểu đồ.'),
  h('p',{class:'soft'},'Mỗi chấm là một bài, xếp theo thứ tự làm. ',pts.some(p=>p.short)&&'Chấm rỗng là bài ngắn, kém tin cậy hơn. ',isLv?'CEFR là ước lượng từ số đo của bài hoặc từ Claude, không thay cho bài thi. Phần nói chỉ xét lời đã ghi thành chữ, không xét phát âm.':'Điểm có thể phụ thuộc trình độ bạn chọn khi làm bài, nên hãy so các bài cùng trình độ.'))};
const book=()=>{const due=dueNotes(),c=due.find(n=>n.id===open)||due[0];
 const week=[6,5,4,3,2,1,0].map(i=>({t:back(i),n:lists.log.filter(x=>day(x.at)===back(i)).reduce((a,x)=>a+((x.kind==='shadow'||x.kind==='dict')&&+x.n||1),0)})),max=Math.max(1,...week.map(w=>w.n)),hist=lists.log.filter(x=>KIND[x.kind]).sort((a,b)=>b.at-a.at).slice(0,40);
 const answer=async g=>{open=null;await put('notes',graded(c,g));if(!DB)render()};
 const ul=h('ul',{class:'list'}),fill=()=>{const f=find.toLowerCase(),a=lists.notes.filter(n=>(n.front+n.back+n.why).toLowerCase().includes(f)).sort((a,b)=>b.at-a.at);ul.replaceChildren(...a.slice(0,200).map(n=>h('li',{},h('div',{},h(n.q?'span':'del',{},n.front),' → ',h('b',{},n.back),n.q&&ipa(n.back),h('div',{class:'soft'},n.why)),btn('Xóa',()=>drop('notes',n),'link'))));if(!a.length)ul.append(h('li',{},h('div',{class:'soft'},find?'Không tìm thấy mục nào.':'Chưa có mục nào. Bấm "Lưu" cạnh một lỗi đã sửa để thêm vào đây.')))};fill();
 const f1=h('input',{id:'n1',class:'grow',placeholder:'Từ hoặc câu sai','aria-label':'Từ hoặc câu sai'}),f2=h('input',{id:'n2',class:'grow',placeholder:'Cách dùng đúng','aria-label':'Cách dùng đúng'});
 return h('div',{class:'two'},h('section',{},h('h2',{},due.length?`${due.length} mục cần ôn`:'Hôm nay không còn mục cần ôn'),
  c?h('div',{class:'card'},h('div',{class:'q',lang:'en'},c.front),open===c.id?[h('div',{class:'hand',lang:'en',style:'font-size:28px'},c.back),c.q&&ipa(c.back),h('p',{},c.why),h('div',{class:'row'},rateBtns(c,answer),ear(c.back))]:[h('p',{class:'soft'},c.q?'Nói bằng tiếng Anh trước, rồi mới xem đáp án.':'Bạn nhớ cách nói đúng hoặc hay hơn không?'),btn('Xem đáp án',()=>{open=c.id;render()},'main')]):h('p',{class:'soft'},'Mỗi mục sẽ quay lại vào lúc bạn sắp quên: càng nhớ chắc, khoảng chờ càng dài.'),
  h('h3',{},'Lỗi và từ đã lưu'),h('input',{id:'find',type:'search',value:find,placeholder:'Tìm trong sổ tay','aria-label':'Tìm trong sổ tay',style:'width:100%;margin-bottom:10px',on:{input(e){find=e.target.value;fill()}}}),
  h('form',{class:'row',style:'margin-bottom:10px',on:{async submit(e){e.preventDefault();const a=f1.value.trim(),b=f2.value.trim();if(!a||!b)return toast('Hãy điền cả hai ô.');f1.value=f2.value='';await addNotes([{front:a,back:b}]);if(!DB)render()}}},f1,f2,h('button',{},'Thêm')),ul),
 h('section',{},progress(),h('h2',{style:'margin-top:28px'},streak()?`Đã học ${streak()} ngày liên tiếp`:'Bắt đầu chuỗi ngày học hôm nay'),h('p',{class:'soft'},'Số bài mỗi ngày trong 7 ngày qua'),
  h('div',{class:'days'},week.map(w=>h('div',{},w.n||'',h('i',{style:`height:${w.n?w.n/max*90:2}px`}),['CN','T2','T3','T4','T5','T6','T7'][new Date(w.t).getDay()]))),
  h('h3',{},'Bài đã làm'),hist.length?hist.map(x=>h('details',{style:'border-top:1px solid var(--line)'},h('summary',{},h('span',{style:'flex:1'},`${KIND[x.kind]}: ${x.title}`),lvNum(x.res?.cefr)!=null&&h('span',{style:'margin-left:12px'},lvName(lvNum(x.res.cefr))),h('span',{class:'hand',style:'margin-left:12px'},String(x.score).replace('.',','))),h('p',{class:'soft'},new Date(x.at).toLocaleString('vi-VN')),review(str(x.text),x.res||{}),btn('Xóa bài này',()=>drop('log',x),'link'))):h('p',{class:'soft'},'Bài bạn đã chấm sẽ hiện ở đây.'),
  local&&h('p',{class:'soft',style:'margin-top:16px'},'Bạn đang ở chế độ không đồng bộ: dữ liệu chỉ lưu trong trình duyệt này.')))};

