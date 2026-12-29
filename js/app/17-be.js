/* ---------- thế giới cho bé: Pre A1 Starters, A1 Movers, A2 Flyers ----------
   S.kid = st | mo | fl khi đang ở chế độ bé; S.ks = {mã trò: số sao}. Tiến độ của bé tách khỏi người lớn. */
const KLV={st:['Starters','Pre A1'],mo:['Movers','A1'],fl:['Flyers','A2']};
const K={v:'map',t:null,g:'',R:null,tm:0},KD={},kmix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const kTopics=()=>KD[S.kid]||=(window.KB[S.kid]+'\n'+(window.KB2?.[S.kid]||'')).split(/^# /m).filter(x=>x.trim()).map(x=>{const[hd,...L]=x.trim().split(/\r?\n/),[id,en,vi,e,f='']=hd.split('|');return{id,en,vi,e,f,w:L.map(l=>{const[en,vi,e,s,c]=l.split('|');return{en,vi,e,s,c}})}});
const kStories=()=>window.KS[S.kid].split(/^= /m).filter(x=>x.trim()).map(x=>{const L=x.trim().split(/\r?\n/),[en,vi,e]=L[0].split('|');return{en,vi,e,p:L.slice(1).filter(l=>l[0]!=='?').map(l=>l.split('|')),q:L.filter(l=>l[0]==='?').map(l=>l.slice(1).split('|'))}});
const kTalk=()=>window.KT[S.kid].split(/\r?\n/).map(l=>l.split('|'));
const GAMES={listen:['Nghe và chọn','👂','#cfe8ff','Listening'],read:['Đọc và chọn','📖','#ffd9e2','Reading'],spell:['Ghép chữ','🔤','#ffeab0','Writing'],say:['Nói theo thỏ','🗣️','#d5f3cf','Speaking']};
const SPEC=[{id:'colour',en:'Listen and colour',vi:'Nghe và tô màu',e:'🎨',sp:1},{id:'story',en:'Story time',vi:'Giờ kể chuyện',e:'📚',sp:1},{id:'talk',en:'Talk with Bunny',vi:'Trò chuyện với thỏ',e:'🎤',sp:1}];
/* Xen ba điểm đặc biệt vào giữa đường đi */
const kNodes=()=>{const a=[...kTopics()];a.splice(3,0,SPEC[0]);a.splice(8,0,SPEC[1]);a.splice(12,0,SPEC[2]);return a};
/* Bản đồ chia thành chặng: chặng 1 là các chủ đề đầu tiên, phần còn lại chia đều, mỗi chặng tối đa 12 điểm */
const kStages=()=>{const N=kNodes(),a=N.findIndex(x=>x.f),R=a<0?[]:N.slice(a),n=Math.ceil(R.length/12),o=[a<0?N:N.slice(0,a)];for(let i=0;i<n;i++)o.push(R.slice(Math.round(i*R.length/n),Math.round((i+1)*R.length/n)));return o};
/* Hình của một từ; số thì tự thu nhỏ theo độ dài */
const kPicOf=(w,big)=>{const t=/^[\d½¼]+[a-z]*$/.test(w.e),e=kemo(w.e,big?'kbig':'');if(t){e.classList.add('knum');e.style.fontSize=Math.min(big?110:56,(big?270:104)/(w.e.length*.62))+'px'}return e};
const kRe=w=>new RegExp('(?<![A-Za-z])'+w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z])','i');
const kAbc=w=>'My name is '+w.en.toUpperCase().split('').join(' - ')+'.';
const kKey=(t,g,lv=S.kid)=>lv+'-'+t+'-'+g,kGet=k=>+(S.ks||{})[k]||0;
const kTales=lv=>window.KS[lv].match(/^= /gm).map((_,i)=>i);
const kParts=(n,lv=S.kid)=>n.sp?(n.id==='story'?kTales(lv).map(i=>kKey('story',i,lv)):[kKey(n.id,'x',lv)]):Object.keys(GAMES).map(g=>kKey(n.id,g,lv));
/* Sao của điểm kể chuyện tính theo 3 truyện cao nhất, để thêm truyện mới không làm tụt sao của bé */
const kStarOf=n=>{let p=kParts(n);if(n.id==='story')p=p.sort((a,b)=>kGet(b)-kGet(a)).slice(0,3);const s=p.reduce((a,k)=>a+kGet(k),0);return s?Math.max(1,Math.floor(s/p.length)):0};
const kTotal=()=>Object.values(S.ks||{}).reduce((a,b)=>a+(+b||0),0);
let kSaveT;const kCol=()=>base+'/lists/kids';
const kPut=()=>{save();clearTimeout(kSaveT);kSaveT=setTimeout(async()=>{await ready;if(DB)try{await DB.doc(kCol()+'/p').set({s:S.ks||{},b:S.kb||{},bt:S.kbt||0,c:S.ksc||{},at:Date.now()})}catch{}},800)};
/* Gộp tiến độ từ thiết bị khác: giữ số sao cao hơn */
const gotKids=s=>{const D0=s.docs.map(x=>x.data())[0],d=D0?.s;if(!d)return;let up=false;if((D0.bt||0)>(S.kbt||0)&&!K.drag){S.kb=structuredClone(D0.b||{});S.ksc={...D0.c};S.kbt=D0.bt;K.sel=null;up=true}S.ks||={};for(const k in d)if((+d[k]||0)>kGet(k)){S.ks[k]=Math.min(3,+d[k]);up=true}if(up){save();if(S.kid&&(K.v==='map'||K.v==='stickers'))kRender()}};

