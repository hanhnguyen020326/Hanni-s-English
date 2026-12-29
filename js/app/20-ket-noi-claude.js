/* ---------- nối với claude ---------- */
const use=async n=>{try{return await (window.claude||window.mayChu)?.use(n)||null}catch{return null}};
use('sample').then(x=>{AI0=x;AI0off=!x;syncAI()});
use('tts').then(x=>{T=x;try{x?.onState?.(e=>{if(e.state!=='starting')sayWait(false)})}catch{}ttsOff=!x;render()});
use('dictation').then(d=>{D=d;micOff=!d;if(d){
 const show=()=>M?.live((M.text+' '+M.part).trim());
 d.onPartial(({text})=>{if(M){M.part=text;show()}});
 d.onFinal(({text})=>{if(M){M.text=(M.text+' '+text).trim();M.part='';show()}});
 d.onState(({state})=>{if(!M)return;if(state==='listening'){if(!M.on){M.on=true;M.t0=Date.now()}}else if(state==='idle'&&M.on&&!M.stop){const m=M;m.t1=Date.now();setTimeout(()=>{if(M===m)finish()},400)}})}
 render()});
(async()=>{const [db,user]=await Promise.all([use('db'),use('user')]);let id=null;try{id=await user?.id()}catch{}
 if(!db||!id)return goLocal();DB=db;ROOT='data/users/'+id;openDB();watchP();
})();
face();if(act().length>1)openWho();
