/* =========================================================
   BangIz Premium E-Commerce (Pure JS)
   Features:
   - Render products from array
   - Skeleton loading
   - Live search
   - Filter + sort
   - Quick view modal + qty selector
   - Cart drawer + localStorage persist
   - WhatsApp checkout modal + message generator
   - Toast notifications
   - Dark/Light toggle with localStorage
   - Typing effect
   - Scroll reveal (IntersectionObserver)
   - Active navbar link highlight
   - Back-to-top
   - Reviews carousel auto slide
   - FAQ accordion
   - Countdown promo timer
   ========================================================= */

const whatsappNumber = "6287882252002"; // <-- CHANGE THIS TO YOUR REAL NUMBER

// Admin fee (optional)
const ADMIN_FEE = 2000;

// DOM Helpers
const $ = (q) => document.querySelector(q);
const $$ = (q) => document.querySelectorAll(q);

// Elements
const yearEl = $("#year");
const themeToggle = $("#themeToggle");

const searchInput = $("#searchInput");
const clearSearch = $("#clearSearch");

const productsGrid = $("#productsGrid");
const skeletonGrid = $("#skeletonGrid");

const filterBtns = $$(".filter-btn");
const sortSelect = $("#sortSelect");
const loadMoreBtn = $("#loadMoreBtn");

const cartBtn = $("#cartBtn");
const cartCount = $("#cartCount");
const cartDrawer = $("#cartDrawer");
const closeCart = $("#closeCart");
const cartItemsEl = $("#cartItems");
const cartItemsCount = $("#cartItemsCount");
const subtotalText = $("#subtotalText");
const adminFeeText = $("#adminFeeText");
const totalText = $("#totalText");
const checkoutBtn = $("#checkoutBtn");

const overlay = $("#overlay");
const hamburger = $("#hamburger");
const mobileMenu = $("#mobileMenu");

const heroOrderWA = $("#heroOrderWA");
const promoOrderWA = $("#promoOrderWA");
const mobileOrderWA = $("#mobileOrderWA");

const backToTop = $("#backToTop");

const toastContainer = $("#toastContainer");

// Product Modal
const productModal = $("#productModal");
const closeProductModal = $("#closeProductModal");
const modalImg = $("#modalImg");
const modalCategory = $("#modalCategory");
const modalTag = $("#modalTag");
const modalName = $("#modalName");
const modalDesc = $("#modalDesc");
const modalStars = $("#modalStars");
const modalRatingText = $("#modalRatingText");
const modalPrice = $("#modalPrice");
const modalFeatures = $("#modalFeatures");
const qtyMinus = $("#qtyMinus");
const qtyPlus = $("#qtyPlus");
const qtyValue = $("#qtyValue");
const modalAddToCart = $("#modalAddToCart");
const modalBuyNow = $("#modalBuyNow");

// Checkout Modal
const checkoutModal = $("#checkoutModal");
const closeCheckoutModal = $("#closeCheckoutModal");
const checkoutForm = $("#checkoutForm");
const coName = $("#coName");
const coAddress = $("#coAddress");
const coNote = $("#coNote");
const coPayment = $("#coPayment");


// Reviews
const reviewsTrack = $("#reviewsTrack");
const prevReview = $("#prevReview");
const nextReview = $("#nextReview");

// Countdown
const countdownEl = $("#countdown");

// State
let currentFilter = "All";
let currentSearch = "";
let currentSort = "default";
let visibleCount = 6; // "Load More" effect (even though 7 products)
let activeModalProduct = null;
let modalQty = 1;

const LS_KEYS = {
  theme: "bangiz_theme",
  cart: "bangiz_cart"
};