const kemo=(e,c='')=>h('span',{class:'kemo '+c,'aria-hidden':'true'},e);
const svgEl=s=>{const d=document.createElement('div');d.innerHTML=s;return d.firstElementChild};
const STAR=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7L12 17.700l-6.300 3.400 1.300-7L1.800 9.200l7.100-.9z" fill="${on?'#ffc21a':'#fff'}" stroke="${on?'#b97800':'#8fa3b5'}" stroke-width="1.600" stroke-linejoin="round"/></svg>`;
const kstars=n=>{const e=h('span',{class:'kst',role:'img','aria-label':n+' trên 3 sao'});e.innerHTML=STAR(n>0)+STAR(n>1)+STAR(n>2);return e};
const bunny=(mood='')=>svgEl(`<svg viewBox="0 0 160 190" role="img" aria-label="Bạn thỏ"><ellipse cx="80" cy="182" rx="52" ry="7" fill="#00000026"/><path d="M52 78C34 44 36 8 52 6s24 32 22 70z" fill="#fff"/><path d="M108 78c18-34 16-70 0-72S84 38 86 76z" fill="#fff"/><path d="M55 68C44 44 46 20 53 18s13 24 12 48z" fill="#ffb3c4"/><path d="M105 68c11-24 9-48 2-50S94 42 95 66z" fill="#ffb3c4"/><path d="M42 142c0-24 16-34 38-34s38 10 38 34-14 40-38 40-38-16-38-40z" fill="#5bb8f5"/><path d="M102 113c10 6 16 15 16 29 0 24-14 40-38 40 18-8 28-36 22-69z" fill="#3b97d6"/><path d="M66 120h28v20H66z" fill="#ffd54d"/><path d="M28 92c0-26 22-40 52-40s52 14 52 40-22 38-52 38-52-12-52-38z" fill="#fff"/><path d="M118 64c9 7 14 16 14 28 0 26-22 38-52 38 28-6 42-30 38-66z" fill="#e7edf6"/><circle cx="58" cy="88" r="7" fill="#23405a"/><circle cx="102" cy="88" r="7" fill="#23405a"/><circle cx="60.500" cy="85.500" r="2.400" fill="#fff"/><circle cx="104.500" cy="85.500" r="2.400" fill="#fff"/><ellipse cx="44" cy="102" rx="9" ry="6" fill="#ffc2cf"/><ellipse cx="116" cy="102" rx="9" ry="6" fill="#ffc2cf"/><path d="M75 97h10l-5 6z" fill="#ff7f9c"/>${mood==='yay'?'<path d="M68 106q12 18 24 0z" fill="#b23a55"/><path d="M40 134q-22-6-26-26M120 134q22-6 26-26" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>':'<path d="M70 106q5 6 10 0q5 6 10 0" fill="none" stroke="#23405a" stroke-width="3" stroke-linecap="round"/><path d="M42 136q-16 4-18 18M118 136q18-2 24-20" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>'}</svg>`);
/* Phong cảnh theo cấp: đồng cỏ, bãi biển, vũ trụ. Dải dưới cùng màu với nền bản đồ */
const SCENE={
st:'<linearGradient id="kg" x2="0" y2="1"><stop stop-color="#7fd0ff"/><stop offset="1" stop-color="#dff5ff"/></linearGradient><path fill="url(#kg)" d="M0 0h1000v400H0z"/><circle cx="800" cy="120" r="54" fill="#ffd84a"/><path d="M800 66a54 54 0 0 1 0 108 70 70 0 0 0 0-108z" fill="#ffbf2e"/><g fill="#fff"><path d="M600 130a26 26 0 0 1 48-14 22 22 0 0 1 34 14z"/><path d="M430 90a22 22 0 0 1 42-10 18 18 0 0 1 28 10zM880 210a26 26 0 0 1 48-12 20 20 0 0 1 32 12z"/></g><path d="M0 270q180-90 380-20t620-40v190H0z" fill="#a9dd9a"/><path d="M0 330q240-80 520-20t480-30v120H0z" fill="#8fd07c"/><g><path d="M722 320h16v-44h-16z" fill="#9c6b43"/><circle cx="730" cy="246" r="42" fill="#4fae62"/><path d="M730 204a42 42 0 0 1 0 84 60 60 0 0 0 0-84z" fill="#3a9450"/><path d="M856 322h14v-34h-14z" fill="#9c6b43"/><path d="M863 200l42 96h-84z" fill="#3f9f5c"/><path d="M863 200l42 96h-34z" fill="#2f8449"/></g><path d="M596 330v-46h64v46z" fill="#fff3dc"/><path d="M586 288l42-38 42 38z" fill="#ff7a5c"/><path d="M620 330v-26h16v26z" fill="#8a5a3c"/><path d="M0 382q250-34 500-10t500-6v40H0z" fill="#bfe6a0"/>',
mo:'<linearGradient id="kg" x2="0" y2="1"><stop stop-color="#ffb48a"/><stop offset=".7" stop-color="#ffe9c2"/></linearGradient><path fill="url(#kg)" d="M0 0h1000v400H0z"/><circle cx="640" cy="210" r="76" fill="#fff2b8"/><path d="M0 226h1000v174H0z" fill="#35b8c6"/><path d="M560 240h160M590 262h100M610 284h64" stroke="#d9f7f3" stroke-width="7" stroke-linecap="round"/><path d="M0 290q60-20 120 0t120 0 120 0 120 0 120 0 120 0 120 0 160 0v110H0z" fill="#259fb2"/><path d="M430 262l14 24h70l18-24z" fill="#c4513f"/><path d="M478 256v-76l44 70zM470 256v-62l-34 58z" fill="#fff"/><path d="M850 380q-20-90 14-170l12 4q-26 80-4 166z" fill="#a8703f"/><g fill="#2f9c63"><path d="M868 212q-60-44-104 8 56-20 104-8zM868 212q-28-66-90-52 60 12 90 52zM868 212q60-50 108 2-58-18-108-2z"/><path d="M868 212q30-68 92-56-60 14-92 56zM868 212q44 6 58 64-22-44-58-64z" fill="#237c4d"/></g><path d="M0 366q250-40 520-14t480-10v64H0z" fill="#ffe2a3"/>',
fl:'<linearGradient id="kg" x2="0" y2="1"><stop stop-color="#17123f"/><stop offset="1" stop-color="#51419c"/></linearGradient><path fill="url(#kg)" d="M0 0h1000v400H0z"/><g fill="#fff">'+Array.from({length:46},(_,i)=>`<circle cx="${(i*.618%1*1000).toFixed(0)}" cy="${(i*.7549%1*330).toFixed(0)}" r="${1.4+i%3}"/>`).join('')+'</g><circle cx="800" cy="140" r="66" fill="#ff9a62"/><path d="M800 74a66 66 0 0 1 0 132 90 90 0 0 0 0-132z" fill="#e06f3f"/><path d="M742 118q50 16 116-6M738 156q60 18 124-4" fill="none" stroke="#ffc299" stroke-width="8" stroke-linecap="round"/><ellipse cx="800" cy="142" rx="112" ry="22" fill="none" stroke="#ffe08a" stroke-width="9" transform="rotate(-14 800 142)"/><circle cx="560" cy="92" r="26" fill="#6fd3e8"/><path d="M560 66a26 26 0 0 1 0 52 36 36 0 0 0 0-52z" fill="#43a9c4"/><g transform="rotate(28 640 230)"><path d="M640 160q28 34 24 90h-48q-4-56 24-90z" fill="#fff"/><path d="M640 160q28 34 24 90h-18q8-50-6-90z" fill="#cfd8ea"/><circle cx="640" cy="212" r="10" fill="#4aa8e0"/><path d="M616 226l-16 34 18-8zM664 226l16 34-18-8z" fill="#ff5d6c"/><path d="M628 252h24l-12 38z" fill="#ffc93c"/></g><path d="M0 372q250-50 520-18t480-14v64H0z" fill="#3a2f78"/>'};

const kGo=(v,o={})=>{clearTimeout(K.tm);if(M){D?.stop().catch(()=>{});M=null}hush();Object.assign(K,{v,R:null,sg:null},o);kRender();scrollTo(0,0);$('kids').querySelector('h2')?.focus({preventScroll:true})};
const kh=(t,p)=>h('h2',{tabIndex:-1,style:'outline:0',lang:'en',...p},t);
const kSay=(s,r=.85)=>say(s,r),kEar=(s,l='🔊 Nghe lại')=>canSay()?btn(l,()=>kSay(s)):null;
const kTop=(back,mid)=>h('div',{class:'kbar'},btn('⬅ Quay lại',back,'',{ariaLabel:'Quay lại'}),mid||h('span',{class:'sp'}));

/* Cảnh nền bé chọn cho từng cấp (S.ksc); mặc định là cảnh của cấp đó */
const kScn=()=>{const x=S.ksc?.[S.kid];return SCENE[x]?x:S.kid};
/* Phong cảnh ngoài bản đồ kèm sticker bé đã dán. Bảng dán là vùng x 425–965, y 0–400 của cảnh.
   Bản lật bên trái lấp chỗ trống trên màn hình rộng */
