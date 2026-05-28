const DEMO_IMAGES = {
  "moroccan-black-soap-olive-oil": "images/moroccan-black-soap-olive-oil.jpg",
  "pure-argan-oil": "images/pure-argan-oil.jpg",
  "argan-oil-shampoo": "images/argan-oil-shampoo.jpg",
  "moroccan-mud-hair-mask": "images/moroccan-mud-hair-mask.jpg",
  "moroccan-rose-water-neela-blue": "images/moroccan-rose-water-neela-blue.jpg",
  "moroccan-bath-cream-5-in-1": "images/moroccan-bath-cream-5-in-1.jpg",
  "single-wax-heater-machine": "images/single-wax-heater-machine.jpg",
  "complete-hammam-body-care-kit": "images/complete-hammam-body-care-kit.jpg",
};

const CATEGORY_LABELS = {
  en: {
    "moroccan-bath": "Moroccan Bath",
    "hair-care": "Hair Care",
    "skin-care": "Skin Care",
    "salon-equipment": "Salon Equipment",
    "wholesale-bundles": "Wholesale Bundles",
  },
  ar: {
    "moroccan-bath": "الحمام المغربي",
    "hair-care": "العناية بالشعر",
    "skin-care": "العناية بالبشرة",
    "salon-equipment": "معدات الصالون",
    "wholesale-bundles": "باقات الجملة",
  },
};

const UI_STRINGS = {
  en: {
    brand: "Najmat Al Rebat",
    tagline: "Moroccan bath, cosmetics & salon supplies — Sharjah, UAE",
    shop: "Shop",
    home: "Home",
    wholesale: "Salon wholesale",
    retail: "Retail",
    addWhatsApp: "Order on WhatsApp",
    cod: "Cash on delivery across UAE",
    featured: "Featured",
    allProducts: "Shop the collection",
    fromAed: "from",
    aed: "AED",
    prototype: "Moroccan Beauty",
    viewProduct: "View product",
    quickView: "Quick view",
    close: "Close",
    sku: "SKU",
    inStock: "In stock",
    contactUs: "Contact us",
    address: "Mubarak Center, Shop 28 — Sharjah, UAE",
    phoneDisplay: "+971 56 962 1811",
    phoneSecondary: "+971 55 504 1324",
    homeHero:
      "Authentic Moroccan hammam, argan, rose water, and salon essentials delivered across the UAE.",
  },
  ar: {
    brand: "نجمة الرباط",
    tagline: "الحمام المغربي ومستحضرات التجميل ومستلزمات الصالونات — الشارقة، الإمارات",
    shop: "المتجر",
    home: "الرئيسية",
    wholesale: "جملة الصالونات",
    retail: "التجزئة",
    addWhatsApp: "اطلب عبر واتساب",
    cod: "الدفع عند الاستلام في جميع أنحاء الإمارات",
    featured: "مميز",
    allProducts: "تسوقي المجموعة",
    fromAed: "من",
    aed: "درهم",
    prototype: "جمال مغربي",
    viewProduct: "عرض المنتج",
    quickView: "عرض سريع",
    close: "إغلاق",
    sku: "رمز المنتج",
    inStock: "متوفر",
    contactUs: "تواصل معنا",
    address: "مركز المبارك، محل ٢٨ — الشارقة، الإمارات",
    phoneDisplay: "+971 56 962 1811",
    phoneSecondary: "+971 55 504 1324",
    homeHero:
      "منتجات الحمام المغربي والأرغان وماء الورد ومستلزمات الصالونات بتوصيل داخل الإمارات.",
  },
};

const WHATSAPP_NUMBER = "971569621811";
const PHONE_SECONDARY = "971555041324";

let productsCache = null;
let currentLang = localStorage.getItem("nar-lang") || "ar";