// Products (Exactly 7 FOOD products - NO drinks)
const products = [
  {
    id: "p1",
    name: "Ayam Geprek Bang Iz",
    desc: "Ayam crispy + sambal pedas khas BangIz, bikin nagih.",
    price: 10000,
    rating: 4.9,
    category: "Pedas",
    category: "Favorit",
    tag: "Best Seller",
    image:
      "assets/products/chicken.png",
    features: [
      "Ayam crispy renyah",
      "Sambal uleg fresh",
      "Bisa request level pedas",
      "Cocok buat makan siang"
    ]
  },
  {
    id: "p2",
    name: "Mie Jebew Bang Iz",
    desc: "Mie enak pedas.",
    price: 12000,
    rating: 4.7,
    category:"Pedas",
    tag: "Hot Deal",
    image:
      "assets/products/gacoan.png",
    features: [
      "Bumbu racikan premium",
      "Pedasnya pas",
      "Porsi pas & kenyang",
      "Rasa gurih mantap"
    ]
  },
  {
    id: "p3",
    name: "Paket 1 Bang Iz",
    desc: "Nasi kuning komplit.",
    price: 15000,
    rating: 4.6,
    category: "Paket",
    tag: "Favorit",
    image:
      "assets/products/parcel2.png",
    features: [
      "Pedas nendang",
      "Topping lengkap",
      "Mie kenyal & fresh",
      "Cocok buat pecinta pedas"
    ]
  },
  {
    id: "p4",
    name: "Paket 2 Bang Iz",
    desc: "Ayam geprek + nasi daun jeruk + Telur dadar, paket komplit.",
    price: 15000,
    rating: 4.8,
    category: "Paket",
    tag: "Best Seller",
    image:
      "assets/products/parcel.png",
    features: [
      "Kuah pedas gurih",
      "Kerupuk seblak kenyal",
      "Topping komplit",
      "Level pedas bisa request"
    ]
  },
  {
    id: "p5",
    name: "Putu Mayang",
    desc: "Putu mayang kuah manis legit.",
    price: 10000,
    rating: 4.7,
    category: "Manis",
    tag: "Hot Deal",
    image:
      "assets/products/putrimayang.png",
    features: [
      "Kuah Manis",
    ]
  },
  {
    id: "p7",
    name: "Paket Tape Uli",
    desc: "Isi 8 uli + tape Untuk tape nya doang beda Harga.",
    price: 80000,
    rating: 4.9,
    category: "Manis",
    category: "Paket",
    tag: "Best Seller",
    image:
      "assets/products/parcel-hemat.png",
    features: [
      "Ayam juicy & lembut",
      "Sambal pedas segar",
      "Saus khas BangIz",
      "Cocok buat sharing"
    ]
  },
  {
    id: "p8",
    name: "Gabin Tape",
    desc: "untuk harga satuan Tape dan wafer yang digoreng.",
    price: 3000,
    rating: 4.9,
    category: "Manis",
    tag: "Best Seller",
    image:
      "assets/products/tape.png",
    features: [
      "Tape dan wafer goreng",
      "Rasa manis bercampur asam tape",
        "Cocok untuk cemilan",
    ]
  },
  {
    id: "p9",
    name: "Kue Bugis",
    desc: "Kue bugis manis dengan rasa khas.",
    price: 3000,
    rating: 4.9,
    category: ["Manis", "Favorit"],
    tag: "Best Seller",
    image:
      "assets/products/kuebugis.png",
    features: [
      "Ayam juicy & lembut",
      "Sambal pedas segar",
      "Saus khas BangIz",
      "Cocok buat sharing"
    ]
  },
  {
    id: "p10",
    name: "Kue Lumpur",
    desc: "Kue lumpur manis dengan rasa khas.",
    price: 3000,
    rating: 4.9,
    category: "Manis",
    tag: "Best Seller",
    image:
      "assets/products/kuelumpur.png",
    features: [
      "rasa manis"
    ]
  }
];

