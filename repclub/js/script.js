/* =========================================================
   REPCLUB — script principal
   - Renderiza tabs, marcas, modelos y variantes desde data.js
   - Maneja selección de talla
   - Maneja carrito (guardado en localStorage) y checkout por WhatsApp
   ========================================================= */

const money = (n) => '₡' + n.toLocaleString('es-CR');

/* ---------------------------------------------------------
   1. RENDER DEL CATÁLOGO
--------------------------------------------------------- */
const categoryKeys = Object.keys(CATALOG);
const tabsContainer = document.getElementById('tabsContainer');
const categoriesContainer = document.getElementById('categoriesContainer');

function renderTabs() {
  tabsContainer.innerHTML = categoryKeys.map((key, i) => `
    <button class="tab ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-category="${key}">
      ${capitalize(key)}
    </button>
  `).join('');
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function renderCategories() {
  categoriesContainer.innerHTML = categoryKeys.map((key, i) => {
    const cat = CATALOG[key];
    return `
      <section class="category ${i === 0 ? 'is-active' : ''}" data-category-panel="${key}">
        <p class="kicker">${cat.kicker}</p>
        <h3 class="category-title">${cat.title}</h3>
        <div class="accordion">
          ${cat.brands.map((brand, bi) => renderBrand(brand, key, bi)).join('')}
        </div>
      </section>
    `;
  }).join('');
}

function renderBrand(brand, catKey, bi) {
  const brandId = `${catKey}-b${bi}`;
  return `
    <article class="brand" data-brand-id="${brandId}">
      <button class="brand__head">
        <img class="brand__thumb" src="${brand.thumb}" alt="${brand.name}">
        <div class="brand__info">
          <span class="badge">Marca / ${brand.name}</span>
          <p class="brand__desc">${brand.desc}</p>
        </div>
        <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="brand__panel">
        <div class="brand__panel-inner">
          ${brand.models.map((model, mi) => renderModel(model, brand.name, `${brandId}-m${mi}`)).join('')}
        </div>
      </div>
    </article>
  `;
}

function renderModel(model, brandName, modelId) {
  return `
    <div class="model-block" data-model-id="${modelId}">
      <button class="model-block__head">
        <img class="model-block__thumb" src="${model.thumb}" alt="${model.name}">
        <div class="model-block__info">
          <p class="model-block__brand">${brandName}</p>
          <p class="model-block__name">${model.name}</p>
        </div>
        <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="model-block__body">
        <div class="model-block__body-inner">
          ${model.variants.map((v, vi) => renderVariant(v, brandName, model.name, `${modelId}-v${vi}`)).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderVariant(variant, brandName, modelName, variantId) {
  return `
    <div class="variant-card"
         data-variant-id="${variantId}"
         data-brand="${brandName}"
         data-model="${modelName}"
         data-color="${variant.color}"
         data-price="${variant.price}"
         data-img="${variant.img}">
      <img class="variant-card__img" src="${variant.img}" alt="${brandName} ${modelName} - ${variant.color}">
      <div class="variant-card__body">
        <div class="variant-card__row">
          <p class="variant-card__color">Color ${variant.color}</p>
          <p class="variant-card__price">${money(variant.price)}</p>
        </div>
        <p class="variant-card__stock">Variante disponible</p>
        <p class="size-label">Seleccionar talla</p>
        <div class="size-options">
          ${variant.sizes.map(s => `<button class="size-btn" data-size="${s}">${s}</button>`).join('')}
        </div>
        <button class="add-cart-btn">Agregar al carrito</button>
      </div>
    </div>
  `;
}

renderTabs();
renderCategories();

/* ---------------------------------------------------------
   2. TABS DE CATEGORÍA
--------------------------------------------------------- */
function bindTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      document.querySelectorAll('.category').forEach(panel => {
        panel.classList.toggle('is-active', panel.dataset.categoryPanel === category);
      });
    });
  });
}

/* ---------------------------------------------------------
   3. ACORDEONES (marca y modelo)
--------------------------------------------------------- */
function bindAccordions() {
  document.querySelectorAll('.brand__head').forEach(head => {
    head.addEventListener('click', () => toggleAccordion(head.closest('.brand'), head, '.brand__panel'));
  });
  document.querySelectorAll('.model-block__head').forEach(head => {
    head.addEventListener('click', () => toggleAccordion(head.closest('.model-block'), head, '.model-block__body'));
  });
}

function toggleAccordion(item, head, panelSelector) {
  const panel = item.querySelector(panelSelector);
  const isOpen = item.classList.contains('is-open');
  if (isOpen) {
    panel.style.maxHeight = 0;
    item.classList.remove('is-open');
  } else {
    panel.style.maxHeight = panel.scrollHeight + 'px';
    item.classList.add('is-open');
    // recalcular el alto del panel padre (marca) si el modelo está anidado dentro
    let parentPanel = item.closest('.brand__panel');
    if (parentPanel) {
      setTimeout(() => { parentPanel.style.maxHeight = parentPanel.scrollHeight + 'px'; }, 310);
    }
  }
}

/* ---------------------------------------------------------
   4. SELECCIÓN DE TALLA
--------------------------------------------------------- */
function bindSizeButtons() {
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.size-options');
      group.querySelectorAll('.size-btn').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    });
  });
}

/* ---------------------------------------------------------
   5. CARRITO
--------------------------------------------------------- */
let cart = JSON.parse(localStorage.getItem('repclub_cart') || '[]');

function saveCart() {
  localStorage.setItem('repclub_cart', JSON.stringify(cart));
  renderCartBadge();
  renderCartDrawer();
}

function addToCart(item) {
  const existing = cart.find(c => c.brand === item.brand && c.model === item.model && c.color === item.color && c.size === item.size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
}

function cartCount() {
  return cart.reduce((sum, c) => sum + c.qty, 0);
}

function cartTotal() {
  return cart.reduce((sum, c) => sum + c.qty * c.price, 0);
}

function renderCartBadge() {
  const count = cartCount();
  document.getElementById('cartCountHeader').textContent = count;
  document.getElementById('cartCountFab').textContent = count;
  document.querySelectorAll('.cart-count').forEach(el => el.classList.toggle('is-hidden', count === 0));
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsContainer');
  const totalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('cartCheckoutBtn');

  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Tu carrito está vacío.</p>';
    checkoutBtn.disabled = true;
  } else {
    container.innerHTML = cart.map((item, i) => `
      <div class="cart-item">
        <img class="cart-item__img" src="${item.img}" alt="${item.brand} ${item.model}">
        <div class="cart-item__info">
          <p class="cart-item__name">${item.brand} — ${item.model}</p>
          <p class="cart-item__meta">Color ${item.color} · Talla ${item.size}</p>
          <div class="cart-item__row">
            <div class="cart-item__qty">
              <button class="qty-btn" data-action="dec" data-index="${i}">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-action="inc" data-index="${i}">+</button>
            </div>
            <span class="cart-item__price">${money(item.price * item.qty)}</span>
          </div>
          <button class="cart-item__remove" data-action="remove" data-index="${i}">Quitar</button>
        </div>
      </div>
    `).join('');
    checkoutBtn.disabled = false;
  }
  totalEl.textContent = money(cartTotal());

  container.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index, 10);
      const action = btn.dataset.action;
      if (action === 'inc') changeQty(index, 1);
      if (action === 'dec') changeQty(index, -1);
      if (action === 'remove') removeFromCart(index);
    });
  });
}

function bindAddToCartButtons() {
  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.variant-card');
      const sizeBtn = card.querySelector('.size-btn.is-selected');

      if (!sizeBtn) {
        alert('Por favor seleccioná una talla antes de agregar al carrito.');
        return;
      }

      addToCart({
        brand: card.dataset.brand,
        model: card.dataset.model,
        color: card.dataset.color,
        price: parseInt(card.dataset.price, 10),
        img: card.dataset.img,
        size: sizeBtn.dataset.size
      });

      const originalText = btn.textContent;
      btn.textContent = 'Agregado ✓';
      btn.classList.add('is-added');
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('is-added');
      }, 1200);
    });
  });
}

/* ---------------------------------------------------------
   6. DRAWER DEL CARRITO — abrir / cerrar
--------------------------------------------------------- */
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');

function openCart() {
  cartDrawer.classList.add('is-open');
  cartOverlay.classList.add('is-open');
  cartDrawer.setAttribute('aria-hidden', 'false');
}
function closeCart() {
  cartDrawer.classList.remove('is-open');
  cartOverlay.classList.remove('is-open');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

document.getElementById('cartOpenBtnHeader').addEventListener('click', openCart);
document.getElementById('cartOpenBtnFab').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* ---------------------------------------------------------
   7. CHECKOUT POR WHATSAPP
--------------------------------------------------------- */
document.getElementById('cartCheckoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return;

  let message = 'Hola RepClub, quiero hacer este pedido:\n\n';
  cart.forEach(item => {
    message += `• ${item.brand} ${item.model} — Color: ${item.color} — Talla: ${item.size} — Cant: ${item.qty} — ${money(item.price * item.qty)}\n`;
  });
  message += `\nTotal: ${money(cartTotal())}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
});

/* ---------------------------------------------------------
   INIT
--------------------------------------------------------- */
bindTabs();
bindAccordions();
bindSizeButtons();
bindAddToCartButtons();
renderCartBadge();
renderCartDrawer();
