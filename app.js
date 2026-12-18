const FALLBACK_API_URL = "https://dummyjson.com/products?limit=40";
const HOME_FEATURED_LIMIT = 8;

const HOLIDAY_PRODUCTS = [
  {
    id: "ny-1",
    title: "Qor-qoplangan Sun'iy Archa (210 sm)",
    category: "archa va bezaklar",
    brand: "NordicPine",
    price: 129.0,
    rating: 4.9,
    stock: 24,
    badge: "Hit sovg‘a",
    thumbnail: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80",
    description: "Mustahkam metall taglikka ega, bayramona qor effektli 210 sm archa."
  },
  {
    id: "ny-2",
    title: "Issiq Nurli LED Girlyanda (20m)",
    category: "chiroqlar",
    brand: "LumiGlow",
    price: 24.5,
    rating: 4.8,
    stock: 65,
    badge: "Yangi",
    thumbnail: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80",
    description: "8 xil miltillash rejimi va masofaviy pultga ega tashqi va ichki chiroq."
  },
  {
    id: "ny-3",
    title: "Tilla va Qizil Archa O‘yinchoqlari (36 dona)",
    category: "archa va bezaklar",
    brand: "CrownDecor",
    price: 34.0,
    rating: 4.7,
    stock: 40,
    badge: "To‘plam",
    thumbnail: "https://images.unsplash.com/photo-1545622783-b3e021430a57?auto=format&fit=crop&w=800&q=80",
    description: "Sinmaydigan ABS materialdan tayyorlangan, yaltiroq va mat sharlar to‘plami."
  },
  {
    id: "ny-4",
    title: "Bayramona Shirinlik va Kakao Qutisi",
    category: "sovg'a qutilari",
    brand: "SweetSnow",
    price: 29.9,
    rating: 4.9,
    stock: 32,
    badge: "Sovg‘a",
    thumbnail: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80",
    description: "Zanjabil pechenye, shokolad truffellar va issiq kakao aralashmasi."
  },
  {
    id: "ny-5",
    title: "Yangi Yil Naqshli Issiq Sviter",
    category: "qishki kiyim",
    brand: "AlpineKnit",
    price: 54.0,
    rating: 4.6,
    stock: 19,
    badge: "Issiq",
    thumbnail: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    description: "Yumshoq jun aralashmasidan to‘qilgan, bayram fotosessiyasi uchun qulay sviter."
  },
  {
    id: "ny-6",
    title: "Keramik Shamdon va Dolchin Aromati",
    category: "uy jihozlari",
    brand: "CozyHearth",
    price: 21.0,
    rating: 4.8,
    stock: 48,
    badge: "Aroma",
    thumbnail: "https://images.unsplash.com/photo-1608181831718-c9ffd8648741?auto=format&fit=crop&w=800&q=80",
    description: "Qishki oqshomlar uchun dolchin, apelsin va qarag‘ay iforli shamlar."
  },
  {
    id: "ny-7",
    title: "Qor Bobo Tasvirli Paypoq va Qo‘lqop",
    category: "qishki kiyim",
    brand: "FrostWear",
    price: 18.5,
    rating: 4.7,
    stock: 55,
    badge: "Bayram",
    thumbnail: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?auto=format&fit=crop&w=800&q=80",
    description: "Astarli qishki qo‘lqop va bayramona paypoq juftligi."
  },
  {
    id: "ny-8",
    title: "Dasturxon Uchun Qizil-Oltin Set",
    category: "uy jihozlari",
    brand: "RoyalTable",
    price: 42.0,
    rating: 4.8,
    stock: 27,
    badge: "Yangi",
    thumbnail: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80",
    description: "Bayram kechki ovqati uchun yo‘lakcha, salfetkalar va halqalar to‘plami."
  },
  {
    id: "ny-9",
    title: "Shisha Qor Sharli Musiqiy Suvenir",
    category: "sovg'a qutilari",
    brand: "SnowDome",
    price: 31.0,
    rating: 4.9,
    stock: 15,
    badge: "Eksklyuziv",
    thumbnail: "https://images.unsplash.com/photo-1543258103-a62bdc069871?auto=format&fit=crop&w=800&q=80",
    description: "Ichida kichik qishki shaharcha va yumshoq yoritgichga ega suvenir."
  },
  {
    id: "ny-10",
    title: "Deraza Uchun Yulduzcha Parda Chirog‘i",
    category: "chiroqlar",
    brand: "LumiGlow",
    price: 27.5,
    rating: 4.7,
    stock: 37,
    badge: "Mashhur",
    thumbnail: "https://images.unsplash.com/photo-1482517967837-2b3b491378b3?auto=format&fit=crop&w=800&q=80",
    description: "Deraza va vitrinalarni bezash uchun 12 ta yulduzli osma girlyanda."
  },
  {
    id: "ny-11",
    title: "Qarag‘ay Shoxli Eshik Gulchambari",
    category: "archa va bezaklar",
    brand: "NordicPine",
    price: 26.0,
    rating: 4.8,
    stock: 29,
    badge: "Qo‘l mehnati",
    thumbnail: "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=800&q=80",
    description: "Qizil rezavorlar va g‘uddalar bilan bezatilgan bayramona gulchambar."
  },
  {
    id: "ny-12",
    title: "Termos Krujka (500 ml, Qishki Dizayn)",
    category: "sovg'a qutilari",
    brand: "ThermoPeak",
    price: 23.0,
    rating: 4.9,
    stock: 44,
    badge: "Sovg‘a",
    thumbnail: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=800&q=80",
    description: "Issiq choy yoki kofeni 12 soatgacha saqlovchi zanglamas po‘lat termos."
  }
];