// Reviews data (6 cards)
const reviews = [
  { name: "Raka", role: "Customer", text: "Ayam gepreknya pedesnya pas, crunchy, dan sambalnya fresh banget. Repeat order!", rating: 5 },
  { name: "Nadia", role: "Food Lover", text: "mau pesan lagi, untuk parcel", rating: 5 },
  { name: "Dimas", role: "Customer", text: "enakkkkkk", rating: 5 },
  { name: "Putri", role: "Customer", text: "aku udah berlangganan ya.", rating: 5 },
  { name: "Arif", role: "Spicy Hunter", text: "enak banget pokoknya", rating: 5 },
  { name: "handika", role: "Customer", text: "the best ayam gepreknya", rating: 5 },
  { name: "zahra", role: "Customer", text: "paket 1 nya rapih", rating: 5 },
  { name: "Naswa", role: "Customer", text: "putri mayangnya enak", rating: 5 }
];

// Cart structure: { [id]: {id, qty} }
let cart = loadCart();

// Init
document.addEventListener("DOMContentLoaded", () => {
  yearEl.textContent = new Date().getFullYear();

  initTheme();
  initReveal();
  initTyping();
  initFAQ();
  initNavbarActive();
  initBackToTop();
  initReviewsCarousel();
  initCountdown();

  bindUI();

  // Skeleton loading effect
  setTimeout(() => {
    skeletonGrid.classList.add("hidden");
    productsGrid.classList.remove("hidden");
    renderProducts();
  }, 650);

  renderCart();
});

// ---------------------------
// UI Bindings
// ---------------------------
function bindUI() {
  // Smooth scroll buttons in promo
  $$(".promo-cta").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-scroll");
      if (target) smoothScrollTo(target);
    });
  });

  // Theme toggle
  themeToggle.addEventListener("click", toggleTheme);

  // Search
  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value.trim().toLowerCase();
    visibleCount = 6;
    renderProducts();
  });
  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    currentSearch = "";
    visibleCount = 6;
    renderProducts();
  });

  // Filters
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      visibleCount = 6;
      renderProducts();
    });
  });

  // Sort
  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    visibleCount = 6;
    renderProducts();
  });

  // Load more
  loadMoreBtn.addEventListener("click", () => {
    visibleCount += 3;
    renderProducts(true);
    toast("info", "Load More", "Produk ditampilkan lebih banyak ✨");
  });

  // Cart drawer
  cartBtn.addEventListener("click", openCart);
  closeCart.addEventListener("click", closeCartDrawer);

  // Overlay closes mobile menu + cart
  overlay.addEventListener("click", () => {
    closeMobileMenu();
    closeCartDrawer();
    closeModal(productModal);
    closeModal(checkoutModal);
  });

  // Mobile menu
  hamburger.addEventListener("click", () => {
    if (mobileMenu.classList.contains("open")) closeMobileMenu();
    else openMobileMenu();
  });

  $$(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => closeMobileMenu());
  });

  // Hero order WA
  heroOrderWA.addEventListener("click", () => {
    openWhatsApp("Halo Bang Iz! Saya mau order via WhatsApp ");
  });

  // Promo WA
  promoOrderWA.addEventListener("click", () => {
    openWhatsApp("Halo Bang Iz! Saya mau ambil promo ");
  });

  // Mobile order WA
  mobileOrderWA.addEventListener("click", () => {
    openWhatsApp("Halo Bang Iz! Saya mau order via WhatsApp ");
  });

  // Back to top
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Product modal close
  closeProductModal.addEventListener("click", () => closeModal(productModal));
  productModal.addEventListener("click", (e) => {
    if (e.target === productModal) closeModal(productModal);
  });

  // Qty controls in modal
  qtyMinus.addEventListener("click", () => {
    modalQty = Math.max(1, modalQty - 1);
    qtyValue.textContent = modalQty;
  });
  qtyPlus.addEventListener("click", () => {
    modalQty = Math.min(99, modalQty + 1);
    qtyValue.textContent = modalQty;
  });

  // Modal actions
  modalAddToCart.addEventListener("click", () => {
    if (!activeModalProduct) return;
    addToCart(activeModalProduct.id, modalQty);
    toast("success", "Ditambahkan", `${activeModalProduct.name} x${modalQty} masuk keranjang`);
  });

  modalBuyNow.addEventListener("click", () => {
    if (!activeModalProduct) return;
    buyNowWhatsApp(activeModalProduct, modalQty);
  });

  // Checkout open
  checkoutBtn.addEventListener("click", () => {
    if (getCartCount() === 0) {
      toast("warn", "Keranjang kosong", "Tambahkan menu dulu sebelum checkout.");
      return;
    }
    openModal(checkoutModal);
    overlay.classList.add("show");
  });

  // Checkout close
  closeCheckoutModal.addEventListener("click", () => closeModal(checkoutModal));
  checkoutModal.addEventListener("click", (e) => {
    if (e.target === checkoutModal) closeModal(checkoutModal);
  });

  // Checkout submit
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleCheckoutSubmit();
  });

  // Contact form -> WhatsApp
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    handleContactSubmit();
  });

  // Social WA
  $("#socialWA").addEventListener("click", (e) => {
    e.preventDefault();
    openWhatsApp("Halo BangIz! Saya mau tanya dulu 🙏");
  });
}

