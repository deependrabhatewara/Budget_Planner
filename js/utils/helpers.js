/* Helpers: currency format, toast, escaping, sums, months, select options, progress bar */
const $$=n=>'₹'+Number(n).toLocaleString('en-IN',{minimumFractionDigits:0,maximumFractionDigits:2});
const toast=t=>{$('toast').textContent=t;$('toast').classList.add('on');setTimeout(()=>$('toast').classList.remove('on'),1800)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sum=a=>a.reduce((x,t)=>x+t.amt,0),inM=m=>S.tx.filter(t=>t.date.startsWith(m)),MN=m=>new Date(m+'-15').toLocaleString('en',{month:'short',year:'2-digit'});
const months=()=>{const s=new Set(S.tx.map(t=>t.date.slice(0,7)));s.add('2026-12');return [...s].sort()};
function opts(el,list,all){el.innerHTML=(all?`<option value="">${all}</option>`:'')+list.map(c=>`<option>${c}</option>`).join('')}
function bw(sp,b){const p=b?sp/b:0;return `<div class="bar"><i class="${p>1?'over':p>=.8?'warn':''}" style="width:${Math.min(100,p*100)}%"></i></div>`}
