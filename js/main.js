/* Entry point: renders feature cards and marquee, wires global events, first render */
$('fcards').innerHTML=FEAT.map(f=>`<div class="fc"><svg viewBox="0 0 24 24" fill="none" stroke="#080808" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[f[2]]}</svg><h3>${f[0]}</h3><p>${f[1]}</p><a class="btn sm" href="${f[3]}">Get started</a></div>`).join('');
$('mq').textContent=Array(12).fill('PLAN. TRACK. SAVE. — BUDGETWISE — YOUR MONEY, YOUR RULES').join('   ');
opts($('fc'),ECATS);opts($('xc'),CATS,'All categories');$('fd').value='2026-12-15';
$('ft').onchange=()=>{opts($('fc'),$('ft').value=='income'?['Salary','Freelance','Other']:ECATS)};
['xt','xc','xf','xu'].forEach(i=>$(i).onchange=table);$('month').onchange=render;
$('th').onclick=()=>{const r=document.documentElement,d=getComputedStyle(r).getPropertyValue('--bg').trim()=='#1a1613';r.dataset.theme=d?'light':'dark'};
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
render();
