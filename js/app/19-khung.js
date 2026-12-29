/* ---------- khung ---------- */
const VIEW={'hom-nay':today,'viet':write,'noi':speak,'tu-vung':vocab,'bai-hoc':lesson,'hoi-thoai':talk,'so-tay':book};
function render(){if(M)return;fixKid();if(S.kid){if(K.v!=='gate'&&K.v!=='map'||!$('kids').firstChild||T||D||micOff)if(K.v!=='gate')kRender();return}const a=document.activeElement,id=$('main').contains(a)?a.id:'',sel=id&&a.selectionStart!=null?[a.selectionStart,a.selectionEnd]:null,keep=id&&['n1','n2','typed','drill','r3text','vword','tdin','chepin'].includes(id)?a.value:null;
 document.documentElement.dataset.tab=tab;$('nav').replaceChildren(...TABS.map(([k,l])=>btn(l,()=>location.hash=k,'',{role:'tab','data-tab':k,'aria-selected':String(k===tab)})));
 $('main').replaceChildren(VIEW[tab]());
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
const rain=()=>{const on=S.stk!==false,b=$('stk');$('rain').hidden=!on||!!S.kid;b.setAttribute('aria-pressed',on);b.title=on?'Tắt sticker rơi':'Bật sticker rơi'};
$('stk').innerHTML=stkSvg(STK[0]);$('stk').addEventListener('click',()=>{S.stk=S.stk===false;save();rain()});rain();if(S.kid)kMode();

/* Nút âm thanh */
$('vc').addEventListener('click',voiceDlg);
$('sfx').innerHTML='<svg viewBox="0 0 26 26" fill="none" stroke="#33264d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v6h4l6 5V5l-6 5z" fill="#ffd76e"/><path d="M18 9.5a5 5 0 0 1 0 7M20.8 6.5a9 9 0 0 1 0 13"/></svg>';
const sfxBtn=()=>{const on=S.sfx!==false,b=$('sfx');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','Âm báo đúng sai');b.title=on?'Tắt âm báo đúng, sai':'Bật âm báo đúng, sai'};
$('sfx').addEventListener('click',()=>{S.sfx=S.sfx===false;save();sfxBtn();sfx('ok');toast(S.sfx?'Đã bật âm báo.':'Đã tắt âm báo.')});sfxBtn();