// ---------------------------
// Render Products
// ---------------------------
function renderProducts(keepScroll = false) {
  const beforeHeight = document.documentElement.scrollHeight;

  let list = [...products];

  // Filter (support category string/array + tag)
if (currentFilter !== "All") {
  list = list.filter((p) => {
    const cats = getCategories(p);
    return cats.includes(currentFilter) || p.tag === currentFilter;
  });
}


  // Search (safe for array category)
if (currentSearch) {
  list = list.filter((p) => {
    const cats = getCategories(p).join(" ");
    const haystack = `${p.name} ${p.desc} ${cats} ${p.tag}`.toLowerCase();
    return haystack.includes(currentSearch);
  });
}


  // Sort
  if (currentSort === "low") list.sort((a, b) => a.price - b.price);
  if (currentSort === "high") list.sort((a, b) => b.price - a.price);
  if (currentSort === "rating") list.sort((a, b) => b.rating - a.rating);

  // Limit for Load More effect
  const visible = list.slice(0, visibleCount);

  productsGrid.innerHTML = "";

  if (visible.length === 0) {
    productsGrid.innerHTML = `
      <div class="glass" style="padding:16px;border-radius:26px;">
        <h3 style="font-weight:900;margin-bottom:6px;">Tidak ada hasil 😅</h3>
        <p class="muted" style="line-height:1.7;">Coba ganti filter atau kata kunci pencarian.</p>
      </div>
    `;
    loadMoreBtn.disabled = true;
    loadMoreBtn.style.opacity = "0.6";
    return;
  }

  visible.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card glass reveal";
    card.innerHTML = `
      <div class="product-img">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
      </div>

      <div class="product-top">
        <h3 class="product-name">${escapeHtml(p.name)}</h3>
        <div class="stars" title="Rating ${p.rating}">
          ${renderStars(p.rating)}
        </div>
      </div>

      <div class="product-badges">
        <span class="badge-mini cat">
  <i class="fa-solid fa-tag"></i>
  ${escapeHtml(getCategories(p)[0] || "Menu")}
</span>
        <span class="badge-mini tag"><i class="fa-solid fa-crown"></i> ${escapeHtml(p.tag)}</span>
      </div>

      <p class="product-desc">${escapeHtml(p.desc)}</p>

      <div class="product-price">
        <div class="price">${formatIDR(p.price)}</div>
        <div class="muted" style="font-weight:800;font-size:12px;">
          <i class="fa-regular fa-star"></i> ${p.rating}
        </div>
      </div>

      <div class="product-actions">
        <button class="btn btn-primary" data-add="${p.id}">
          <i class="fa-solid fa-cart-plus"></i>
          Add to Cart
        </button>

        <button class="btn btn-outline" data-quick="${p.id}">
          <i class="fa-regular fa-eye"></i>
          Quick View
        </button>

        <button class="btn btn-outline" data-buy="${p.id}">
          <i class="fa-brands fa-whatsapp"></i>
          Buy Now via WhatsApp
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  // Bind card buttons
  $$("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.add;
      addToCart(id, 1);
      const p = products.find((x) => x.id === id);
      toast("success", "Added to Cart", `${p.name} masuk keranjang.`);
    });
  });

  $$("[data-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.quick;
      openProductModal(id);
    });
  });

  $$("[data-buy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.buy;
      const p = products.find((x) => x.id === id);
      buyNowWhatsApp(p, 1);
    });
  });

  // Load more button state
  const hasMore = list.length > visible.length;
  loadMoreBtn.disabled = !hasMore;
  loadMoreBtn.style.opacity = hasMore ? "1" : "0.6";

  // Trigger reveal for new cards
  initReveal(true);

  // Keep scroll stable (micro UX)
  if (keepScroll) {
    const afterHeight = document.documentElement.scrollHeight;
    window.scrollBy({ top: afterHeight - beforeHeight, behavior: "smooth" });
  }
}

// ---------------------------
// Product Modal
// ---------------------------
function openProductModal(productId) {
  const p = products.find((x) => x.id === productId);
  if (!p) return;

  activeModalProduct = p;
  modalQty = 1;
  qtyValue.textContent = modalQty;

  modalImg.src = p.image;
  modalName.textContent = p.name;
  modalDesc.textContent = p.desc;

  modalCategory.textContent = `#${p.category}`;
  modalTag.textContent = p.tag;

  modalStars.innerHTML = renderStars(p.rating);
  modalRatingText.textContent = `${p.rating} / 5`;

  modalPrice.textContent = formatIDR(p.price);

  modalFeatures.innerHTML = p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("");

  openModal(productModal);
  overlay.classList.add("show");
}