let cachedProducts = [];

document.addEventListener("DOMContentLoaded", () => {
  initSnowfall();
  initAOS();
  initMobileNav();
  setCopyrightYear();

  const page = document.body.dataset.page;
  if (page === "home") {
    initHomePage();
  } else if (page === "products") {
    initProductsPage();
  } else if (page === "contact") {
    initContactPage();
  }
});

function initSnowfall() {
  const layer = document.getElementById("snow-layer");
  if (!layer) return;

  const flakesCount = window.innerWidth < 600 ? 18 : 34;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < flakesCount; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = i % 3 === 0 ? "❄" : "•";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${10 + Math.random() * 12}px`;
    flake.style.opacity = `${0.35 + Math.random() * 0.55}`;
    flake.style.animationDuration = `${7 + Math.random() * 9}s`;
    flake.style.animationDelay = `${-Math.random() * 10}s`;
    flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
    fragment.appendChild(flake);
  }

  layer.appendChild(fragment);
}

function initAOS() {
  if (window.AOS) {
    window.AOS.init({
      duration: 650,
      once: true,
      offset: 60,
    });
  }
}

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function setCopyrightYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

async function fetchProducts() {
  if (cachedProducts.length > 0) {
    return cachedProducts;
  }

  let extraItems = [];
  try {
    const res = await fetch(FALLBACK_API_URL);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.products)) {
        extraItems = data.products.slice(0, 12).map((item) => ({
          id: `api-${item.id}`,
          title: item.title,
          category: item.category || "boshqa",
          brand: item.brand || "DummyJSON",
          price: item.price,
          rating: item.rating,
          stock: item.stock,
          badge: "API",
          thumbnail: item.thumbnail,
          description: item.description,
        }));
      }
    }
  } catch {
    extraItems = [];
  }

  cachedProducts = [...HOLIDAY_PRODUCTS, ...extraItems];
  return cachedProducts;
}

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createProductCard(product, index = 0) {
  const thumb = product.thumbnail || "";
  const price = Number(product.price || 0).toFixed(2);
  const rating = Number(product.rating || 0).toFixed(1);
  const delay = Math.min((index % 4) * 70, 210);

  return `
    <article class="product-card" data-aos="fade-up" data-aos-delay="${delay}">
      <div class="product-thumb-wrap">
        <img
          src="${escapeHTML(thumb)}"
          alt="${escapeHTML(product.title)}"
          class="product-thumb"
          loading="lazy"
        />
        ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ""}
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span class="product-category">${escapeHTML(product.category)}</span>
          <span>★ ${rating}</span>
        </div>
        <h3 class="product-title">${escapeHTML(product.title)}</h3>
        <p class="product-desc">${escapeHTML(product.description)}</p>
        <div class="product-footer">
          <span class="product-price">$${price}</span>
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            data-product-id="${escapeHTML(product.id)}"
          >
            Batafsil
          </button>
        </div>
      </div>
    </article>
  `;
}

async function initHomePage() {
  const statusEl = document.getElementById("featured-status");
  const gridEl = document.getElementById("featured-products");
  if (!gridEl) return;

  const products = await fetchProducts();
  const featured = products.slice(0, HOME_FEATURED_LIMIT);

  gridEl.innerHTML = featured.map((item, idx) => createProductCard(item, idx)).join("");
  statusEl?.classList.add("hidden");
  refreshAOS();
}

async function initProductsPage() {
  const statusEl = document.getElementById("products-status");
  const gridEl = document.getElementById("all-products");
  const searchInput = document.getElementById("search-input");
  const categorySelect = document.getElementById("category-select");
  const countEl = document.getElementById("products-count");

  if (!gridEl) return;

  const products = await fetchProducts();
  populateCategories(categorySelect, products);

  const renderFiltered = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const category = categorySelect?.value || "all";

    const filtered = products.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const haystack = `${item.title} ${item.brand || ""} ${item.category || ""}`.toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      return matchesCategory && matchesQuery;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} ta mahsulot`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = "";
      showStatus(statusEl, "Qidiruv bo‘yicha bayram mahsuloti topilmadi.", false);
      return;
    }

    statusEl?.classList.add("hidden");
    gridEl.innerHTML = filtered.map((item, idx) => createProductCard(item, idx)).join("");
    refreshAOS();
  };

  gridEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-product-id]");
    if (!button) return;
    const id = String(button.dataset.productId);
    const product = products.find((p) => String(p.id) === id);
    if (product) {
      openProductModal(product);
    }
  });

  initModalEvents();
  renderFiltered();

  searchInput?.addEventListener("input", renderFiltered);
  categorySelect?.addEventListener("change", renderFiltered);
}

