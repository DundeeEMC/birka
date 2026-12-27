'use strict';

// Real catalog items curated directly from BiRKA SHOP (Ижевск) VK/Instagram screenshots
const PRODUCTS = [
  {
    id: 'dress-sequin-black',
    title: 'Платье вечернее с пайетками и сеткой',
    category: 'dresses',
    categoryLabel: 'Платья',
    price: 3200,
    badge: 'Хит',
    badgeType: 'red',
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 'В наличии · осталось 3 шт.',
    image: './assets/dress-black.jpg',
    description:
      'Облегающее чёрное мини-платье с деликатным сиянием и прозрачными кружевными рукавами. Идеально для новогодней ночи и корпоратива.'
  },
  {
    id: 'dress-red-puff',
    title: 'Платье красное мини с рукавами-фонариками',
    category: 'dresses',
    categoryLabel: 'Платья',
    price: 4000,
    badge: 'Новый год',
    badgeType: 'red',
    sizes: ['XS', 'S', 'M'],
    stock: 'В наличии · осталось 2 шт.',
    image: './assets/dress-red.jpg',
    description:
      'Выразительное алое платье приталенного кроя с объёмными рукавами. Эффектно смотрится с чёрными сапогами и минималистичными украшениями.'
  },
  {
    id: 'pajama-hearts',
    title: 'Пижама уютная «Сердечки» из хлопка',
    category: 'pajamas',
    categoryLabel: 'Пижамы',
    price: 2490,
    badge: 'Подарок',
    badgeType: 'light',
    sizes: ['S', 'M', 'L'],
    stock: 'В наличии · мягкий хлопок',
    image: './assets/pajamas.jpg',
    description:
      'Невероятно мягкий и приятный к телу комплект из рубашки и брюк с контрастным кантом. Прекрасная идея подарка на Новый год.'
  },
  {
    id: 'jeans-rhinestones',
    title: 'Джинсы прямые со стразами графит',
    category: 'new',
    categoryLabel: 'Новинки',
    price: 3890,
    badge: 'Новинка',
    badgeType: 'dark',
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 'В наличии · новое поступление',
    image: './assets/jeans-rhinestone.jpg',
    description:
      'Актуальные тёмно-графитовые джинсы прямого кроя с мелким мерцанием страз. Легко сочетаются с базовым топом или вечерней блузой.'
  },
  {
    id: 'blazer-brown',
    title: 'Жакет шоколадный приталенный с поясом',
    category: 'new',
    categoryLabel: 'Новинки',
    price: 4290,
    badge: 'Тренд',
    badgeType: 'dark',
    sizes: ['S', 'M', 'L'],
    stock: 'В наличии · осталось 2 шт.',
    image: './assets/blazer-brown.jpg',
    description:
      'Глубокий оттенок горького шоколада и акцентный пояс. Подходит для офиса, ужина и многослойных зимних образов.'
  },
  {
    id: 'tracksuit-red',
    title: 'Тёплый спортивный костюм с начёсом',
    category: 'new',
    categoryLabel: 'Новинки',
    price: 4490,
    badge: 'Тёплый',
    badgeType: 'red',
    sizes: ['S', 'M', 'L'],
    stock: 'В наличии · хит зимы',
    image: './assets/tracksuit-red.jpg',
    description:
      'Уютный красный комплект на флисе для прогулок и поездок. Свободная посадка, мягкие манжеты и плотная ткань, которая держит форму.'
  },
  {
    id: 'gift-box-care',
    title: 'Подарочный бьюти-набор в коробке',
    category: 'gifts',
    categoryLabel: 'Подарки',
    price: 650,
    badge: 'От 150 ₽',
    badgeType: 'light',
    sizes: ['One Size'],
    stock: 'В наличии · готово к выдаче',
    image: './assets/gift-set.jpg',
    description:
      'Праздничная подарочная упаковка с уходовой косметикой и аксессуарами. В шоуруме также есть мини-наборы от 150 ₽ и полотенца по 130 ₽.'
  },
  {
    id: 'dress-black-corset',
    title: 'Платье чёрное на пуговицах с поясом',
    category: 'dresses',
    categoryLabel: 'Платья',
    price: 4000,
    badge: 'В наличии',
    badgeType: 'dark',
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 'В наличии в шоуруме',
    image: './assets/dress-black.jpg',
    description:
      'Лаконичное чёрное платье с аккуратной посадкой по талии. Универсальная база, которую можно дополнить ремнём (700 ₽) и сумкой (2 100 ₽).'
  }
];