const kPic=(sc,B)=>{const e=svgEl(`<svg viewBox="${innerWidth<=560?'425 0 540 400':'0 0 1000 400'}" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><g transform="scale(-1 1)">${SCENE[sc]}</g>${SCENE[sc]}${B.map(p=>{const w=91.8*p.z,x=425+5.4*p.x,y=4*p.y;return`<g class="ks1" data-i="${p.i}" transform="rotate(${p.r} ${x} ${y})">${stkSvg(STK[p.i]).replace('<svg ',`<svg x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}" `)}</g>`}).join('')}</svg>`);
 e.addEventListener('click',v=>{const g=v.target.closest('.ks1');if(g)kSay(STKW[g.dataset.i][0])});return e};

/* ----- bản đồ ----- */
const kCols=()=>{const w=$('kids').clientWidth||innerWidth;return w<560?3:w<820?4:5};
const kMap=()=>{const A=kNodes(),now=A.find(x=>!kStarOf(x))||A.find(x=>kStarOf(x)<3)||A[0],G=kStages(),at=x=>G.findIndex(g=>g.includes(x)),sg=K.sg??Math.max(0,K.t&&at(K.t)>=0?at(K.t):at(now)),N=G[sg],n=kCols(),rows=Math.ceil(N.length/n),H=n<5?190:172,sc=kScn(),dark=sc==='fl',B=kBoard().filter(p=>STK[p.i]);
 const pos=N.map((_,i)=>{const r=Math.floor(i/n),c=i%n,x=((r%2?n-1-c:c)+.5)/n*100;return[x,r*H+58+(c%2?20:0)]});
 const path=pos.map(([x,y],i)=>{if(!i)return`M${x*10} ${y}`;const[a,b]=pos[i-1],m=(a+x)/2*10;return Math.abs(a-x)<1?`C${a*10+(a>50?70:-70)} ${b+40} ${x*10+(a>50?70:-70)} ${y-40} ${x*10} ${y}`:`C${m} ${b} ${m} ${y} ${x*10} ${y}`}).join('');
 const hi={st:'Mình cùng đi chơi nhé!',mo:'Ra biển khám phá nào!',fl:'Bay vào vũ trụ thôi!'}[sc];
 const hero=h('div',{class:'khero'+(B.length?' deco':'')},B.length?kPic(sc,B):svgEl(`<svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SCENE[sc]}</svg>`),
  h('div',{class:'kbar'},act().length>1&&btn([kemo(meP().a),h('span',{class:'nm'},meP().n)],()=>{W.in=true;openWho()},'',{id:'kwho',ariaLabel:'Hồ sơ: '+meP().n+'. Đổi người học'}),h('div',{class:'lv',role:'group','aria-label':'Chọn cấp'},Object.entries(KLV).filter(([k])=>kMay(k)).map(([k,[a,b]])=>btn([a,h('small',{},b)],()=>{S.kid=k;save();kGo('map')},'',{'aria-pressed':String(k===S.kid)}))),h('span',{class:'sp'}),
   btn(['⭐ ',String(kTotal()),' · Dán sticker'],kStick),btn('Ba mẹ',()=>kGo('gate'))),
  h('div',{class:'ksay'},bunny(),h('div',{},h('p',{},hi),btn(['▶ ',h('span',{lang:'en'},now.en)],()=>kOpen(now),'go'))));
 const stg=G.length>1&&h('div',{class:'kstg',role:'group','aria-label':'Chọn chặng'},G.map((g,i)=>{const d=g.filter(kStarOf).length;return btn(['Chặng '+(i+1),h('small',{},(d===g.length?'✓ ':'')+d+'/'+g.length)],()=>{K.sg=i;kRender()},'',{id:'ksg'+i,'aria-pressed':String(i===sg)})}));
 /* Lối vào cố định: hiện ở mọi chặng, vì ba điểm này chỉ nằm trên đường đi của Chặng 1 */
 const T0=kTales(S.kid),read=T0.filter(i=>kGet(kKey('story',i))).length,fun=h('div',{class:'kfun',role:'group','aria-label':'Hoạt động khác'},[[SPEC[1],'Đọc truyện',read+' / '+T0.length+' truyện','#ffeab0'],[SPEC[0],'Tô màu','','#ffd9e2'],[SPEC[2],'Trò chuyện','','#cfe8ff']].map(([x,l,n,c])=>{const b=btn([kemo(x.e),h('span',{},l,n&&h('small',{},n))],()=>kOpen(x),'',{id:'kfun-'+x.id});b.style.setProperty('--c',c);return b}));
 return[hero,fun,stg,h('div',{class:'kmap',style:`height:${rows*H+40}px`},svgEl(`<svg viewBox="0 0 1000 ${rows*H+40}" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" fill="none" stroke="${dark?'#6a5bb8':sc==='mo'?'#f3c26a':'#94cb74'}" stroke-width="26" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`),
  N.map((x,i)=>{const s=kStarOf(x),b=btn([h('i',{class:'kemo'},x.e),h('b',{lang:'en'},x.en),kstars(s)],()=>kOpen(x),'knode'+(x===now?' now':''),{title:x.vi,'data-s':s});b.style.left=pos[i][0]+'%';b.style.top=pos[i][1]+'px';return b}))]};
const kOpen=x=>x.id==='colour'?kColour():x.id==='talk'?kGo('talk',{t:x,i:0,said:''}):kGo(x.id==='story'?'stories':'topic',{t:x});

/* ----- một chủ đề ----- */
const kTopic=()=>[kTop(()=>kGo('map')),h('div',{class:'kcard'},kemo(K.t.e,'kbig'),kh(K.t.en),h('p',{class:'kvi'},K.t.vi),btn('👀 Học từ',()=>kGo('learn',{i:0}),'go'),
 h('div',{class:'kgames'},Object.entries(GAMES).map(([g,[l,e,c]])=>{const b=btn([kemo(e),l,kstars(kGet(kKey(K.t.id,g)))],()=>kStart(g));b.style.setProperty('--c',c);return b})))];
const kLearn=()=>{const w=K.t.w[K.i],last=K.i===K.t.w.length-1,mv=d=>{K.i+=d;kRender();kSay(K.t.w[K.i].en)};
 return[kTop(()=>kGo('topic'),kDots(K.t.w.length,K.i)),h('div',{class:'kcard kpop'},kPicOf(w,1),h('div',{class:'kword',lang:'en'},w.en),h('p',{class:'kvi'},w.vi),h('p',{class:'ksent',lang:'en'},w.s),
  canSay()&&h('div',{class:'krow'},btn('🔊 Nghe từ',()=>kSay(w.en)),btn('🔊 Nghe câu',()=>kSay(w.s))),
  h('div',{class:'krow'},K.i>0&&btn('⬅ Trước',()=>mv(-1)),last?btn('Chơi thôi! ▶',()=>kStart('listen'),'go'):btn('Tiếp ▶',()=>mv(1),'go')))]};
const kDots=(n,i)=>h('div',{class:'kdots',role:'img','aria-label':`Câu ${Math.min(i+1,n)} trên ${n}`},Array.from({length:n},(_,j)=>h('i',{class:j<i?'d':j===i?'c':''})));

