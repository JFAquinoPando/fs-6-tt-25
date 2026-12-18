const API_URL = 'https://fakestoreapi.com/products';
const CART_STORAGE_KEY = 'guayaki-cart';
const THEME_STORAGE_KEY = 'guayaki-theme';
const USD_TO_PYG = 7500;

const $ = (selector) => document.querySelector(selector);

let cart = loadCart();

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function formatGs(amount) {
  return `Gs. ${new Intl.NumberFormat('es-PY').format(Math.round(amount))}`;
}

function isDarkMode() {
  return document.documentElement.classList.contains('dark');
}

function getSwalTheme() {
  return isDarkMode()
    ? { background: '#0f172a', color: '#f1f5f9', confirmButtonColor: '#10b981' }
    : { background: '#ffffff', color: '#0f172a', confirmButtonColor: '#059669' };
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/* ---------------- Theme Toggle ---------------- */
const themeToggleBtn = $('#theme-toggle');
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains('dark');
    root.classList.toggle('dark', nextIsDark);
    localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? 'dark' : 'light');
  });
}

/* ---------------- Cart Drawer ---------------- */
const cartDrawer = $('#cart-drawer');
const cartBackdrop = $('#cart-backdrop');
const openCartBtn = $('#open-cart-btn');
const closeCartBtn = $('#close-cart-btn');
const cartItemsContainer = $('#cart-items');
const cartCountBadge = $('#cart-count');
const cartTotalEl = $('#cart-total');
const clearCartBtn = $('#clear-cart-btn');
const checkoutBtn = $('#checkout-btn');

function openCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartBackdrop.classList.remove('hidden');
  requestAnimationFrame(() => {
    cartBackdrop.classList.remove('opacity-0');
    cartDrawer.classList.remove('translate-x-full');
  });
}

function closeCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartBackdrop.classList.add('opacity-0');
  cartDrawer.classList.add('translate-x-full');
  setTimeout(() => {
    cartBackdrop.classList.add('hidden');
  }, 250);
}

openCartBtn?.addEventListener('click', openCart);
closeCartBtn?.addEventListener('click', closeCart);
cartBackdrop?.addEventListener('click', closeCart);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeCart();
});

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartCountBadge) cartCountBadge.textContent = String(totalItems);
  if (cartTotalEl) cartTotalEl.textContent = formatGs(totalPrice);

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-12 text-slate-500 dark:text-slate-400">
        <svg class="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <p class="font-medium">Tu carrito está vacío</p>
        <p class="text-xs mt-1">Agregá productos desde el catálogo para empezar.</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="flex gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
        <div class="w-16 h-16 shrink-0 rounded-lg bg-white p-1.5 flex items-center justify-center">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="max-w-full max-h-full object-contain">
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="text-sm font-semibold line-clamp-1">${escapeHtml(item.title)}</h4>
          <p class="text-xs font-bold text-brand-600 dark:text-brand-500 mt-0.5">${formatGs(item.price)}</p>
          <div class="flex items-center gap-2 mt-2">
            <button type="button" data-cart-action="dec" data-id="${item.id}" class="w-6 h-6 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700">-</button>
            <span class="text-xs font-semibold w-5 text-center">${item.quantity}</span>
            <button type="button" data-cart-action="inc" data-id="${item.id}" class="w-6 h-6 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700">+</button>
            <button type="button" data-cart-action="remove" data-id="${item.id}" class="ml-auto text-xs text-rose-600 dark:text-rose-400 hover:underline">Eliminar</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

cartItemsContainer?.addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-cart-action]');
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.cartAction;
  const itemIndex = cart.findIndex((entry) => entry.id === id);
  if (itemIndex === -1) return;

  if (action === 'inc') {
    cart[itemIndex].quantity += 1;
  } else if (action === 'dec') {
    cart[itemIndex].quantity -= 1;
    if (cart[itemIndex].quantity <= 0) cart.splice(itemIndex, 1);
  } else if (action === 'remove') {
    cart.splice(itemIndex, 1);
  }

  saveCart();
  renderCart();
});

clearCartBtn?.addEventListener('click', () => {
  if (cart.length === 0) return;
  cart = [];
  saveCart();
  renderCart();
});

checkoutBtn?.addEventListener('click', () => {
  if (cart.length === 0) {
    Swal.fire({
      ...getSwalTheme(),
      icon: 'info',
      title: 'Carrito vacío',
      text: 'Agregá al menos un producto antes de finalizar la compra.',
    });
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cart = [];
  saveCart();
  renderCart();
  closeCart();

  Swal.fire({
    ...getSwalTheme(),
    icon: 'success',
    title: '¡Compra confirmada!',
    text: `Procesamos tu pedido por ${formatGs(total)}. Gracias por elegir Guayakí.`,
  });
});

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  renderCart();
}

