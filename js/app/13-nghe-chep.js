/* ---------- Nghe chép: nghe câu, gõ lại, so từng từ ---------- */
const dictPool=()=>{S.heard||={};for(const x of lists.log)if(x.kind==='dict'&&Array.isArray(x.ids))for(const i of x.ids)S.heard[i]=1;return sents().filter(x=>x.vi)};
const pickNew=(a,done)=>{const b=a.filter(x=>!done(x)),c=b.length?b:a;return c[Math.floor(Math.random()*c.length)]};
const colored=c=>h('div',{class:'say',lang:'en'},c.a.flatMap((w,i)=>[h('span',{class:c.ok[i]?'ok':'no'},w),' ']));
const missed=c=>c.pct<100&&canSay()&&h('div',{class:'row'},h('span',{},'Nghe từng từ:'),c.a.filter((w,i)=>!c.ok[i]).map(w=>ear(w.replace(/[^\w'-]/g,''),w,.8)));
const dictate=()=>{const all=dictPool();if(!canSay())return h('p',{},'Giọng đọc chưa dùng được ở đây, nên chưa nghe chép được. Hãy mở trang trên claude.ai và cho phép dùng giọng đọc.');
 const D1=(S.dct||={})[S.lv]||={cat:'',id:'',ans:null},pool=D1.cat?all.filter(x=>x.cat===D1.cat):all,done=x=>S.heard[x.id];let cur=pool.find(x=>x.id===D1.id);
 if(!cur){cur=pickNew(pool,done);D1.id=cur.id;D1.ans=null}
 const next=()=>{const x=pickNew(pool.filter(y=>y!==cur),done);D1.id=x.id;D1.ans=null;save();render();say(x.task);$('chepin')?.focus({preventScroll:true})},c=D1.ans==null?null:compare(cur.task,D1.ans);
 const inp=h('input',{id:'chepin',class:'grow',lang:'en',autocomplete:'off',autocapitalize:'off',spellcheck:false,placeholder:'Gõ lại câu bạn nghe được','aria-label':'Câu bạn nghe được'});
 return h('div',{},h('div',{class:'picker'},h('select',{id:'chepcat',class:'st-'+topicSt(pool,done),'aria-label':'Chủ đề nghe chép',on:{change(e){Object.assign(D1,{cat:e.target.value,id:'',ans:null});save();render()}}},topicOpt('',!D1.cat,'Tất cả chủ đề',all,done),[...new Set(all.map(x=>x.cat))].map(k=>topicOpt(k,k===D1.cat,k,all.filter(x=>x.cat===k),done))),
   progress1(pool.filter(done).length,pool.length,'Tiến độ nghe chép: '+(D1.cat||'tất cả chủ đề'))),
  h('div',{class:'row gap'},btn('Nghe câu',()=>say(cur.task),c?'':'main'),btn('Nghe chậm',()=>say(cur.task,.75))),
  c?[colored(c),h('p',{class:'soft'},cur.vi),h('p',{class:c.pct===100?'yes':''},c.pct===100?'Bạn nghe đúng mọi từ.':`Đúng ${c.pct}% số từ. Nghe lại và để ý các từ gạch đỏ.`),h('p',{class:'soft'},'Bạn gõ: ',h('span',{lang:'en'},D1.ans)),missed(c),h('div',{class:'row gap'},btn('Câu tiếp theo',next,'main'),btn('Chép lại câu này',()=>{D1.ans=null;save();render();say(cur.task)}))]
   :[h('form',{class:'row gap',on:{submit(e){e.preventDefault();const t=inp.value.trim();if(!t)return toast('Hãy nghe và gõ câu trước.');D1.ans=t;sfx(toneOf(cur.task,t));S.heard[cur.id]=1;putDay('dict','chep-','Nghe chép',cur.id);save();render()}}},inp,h('button',{class:'main'},'Kiểm tra')),h('div',{class:'row'},btn('Đổi câu khác',next,'link'))])};