/* ----- bốn trò chơi ----- */
const kStart=g=>{kGo('game',{g});const ok=K.t.w.filter(w=>w.en.length<14);K.R={q:kmix(g==='spell'&&ok.length>3?ok:K.t.w).slice(0,8),i:0,good:0};kSet()};
const kSet=()=>{const R=K.R,w=R.q[R.i],st=S.kid==='st'&&!K.t.f,others=kmix(K.t.w.filter(x=>x!==w));Object.assign(R,{miss:0,out:[],ok:false,msg:'',heard:''});
 if(K.g==='listen')R.opts=kmix([w,...others.slice(0,3)]);
 if(K.g==='read'){if(st)R.show=Math.random()<.5?w:others[0];else R.opts=kmix([w,...others.slice(0,3)])}
 if(K.g==='spell'){const L=[...w.en].filter(c=>/\S/.test(c)&&c!=='-'),extra=S.kid==='fl'?kmix([...'aeioutrsnl'].filter(c=>!L.includes(c))).slice(0,2):[];let a=[...L,...extra],n=0;do R.tiles=kmix(a);while(L.length>1&&R.tiles.join('').startsWith(L.join(''))&&n++<9);R.L=L;R.put=[]}
 kRender();if(K.g!=='read'||st)kSay(kAsk())};
const kAsk=()=>{const w=K.R.q[K.R.i],f=K.t.f;return f&&K.g==='listen'?(S.kid==='st'||f==='n'?w.en:w.en+'. '+w.s):f&&K.g==='read'?(f==='n'?kAbc(w):''):K.g==='listen'&&S.kid!=='st'?w.s:K.g==='say'&&S.kid!=='st'?w.s:K.g==='read'?(S.kid==='st'?`This is ${kArt(w)}.`:w.c):w.en};
/* Starters: câu "This is a cat", "These are jeans" theo dạng bài Đọc phần 1 */
const kArt=w=>/^(red|blue|green|yellow|orange|purple|black|white|brown|pink|bread|rice|milk|ice cream|chocolate|candy|juice|football|basketball|baseball|tennis|badminton|hockey|hair)$/.test(w.en)?w.en:/^(sun|alphabet)$/.test(w.en)?'the '+w.en:/^(mum|dad|grandma|grandpa|family|friends)$/.test(w.en)?'my '+w.en:/^[aeiou]/.test(w.en)?'an '+w.en:'a '+w.en;
const kLine=w=>/^(swim|run)$/.test(w.en)?`They ${w.en}.`:/^(socks|jeans|glasses|boots|grapes|friends)$/.test(w.en)?`These are ${w.en}.`:`This is ${kArt(w)}.`;
const kNext=()=>{clearTimeout(K.tm);const R=K.R;if(!R)return;if(++R.i<R.q.length)kSet();else kDone(kKey(K.t.id,K.g),R.good/R.q.length)};
const kRight=(first=true)=>{const R=K.R;R.ok=true;if(first)R.good++;R.msg=first?kmix(['Giỏi quá!','Đúng rồi!','Tuyệt vời!'])[0]:'Đúng rồi!';sfx('ok');kRender();if(K.g!=='say')kSay(R.q[R.i].en);K.tm=setTimeout(kNext,2100)};
const kWrong=x=>{const R=K.R;R.miss++;R.out.push(x);R.msg='Chưa đúng, thử lại nhé!';sfx('no');kRender();kSay(kAsk())};
const kGame=()=>{const R=K.R;if(!R)return[];const w=R.q[R.i],st=S.kid==='st',f=K.t.f,g=K.g,pick=x=>{if(R.ok||R.out.includes(x))return;x===w?kRight(!R.miss):kWrong(x)};let body;
 const cls=x=>R.ok&&x===w?'yes1 kpop':R.out.includes(x)?'no1':'';
 if(g==='listen')body=[h('p',{},f==='n'?'Nghe rồi chọn tên bạn nhé!':'Nghe rồi chọn hình đúng nhé!'),!canSay()?h('div',{class:'kword',lang:'en'},st?w.en:w.s):btn('🔊 Nghe',()=>kSay(kAsk()),'go'),h('div',{class:'kopts'+(f==='w'||f==='n'?' t':'')},R.opts.map(x=>btn(f==='n'?h('b',{lang:'en'},x.en):f==='w'?[kemo(x.e),h('span',{},x.vi)]:kPicOf(x),()=>pick(x),cls(x),{ariaLabel:f==='n'?x.en:'Hình '+x.vi}))),R.ok&&h('div',{class:'kword',lang:'en'},w.en)];
 else if(g==='read'&&st&&!f){const yes=R.show===w,ans=a=>{if(R.ok)return;if(a===yes)return kRight(true);R.ok=true;R.msg='Đây là: '+w.en;sfx('no');kRender();kSay(w.en);K.tm=setTimeout(kNext,2800)};
  body=[h('p',{},'Câu này đúng hay sai?'),kemo(w.e,'kbig'),h('div',{class:'ksent',lang:'en'},kLine(R.show)),kEar(kLine(R.show),'🔊 Nghe câu'),h('div',{class:'krow'},btn('✅ Đúng',()=>ans(true),R.ok&&yes?'yes1':''),btn('❌ Sai',()=>ans(false),R.ok&&!yes?'yes1':''))]}
 else if(g==='read'&&f){const[a,...z]=w.s.split(kRe(w)),mid=(w.s.match(kRe(w))||[w.en])[0],rest=w.s.slice(a.length+mid.length);
  body=[h('p',{},f==='n'?'Bạn ấy tên là gì?':'Chọn từ còn thiếu nhé!'),f==='n'?h('div',{class:'ksent',lang:'en'},kAbc(w)):h('div',{class:'ksent',lang:'en'},a,R.ok?h('b',{class:'kfill'},mid):h('span',{class:'kgap',role:'img','aria-label':'chỗ trống'}),rest),
   f==='n'?kEar(kAbc(w),'🔊 Nghe đánh vần'):h('p',{class:'kvi'},'Từ cần tìm: ',h('b',{},w.vi)),h('div',{class:'kopts w'},R.opts.map(x=>btn(h('div',{lang:'en'},x.en),()=>pick(x),cls(x))))]}
 else if(g==='read')body=[h('p',{},'Đọc câu đố rồi chọn từ đúng nhé!'),h('div',{class:'ksent',lang:'en'},w.c),kEar(w.c,'🔊 Nghe câu đố'),h('div',{class:'kopts w'},R.opts.map(x=>btn([S.kid==='mo'?kemo(x.e,'ks'):null,h('div',{lang:'en'},x.en)],()=>pick(x),cls(x)))),R.ok&&kemo(w.e,'kbig')];
 else if(g==='spell'){const put=i=>{if(R.ok||R.put.includes(i))return;const c=R.tiles[i],need=R.L[R.put.length];if(c!==need){R.miss++;R.msg='Chữ này chưa đúng chỗ, thử chữ khác nhé!';sfx('no');return kRender()}R.put.push(i);R.msg='';if(R.put.length===R.L.length)kRight(R.miss<2);else kRender()};let n=0;
  body=[h('p',{},f==='n'?'Nghe rồi ghép tên bạn nhé!':'Ghép các chữ thành từ nhé!'),kPicOf(w,1),h('p',{class:'kvi'},f==='n'&&!canSay()?w.en:w.vi),h('div',{class:'krow',style:'gap:6px',lang:'en','aria-label':'Từ đang ghép'},[...w.en].map(c=>/\s/.test(c)?h('span',{class:'kslot sp'}):c==='-'?h('span',{class:'kslot sp'},'-'):(i=>h('span',{class:'kslot'},i<R.put.length?R.L[i]:''))(n++))),h('div',{class:'ktiles',lang:'en'},R.tiles.map((c,i)=>btn(c,()=>put(i),'',{disabled:R.put.includes(i),id:'kt'+i}))),kEar(w.en,'🔊 Nghe từ')]}
 else{const target=st?w.en:w.s,done=t=>{R.heard=t;if(!t){R.msg='Thỏ chưa nghe thấy. Nói to hơn nhé!';return kRender()}const p=compare(target,t).pct;if(p>=70)return kRight(true);R.miss++;R.msg=R.miss>1?'Bạn đã cố gắng rồi, giỏi lắm!':'Gần được rồi! Nghe lại rồi nói thêm lần nữa nhé!';sfx('near');kRender();if(R.miss<2)kSay(target)};
  body=[h('p',{},'Nghe thỏ nói, rồi nói theo nhé!'),kPicOf(w,1),h('div',{class:st?'kword':'ksent',lang:'en'},target),kEar(target,'🔊 Nghe thỏ nói'),!R.ok&&(D?micBtn('🎤 Bấm để nói',t=>{const m=$('kheard');if(m)m.textContent=t},done):micOff?btn('👍 Mình nói rồi!',()=>kRight(true),'go'):null),h('p',{id:'kheard',class:'kvi',lang:'en'},R.heard?'“'+R.heard+'”':''),!R.ok&&R.miss>1&&btn('Tiếp ▶',()=>{R.good+=.5;kNext()})]}
 return[kTop(()=>kGo('topic'),kDots(R.q.length,R.i)),h('div',{class:'kcard'},body,h('p',{class:'kmsg',role:'status'},R.msg))]};

