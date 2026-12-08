
let orders = [];
let nextId = 1;
function showPage(page){
 document.querySelectorAll('main section').forEach(s=>s.classList.add('hidden'));
 document.getElementById(page).classList.remove('hidden');
 document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
 document.getElementById('crumb').textContent={home:'Visão geral',new:'Novo pedido',orders:'Pedidos'}[page];
 if(page==='orders')renderOrders(); if(page==='home')renderHome();
 window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('.nav button').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
function statusClass(s){return s==='Entregue'?'done':s==='Em andamento'?'progress':'pending'}
function statusIcon(s){return s==='Entregue'?'✓':s==='Em andamento'?'🚚':'⏳'}
function tableHTML(list){
 if(!list.length)return '<div class="empty"><div class="big">📦</div><strong>Nenhum pedido cadastrado</strong><p>Selecione “Novo pedido” para começar.</p></div>';
 return '<div class="table-wrap"><table><thead><tr><th>Pedido</th><th>Cliente</th><th>Produto</th><th>Quantidade</th><th>Status</th></tr></thead><tbody>'+list.map(o=>`<tr><td>#${String(o.id).padStart(3,'0')}</td><td><strong>${esc(o.customer)}</strong><br><span class="muted">${esc(o.phone)}</span></td><td>${esc(o.product)}</td><td>${o.qty}</td><td><span class="pill ${statusClass(o.status)}">${statusIcon(o.status)} ${o.status}</span></td></tr>`).join('')+'</tbody></table></div>';
}
function renderOrders(){
 document.getElementById('orderTable').innerHTML=tableHTML(orders);
 document.getElementById('orderTotal').textContent=orders.length+' registro(s)';
}
function renderHome(){
 document.getElementById('total').textContent=orders.length;
 document.getElementById('pendingCount').textContent=orders.filter(o=>o.status==='Pendente').length;
 document.getElementById('doneCount').textContent=orders.filter(o=>o.status==='Entregue').length;
 document.getElementById('recent').innerHTML=tableHTML(orders.slice(-3).reverse());
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
document.getElementById('orderForm').addEventListener('submit',e=>{
 e.preventDefault();
 const customer=document.getElementById('customer').value.trim(),phone=document.getElementById('phone').value.trim(),product=document.getElementById('product').value.trim(),qty=Number(document.getElementById('qty').value);
 if(!customer||!phone||!product||!Number.isInteger(qty)||qty<1){document.getElementById('formError').classList.remove('hidden');return}
 document.getElementById('formError').classList.add('hidden');
 orders.push({id:nextId++,customer,phone,address:document.getElementById('address').value.trim(),product,qty,status:'Pendente'});
 e.target.reset();document.getElementById('qty').value=1;
 showPage('orders');notify('Pedido registrado com sucesso!');
});
function notify(msg){const t=document.getElementById('toast');t.textContent='✓ '+msg;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2800)}
renderHome();
