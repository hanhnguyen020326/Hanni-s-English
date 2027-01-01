/* ---------- Lịch tuần: S.plan = {at, d: {0..6 (Chủ nhật = 0): {m: phút, a: [mã kỹ năng], c: chủ đề hoặc ''}}} ---------- */
const DAYS=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],DSH=['CN','T2','T3','T4','T5','T6','T7'],ORDER=[1,2,3,4,5,6,0],MINS=[0,10,15,20,30,45,60];
/* k: loại nhật ký chứng tỏ đã làm, m: số phút ước tính, q: có gọi Claude */
const ACT={on:{n:'Ôn tập tổng hợp',k:['today']},viet:{n:'Viết',m:15,k:['write']},noi:{n:'Nói tự do',m:5,k:['talk','three']},nhai:{n:'Nhại câu',m:5,k:['shadow']},chep:{n:'Nghe chép',m:5,k:['dict']},tuvung:{n:'Từ vựng',m:10,k:['word']},baihoc:{n:'Bài học',m:15,k:['lesson'],q:1},hoithoai:{n:'Hội thoại',m:10,k:['chat'],q:1}};
const D0=(m,...a)=>({m,a,c:''}),OFF=()=>D0(0);
const PRESET=[['Nhẹ nhàng','3 buổi, mỗi buổi 15 phút',()=>({1:D0(15,'on','noi','chep'),2:OFF(),3:D0(15,'on','tuvung'),4:OFF(),5:D0(15,'on','nhai','noi'),6:OFF(),0:OFF()})],
 ['Đều đặn','5 buổi, mỗi buổi 30 phút',()=>({1:D0(30,'on','viet','noi'),2:D0(30,'on','tuvung','noi','chep'),3:D0(30,'on','baihoc','nhai'),4:D0(30,'on','hoithoai','tuvung'),5:D0(30,'on','viet','chep'),6:OFF(),0:OFF()})],
 ['Tăng tốc','6 buổi, 30 đến 45 phút',()=>({1:D0(45,'on','viet','tuvung'),2:D0(45,'on','baihoc','noi','nhai'),3:D0(45,'on','hoithoai','viet'),4:D0(45,'on','tuvung','baihoc'),5:D0(45,'on','viet','hoithoai'),6:D0(30,'on','noi','nhai','chep'),0:OFF()})]];
const planDay=i=>{const x=S.plan?.d?.[i];return x?{m:+x.m||0,a:(Array.isArray(x.a)?x.a:[]).filter(k=>ACT[k]),c:DE.cats.includes(x.c)?x.c:''}:OFF()};
const revLen=m=>m<=15?5:m<=40?10:20,costOf=(k,m)=>k==='on'?revLen(m):ACT[k].m;
let hnv='',pday=null,loaded=false,planT;ready.then(()=>loaded=true);
const planPath=()=>base+'/lists/plan';
const setPlan=p=>{S.plan={...p,at:Date.now()};save();render();clearTimeout(planT);planT=setTimeout(async()=>{await ready;if(DB)try{await DB.doc(planPath()+'/week').set(S.plan)}catch{toast('Lịch mới chỉ lưu trên máy này. Hãy thử sửa lại sau.')}},700)};
const gotPlan=s=>{const x=s.docs.map(d=>d.data())[0];if(x&&(+x.at||0)>(+S.plan?.at||0)){S.plan=x;save();if(tab==='hom-nay'&&idle())render()}};
const idle=()=>!S.td||S.td.done||S.td.day!==back(0);