/* ----- kết quả ----- */
const kDone=(key,p,again)=>{const n=p>=.85?3:p>=.55?2:1,old=kGet(key),before=kGot();S.ks={...S.ks,[key]:Math.max(old,n)};kDay();kPut();sfx('ok');kGo('done',{n,again,fresh:kGot()>before?kGot()-1:-1})};
const kStick=()=>kGo('stickers',{sel:null,msg:''});
const STKAT=[5,15,30,50,75,105,140,180,230],kGot=()=>STKAT.filter(x=>x<=kTotal()).length;
/* Chơi tiếp: trò chưa chơi trong chủ đề (tính từ trò vừa xong), truyện chưa đọc, rồi mới sang điểm kế tiếp trên bản đồ */
const kAfter=()=>{const turn=(a,i)=>[...a.slice(i+1),...a.slice(0,i)],G=Object.keys(GAMES);
 if(!K.t.sp){const g=turn(G,G.indexOf(K.g)).find(g=>!kGet(kKey(K.t.id,g)));if(g)return{l:'Trò tiếp theo',e:GAMES[g][1],t:GAMES[g][0],f:()=>kStart(g)}}
 if(K.t.id==='story'){const i=turn(kTales(S.kid),K.si).find(i=>!kGet(kKey('story',i)));if(i!=null){const s=kStories()[i];return{l:'Truyện tiếp theo',e:s.e,t:s.en,en:1,f:()=>kTale(i)}}}
 const N=kNodes(),R=turn(N,N.findIndex(x=>x.id===K.t.id)),x=R.find(x=>!kStarOf(x))||R[0];return{l:'Chủ đề tiếp theo',e:x.e,t:x.en,en:1,f:()=>kOpen(x)}};
const kDoneView=()=>{const nx=kAfter(),col=['#ff6f7d','#ffc93c','#5bb8f5','#6fcf7c','#b78cff'];
 return[h('div',{class:'kbar'}),h('div',{class:'kcard kpop'},(b=>{b.style.width='150px';return b})(bunny('yay')),h('h2',{tabIndex:-1,style:'outline:0'},['','Cố gắng tốt lắm!','Giỏi quá!','Xuất sắc!'][K.n]),(s=>{s.style.zoom=2.6;return s})(kstars(K.n)),
  K.fresh>=0&&h('div',{},h('p',{},'Bạn nhận được sticker mới!'),(d=>{d.style.width='110px';d.style.margin='auto';return d})(svgEl(stkSvg(STK[K.fresh])))),
  btn([kemo(nx.e),h('span',{},h('small',{},nx.l),h('b',nx.en?{lang:'en'}:{},nx.t)),h('i',{'aria-hidden':'true'},'▶')],nx.f,'go knext'),
  !K.t.sp&&h('div',{class:'kpick'},h('p',{},'Hoặc chọn trò khác:'),h('div',{class:'kgames k4'},Object.entries(GAMES).map(([g,[l,e,c]])=>{const b=btn([kemo(e),l,kstars(kGet(kKey(K.t.id,g))),g===K.g&&h('small',{},'Vừa chơi')],()=>kStart(g),g===K.g?'cur':'');b.style.setProperty('--c',c);return b}))),
  h('div',{class:'krow'},K.fresh>=0&&btn('✨ Dán sticker',kStick),btn('🔁 Chơi lại',K.again||(()=>kStart(K.g))),btn('🗺️ Bản đồ',()=>kGo('map')))),
  h('div',{class:'kconf','aria-hidden':'true'},Array.from({length:K.n>1?26:0},(_,i)=>{const e=h('i');e.style.cssText=`left:${i*.618%1*100}%;background:${col[i%5]};--d:${i%7*.14}s`;return e}))]};

