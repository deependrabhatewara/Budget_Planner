/* Transactions: history table with filters, add, edit, delete */
function table(){const f=t=>(!$('xt').value||t.type==$('xt').value)&&(!$('xc').value||t.cat==$('xc').value)&&(!$('xf').value||t.date>=$('xf').value)&&(!$('xu').value||t.date<=$('xu').value);
const r=S.tx.filter(f).sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
$('tbl').innerHTML=r.length?`<table><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr>${r.map(t=>`<tr><td>${t.date}</td><td>${esc(t.desc)}</td><td>${t.cat}</td><td class="${t.type=='income'?'inc':'exp'}">${t.type=='income'?'+':'−'}${$$(t.amt)}</td><td><button class="btn sm ghost" onclick="edit(${t.id})">Edit</button> <button class="btn sm" onclick="del(${t.id})">Delete</button></td></tr>`).join('')}</table>`:'<p class="empty">No transactions match these filters.</p>'}
$('fs').onclick=()=>{const amt=parseFloat($('fa').value);if(!(amt>0)||!$('fd').value){toast('Enter an amount and a date');return}
const o={type:$('ft').value,cat:$('fc').value,amt,date:$('fd').value,desc:$('fn').value.trim()};
if(editId){Object.assign(S.tx.find(t=>t.id==editId),o);toast('Transaction updated')}else{o.id=S.nid++;S.tx.push(o);toast('Transaction added')}
reset();save();render()};
function reset(){editId=null;$('fa').value='';$('fn').value='';$('fs').textContent='Add';$('fh').textContent='Add transaction';$('fx').hidden=true}
$('fx').onclick=reset;
function edit(id){const t=S.tx.find(x=>x.id==id);editId=id;$('ft').value=t.type;$('ft').onchange();$('fc').value=t.cat;$('fa').value=t.amt;$('fd').value=t.date;$('fn').value=t.desc;$('fs').textContent='Save changes';$('fh').textContent='Edit transaction';$('fx').hidden=false;$('fh').scrollIntoView({behavior:'smooth'})}
function del(id){S.tx=S.tx.filter(t=>t.id!=id);save();render();toast('Transaction deleted')}