const STORAGE_KEY = 'birka_shop_cart_v1';

const state = {
  category: 'all',
  size: 'all',
  query: '',
  cart: loadCart(),
  activeProduct: null,
  activeSize: null,
  selectedCertAmount: 3000,
  lastOrderText: ''
};

// Helpers
const formatPrice = (num) => `${num.toLocaleString('ru-RU')} ₽`;

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota errors
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

// Live store status for Izhevsk (UTC+4)
function updateStoreStatus() {
  const dot = document.getElementById('storeStatusDot');
  const text = document.getElementById('storeStatusText');
  const now = new Date();
  const utcHours = now.getUTCHours();
  const izhevskHour = (utcHours + 4) % 24;
  const isOpen = izhevskHour >= 10 && izhevskHour < 20;

  dot.classList.toggle('is-closed', !isOpen);
  text.textContent = isOpen
    ? 'Открыто сейчас до 20:00 · Ижевск, ул. Коммунаров, 202'
    : 'Откроется в 10:00 · Заявки с сайта принимаем 24/7';
}

// Catalog rendering
function getFilteredProducts() {
  return PRODUCTS.filter((item) => {
    const matchCat = state.category === 'all' || item.category === state.category;
    const matchSize = state.size === 'all' || item.sizes.includes(state.size);
    const q = state.query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchCat && matchSize && matchQuery;
  });
}