/* ---------------- Products Rendering ---------------- */
function createProductCard(item) {
  const priceGs = Math.round(item.price * USD_TO_PYG);
  return `
    <article
      class="producto group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
      data-id="${item.id}"
      data-producto="${escapeHtml(item.title)}"
      data-precio="${priceGs}"
      data-imagen="${escapeHtml(item.image)}"
    >
      <div>
        <div class="h-48 w-full rounded-xl bg-white p-4 flex items-center justify-center overflow-hidden mb-4 border border-slate-100 dark:border-slate-800">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.title)}"
            loading="lazy"
            class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          >
        </div>
        <span class="inline-block text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-500 mb-1">
          ${escapeHtml(item.category)}
        </span>
        <h3 class="text-sm font-bold leading-snug line-clamp-2 min-h-[2.5rem]">${escapeHtml(item.title)}</h3>
      </div>

      <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
        <strong class="text-base font-extrabold text-slate-900 dark:text-white">${formatGs(priceGs)}</strong>
        <button
          type="button"
          data-action="add-to-cart"
          class="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          Comprar
        </button>
      </div>
    </article>
  `;
}

function renderSectionProducts(selector, items) {
  const container = $(selector);
  if (!container) return;
  container.innerHTML = items.map(createProductCard).join('');
}

async function loadProducts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const productos = await response.json();

    renderSectionProducts('.productos', productos);
    renderSectionProducts(
      '.productos-electronica',
      productos.filter((item) => item.category === 'electronics')
    );
    renderSectionProducts(
      '.productos-vestimenta',
      productos.filter((item) => item.category === "men's clothing" || item.category === "women's clothing")
    );
  } catch (error) {
    console.error('Error cargando productos:', error);
    const mainContainer = $('.productos');
    if (mainContainer) {
      mainContainer.innerHTML = `
        <p class="col-span-full text-center text-sm text-rose-600 dark:text-rose-400 py-8">
          No se pudieron cargar los productos en este momento. Intentá recargar la página.
        </p>
      `;
    }
  }
}

/* ---------------- Delegated Buy Click ---------------- */
const mainEl = $('main');
mainEl?.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button[data-action="add-to-cart"]');
  if (!boton) return;

  const card = boton.closest('.producto');
  if (!card) return;

  const product = {
    id: Number(card.dataset.id),
    title: card.dataset.producto,
    price: Number(card.dataset.precio),
    image: card.dataset.imagen,
  };

  addToCart(product);

  Swal.fire({
    ...getSwalTheme(),
    title: '¡Producto al carrito!',
    text: `Agregaste "${product.title}" a tu carrito.`,
    icon: 'success',
    showCancelButton: true,
    confirmButtonText: 'Ir al carrito',
    cancelButtonText: 'Seguir comprando',
  }).then((result) => {
    if (result.isConfirmed) {
      openCart();
    }
  });
});

/* ---------------- Blog Load More ---------------- */
const extraBlogPosts = [
  {
    img: './assets/banner-4.webp',
    date: '2027-03-07',
    label: '07 MARZO 2027',
    title: 'Cómo cuidar tus dispositivos electrónicos en verano',
    summary: 'Consejos prácticos de ventilación, respaldo en la nube y protección eléctrica para alargar la vida útil de tus equipos.',
  },
  {
    img: './assets/banner-1.webp',
    date: '2027-03-01',
    label: '01 MARZO 2027',
    title: 'Lista de bodas inteligente: qué elegir primero',
    summary: 'Organizá tu lista con electrodomésticos esenciales, tecnología para el hogar y seguimiento en tiempo real.',
  },
  {
    img: './assets/banner-2.webp',
    date: '2027-02-22',
    label: '22 FEBRERO 2027',
    title: 'Guía rápida para elegir tu próximo SSD',
    summary: 'Comparamos velocidades SATA vs NVMe y capacidades recomendadas para estudio, oficina y gaming.',
  },
];

const loadMoreBtn = $('#load-more-blog');
const blogGrid = $('#blog-grid');

loadMoreBtn?.addEventListener('click', () => {
  if (!blogGrid) return;
  const html = extraBlogPosts
    .map(
      (post) => `
      <article class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow flex flex-col">
        <img src="${post.img}" alt="${escapeHtml(post.title)}" class="w-full h-48 object-cover">
        <div class="p-5 flex-1 flex flex-col gap-2">
          <time datetime="${post.date}" class="text-xs font-semibold text-brand-600 dark:text-brand-500">${post.label}</time>
          <h3 class="text-lg font-bold leading-snug">${escapeHtml(post.title)}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(post.summary)}</p>
        </div>
      </article>
    `
    )
    .join('');

  blogGrid.insertAdjacentHTML('beforeend', html);
  loadMoreBtn.disabled = true;
  loadMoreBtn.textContent = 'No hay más publicaciones';
  loadMoreBtn.classList.add('opacity-50', 'cursor-not-allowed');
});

/* ---------------- Init ---------------- */
renderCart();
loadProducts();
