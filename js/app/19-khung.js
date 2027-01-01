/* ---------- khung ---------- */
const VIEW={'hom-nay':today,'viet':write,'noi':speak,'tu-vung':vocab,'bai-hoc':lesson,'hoi-thoai':talk,'so-tay':book};
/* Biểu tượng và mô tả của từng trang, dùng cho thanh menu và đầu trang */
const PAGES={'hom-nay':['<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>','Một buổi ngắn, trộn ôn tập và bài mới'],
viet:['<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>','Viết theo đề, tự sửa lỗi rồi xem đáp án'],
noi:['<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>','Nghe câu mẫu, nhại lại và nói theo đề'],
'tu-vung':['<path d="M4 7h11v13H4z"/><path d="M8 7V4h12v13h-5"/>','Học từ theo chủ đề, điền từ và đặt câu'],
'bai-hoc':['<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>','Mẫu câu dùng trong từng tình huống thật'],
'hoi-thoai':['<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>','Đóng vai và trả lời như ngoài đời'],
'so-tay':['<path d="M6 3h13v18H6z"/><path d="M4 8h4M4 12h4M4 16h4M12 8h4M12 12h4"/>','Ôn lỗi, từ đã lưu và xem tiến bộ']};
const pageIcon=k=>{const s=h('span',{class:'ni','aria-hidden':'true','data-tab':k});s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+PAGES[k][0]+'</svg>';return s};
const pageHead=()=>h('div',{class:'ph'},pageIcon(tab),h('div',{},h('h2',{},tab==='hom-nay'?(PID!=='me'||meP().n!==ME0.n?'Chào '+meP().n+'!':'Chào bạn!'):TABS.find(x=>x[0]===tab)[1]),h('p',{},PAGES[tab][1])));
function render(){if(M)return;fixKid();if(S.kid){if(K.v!=='gate'&&K.v!=='map'||!$('kids').firstChild||T||D||micOff)if(K.v!=='gate')kRender();return}const a=document.activeElement,id=$('main').contains(a)?a.id:'',sel=id&&a.selectionStart!=null?[a.selectionStart,a.selectionEnd]:null,keep=id&&['n1','n2','typed','drill','r3text','vword','tdin','chepin'].includes(id)?a.value:null;
 document.documentElement.dataset.tab=tab;$('nav').replaceChildren(...TABS.map(([k,l])=>btn([pageIcon(k),h('span',{},l)],()=>location.hash=k,'',{role:'tab','data-tab':k,'aria-selected':String(k===tab)})));
 $('main').replaceChildren(pageHead(),h('div',{class:'pv'},VIEW[tab]()));
 const e=id&&$(id);if(e){if(keep!=null)e.value=keep;e.focus({preventScroll:true});if(sel)try{e.setSelectionRange(...sel)}catch{}}}
const route=()=>{const k=location.hash.slice(1);if(M){D?.stop().catch(()=>{});M=null}hush();if(k==='kids'&&!S.kid){S.kid='st';save();kMode()}tab=VIEW[k]?k:'hom-nay';render()};
$('lv').value=S.lv;$('lv').addEventListener('change',e=>{if(e.target.value.startsWith('k-')){S.kid=e.target.value.slice(2);save();return kMode()}S.lp={...S.lp,[S.lv]:S.les};S.cp={...S.cp,[S.lv]:S.chat};S.reply='';S.lv=e.target.value;S.les=S.lp[S.lv]||null;S.chat=S.cp[S.lv]||null;shadow=null;save();render()});
/* Hai sự kiện này có thể đến khi các file còn đang nạp, nên chỉ lắng nghe từ đây, lúc mọi hàm đã sẵn sàng */
SY?.addEventListener?.('voiceschanged',()=>{const c=canSay();if(c!==hadVoice){hadVoice=c;if(!M)render()}});
addEventListener('resize',()=>{if(S.kid&&K.v==='map'&&kCols()+(innerWidth<=560)*9!==kW){kW=kCols()+(innerWidth<=560)*9;kRender()}});
addEventListener('hashchange',route);route();ready.then(render);

/* ---------- sticker rơi ---------- */
/* Mỗi sticker: [viền ngoài để tô nền trắng, phần vẽ, tâm mặt x, y] */
/* Vị trí rải đều theo dãy số cố định, nên không bị dồn một chỗ; thời gian rơi 34–58 giây */
$('rain').innerHTML=Array.from({length:18},(_,i)=>{const x=(i*.5698+.03)%1,y=(i*.7549+.12)%1,t=34+(i*7)%25;return`<i style="--x:${(x*95).toFixed(1)}%;--w:${44+(i*11)%27}px;--t:${t}s;--d:-${(y*t).toFixed(1)}s">${stkSvg(STK[i%STK.length])}</i>`}).join('');
const rain=()=>{const on=S.stk===true,b=$('stk');$('rain').hidden=!on||!!S.kid;b.setAttribute('aria-pressed',on);b.title=on?'Tắt sticker rơi':'Bật sticker rơi'};
$('stk').innerHTML=stkSvg(STK[0]);$('stk').addEventListener('click',()=>{S.stk=S.stk!==true;save();rain()});rain();if(S.kid)kMode();

/* Nút âm thanh */
$('vc').addEventListener('click',voiceDlg);
$('sfx').innerHTML='<svg viewBox="0 0 26 26" fill="none" stroke="#33264d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v6h4l6 5V5l-6 5z" fill="#ffd76e"/><path d="M18 9.5a5 5 0 0 1 0 7M20.8 6.5a9 9 0 0 1 0 13"/></svg>';
const sfxBtn=()=>{const on=S.sfx!==false,b=$('sfx');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','Âm báo đúng sai');b.title=on?'Tắt âm báo đúng, sai':'Bật âm báo đúng, sai'};
$('sfx').addEventListener('click',()=>{S.sfx=S.sfx===false;save();sfxBtn();sfx('ok');toast(S.sfx?'Đã bật âm báo.':'Đã tắt âm báo.')});sfxBtn();