/* ----- nghe và tô màu (bài Nghe phần cuối) ----- */
const KC={red:'#f0433a',blue:'#2f7de0',green:'#3fae52',yellow:'#ffd53d',orange:'#ff9330',purple:'#9354d6',pink:'#ff9ac0',brown:'#96613a'};
const ART={ball:f=>`<circle r="44" fill="${f}" stroke="#23405a" stroke-width="4"/><path d="M-44 0q44-26 88 0M0-44q-24 44 0 88" fill="none" stroke="#23405a" stroke-width="3"/>`,
 balloon:f=>`<path d="M0 50q-12 20 4 44" fill="none" stroke="#23405a" stroke-width="3"/><path d="M0 48C-34 30-42-46 0-48S34 30 0 48zM-7 54L0 46l7 8z" fill="${f}" stroke="#23405a" stroke-width="4" stroke-linejoin="round"/>`,
 fish:f=>`<path d="M36 0l32-26v52z" fill="${f}" stroke="#23405a" stroke-width="4" stroke-linejoin="round"/><ellipse rx="48" ry="30" fill="${f}" stroke="#23405a" stroke-width="4"/><circle cx="-26" cy="-7" r="5" fill="#23405a"/>`,
 car:f=>`<path d="M-58 22v-22l18-4 14-24h40l20 24 22 6v20z" fill="${f}" stroke="#23405a" stroke-width="4" stroke-linejoin="round"/><path d="M-26-6l9-14h12v14zM2-6v-14h11l12 14z" fill="#e6f5ff" stroke="#23405a" stroke-width="3"/><circle cx="-32" cy="24" r="12" fill="#23405a"/><circle cx="32" cy="24" r="12" fill="#23405a"/>`,
 flower:f=>`<path d="M0 10v64M0 56q22-4 26-22" fill="none" stroke="#3a9450" stroke-width="7" stroke-linecap="round"/><g fill="${f}" stroke="#23405a" stroke-width="4">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-26" r="19" transform="rotate(${a})"/>`).join('')}</g><circle r="14" fill="#fff" stroke="#23405a" stroke-width="4"/>`,
 hat:f=>`<path d="M-34 14v-44h68v44z" fill="${f}" stroke="#23405a" stroke-width="4" stroke-linejoin="round"/><path d="M-60 14h120v14H-60z" fill="${f}" stroke="#23405a" stroke-width="4" stroke-linejoin="round"/>`};
const DECO={spotted:'<g fill="#23405a" opacity=".6"><circle cx="-10" cy="12" r="5"/><circle cx="12" cy="-12" r="5"/><circle cx="14" cy="13" r="5"/><circle cx="-8" cy="-17" r="4"/></g>',striped:'<path d="M-10-20v40M4-21v42M18-19v38" stroke="#23405a" stroke-width="5" opacity=".6"/>'};
const kColour=()=>{const L=kmix(Object.keys(ART)),mods={mo:['big','small'],fl:['spotted','striped']}[S.kid];let o;
 if(!mods)o=L.map(k=>({k,m:''}));else o=kmix((S.kid==='fl'?['fish','balloon','ball']:L.slice(0,3)).flatMap(k=>mods.map(m=>({k,m}))));
 o.forEach((x,i)=>{x.x=115+i%3*185;x.y=95+Math.floor(i/3)*175;x.f='#fff'});const cs=kmix(Object.keys(KC));
 kGo('colour',{t:SPEC[0],o,c:'',i:0,ok:false,miss:0,bad:0,msg:'',q:kmix(o).slice(0,5).map((x,i)=>({x,c:cs[i]}))});kSay(kOrder())};
const kOrder=()=>{const{x,c}=K.q[K.i];return`Colour the ${x.m?x.m+' ':''}${x.k} ${c}.`};
const kPaint=x=>{if(K.ok)return;if(!K.c){K.msg='Chọn một màu trước nhé!';return kRender()}const q=K.q[K.i];if(q.x===x&&q.c===K.c){x.f=KC[K.c];K.ok=true;K.msg='Đúng rồi!';sfx('ok');kRender();K.tm=setTimeout(()=>{K.ok=false;K.msg='';K.miss=0;K.c='';if(++K.i<K.q.length){kRender();kSay(kOrder())}else kDone(kKey('colour','x'),1-K.bad/K.q.length,kColour)},1500)}else{if(!K.miss)K.bad++;K.miss++;K.msg=q.x===x?'Đúng hình rồi, xem lại màu nhé!':'Chưa đúng hình, nghe lại nhé!';sfx('no');kRender();kSay(kOrder())}};
const VN={ball:'quả bóng',balloon:'bóng bay',fish:'con cá',car:'ô tô',flower:'bông hoa',hat:'cái mũ',big:'to',small:'nhỏ',spotted:'chấm bi',striped:'kẻ sọc',red:'Đỏ',blue:'Xanh dương',green:'Xanh lá',yellow:'Vàng',orange:'Cam',purple:'Tím',pink:'Hồng',brown:'Nâu'};
const kColourView=()=>{if(K.i>=K.q.length)return[];const art=svgEl(`<svg class="kart" viewBox="0 0 600 370">${K.o.map((x,i)=>`<g role="button" tabindex="0" data-i="${i}" aria-label="${VN[x.k]} ${VN[x.m]||''}" transform="translate(${x.x} ${x.y}) scale(${x.m==='small'?.55:x.m==='big'?1.2:1})"><rect x="-75" y="-60" width="150" height="150" fill="transparent"/>${ART[x.k](x.f)}${DECO[x.m]||''}</g>`).join('')}</svg>`);
 const hit=e=>{const g=e.target.closest('g[data-i]');if(g&&(e.type==='click'||e.key==='Enter'||e.key===' ')){e.preventDefault();kPaint(K.o[g.dataset.i])}};art.addEventListener('click',hit);art.addEventListener('keydown',hit);
 return[kTop(()=>kGo('map'),kDots(K.q.length,K.i)),h('div',{class:'kcard'},kh('Listen and colour'),canSay()?btn('🔊 Nghe thỏ nói',()=>kSay(kOrder()),'go'):null,(!canSay()||K.miss>1||K.ok)&&h('div',{class:'ksent',lang:'en'},kOrder()),
  h('div',{class:'kpal',role:'group','aria-label':'Màu'},Object.entries(KC).map(([c,v])=>{const b=btn('',()=>{K.c=c;K.msg='';kRender()},'',{ariaLabel:'Màu '+VN[c],'aria-pressed':String(K.c===c)});b.style.background=v;return b})),art,h('p',{class:'kmsg',role:'status'},K.msg||'Chọn màu, rồi chạm vào hình.'))]};

/* ----- truyện ----- */
const kStoriesView=()=>[kTop(()=>kGo('map')),h('div',{class:'kcard'},kemo('📚','kbig'),kh('Story time'),h('p',{},'Bé đã đọc '+kTales(S.kid).filter(i=>kGet(kKey('story',i))).length+' / '+kTales(S.kid).length+' truyện'),h('div',{class:'kgames'},kStories().map((s,i)=>{const b=btn([kemo(s.e),h('span',{lang:'en'},s.en),h('small',{},s.vi),kstars(kGet(kKey('story',i)))],()=>kTale(i));b.style.setProperty('--c',['#cfe8ff','#ffd9e2','#ffeab0','#d6f2cf','#e6dcff'][i%5]);return b})))];
const kTale=i=>{const s=kStories()[i];kGo('tale',{s,si:i,i:0,bad:0,out:[],ok:false,msg:'',ord:s.q.map(q=>kmix(q.slice(1)))});kSay(s.p[0][1])};
const kTaleView=()=>{const{s,i}=K,n=s.p.length,mv=d=>{K.i+=d;K.out=[];K.ok=false;K.msg='';kRender();const x=K.i<n?s.p[K.i][1]:s.q[K.i-n]?.[0];if(x)kSay(x)},top=kTop(()=>kGo('stories'),kDots(n+s.q.length,i));
 if(i<n)return[top,h('div',{class:'kcard kpop'},!i&&kh(s.en),kemo(s.p[i][0],'kbig'),h('p',{class:'ksent',lang:'en'},s.p[i][1]),kEar(s.p[i][1]),h('div',{class:'krow'},i>0&&btn('⬅ Trước',()=>mv(-1)),btn(i<n-1?'Tiếp ▶':'Trả lời câu hỏi ▶',()=>mv(1),'go')))];
 const q=s.q[i-n];if(!q)return[];const pick=x=>{if(K.ok||K.out.includes(x))return;if(x===q[1]){K.ok=true;K.msg='Đúng rồi!';sfx('ok');kRender();K.tm=setTimeout(()=>K.i-n+1<s.q.length?mv(1):kDone(kKey('story',K.si),1-K.bad/s.q.length,()=>kTale(K.si)),1700)}else{if(!K.out.length)K.bad++;K.out.push(x);K.msg='Chưa đúng, thử lại nhé!';sfx('no');kRender()}};
 return[top,h('div',{class:'kcard'},kemo(s.p.map(x=>[...new Intl.Segmenter().segment(x[0])][0].segment).join(' ')),h('p',{class:'ksent',lang:'en'},q[0]),kEar(q[0],'🔊 Nghe câu hỏi'),h('div',{class:'kopts w',style:'grid-template-columns:1fr'},K.ord[i-n].map(x=>btn(x,()=>pick(x),K.ok&&x===q[1]?'yes1':K.out.includes(x)?'no1':'',{lang:'en',style:'min-height:60px'}))),btn('📖 Xem lại truyện',()=>mv(-i)),h('p',{class:'kmsg',role:'status'},K.msg))]};

/* ----- trò chuyện: không chấm đúng sai ----- */
const kTalkView=()=>{const Q=kTalk(),[q,vi,a]=Q[K.i],nx=()=>{if(++K.i<Q.length){K.said='';kRender();kSay(Q[K.i][0])}else{K.i=0;kDone(kKey('talk','x'),1,()=>kOpen(SPEC[2]))}};
 return[kTop(()=>kGo('map'),kDots(Q.length,K.i)),h('div',{class:'kcard'},(b=>{b.style.width='120px';return b})(bunny()),h('div',{class:'ksent',lang:'en'},q),h('p',{class:'kvi'},vi),kEar(q,'🔊 Nghe câu hỏi'),
  D?micBtn('🎤 Bấm để trả lời',t=>{const m=$('kheard');if(m)m.textContent=t},t=>{K.said=t;if(t)sfx('ok');kRender()}):null,h('p',{id:'kheard',class:'ksent',lang:'en'},K.said?'“'+K.said+'”':''),K.said&&h('p',{class:'kmsg',role:'status'},'Thỏ nghe rồi, cảm ơn bạn!'),
  btn('💡 Nghe thỏ trả lời',()=>{const e=$('khint');e.textContent=a;kSay(a)}),h('p',{id:'khint',class:'kvi',lang:'en'},canSay()?'':a),btn(K.said||micOff?'Tiếp ▶':'Bỏ qua ▶',nx,K.said||micOff?'go':''))]};

/* ----- bảng dán sticker -----
   S.kb = {cảnh: [{i: số sticker, x, y: tâm theo % bảng, z: cỡ, r: độ xoay}]}, S.kbt = lần sửa cuối (để gộp giữa các thiết bị) */
const STKW=[['star','ngôi sao'],['heart','trái tim'],['cloud','đám mây'],['book','quyển sách'],['letter A','chữ A'],['hi','xin chào'],['cat','con mèo'],['rabbit','con thỏ'],['strawberry','quả dâu tây']];
const KBG={st:['🌳','Đồng cỏ'],mo:['🏖️','Bãi biển'],fl:['🚀','Vũ trụ']},KZ=[.7,1,1.4,1.9],KMAX=40;
const kBoard=()=>((S.kb||={})[kScn()]||=[]),kTouch=()=>{S.kbt=Date.now();kPut()};
const kPos=(e,p)=>{e.style.cssText=`left:${p.x}%;top:${p.y}%;width:${17*p.z}%;transform:translate(-50%,-50%) rotate(${p.r}deg)`};
const kName=p=>{K.msg=[h('b',{lang:'en'},STKW[p.i][0]),' – '+STKW[p.i][1]];kSay(STKW[p.i][0])};
const kFull=()=>{if(kBoard().length<KMAX)return false;K.msg='Bảng đầy rồi! Gỡ bớt sticker, hoặc đổi sang cảnh khác nhé.';kRender();return true};
const kAdd=i=>{if(kFull())return;const p={i,x:Math.round(22+Math.random()*56),y:Math.round(25+Math.random()*50),z:1,r:0};kBoard().push(p);K.sel=p;kTouch();sfx('ok');kName(p);kRender()};
/* Kéo bằng chuột hoặc ngón tay. p = null khi kéo từ khay: sticker chỉ được tạo khi ngón tay đã di chuyển */
const kDrag=(e,p,i)=>{if(e.button||K.drag)return;const bd=$('kboard'),x0=e.clientX,y0=e.clientY,id=e.pointerId;let el=p&&e.currentTarget,moved=false,dx=0,dy=0;K.drag=true;
 const at=v=>{const r=bd.getBoundingClientRect();return[(v.clientX-r.left)/r.width*100,(v.clientY-r.top)/r.height*100]},lim=(v,a,b)=>Math.round(Math.min(b,Math.max(a,v))*10)/10;
 if(p){const[x,y]=at(e);dx=p.x-x;dy=p.y-y}
 const mv=v=>{if(v.pointerId!==id)return;if(!moved){if(Math.hypot(v.clientX-x0,v.clientY-y0)<7)return;if(!p&&kBoard().length>=KMAX){end();kFull();return}moved=true;if(!p){p={i,x:50,y:50,z:1,r:0};kBoard().push(p);el=h('div',{class:'kput'},svgEl(stkSvg(STK[i])));bd.append(el)}el.classList.add('mv');bd.append(el)}
  const[x,y]=at(v);p.x=lim(x+dx,4,96);p.y=lim(y+dy,5,95);kPos(el,p)};
 const end=()=>{K.drag=false;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
 const up=v=>{if(v.pointerId!==id)return;end();if(moved){const B=kBoard(),j=B.indexOf(p);if(j>=0)B.push(...B.splice(j,1));K.sel=p;kTouch();kName(p);kRender()}else if(v.type==='pointercancel')kRender();else if(p){K.sel=p;kName(p);kRender()}else kAdd(i)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)};
const kUndo=(t,old,sc)=>toast(t,'Hoàn tác',()=>{S.kb[sc]=old;K.sel=null;kTouch();if(K.v==='stickers')kRender()});
const kDrop=p=>{const sc=kScn(),old=[...kBoard()];S.kb[sc]=old.filter(x=>x!==p);K.sel=null;K.msg='';kTouch();kRender();kUndo('Đã gỡ sticker.',old,sc)};
const kStickers=()=>{const n=kGot(),t=kTotal(),sc=kScn(),B=kBoard(),s=B.includes(K.sel)?K.sel:null,upd=f=>()=>{f(s);kTouch();kRender()},zi=s?KZ.indexOf(s.z):0;
 const bd=h('div',{class:'kboard',id:'kboard',role:'group','aria-label':'Bảng dán, cảnh '+KBG[sc][1]},svgEl(`<svg viewBox="425 0 540 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENE[sc]}</svg>`),!B.length&&n>0&&h('p',{class:'khint'},'Kéo sticker lên đây nhé!'),
  B.map((p,j)=>{if(!STK[p.i])return null;const e=btn(svgEl(stkSvg(STK[p.i])),v=>{if(!v.detail){K.sel=p;kName(p);kRender()}},'kput'+(p===s?' on':''),{id:'kp'+j,ariaLabel:'Sticker '+STKW[p.i][1]});kPos(e,p);e.addEventListener('pointerdown',v=>kDrag(v,p));
   e.addEventListener('keydown',v=>{const d={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[v.key];if(d){v.preventDefault();p.x=Math.min(96,Math.max(4,p.x+d[0]));p.y=Math.min(95,Math.max(5,p.y+d[1]));K.sel=p;kTouch();kRender()}else if(v.key==='Delete')kDrop(p)});return e}));
 bd.addEventListener('pointerdown',v=>{if(!v.target.closest('.kput')&&K.sel){K.sel=null;K.msg='';kRender()}});
 return[kTop(()=>kGo('map'),h('div',{class:'kscn',role:'group','aria-label':'Chọn cảnh'},Object.entries(KBG).map(([k,[e,l]])=>btn([kemo(e),h('span',{},' '+l)],()=>{S.ksc={...S.ksc,[S.kid]:k};K.sel=null;K.msg='';kTouch();kRender()},'',{ariaLabel:l,'aria-pressed':String(k===sc)})))),
  h('div',{class:'kcard'},h('h2',{tabIndex:-1,style:'outline:0'},'Bảng dán sticker'),bd,
   h('p',{class:'kmsg',role:'status'},K.msg||(n?'Kéo lên bảng, chạm để nghe nhé!':`Thêm ${STKAT[0]-t} sao nữa để có sticker đầu tiên!`)),
   h('p',{class:'kvi'},'Bức tranh này sẽ hiện ngoài bản đồ của bé.'),h('div',{class:'krow ktool'},s?[btn('➕ To',upd(p=>p.z=KZ[zi+1]),'',{disabled:zi>=KZ.length-1,id:'kz1'}),btn('➖ Nhỏ',upd(p=>p.z=KZ[zi-1]),'',{disabled:zi<=0,id:'kz0'}),btn('🔄 Xoay',upd(p=>p.r=(p.r+30)%360),'',{id:'krt'}),btn('🗑️ Gỡ',()=>kDrop(s))]:B.length?btn('🧹 Dọn bảng',()=>{const old=[...B];S.kb[sc]=[];K.msg='';kTouch();kRender();kUndo('Đã dọn bảng.',old,sc)}):null),
   h('div',{class:'kstk'},STK.map((k,i)=>{const e=btn([svgEl(stkSvg(k)),i<n?h('span',{lang:'en'},STKW[i][0]):'⭐ '+STKAT[i]],v=>{if(i>=n){K.msg=`Thêm ${STKAT[i]-t} sao nữa để mở sticker này nhé!`;kRender()}else if(!v.detail)kAdd(i)},i<n?'':'off',{id:'kt-'+i,ariaLabel:i<n?'Dán '+STKW[i][1]:`Sticker chưa mở, cần ${STKAT[i]} sao`});if(i<n)e.addEventListener('pointerdown',v=>kDrag(v,null,i));return e})),
   h('p',{class:'kvi'},n<9?`Bạn có ${t} sao. Thêm ${STKAT[n]-t} sao nữa để có sticker mới!`:`Bạn có ${t} sao và đủ cả 9 sticker!`))]};