/* Đề xuất cho hôm nay: chọn một lần rồi giữ nguyên cả ngày, theo trình độ */
const themeOf=(p,t=back(0))=>p.c||DE.cats[((Math.round((t-new Date(2026,0,5).getTime())/DAY)%10)+10)%10];
const inTheme=(a,c)=>{const b=a.filter(x=>(x.top||x.cat)===c);return b.length?b:a};
const partsOf=c=>{const t=DE.cats.indexOf(c),known=knownSet(),m=new Map();for(const x of words())if(x.t===t){const y=m.get(x.p)||{t,p:x.p,n:0,g:0};y.n++;if(known.has(x.id))y.g++;m.set(x.p,y)}return[...m.values()]};
const PICKS={
 viet:c=>{const x=pickNew(inTheme(topics(),c),y=>S.wrote?.[y.id]||lists.log.some(z=>z.topic===y.id));return{id:x.id,t:x.title}},
 noi:c=>{const x=pickNew(inTheme(asks(),c),spoken());return{id:x.id,t:x.title}},
 nhai:c=>{const said=saidSet(),a=sents().filter(x=>x.cat===c),x=a.find(y=>!said.has(y))||a[0]||sents()[0];return{id:x.id,t:'10 câu, từ câu '+(x.no||1)}},
 chep:()=>({t:'10 câu'}),
 tuvung:(c,re)=>{const a=partsOf(c),b=a.filter(x=>x.g<x.n),l=b.length?b:a,x=re?l[Math.floor(Math.random()*l.length)]:l[0];return{v:x?.t||0,p:x?.p||0,t:`Phần ${(x?.p||0)+1}, 10 từ`}},
 baihoc:(c,re)=>{const L=learntSet(),all=lessons(),cur=all.find(x=>x.id===S.les?.id);if(!re&&cur&&S.les.step>0&&!L.has(cur))return{id:cur.id,t:cur.t,go:1};const a=inTheme(all,c),x=re?pickNew(a,y=>L.has(y)):a.find(y=>!L.has(y))||a[0];return{id:x.id,t:x.t}},
 hoithoai:(c,re)=>{const all=scenes(),cur=all.find(x=>x.id===S.chat?.sid);if(!re&&cur&&!S.chat.sum&&S.chat.turns.some(x=>x.who==='me'))return{id:cur.id,t:cur.t,go:1};const x=pickNew(inTheme(all,c),talkedSet());return{id:x.id,t:x.t}}};