function populateCategories(selectEl, products) {
  if (!selectEl) return;
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))].sort();
  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat.replace(/-/g, " ");
    selectEl.appendChild(option);
  });
}

function initModalEvents() {
  const modal = document.getElementById("product-modal");
  if (!modal) return;

  modal.addEventListener("click", (event) => {
    if (event.target.dataset.closeModal === "true") {
      closeProductModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeProductModal();
    }
  });
}

function openProductModal(product) {
  const modal = document.getElementById("product-modal");
  const content = document.getElementById("modal-content");
  if (!modal || !content) return;

  const thumb = product.thumbnail || "";
  content.innerHTML = `
    <div class="modal-grid">
      <img src="${escapeHTML(thumb)}" alt="${escapeHTML(product.title)}" class="modal-img" />
      <div>
        <span class="product-category">${escapeHTML(product.category)}</span>
        <h2 style="margin: 0.35rem 0 0.65rem;">${escapeHTML(product.title)}</h2>
        <p style="color: var(--text-muted); margin: 0 0 1rem;">${escapeHTML(product.description)}</p>
        <p style="margin: 0 0 0.4rem;"><strong>Brend:</strong> ${escapeHTML(product.brand || "Ko‘rsatilmagan")}</p>
        <p style="margin: 0 0 0.4rem;"><strong>Reyting:</strong> ★ ${Number(product.rating || 0).toFixed(1)}</p>
        <p style="margin: 0 0 1rem;"><strong>Omborda:</strong> ${escapeHTML(product.stock ?? 0)} dona</p>
        <div class="product-price" style="font-size: 1.45rem; margin-bottom: 1rem;">
          $${Number(product.price || 0).toFixed(2)}
        </div>
        <a href="contact.html" class="btn btn-primary btn-block">Buyurtma berish</a>
      </div>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function initContactPage() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.className = "form-feedback error";
      feedback.textContent = "Iltimos, ism, email va xabar maydonlarini to‘ldiring.";
      return;
    }

    feedback.className = "form-feedback success";
    feedback.textContent = `Yangi yilingiz bilan, ${name}! Buyurtma/xabaringiz qabul qilindi.`;
    form.reset();
  });
}

function showStatus(el, message, isError) {
  if (!el) return;
  el.classList.remove("hidden");
  el.classList.toggle("error", Boolean(isError));
  el.textContent = message;
}

function refreshAOS() {
  if (window.AOS && typeof window.AOS.refresh === "function") {
    window.AOS.refresh();
  }
}
