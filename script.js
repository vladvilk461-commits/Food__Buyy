let products = [];
let cart = [];
async function loadProducts(){
  const res = await fetch('products.json');
  products = await res.json();
  renderCatalog();
}
function renderCatalog(){
  const wrap = document.getElementById('catalog');
  wrap.innerHTML = '';
  products.forEach(p=>{
    const card = document.createElement('div'); card.className='card';
    card.innerHTML = `<img src="${p.photo_url}" alt=""><div class="title">${p.title}</div><div class="price">${p.price_eur.toFixed(2)} €</div><div class="actions"><button class="btn" onclick="addToCart(${p.id})">Додати</button></div>`;
    wrap.appendChild(card);
  });
}
function addToCart(id){ const it = cart.find(x=>x.id===id); if(it) it.qty++; else cart.push({id:id,qty:1}); updateCartUI(); openCart(); }
function updateCartUI(){
  const count = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cart-count').innerText = count;
  let sum = 0;
  cart.forEach(ci=>{ const p = products.find(x=>x.id===ci.id); if(p) sum += p.price_eur * ci.qty; });
  document.getElementById('cart-sum').innerText = sum.toFixed(2) + ' €';
  const items = document.getElementById('cart-items'); items.innerHTML='';
  cart.forEach(ci=>{
    const p = products.find(x=>x.id===ci.id);
    const div = document.createElement('div'); div.className='cart-item';
    div.innerHTML = `<img src="${p.photo_url}"><div style="flex:1"><div>${p.title}</div><div style="color:#9aa0a6;font-size:13px">${p.price_eur.toFixed(2)} € × ${ci.qty}</div></div>`;
    items.appendChild(div);
  });
}
function openCart(){ document.getElementById('cart-sheet').setAttribute('aria-hidden','false'); }
function closeCart(){ document.getElementById('cart-sheet').setAttribute('aria-hidden','true'); }
document.getElementById('open-cart').addEventListener('click', openCart);
document.getElementById('close-cart').addEventListener('click', closeCart);
loadProducts();