function openModal(modalEl) {
  modalEl.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal(modalEl) {
  modalEl.classList.remove("show");
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}

// ---------------------------
// Cart System
// ---------------------------
function loadCart() {
  try {
    const raw = localStorage.getItem(LS_KEYS.cart);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCart() {
  localStorage.setItem(LS_KEYS.cart, JSON.stringify(cart));
}

function addToCart(productId, qty = 1) {
  if (!cart[productId]) {
    cart[productId] = { id: productId, qty: 0 };
  }
  cart[productId].qty += qty;
  cart[productId].qty = Math.min(99, cart[productId].qty);

  saveCart();
  renderCart();
}

function updateCartQty(productId, newQty) {
  if (!cart[productId]) return;

  if (newQty <= 0) {
    delete cart[productId];
  } else {
    cart[productId].qty = Math.min(99, newQty);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  if (cart[productId]) {
    delete cart[productId];
    saveCart();
    renderCart();
    toast("info", "Dihapus", "Item dihapus dari keranjang.");
  }
}

function getCartCount() {
  return Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
}

function calcSubtotal() {
  let subtotal = 0;
  Object.values(cart).forEach((item) => {
    const p = products.find((x) => x.id === item.id);
    if (!p) return;
    subtotal += (Number(p.price) || 0) * (Number(item.qty) || 0);
  });
  return subtotal;
}

function renderCart() {
  const count = getCartCount();
  cartCount.textContent = count;
  cartItemsCount.textContent = count;

  const items = Object.values(cart);

  if (items.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="glass" style="padding:14px;border-radius:22px;">
        <h4 style="font-weight:900;margin-bottom:6px;">Keranjang kosong</h4>
        <p class="muted" style="line-height:1.7;">Yuk pilih menu favoritmu dulu 🍽️</p>
      </div>
    `;
  } else {
    cartItemsEl.innerHTML = items
      .map((item) => {
        const p = products.find((x) => x.id === item.id);
        if (!p) return "";
        return `
          <div class="cart-item">
            <div class="cart-item-img">
              <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
            </div>

            <div class="cart-item-info">
              <div class="cart-item-name">${escapeHtml(p.name)}</div>

              <div class="cart-item-meta">
                <div class="cart-item-price">${formatIDR(p.price)}</div>

                <div class="cart-qty">
                  <button class="icon-btn subtle" data-dec="${p.id}" aria-label="Kurangi">
                    <i class="fa-solid fa-minus"></i>
                  </button>
                  <span>${item.qty}</span>
                  <button class="icon-btn subtle" data-inc="${p.id}" aria-label="Tambah">
                    <i class="fa-solid fa-plus"></i>
                  </button>
                </div>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px;">
                <div class="muted" style="font-weight:800;font-size:12px;">
                  Total: <b style="color:var(--text)">${formatIDR(p.price * item.qty)}</b>
                </div>

                <button class="icon-btn remove-btn" data-remove="${p.id}" aria-label="Hapus item">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Summary
  const subtotal = calcSubtotal();
  const adminFee = subtotal > 0 ? ADMIN_FEE : 0;
  const total = subtotal + adminFee;

  subtotalText.textContent = formatIDR(subtotal);
  adminFeeText.textContent = formatIDR(adminFee);
  totalText.textContent = formatIDR(total);

  // Bind cart controls
  $$("[data-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.inc;
      updateCartQty(id, (cart[id]?.qty || 0) + 1);
    });
  });
  $$("[data-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.dec;
      updateCartQty(id, (cart[id]?.qty || 0) - 1);
    });
  });
  $$("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeFromCart(btn.dataset.remove);
    });
  });
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

