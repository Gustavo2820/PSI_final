// Verde+ — minimal frontend interactivity (no backend)
document.addEventListener('DOMContentLoaded', () => {
  // Toast helper
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast align-items-center text-white bg-success border-0';
    toast.setAttribute('role','alert');
    toast.setAttribute('aria-live','assertive');
    toast.setAttribute('aria-atomic','true');
    toast.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    document.body.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast, { delay: 2500 });
    bsToast.show();
    toast.addEventListener('hidden.bs.toast', () => toast.remove());
  }

  // Cart utilities
  function getCart(){
    try{ return JSON.parse(localStorage.getItem('verde_cart')||'[]'); }catch(e){return []}
  }
  function saveCart(cart){ localStorage.setItem('verde_cart', JSON.stringify(cart)); }

  // add-to-cart handlers
  document.querySelectorAll('.add-to-cart').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
  const id = btn.dataset.productId || ('p_'+Math.random().toString(36).slice(2,8));
  const name = btn.dataset.productName || (btn.closest('.card')?.querySelector('.card-title')?.textContent || 'Produto');
  const price = parseFloat(btn.dataset.productPrice || btn.dataset.price || '0') || 0;
  const image = btn.dataset.productImage || btn.closest('.card')?.querySelector('img')?.src || '';
      const cart = getCart();
  const existing = cart.find(i=>i.id===id);
  if(existing) existing.qty += 1; else cart.push({id,name,price,image,qty:1});
      saveCart(cart);
      showToast(`${name} adicionado ao carrinho`);
      // update cart count badge (if exists)
      const cnt = cart.reduce((s,i)=>s+i.qty,0);
      document.querySelectorAll('.cart-count').forEach(el => el.textContent = cnt);
    })
  });

  // Render cart page
  const cartContainer = document.getElementById('cart-items');
  if(cartContainer){
    function renderCart(){
      const cart = getCart();
      cartContainer.innerHTML = '';
      if(cart.length===0){ cartContainer.innerHTML = '<div class="alert alert-info">Seu carrinho está vazio.</div>'; return }
      let subtotal = 0;
      cart.forEach(item=>{
        subtotal += item.price * item.qty;
        const imgSrc = item.image || 'https://images.unsplash.com/photo-1526178614818-5bf2d6b0f7f8?q=80&w=120&auto=format&fit=crop&ixlib=rb-4.0.3&s=3f4e6a1b2c3d4e5f6a7b';
        const row = document.createElement('div');
        row.className = 'd-flex align-items-center mb-3 justify-content-between';
        row.innerHTML = `<div class="d-flex"><img src="${imgSrc}" width="80" class="rounded me-3" loading="lazy"><div><h6 class="mb-0">${item.name}</h6><small class="text-muted">Quantidade: <span class="item-qty">${item.qty}</span></small></div></div><div class="text-end"><div class="mb-2">R$ ${ (item.price*item.qty).toFixed(2) }</div><div><button class="btn btn-sm btn-outline-danger btn-remove" data-id="${item.id}">Remover</button></div></div>`;
        cartContainer.appendChild(row);
      });
      document.getElementById('cart-subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
      const total = subtotal + (parseFloat(document.getElementById('cart-frete')?.dataset.frete||'0'));
      document.getElementById('cart-total').textContent = `R$ ${total.toFixed(2)}`;
      // attach remove handlers
      document.querySelectorAll('.btn-remove').forEach(b=>b.addEventListener('click', ()=>{
        const id = b.dataset.id; const c = getCart().filter(i=>i.id!==id); saveCart(c); renderCart();
        showToast('Item removido');
      }));
    }
    renderCart();
    // frete change
    document.querySelectorAll('input[name="frete"]').forEach(r=>r.addEventListener('change', ()=>{
      const frete = document.querySelector('input[name="frete"]:checked')?.value || 'eco';
      const val = frete==='eco'?5:12;
      document.getElementById('cart-frete').dataset.frete = val;
      renderCart();
    }));
  }

  // (cart-count updated later once) 

  // Simple calculator logic
  const calcBtn = document.querySelector('.calc-run');
  if(calcBtn){
    calcBtn.addEventListener('click', ()=>{
      const itemsInput = document.querySelector('input[placeholder="produtoA:1, produtoB:2"]')?.value || '';
      const distance = parseFloat(document.querySelector('input[value="12"]')?.value || '0');
      const eco = document.querySelector('.card select')?.value === 'Sim';
      // naive parsing
      const matches = itemsInput.match(/:\s*?(\d+)/g) || [];
      let qty = 0; for(const m of matches) qty += parseInt(m.replace(':',''))||0; if(qty===0) qty = (itemsInput?1:0);
      let co2 = qty * 0.8 + distance*0.02;
      if(eco) co2 *= 0.85;
      document.querySelector('.card p strong') && (document.querySelector('.card p strong').textContent = 'CO2 estimado:');
      const resCard = document.querySelector('.card p') || document.createElement('p');
      resCard.innerHTML = `<strong>CO2 estimado:</strong> ${co2.toFixed(2)} kg<br><strong>Água estimada:</strong> ${(qty*3).toFixed(0)} L`;
      document.querySelector('.card p')?.replaceWith(resCard);
    })
  }

  // supplier form validation
  const supplierForm = document.querySelector('form[action="#"]') || document.querySelector('form');
  if(supplierForm && supplierForm.querySelector('textarea') && supplierForm.querySelector('input')){
    supplierForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = supplierForm.querySelector('input')?.value || '';
      if(!name.trim()){ alert('Preencha o nome da empresa'); return }
      showToast('Solicitação enviada — aguarde validação');
    })
  }

  // Update cart count on pages
  const cartCountEls = document.querySelectorAll('.cart-count');
  if(cartCountEls.length){
    const cnt = getCart().reduce((s,i)=>s+i.qty,0);
    cartCountEls.forEach(el=>el.textContent = cnt);
  }
});
