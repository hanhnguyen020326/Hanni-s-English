const $=i=>document.getElementById(i);
const h=(t,p,...k)=>{const e=document.createElement(t);for(const[a,v]of Object.entries(p||{})){if(a==='on')for(const x in v)e.addEventListener(x,v[x]);else if(a==='class')e.className=v;else if(a in e&&a!=='list')e[a]=v;else e.setAttribute(a,v)}e.append(...k.flat(Infinity).filter(x=>x!=null&&x!==false));return e};
const btn=(t,f,c,p)=>h('button',{type:'button',class:c||'',on:{click:f},...p},t);