// ---------------------------
// WhatsApp Checkout
// ---------------------------
function handleCheckoutSubmit() {
  const name = coName.value.trim();
  const address = coAddress.value.trim();
  const note = coNote.value.trim();
  const payment = coPayment.value;

  if (!name || !address || !payment) {
    toast("warn", "Lengkapi data", "Nama, alamat, dan metode pembayaran wajib diisi.");
    return;
  }

  const items = Object.values(cart);
  if (items.length === 0) {
    toast("warn", "Keranjang kosong", "Tambahkan menu dulu sebelum checkout.");
    return;
  }

  const subtotal = calcSubtotal();
  const adminFee = subtotal > 0 ? ADMIN_FEE : 0;
  const total = subtotal + adminFee;

  let message = `Halo BangIz, saya mau pesan:\n\n`;

  items.forEach((item) => {
    const p = products.find((x) => x.id === item.id);
    if (!p) return;
    const lineTotal = p.price * item.qty;
    message += `- ${p.name} x${item.qty} = ${formatIDR(lineTotal)}\n`;
  });

  message += `\nSubtotal: ${formatIDR(subtotal)}\n`;
  message += `Admin fee: ${formatIDR(adminFee)}\n`;
  message += `Total: ${formatIDR(total)}\n\n`;

  message += `Nama: ${name}\n`;
  message += `Alamat: ${address}\n`;
  message += `Pembayaran: ${payment}\n`;
  message += `Catatan: ${note ? note : "-"}\n`;

  toast("success", "Checkout siap", "Pesanan kamu akan dibuka di WhatsApp.");
  openWhatsApp(message);

  // Optional: clear cart after checkout
  cart = {};
  saveCart();
  renderCart();

  closeModal(checkoutModal);
  closeCartDrawer();
}

function buyNowWhatsApp(product, qty = 1) {
  if (!product) return;

  const total = product.price * qty;
  const message =
    `Halo BangIz, saya mau pesan:\n\n` +
    `- ${product.name} x${qty} = ${formatIDR(total)}\n\n` +
    `Total: ${formatIDR(total)}\n` +
    `Catatan: -`;

  toast("info", "Buy Now", "Membuka WhatsApp untuk order cepat.");
  openWhatsApp(message);
}

