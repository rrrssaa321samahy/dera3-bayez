// Frontend demo interactions (static)
// Simple client-side demo logic for login/dashboard/cashier

function notify(msg, type='info') {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(()=> el.classList.add('visible'), 10);
  setTimeout(()=> el.classList.remove('visible'), 3500);
  setTimeout(()=> el.remove(), 4200);
}

document.getElementById('idLogin')?.addEventListener('click', ()=>{
  const id=document.getElementById('loginId').value.trim();
  if(!id) return notify('اكتب الـ ID','danger');
  const mapping=JSON.parse(localStorage.getItem('demo_shortIds')||'{}');
  if(mapping[id]){ localStorage.setItem('loggedUid', mapping[id]); window.location.href='dashboard.html'; }
  else notify('لا يوجد مستخدم بهذا الـ ID','danger');
});

document.querySelectorAll('.nav-btn').forEach(btn=>btn.addEventListener('click', ()=>{
  document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
  document.getElementById('view-'+btn.dataset.view).classList.remove('hidden');
}));

document.getElementById('addItem')?.addEventListener('click', ()=>{
  const items=document.getElementById('items');
  const idx=items.children.length+1;
  const div=document.createElement('div');
  div.innerHTML=`<input placeholder="اسم الصنف" class="item-name"> <input placeholder="الكمية" class="item-qty" inputmode="numeric"> <input placeholder="السعر" class="item-price" inputmode="numeric"> <button class="remove">حذف</button>`;
  items.appendChild(div);
  div.querySelector('.remove').addEventListener('click', ()=>div.remove());
});

document.getElementById('createInvoice')?.addEventListener('click', ()=>{
  const items=Array.from(document.querySelectorAll('#items > div'));
  let total=0; items.forEach(div=>{ const q=Number(div.querySelector('.item-qty').value)||0; const p=Number(div.querySelector('.item-price').value)||0; total+=q*p; });
  document.getElementById('totalVal').textContent = total.toFixed(2);
  notify('تم إنشاء الفاتورة محلياً – في النسخة النهائية سيتم حفظها في السيرفر','success');
});

if(!localStorage.getItem('demo_shortIds')){ const demo={'2001':'uid_demo_2001','2002':'uid_demo_2002'}; localStorage.setItem('demo_shortIds', JSON.stringify(demo)); }