const todayPlan=()=>{const p=planDay(new Date().getDay());if(!p.m||!p.a.length)return null;const c=themeOf(p),key=[back(0),S.lv,c].join('|'),sig=p.m+'|'+p.a.join();
 if(S.sug?.key!==key)S.sug={key,it:{},ord:null};const s=S.sug;
 if(s.sig!==sig){/* kỹ năng lâu chưa luyện đứng trước; phần vượt thời gian để cuối, làm nếu còn sức */
  const last=k=>Math.max(0,...lists.log.filter(x=>ACT[k].k.includes(x.kind)&&x.at<back(0)).map(x=>x.at)),rest=p.a.filter(k=>k!=='on').map((k,i)=>[last(k),i,k]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
  let left=p.m;const main=[],more=[];for(const k of[...(p.a.includes('on')?['on']:[]),...rest]){const w=costOf(k,p.m);if(!main.length||w<=left){main.push(k);left-=w}else more.push(k)}s.ord=main;s.more=more;s.sig=sig}
 for(const k of[...s.ord,...s.more])if(k!=='on')s.it[k]||=PICKS[k](c);save();return{p,c,s}};
const doneToday=k=>{const a=lists.log.filter(x=>ACT[k].k.includes(x.kind)&&x.at>=back(0));if(k==='nhai'||k==='chep'){const n=Math.max(0,...a.map(x=>Array.isArray(x.ids)?x.ids.length:0));return{ok:n>=10,n}}return{ok:a.length>0}};
const openTask=(k,x,c,m)=>{if(M)return;const go=t=>{save();location.hash=t};
 if(k==='on'){S.tm=revLen(m);return void ready.then(startDay)}
 if(k==='viet'){S.tp[S.lv+'w']=x.id;S.fw='';go('viet')}
 else if(k==='noi'){S.tp[S.lv+'s']=x.id;S.fs='';S.mode='tudo';go('noi')}
 else if(k==='nhai'){const said=saidSet(),a=sents().filter(y=>y.cat===c),y=a.find(z=>!said.has(z));S.tp[S.lv+'n']=y?.id||x.id;S.fn=c;S.mode='nhai';shadow=null;go('noi')}
 else if(k==='chep'){const d=(S.dct||={})[S.lv];if(d?.cat!==c)S.dct[S.lv]={cat:c,id:'',ans:null};S.mode='chep';go('noi')}
 else if(k==='tuvung'){const v=(S.vp||={})[S.lv]||={sent:{},res:{}};if(v.t!==x.v||v.p!==x.p||!v.q)Object.assign(v,{t:x.v,p:x.p,step:0,q:[],d:0,ans:null,ok:[],miss:[],cur:0});go('tu-vung')}
 else if(k==='baihoc'){if(S.les?.id!==x.id)S.les={id:x.id,step:0,d:0,ans:null,good:0,chat:null};go('bai-hoc')}
 else{go('hoi-thoai');if(S.chat?.sid!==x.id)setTimeout(()=>startChat(x.id),60)}};
const taskList=()=>{if(!loaded)return h('p',{class:'soft'},'Đang tải lịch của bạn…');const T0=todayPlan();if(!T0)return null;const{p,c,s}=T0,st=Object.fromEntries([...s.ord,...s.more].map(k=>[k,doneToday(k)])),next=s.ord.find(k=>!st[k].ok),n=s.ord.filter(k=>st[k].ok).length;
 const row=k=>{const x=s.it[k]||{},d=st[k],a=ACT[k];return h('li',{class:d.ok?'done':''},h('i',{'aria-hidden':'true'},d.ok?'✓':''),h('div',{class:'grow'},h('b',{},a.n),h('span',{class:'soft'},' '+[`${costOf(k,p.m)} phút`,d.n>0&&!d.ok&&`${d.n}/10 câu`,x.go&&'đang dở',a.q&&'dùng Claude'].filter(Boolean).join(' · ')),!d.ok&&['viet','noi','tuvung','baihoc','hoithoai'].includes(k)&&icon('swap','Đổi bài '+a.n,()=>{s.it[k]=PICKS[k](c,true);save();render()},'t'),x.t&&h('div',{},x.t)),
   btn(d.ok?'Làm thêm':'Bắt đầu',()=>openTask(k,x,c,p.m),k===next?'main':d.ok?'link':'',{ariaLabel:(d.ok?'Làm thêm: ':'Bắt đầu: ')+a.n}))};
 return[h('p',{},n===s.ord.length?'Bạn đã làm xong lịch hôm nay.':`Đã xong ${n} / ${s.ord.length} việc.`,` Chủ đề: ${c}.`),h('ul',{class:'todo'},s.ord.map(row)),s.more.length>0&&[h('h3',{},'Nếu còn thời gian'),h('ul',{class:'todo'},s.more.map(row))]]};
const home=f=>h('div',{class:'hm'},h('div',{class:'row seg'},[['','Bài hôm nay'],['lich','Lịch tuần']].map(([k,l])=>btn(l,()=>{hnv=k;render()},hnv===k?'main':'',{ariaPressed:String(hnv===k)}))),h('div',{class:'hb'},hnv==='lich'?planner():f()));
/* Tiến độ mỗi chủ đề theo kỹ năng, ở trình độ đang chọn: {chủ đề: {kỹ năng: [đã học, tổng, có bài dở]}}. Chỉ tính bộ bài chia theo 10 chủ đề */
const SKILLS=Object.keys(ACT).filter(k=>k!=='on');
const topicStats=()=>{noteBegun();S.wrote||={};for(const x of lists.log)if(x.kind==='write')S.wrote[x.topic]=1;const said=saidSet(),L=learntSet(),known=knownSet(),pool=dictPool(),
  src={viet:[topics(),x=>S.wrote[x.id],x=>begun('w',x)],noi:[asks(),spoken(),x=>begun('s',x)],nhai:[sents(),x=>said.has(x)],chep:[pool,x=>S.heard[x.id]],tuvung:[words(),x=>known.has(x.id)],baihoc:[lessons(),x=>L.has(x),x=>begun('l',x)],hoithoai:[scenes(),talkedSet(),x=>begun('c',x)]},
  out=Object.fromEntries(DE.cats.map(c=>[c,Object.fromEntries(SKILLS.map(k=>[k,[0,0,false]]))]));
 for(const k of SKILLS){const[a,done,mid]=src[k];for(const x of a){const r=out[k==='tuvung'?DE.cats[x.t]:x.top||x.cat]?.[k];if(!r)continue;r[1]++;if(done(x))r[0]++;else if(mid?.(x))r[2]=true}}return out};
const sumOf=(st,ks)=>ks.reduce((a,k)=>[a[0]+st[k][0],a[1]+st[k][1],a[2]||st[k][2]],[0,0,false]);
const statRow=(name,[n,m,some],note)=>{const s=stOf(n,m,some);return h('li',{},h('div',{class:'row'},h('span',{class:'grow'},MARK[s]+name,note&&h('span',{class:'soft'},' '+note)),h('span',{class:'soft'},`${n}/${m}`)),meter(n,m,'Tiến độ '+name))};
const planner=()=>{const P=S.plan,use=([n,,f])=>{const old=S.plan;setPlan({d:f()});if(old)toast(`Đã đổi sang lịch "${n}".`,'Hoàn tác',()=>setPlan(old))},cards=()=>h('div',{class:'pats'},PRESET.map(x=>h('div',{class:'card'},h('div',{class:'q'},x[0]),h('p',{},x[1]),btn('Dùng lịch này',()=>use(x),'',{ariaLabel:'Dùng lịch '+x[0]}))));
 if(!loaded)return h('p',{class:'soft'},'Đang tải lịch của bạn…');
 if(!P?.d)return h('div',{},h('h2',{},'Đặt lịch học theo tuần'),h('p',{},'Chọn một lịch mẫu rồi sửa từng ngày theo ý bạn. Mỗi ngày, trang sẽ đề xuất bài cụ thể theo lịch.'),cards(),h('div',{class:'row gap'},btn('Tự đặt từ đầu',()=>{pday=1;setPlan({d:Object.fromEntries(ORDER.map(i=>[i,OFF()]))})})));
 const i=pday??new Date().getDay(),d=planDay(i),put1=o=>setPlan({d:{...P.d,[i]:{...d,...o}}}),sum=d.a.reduce((a,k)=>a+costOf(k,d.m),0),all=ORDER.map(planDay),tot=all.reduce((a,x)=>a+(x.a.length?x.m:0),0),study=ORDER.filter(j=>j!==i&&planDay(j).m),stats=topicStats(),mine=d.a.filter(k=>k!=='on'),ks=mine.length?mine:SKILLS,when=back(-((i-new Date().getDay()+7)%7)),theme=themeOf(d,when),now=themeOf(planDay(new Date().getDay()));
 return h('div',{class:'two'},h('section',{},h('h2',{},'Lịch học trong tuần'),
   h('div',{class:'wk',role:'group','aria-label':'Chọn ngày'},ORDER.map(j=>{const x=planDay(j);return h('button',{type:'button',id:'wk'+j,class:(j===i?'main':'')+(x.m?'':' off'),ariaPressed:String(j===i),ariaLabel:`${DAYS[j]}, ${x.m?x.m+' phút':'nghỉ'}`,on:{click(){pday=j;render()}}},DSH[j],h('small',{},x.m?x.m+'′':'Nghỉ'))})),
   h('h3',{},DAYS[i]+(i===new Date().getDay()?' (hôm nay)':'')),
   h('label',{class:'fld'},'Thời gian',h('select',{id:'pmin',on:{change(e){const m=+e.target.value;put1({m,a:m&&!d.a.length?['on']:d.a})}}},MINS.map(m=>h('option',{value:m,selected:m===d.m},m?m+' phút':'Nghỉ')))),
   d.m>0&&[h('div',{class:'fld'},'Kỹ năng muốn luyện',h('div',{class:'row chips seg',role:'group','aria-label':'Kỹ năng'},Object.entries(ACT).map(([k,a])=>{const on=d.a.includes(k);return h('button',{type:'button',id:'pa'+k,class:on?'main':'',ariaPressed:String(on),on:{click(){put1({a:on?d.a.filter(x=>x!==k):[...d.a,k]})}}},(on?'✓ ':'')+a.n,h('small',{},` ${costOf(k,d.m)}′`))}))),
    h('p',{class:!d.a.length?'nope':'soft'},!d.a.length?'Hãy chọn ít nhất một kỹ năng, nếu không trang sẽ coi đây là ngày nghỉ.':sum>d.m?`Khoảng ${sum} phút, hơn ${d.m} phút đã đặt. Trang ưu tiên kỹ năng lâu chưa luyện.`:`Tổng khoảng ${sum} trên ${d.m} phút.`),
    h('label',{class:'fld'},'Chủ đề',h('select',{id:'pcat',on:{change(e){put1({c:e.target.value})}}},h('option',{value:'',selected:!d.c},'Tự đổi mỗi ngày'),DE.cats.map(c=>{const t=sumOf(stats[c],ks),s=stOf(...t);return h('option',{value:c,selected:c===d.c,class:'st-'+s},`${MARK[s]}${c} (${t[0]}/${t[1]})`)}))),
    h('div',{class:'card'},h('div',{class:'q'},theme),h('p',{class:'soft',style:'margin-top:0'},d.c?'Tiến độ các kỹ năng của ngày này':`Chủ đề tự chọn cho ${DAYS[i]} ${dm(when)}`),h('ul',{class:'stats'},ks.map(k=>statRow(ACT[k].n,stats[theme][k])))),
    study.length>0&&btn('Chép sang các ngày học khác',()=>{const old=S.plan;setPlan({d:{...P.d,...Object.fromEntries(study.map(j=>[j,{...d,a:[...d.a]}]))}});toast(`Đã chép lịch ${DAYS[i]} sang ${study.length} ngày khác.`,'Hoàn tác',()=>setPlan(old))})]),
  h('section',{},h('h2',{},`Cả tuần: ${all.filter(x=>x.m&&x.a.length).length} buổi, ${tot} phút`),h('ul',{class:'list'},ORDER.map(j=>{const x=planDay(j),r=!x.m||!x.a.length;return h('li',{},h('div',{class:r?'soft':''},h('b',{},DAYS[j]),r?': nghỉ':`: ${x.m} phút`,!r&&h('div',{class:'soft'},x.a.map(k=>ACT[k].n).join(', ')+(x.c?'. Chủ đề: '+x.c:''))))})),
   h('p',{class:'soft'},'Lịch tự lưu.'),h('details',{},h('summary',{},`Tiến độ 10 chủ đề, trình độ ${S.lv}`),h('ul',{class:'stats'},DE.cats.map(c=>statRow(c,sumOf(stats[c],SKILLS),c===now&&planDay(new Date().getDay()).m>0?'(hôm nay)':''))),h('p',{class:'soft'},'Gộp cả 7 kỹ năng.')),h('details',{},h('summary',{},'Đổi sang lịch mẫu khác'),cards()),
   btn('Xóa lịch',()=>{const old=S.plan;setPlan({d:null});toast('Đã xóa lịch tuần.','Hoàn tác',()=>setPlan(old))},'link')))};