function getLang() {
  return currentLang;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("nar-lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.dispatchEvent(new CustomEvent("nar:lang", { detail: { lang } }));
}

function t(key) {
  return UI_STRINGS[currentLang][key] ?? UI_STRINGS.en[key] ?? key;
}

function categoryLabel(categoryKey) {
  return CATEGORY_LABELS[currentLang][categoryKey] ?? categoryKey;
}

function productTitle(product) {
  return currentLang === "ar" ? product.title_ar : product.title_en;
}

function productShort(product) {
  return currentLang === "ar" ? product.short_ar : product.short_en;
}

function productDescription(product) {
  return currentLang === "ar" ? product.description_ar : product.description_en;
}

function productImage(product) {
  return DEMO_IMAGES[product.slug] ?? "";
}

function formatPrice(amount) {
  return `${amount} ${t("aed")}`;
}

function whatsappGeneralUrl() {
  const message =
    currentLang === "ar"
      ? "مرحباً، أريد الاستفسار عن منتجات نجمة الرباط"
      : "Hi, I'd like to ask about Najmat Al Rebat products";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function whatsappUrl(product) {
  const name = productTitle(product);
  const price = formatPrice(product.price_retail);
  const message =
    currentLang === "ar"
      ? `مرحباً، أريد طلب: ${name} (${product.id}) — ${price}`
      : `Hi, I'd like to order: ${name} (${product.id}) — ${price}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

async function loadProducts() {
  if (productsCache) {
    return productsCache;
  }
  const response = await fetch("../data/products.json");
  if (!response.ok) {
    throw new Error("Could not load catalog");
  }
  productsCache = await response.json();
  return productsCache;
}

function getProductBySlug(products, slug) {
  return products.find((p) => p.slug === slug);
}

function renderProductCard(product) {
  const img = productImage(product);
  const title = productTitle(product);
  const short = productShort(product);
  const cat = categoryLabel(product.category);
  const href = `product.html?slug=${encodeURIComponent(product.slug)}`;
  return `
    <article class="product-card">
      <a class="product-card__image" href="${href}">
        <img src="${img}" alt="${title}" loading="lazy" width="400" height="400" />
        <span class="product-card__badge">${cat}</span>
      </a>
      <div class="product-card__body">
        <p class="product-card__sku">${cat} · ${product.id}</p>
        <h3 class="product-card__title"><a href="${href}">${title}</a></h3>
        <p class="product-card__short">${short}</p>
        <div class="product-card__footer">
          <div class="price-block">
            <span class="price-block__label">${t("retail")}</span>
            <span class="price-block__amount">${formatPrice(product.price_retail)}</span>
            <span class="price-block__wholesale">${t("wholesale")}: ${formatPrice(product.price_wholesale)}</span>
          </div>
          <div class="product-card__actions">
            <button type="button" class="btn btn--outline btn--sm" data-quick-view="${product.slug}">${t("quickView")}</button>
            <a class="btn btn--primary btn--sm" href="${whatsappUrl(product)}" target="_blank" rel="noopener">${t("addWhatsApp")}</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

let quickViewEscapeBound = false;

function ensureQuickViewModal() {
  if (document.getElementById("quick-view-modal")) {
    return document.getElementById("quick-view-modal");
  }
  const modal = document.createElement("div");
  modal.id = "quick-view-modal";
  modal.className = "quick-view";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="quick-view__backdrop" data-close-quick-view></div>
    <div class="quick-view__panel" role="dialog" aria-modal="true" aria-label="${t("quickView")}">
      <button type="button" class="quick-view__close" aria-label="${t("close")}" data-close-quick-view>×</button>
      <div class="quick-view__grid">
        <img id="quick-view-image" class="quick-view__image" src="" alt="" width="420" height="420" />
        <div class="quick-view__content">
          <p id="quick-view-sku" class="quick-view__sku"></p>
          <h3 id="quick-view-title" class="quick-view__title"></h3>
          <p id="quick-view-short" class="quick-view__short"></p>
          <p id="quick-view-category" class="quick-view__category"></p>
          <div class="quick-view__prices">
            <p><span>${t("retail")}:</span> <strong id="quick-view-retail"></strong></p>
            <p><span>${t("wholesale")}:</span> <strong id="quick-view-wholesale"></strong></p>
          </div>
          <div class="quick-view__actions">
            <a id="quick-view-product-link" class="btn btn--outline" href="#">${t("viewProduct")}</a>
            <a id="quick-view-whatsapp-link" class="btn btn--primary" href="#" target="_blank" rel="noopener">${t("addWhatsApp")}</a>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  return modal;
}

function closeQuickViewModal() {
  const modal = document.getElementById("quick-view-modal");
  if (!modal) {
    return;
  }
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("quick-view-open");
}

function openQuickViewModal(product) {
  const modal = ensureQuickViewModal();
  const title = productTitle(product);
  const short = productShort(product);
  document.getElementById("quick-view-image").src = productImage(product);
  document.getElementById("quick-view-image").alt = title;
  document.getElementById("quick-view-sku").textContent = `${t("sku")}: ${product.id}`;
  document.getElementById("quick-view-title").textContent = title;
  document.getElementById("quick-view-short").textContent = short;
  document.getElementById("quick-view-category").textContent = categoryLabel(product.category);
  document.getElementById("quick-view-retail").textContent = formatPrice(product.price_retail);
  document.getElementById("quick-view-wholesale").textContent = formatPrice(product.price_wholesale);
  document.getElementById("quick-view-product-link").href = `product.html?slug=${encodeURIComponent(product.slug)}`;
  document.getElementById("quick-view-whatsapp-link").href = whatsappUrl(product);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("quick-view-open");
}

function bindQuickView(products) {
  const modal = ensureQuickViewModal();
  modal.querySelectorAll("[data-close-quick-view]").forEach((el) => {
    el.onclick = closeQuickViewModal;
  });

  if (!quickViewEscapeBound) {
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeQuickViewModal();
      }
    });
    quickViewEscapeBound = true;
  }

  document.querySelectorAll("[data-quick-view]").forEach((button) => {
    button.onclick = () => {
      const slug = button.getAttribute("data-quick-view");
      const product = getProductBySlug(products, slug);
      if (product) {
        openQuickViewModal(product);
      }
    };
  });
}