/* ----- ba mẹ ----- */
const kGate=()=>{const a=6+Math.floor(Math.random()*4),b=12+Math.floor(Math.random()*7),i=h('input',{id:'kgate',inputMode:'numeric',autocomplete:'off','aria-label':`${a} nhân ${b}`}),ok=()=>{if(+i.value===a*b)kGo('parent');else{i.value='';i.focus();toast('Chưa đúng, ba mẹ thử lại nhé.')}};i.addEventListener('keydown',e=>{if(e.key==='Enter')ok()});
 return[kTop(()=>kGo('map')),h('div',{class:'kcard'},h('h2',{tabIndex:-1,style:'outline:0'},'Dành cho ba mẹ'),h('p',{class:'kvi'},'Ba mẹ trả lời phép tính để vào nhé.'),h('div',{class:'krow'},h('span',{class:'kword'},`${a} × ${b} =`),i),btn('Vào',ok,'go'))]};
const kParent=()=>{const pct=(lv,f)=>{const old=S.kid;S.kid=lv;const ks=kNodes().flatMap(f);S.kid=old;return Math.round(ks.reduce((a,k)=>a+kGet(k),0)/(ks.length*3)*100)+'%'},row=(l,f)=>h('tr',{},h('td',{},l),Object.keys(KLV).map(lv=>h('td',{},pct(lv,f))));
 return[kTop(()=>kGo('map')),h('div',{class:'kcard left'},h('h2',{tabIndex:-1,style:'outline:0'},'Tiến độ của bé'),h('table',{},h('thead',{},h('tr',{},h('th',{},'Kỹ năng'),Object.values(KLV).map(([a,b])=>h('th',{},a+' ',h('small',{},b))))),h('tbody',{},h('tr',{},h('td',{},'Số từ'),Object.keys(KLV).map(lv=>{const old=S.kid;S.kid=lv;const n=kTopics().reduce((a,t)=>a+t.w.length,0);S.kid=old;return h('td',{},String(n))})),
   row('Nghe',x=>x.sp?x.id==='colour'?kParts(x):[]:[kKey(x.id,'listen')]),row('Đọc',x=>x.sp?x.id==='story'?kParts(x):[]:[kKey(x.id,'read')]),row('Viết chữ',x=>x.sp?[]:[kKey(x.id,'spell')]),row('Nói',x=>x.sp?x.id==='talk'?kParts(x):[]:[kKey(x.id,'say')]))),
  h('p',{},'Phần trăm là số sao bé đã đạt trên tổng số sao.'),
  h('p',{},'Ba cấp theo kỳ thi thiếu nhi của Cambridge English: Pre A1 Starters, A1 Movers, A2 Flyers. Bé mới học nên bắt đầu từ Starters. Từ vựng theo danh sách từ của từng cấp (bản 2018); câu, truyện và trò chơi do trang tự soạn, không phải đề thi của Cambridge.'),
  h('p',{},'Micro chỉ so các từ nghe được, không chấm phát âm. Giọng trẻ em dễ bị nghe nhầm, nên trang không trừ sao nặng khi bé nói chưa khớp.'),
  h('div',{class:'krow'},btn('🔊 Giọng đọc',voiceDlg),may('adult')?btn('Về trang người lớn',()=>{S.kid='';save();kMode();render()},'go'):btn('Đổi hồ sơ',()=>{W.in=true;openWho()},'go')))]};

const KV={map:kMap,topic:kTopic,learn:kLearn,game:kGame,done:kDoneView,colour:kColourView,stories:kStoriesView,tale:kTaleView,talk:kTalkView,stickers:kStickers,gate:kGate,parent:kParent};
function kRender(){if(K.drag)return;const r=$('kids'),id=r.contains(document.activeElement)?document.activeElement.id:'';r.dataset.w=kScn();const k=KV[K.v]().flat().filter(x=>x);r.replaceChildren(...(K.v==='map'?k:[h('div',{class:'kpage'},k)]));if(id)$(id)?.focus({preventScroll:true})}
const kMode=()=>{fixKid();const on=!!S.kid;$('kids').hidden=!on;document.querySelector('.wrap').hidden=on;$('rain').hidden=on||S.stk===false;$('lv').value=on?'k-'+S.kid:S.lv;if(on)kGo('map')};
let kW=0;