function openWhatsApp(text) {
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// ---------------------------
// Contact Form -> WhatsApp
// ---------------------------
function handleContactSubmit() {
  const name = $("#contactName").value.trim();
  const phone = $("#contactPhone").value.trim();
  const message = $("#contactMessage").value.trim();

  if (!name || !phone || !message) {
    toast("warn", "Form belum lengkap", "Isi nama, nomor HP, dan pesan dulu ya.");
    return;
  }

  const text =
    `Halo BangIz! Saya mau tanya:\n\n` +
    `Nama: ${name}\n` +
    `No. HP: ${phone}\n` +
    `Pesan: ${message}`;

  toast("success", "Terkirim", "Pesan akan dibuka di WhatsApp.");
  openWhatsApp(text);
}

// ---------------------------
// Theme
// ---------------------------
function initTheme() {
  const saved = localStorage.getItem(LS_KEYS.theme);
  if (saved === "light") document.body.classList.add("light");
  updateThemeIcon();
}

function toggleTheme() {
  document.body.classList.toggle("light");
  localStorage.setItem(LS_KEYS.theme, document.body.classList.contains("light") ? "light" : "dark");
  updateThemeIcon();
  toast("info", "Mode", document.body.classList.contains("light") ? "Light mode aktif" : "Dark mode aktif");
}

function updateThemeIcon() {
  const icon = themeToggle.querySelector("i");
  const isLight = document.body.classList.contains("light");
  icon.className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

// ---------------------------
// Toast Notifications
// ---------------------------
function toast(type, title, desc) {
  const el = document.createElement("div");
  el.className = `toast ${type}`;

  const iconMap = {
    success: "fa-solid fa-circle-check",
    info: "fa-solid fa-circle-info",
    warn: "fa-solid fa-triangle-exclamation"
  };

  el.innerHTML = `
    <div class="t-icon">
      <i class="${iconMap[type] || iconMap.info}"></i>
    </div>
    <div class="t-body">
      <div class="t-title">${escapeHtml(title)}</div>
      <div class="t-desc">${escapeHtml(desc)}</div>
    </div>
    <button class="icon-btn subtle t-close" aria-label="Tutup toast">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  toastContainer.appendChild(el);

  const closeBtn = el.querySelector(".t-close");
  closeBtn.addEventListener("click", () => {
    el.remove();
  });

  setTimeout(() => {
    el.remove();
  }, 3200);
}

// ---------------------------
// Typing Effect
// ---------------------------
function initTyping() {
  const phrases = ["Cepat", "Enak", "Fresh"];
  const el = $("#typingText");

  let i = 0;
  let char = 0;
  let deleting = false;

  function tick() {
    const current = phrases[i];

    if (!deleting) {
      char++;
      el.textContent = current.substring(0, char);
      if (char === current.length) {
        deleting = true;
        setTimeout(tick, 900);
        return;
      }
    } else {
      char--;
      el.textContent = current.substring(0, char);
      if (char === 0) {
        deleting = false;
        i = (i + 1) % phrases.length;
      }
    }

    setTimeout(tick, deleting ? 55 : 75);
  }

  tick();
}

// ---------------------------
// Scroll Reveal
// ---------------------------
let revealObserver = null;

function initReveal(reobserve = false) {
  const elements = $$(".reveal");

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }

  elements.forEach((el) => {
    if (reobserve) el.classList.remove("show");
    revealObserver.observe(el);
  });
}

// ---------------------------
// Active Navbar Link Highlight
// ---------------------------
function initNavbarActive() {
  const sections = ["home", "menu", "promo", "reviews", "faq", "contact"].map((id) => $("#" + id));
  const navLinks = $$(".nav-link");

  const onScroll = () => {
    const scrollPos = window.scrollY + 120;

    let current = "home";
    sections.forEach((sec) => {
      if (!sec) return;
      if (scrollPos >= sec.offsetTop) current = sec.id;
    });

    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ---------------------------
// Back to Top
// ---------------------------
function initBackToTop() {
  const onScroll = () => {
    if (window.scrollY > 650) backToTop.classList.add("show");
    else backToTop.classList.remove("show");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ---------------------------
// Mobile Menu
// ---------------------------
function openMobileMenu() {
  mobileMenu.classList.add("open");
  overlay.classList.add("show");
}
function closeMobileMenu() {
  mobileMenu.classList.remove("open");
  overlay.classList.remove("show");
}

// ---------------------------
// Reviews Carousel
// ---------------------------
let reviewIndex = 0;
let reviewTimer = null;

function initReviewsCarousel() {
  renderReviews();

  prevReview.addEventListener("click", () => {
    slideReview(-1);
  });
  nextReview.addEventListener("click", () => {
    slideReview(1);
  });

  // Auto slide
  reviewTimer = setInterval(() => {
    slideReview(1, true);
  }, 4200);

  // Pause on hover
  const wrap = document.querySelector(".reviews-wrap");
  wrap.addEventListener("mouseenter", () => clearInterval(reviewTimer));
  wrap.addEventListener("mouseleave", () => {
    reviewTimer = setInterval(() => slideReview(1, true), 4200);
  });
}

function renderReviews() {
  reviewsTrack.innerHTML = reviews
    .map((r) => {
      const initials = r.name.slice(0, 1).toUpperCase();
      return `
        <div class="review-card glass">
          <div class="review-top">
            <div class="reviewer">
              <div class="avatar">${initials}</div>
              <div>
                <div class="review-name">${escapeHtml(r.name)}</div>
                <div class="review-role">${escapeHtml(r.role)}</div>
              </div>
            </div>
            <div class="stars">${renderStars(r.rating)}</div>
          </div>
          <p class="review-text">“${escapeHtml(r.text)}”</p>
        </div>
      `;
    })
    .join("");

  updateReviewTransform();
}

function slideReview(dir, loop = false) {
  const maxIndex = reviews.length - 1;
  reviewIndex += dir;

  if (reviewIndex < 0) reviewIndex = maxIndex;
  if (reviewIndex > maxIndex) reviewIndex = 0;

  updateReviewTransform(loop);
}

function updateReviewTransform() {
  // Move by percentage based on card width
  // On mobile: card ~86% width => shift ~100% per slide
  // On desktop: it still looks smooth due to flex gap
  const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
  const isTablet = window.matchMedia("(min-width: 720px)").matches;

  let step = 100;
  if (isDesktop) step = 34;
  else if (isTablet) step = 52;

  reviewsTrack.style.transform = `translateX(-${reviewIndex * step}%)`;
}

// ---------------------------
// FAQ Accordion
// ---------------------------
function initFAQ() {
  $$(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      $$(".faq-item").forEach((x) => x.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
}

// ---------------------------
// Countdown Timer
// ---------------------------
function initCountdown() {
  // Set promo ends in 6 hours from first load (persist per session)
  const key = "bangiz_promo_end";
  let end = sessionStorage.getItem(key);

  if (!end) {
    const endDate = new Date(Date.now() + 6 * 60 * 60 * 1000);
    end = endDate.toISOString();
    sessionStorage.setItem(key, end);
  }

  const endTime = new Date(end).getTime();

  const tick = () => {
    const now = Date.now();
    let diff = endTime - now;

    if (diff <= 0) {
      countdownEl.textContent = "00:00:00";
      return;
    }

    const h = Math.floor(diff / (1000 * 60 * 60));
    diff -= h * 1000 * 60 * 60;
    const m = Math.floor(diff / (1000 * 60));
    diff -= m * 1000 * 60;
    const s = Math.floor(diff / 1000);

    countdownEl.textContent = `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
  };

  tick();
  setInterval(tick, 1000);
}

// ---------------------------
// Utilities
// ---------------------------
function formatIDR(num) {
  const n = Number(num) || 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(n);
}
function getCategories(product) {
  // Support: "Pedas" OR ["Pedas","Favorit"]
  if (!product) return [];
  if (Array.isArray(product.category)) return product.category;
  if (typeof product.category === "string") return [product.category];
  return [];
}



function pad2(n) {
  return String(n).padStart(2, "0");
}

function renderStars(rating) {
  // 5 stars (simple)
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;

  let html = "";
  for (let i = 0; i < full; i++) html += `<i class="fa-solid fa-star"></i>`;
  if (half) html += `<i class="fa-solid fa-star-half-stroke"></i>`;
  for (let i = 0; i < empty; i++) html += `<i class="fa-regular fa-star"></i>`;
  return html;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function smoothScrollTo(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