function revealElement(element) {
  element.classList.add("is-visible");
}

function isElementInViewport(element) {
  const rect = element.getBoundingClientRect();
  const viewportHeight =
    window.innerHeight || document.documentElement.clientHeight;
  return rect.top < viewportHeight && rect.bottom > 0;
}

function bindRevealAnimations(root = document) {
  const revealElements = root.querySelectorAll(".reveal-on-scroll");
  if (!revealElements.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(revealElement);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, io) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px" }
  );

  revealElements.forEach((element) => {
    if (!element.dataset.revealBound) {
      element.dataset.revealBound = "1";
      if (isElementInViewport(element)) {
        revealElement(element);
      }
      observer.observe(element);
    }
  });

  // After layout, reveal any cards still stuck at opacity 0 (e.g. bottom grid row).
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      revealElements.forEach((element) => {
        if (!element.classList.contains("is-visible") && isElementInViewport(element)) {
          revealElement(element);
        }
      });
    });
  });
}

function renderSiteHeader(activePage) {
  const pages = [
    { id: "home", href: "index.html", labelKey: "home" },
    { id: "shop", href: "shop.html", labelKey: "shop" },
  ];
  const nav = pages
    .map((p) => {
      const active = p.id === activePage ? " is-active" : "";
      return `<a class="nav-link${active}" href="${p.href}">${t(p.labelKey)}</a>`;
    })
    .join("");
  return `
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="logo" href="index.html">
          <span class="logo__mark">★</span>
          <span class="logo__text">
            <strong>${t("brand")}</strong>
            <small>${t("prototype")}</small>
          </span>
        </a>
        <nav class="site-nav" aria-label="Main">${nav}</nav>
        <div class="site-header__actions">
          <button type="button" class="lang-toggle" id="lang-toggle" aria-label="Switch language">
            ${currentLang === "en" ? "عربي" : "EN"}
          </button>
        </div>
      </div>
    </header>
  `;
}

function renderSiteFooter() {
  return `
    <footer class="site-footer">
      <div class="container site-footer__grid">
        <div>
          <p class="site-footer__brand">${t("brand")}</p>
          <p class="site-footer__muted">${t("tagline")}</p>
          <p class="site-footer__address">${t("address")}</p>
        </div>
        <div class="site-footer__contact">
          <p class="site-footer__label">${t("contactUs")}</p>
          <a class="btn btn--primary btn--sm" href="${whatsappGeneralUrl()}" target="_blank" rel="noopener">${t("addWhatsApp")}</a>
          <p class="site-footer__muted site-footer__cod">${t("cod")}</p>
        </div>
      </div>
      <p class="site-footer__copy container">© ${new Date().getFullYear()} ${t("brand")}</p>
    </footer>
  `;
}

function bindLangToggle() {
  const toggle = document.getElementById("lang-toggle");
  if (!toggle) {
    return;
  }
  toggle.addEventListener("click", () => {
    setLang(currentLang === "en" ? "ar" : "en");
    window.location.reload();
  });
}

function initPage(activePage, renderFn) {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  if (headerEl) {
    headerEl.innerHTML = renderSiteHeader(activePage);
  }
  if (footerEl) {
    footerEl.innerHTML = renderSiteFooter();
  }
  bindLangToggle();
  renderFn()
    .then(() => {
      bindRevealAnimations();
    })
    .catch((err) => {
      const main = document.getElementById("main");
      if (main) {
        main.innerHTML = `<p class="error">Failed to load catalog. Run a local server from the project root.</p>`;
      }
      console.error(err);
    });
}