function renderCatalog() {
  const grid = document.getElementById('productsGrid');
  const empty = document.getElementById('catalogEmpty');
  const items = getFilteredProducts();

  if (!items.length) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = items
    .map((p) => {
      const badgeClass =
        p.badgeType === 'red' ? 'badge badge--red' : p.badgeType === 'light' ? 'badge badge--light' : 'badge';
      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-card__media" data-open-product="${p.id}">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            <span class="${badgeClass}">${p.badge}</span>
          </div>
          <div class="product-card__body">
            <span class="product-card__cat">${p.categoryLabel}</span>
            <h3 class="product-card__title" data-open-product="${p.id}">${p.title}</h3>
            <div class="product-card__sizes">
              ${p.sizes.map((s) => `<span class="size-tag">${s}</span>`).join('')}
            </div>
            <div class="product-card__footer">
              <span class="product-card__price">${formatPrice(p.price)}</span>
              <button class="product-card__btn" type="button" data-quick-add="${p.id}">В корзину</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// Product quick-view modal
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.activeProduct = product;
  state.activeSize = product.sizes[0];

  const modal = document.getElementById('productModal');
  document.getElementById('modalImg').src = product.image;
  document.getElementById('modalImg').alt = product.title;

  const badge = document.getElementById('modalBadge');
  badge.textContent = product.badge;
  badge.className =
    product.badgeType === 'red' ? 'badge badge--red' : product.badgeType === 'light' ? 'badge badge--light' : 'badge';

  document.getElementById('modalCat').textContent = product.categoryLabel;
  document.getElementById('modalTitle').textContent = product.title;
  document.getElementById('modalPrice').textContent = formatPrice(product.price);
  document.getElementById('modalDesc').textContent = product.description;
  document.getElementById('modalStock').textContent = `● ${product.stock}`;

  const pills = document.getElementById('modalSizePills');
  pills.innerHTML = product.sizes
    .map(
      (s, i) =>
        `<button type="button" class="size-pill${i === 0 ? ' is-active' : ''}" data-pick-size="${s}">${s}</button>`
    )
    .join('');

  modal.showModal();
}

// Cart operations
function addToCart(product, size) {
  const key = `${product.id}__${size}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      title: product.title,
      price: product.price,
      size,
      image: product.image,
      qty: 1
    });
  }
  saveCart();
  updateCartUI();
  showToast(`Добавлено: ${product.title} (${size})`);
}

function updateQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSum = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const badge = document.getElementById('cartCount');
  badge.textContent = totalCount;
  badge.hidden = totalCount === 0;

  const list = document.getElementById('cartItems');
  const empty = document.getElementById('cartEmpty');
  const form = document.getElementById('checkoutForm');
  const success = document.getElementById('orderSuccess');
  const subtitle = document.getElementById('drawerSubtitle');

  if (!success.hidden) return;

  if (!state.cart.length) {
    list.innerHTML = '';
    empty.hidden = false;
    form.hidden = true;
    subtitle.textContent = 'Добавьте вещи, чтобы забронировать или заказать доставку';
    return;
  }

  empty.hidden = true;
  form.hidden = false;
  subtitle.textContent = `В корзине ${totalCount} шт. на сумму ${formatPrice(totalSum)}`;
  document.getElementById('cartTotal').textContent = formatPrice(totalSum);

  list.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" />
        <div>
          <p class="cart-item__title">${item.title}</p>
          <span class="cart-item__meta">Размер: ${item.size}</span>
          <div class="cart-item__qty">
            <button type="button" class="qty-btn" data-qty-minus="${item.key}" aria-label="Уменьшить">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-plus="${item.key}" aria-label="Увеличить">+</button>
          </div>
        </div>
        <div class="cart-item__right">
          <span class="cart-item__price">${formatPrice(item.price * item.qty)}</span>
          <button type="button" class="cart-item__remove" data-remove="${item.key}">Удалить</button>
        </div>
      </div>
    `
    )
    .join('');
}

function openCart() {
  document.getElementById('cartBackdrop').hidden = false;
  document.getElementById('cartDrawer').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartBackdrop').hidden = true;
  document.getElementById('cartDrawer').hidden = true;
  document.body.style.overflow = '';
}

function setCategory(cat) {
  state.category = cat;
  document.querySelectorAll('[data-cat]').forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderCatalog();
}

// Event Wiring
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  updateStoreStatus();
  renderCatalog();
  updateCartUI();

  // Mobile menu
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  burgerBtn.addEventListener('click', () => {
    const open = mobileMenu.hidden;
    mobileMenu.hidden = !open;
    burgerBtn.setAttribute('aria-expanded', String(open));
  });
  mobileMenu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      mobileMenu.hidden = true;
      burgerBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Category chips
  document.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.cat));
  });

  // Highlight quick category cards
  document.querySelectorAll('[data-quick-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategory(btn.dataset.quickCat);
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Size & search filters
  document.getElementById('sizeFilter').addEventListener('change', (e) => {
    state.size = e.target.value;
    renderCatalog();
  });
  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderCatalog();
  });
  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.category = 'all';
    state.size = 'all';
    state.query = '';
    document.getElementById('sizeFilter').value = 'all';
    document.getElementById('searchInput').value = '';
    setCategory('all');
  });

  // Catalog clicks (quick view / quick add)
  document.getElementById('productsGrid').addEventListener('click', (e) => {
    const quickAdd = e.target.closest('[data-quick-add]');
    if (quickAdd) {
      const product = PRODUCTS.find((p) => p.id === quickAdd.dataset.quickAdd);
      if (product) addToCart(product, product.sizes[0]);
      return;
    }
    const openProd = e.target.closest('[data-open-product]');
    if (openProd) {
      openProductModal(openProd.dataset.openProduct);
    }
  });

  // Modal controls
  const modal = document.getElementById('productModal');
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('[data-close-modal]')) {
      modal.close();
      return;
    }
    const sizePill = e.target.closest('[data-pick-size]');
    if (sizePill) {
      state.activeSize = sizePill.dataset.pickSize;
      modal.querySelectorAll('.size-pill').forEach((el) => {
        el.classList.toggle('is-active', el === sizePill);
      });
    }
  });
  document.getElementById('modalAddBtn').addEventListener('click', () => {
    if (state.activeProduct) {
      addToCart(state.activeProduct, state.activeSize || state.activeProduct.sizes[0]);
      modal.close();
    }
  });

  // Gift certificate selector
  const addCertBtn = document.getElementById('addCertBtn');
  document.getElementById('denomGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-amount]');
    if (!btn) return;
    state.selectedCertAmount = Number(btn.dataset.amount);
    document.querySelectorAll('.denom-btn').forEach((el) => el.classList.toggle('is-active', el === btn));
    addCertBtn.textContent = `Добавить сертификат за ${formatPrice(state.selectedCertAmount)}`;
  });
  addCertBtn.addEventListener('click', () => {
    addToCart(
      {
        id: `cert-${state.selectedCertAmount}`,
        title: `Подарочный сертификат BiRKA SHOP`,
        price: state.selectedCertAmount,
        image: './assets/gift-set.jpg'
      },
      formatPrice(state.selectedCertAmount)
    );
    openCart();
  });

  // Cart drawer controls
  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  document.getElementById('cartBackdrop').addEventListener('click', closeCart);
  document.getElementById('cartGoCatalogBtn').addEventListener('click', () => {
    closeCart();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('cartItems').addEventListener('click', (e) => {
    const minus = e.target.closest('[data-qty-minus]');
    if (minus) return updateQty(minus.dataset.qtyMinus, -1);
    const plus = e.target.closest('[data-qty-plus]');
    if (plus) return updateQty(plus.dataset.qtyPlus, 1);
    const remove = e.target.closest('[data-remove]');
    if (remove) return removeFromCart(remove.dataset.remove);
  });

  // Checkout submit
  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const contact = String(data.get('contact') || '').trim();
    const delivery = String(data.get('delivery') || '');
    const channel = String(data.get('channel') || 'Telegram');
    const comment = String(data.get('comment') || '').trim();

    if (!name || !contact) {
      showToast('Укажите имя и телефон или @telegram');
      return;
    }

    const orderNum = `BRK-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const lines = state.cart.map((i) => `• ${i.title} (${i.size}) × ${i.qty} = ${formatPrice(i.price * i.qty)}`);
    const summary = [
      `Заявка ${orderNum} — BiRKA SHOP`,
      `Имя: ${name}`,
      `Контакт: ${contact} (${channel})`,
      `Получение: ${delivery}`,
      '',
      ...lines,
      `Итого: ${formatPrice(total)}`,
      comment ? `Комментарий: ${comment}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    state.lastOrderText = summary;
    document.getElementById('orderNumber').textContent = orderNum;
    document.getElementById('orderPreview').textContent = summary;

    // Clear cart & show confirmation
    state.cart = [];
    saveCart();
    document.getElementById('cartCount').hidden = true;
    document.getElementById('cartItems').innerHTML = '';
    form.hidden = true;
    document.getElementById('cartEmpty').hidden = true;
    document.getElementById('orderSuccess').hidden = false;
    document.getElementById('drawerSubtitle').textContent = 'Заявка успешно оформлена';
  });

  document.getElementById('copyOrderBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(state.lastOrderText);
      showToast('Текст заявки скопирован!');
    } catch {
      showToast('Скопируйте текст из окна выше');
    }
  });

  document.getElementById('newOrderBtn').addEventListener('click', () => {
    document.getElementById('orderSuccess').hidden = true;
    closeCart();
    updateCartUI();
  });

  // Stylist / fitting request form
  document.getElementById('stylistForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const contact = String(data.get('contact') || '').trim();
    const note = document.getElementById('stylistFormNote');

    if (!name || !contact) {
      showToast('Пожалуйста, укажите имя и контакт для связи');
      return;
    }

    const reqNum = `FIT-${Math.floor(100 + Math.random() * 900)}`;
    note.textContent = `✓ Заявка ${reqNum} принята! ${name}, свяжемся с вами через ${data.get('channel')} (${contact}) в течение 15 минут.`;
    note.classList.add('is-success');
    showToast(`Заявка ${reqNum} отправлена!`);
    form.reset();
  });
});
