
/* ==========================================
   ELCARTHAGI
   PREMIUM STREETWEAR — APPLICATION
========================================== */

"use strict";

/* ==========================================
   CONFIGURATION
========================================== */

const CONFIG = window.ELCARTHAGI_CONFIG || {};

const STORAGE = {
  cart: "elcarthagi_cart",
  orders: "elcarthagi_orders",
  language: "elcarthagi_language"
};

const CURRENCY = "TND";
const PRODUCTS_PER_PAGE = 8;

/*
  Replace demo products with your real products.
  Use real product photos and actual prices before launch.
*/

const PRODUCTS = [
  {
    id: "ELC001",
    name: "Classic Identity Tee",
    category: "tshirts",
    price: 45,
    image: "",
    badge: "ESSENTIAL",
    description: "Classic streetwear t-shirt"
  },
  {
    id: "ELC002",
    name: "Carthage Edition",
    category: "tshirts",
    price: 55,
    image: "",
    badge: "NEW",
    description: "Inspired by Carthaginian heritage"
  },
  {
    id: "ELC003",
    name: "Urban Training Set",
    category: "sportswear",
    price: 85,
    image: "",
    badge: "SPORT",
    description: "Modern sportswear"
  },
  {
    id: "ELC004",
    name: "Essential Hoodie",
    category: "hoodies",
    price: 95,
    image: "",
    badge: "",
    description: "Premium everyday hoodie"
  },
  {
    id: "ELC005",
    name: "Minimal Street Tee",
    category: "tshirts",
    price: 49,
    image: "",
    badge: "",
    description: "Minimal everyday design"
  },
  {
    id: "ELC006",
    name: "Performance Training Tee",
    category: "sportswear",
    price: 60,
    image: "",
    badge: "SPORT",
    description: "Performance-inspired design"
  },
  {
    id: "ELC007",
    name: "Everyday Cap",
    category: "accessories",
    price: 35,
    image: "",
    badge: "",
    description: "Streetwear accessory"
  },
  {
    id: "ELC008",
    name: "Custom Identity Tee",
    category: "custom",
    price: 65,
    image: "",
    badge: "CUSTOM",
    description: "Personalized t-shirt"
  }
];

/* ==========================================
   TRANSLATIONS
========================================== */

const TRANSLATIONS = {
  en: {
    announcement: "DISCOVER THE NEW ELCARTHAGI COLLECTION",
    home: "Home",
    shop: "Shop",
    collections: "Collections",
    customize: "Customize",
    collaborations: "Collaborations",
    about: "Our Story",

    searchPlaceholder: "Search products...",

    heroLabel: "ROOTED IN HISTORY. MADE FOR TODAY.",
    heroTitle: "WEAR YOUR IDENTITY.",
    heroDescription: "More than clothing. A statement of culture, individuality and modern expression.",
    shopNow: "EXPLORE COLLECTION",
    designNow: "CREATE YOUR DESIGN",

    categoriesTitle: "Find Your Style",
    categoriesDescription: "Discover pieces made to express who you are.",
    tshirts: "T-Shirts",
    sportswear: "Sportswear",
    customTshirts: "Custom Designs",
    hoodies: "Hoodies",
    accessories: "Accessories",

    shopTitle: "Latest Collection",
    shopDescription: "Explore our latest pieces.",
    all: "All",
    sortDefault: "Featured",
    priceLow: "Price: Low to High",
    priceHigh: "Price: High to Low",
    newest: "Newest",
    loadMore: "LOAD MORE",

    customTitle: "Create Your Own",
    customDescription: "Turn your idea into a personal design.",
    chooseColor: "Choose Color",
    chooseSize: "Choose Size",
    uploadDesign: "Upload Your Design",
    addText: "Add Text",
    designPosition: "Design Position",
    addCustomCart: "ADD CUSTOM DESIGN TO BAG",

    collabTitle: "Ideas Have No Borders.",
    collabDescription: "We believe in creativity, community and meaningful collaborations.",
    collabText: "Artists, designers and creators — let's build something together.",
    contactUs: "LET'S COLLABORATE",

    aboutTitle: "Inspired by Carthage.",
    aboutDescription: "ELCARTHAGI brings heritage and contemporary streetwear together. A brand built around identity, creativity and self-expression.",

    newsletterTitle: "Be Part of the Story.",
    newsletterDescription: "Get updates about new collections and releases.",
    subscribe: "SUBSCRIBE",

    cartTitle: "Your Bag",
    emptyCart: "Your bag is empty.",
    total: "Total",
    shippingNote: "Shipping calculated separately.",
    checkout: "PROCEED TO CHECKOUT",

    checkoutTitle: "Complete Your Order",
    fullName: "Full Name",
    phone: "Phone Number",
    email: "Email",
    address: "Address",
    city: "City",
    notes: "Order Notes",
    paymentTitle: "Payment Method",
    orderTotal: "Order Total",
    placeOrder: "CONFIRM ORDER",
    secureNote: "Payment will be processed through the official payment channel once connected.",

    successTitle: "Thank You!",
    successDescription: "Your order has been received.",
    orderNumber: "Order Number:",
    continueShopping: "CONTINUE SHOPPING",

    footerDescription: "Rooted in heritage. Designed for today.",
    quickLinks: "Explore",
    customerService: "Connect",
    rights: "ALL RIGHTS RESERVED.",

    addToCart: "ADD TO BAG",
    added: "ADDED TO BAG",
    remove: "REMOVE",
    quantity: "Quantity",
    outOfStock: "Unavailable",
    emptySearch: "No products found.",
    newsletterNotConnected: "Newsletter service is not connected yet.",
    cartEmptyAlert: "Your bag is empty.",
    orderError: "Something went wrong. Please try again.",
    orderSavedLocal: "Order saved on this device only. It has not been sent to the store.",
    orderSent: "Your order has been sent to the store.",
    invalidPhone: "Please enter a valid phone number.",
    designRequired: "Please upload a design or enter custom text.",
    requiredFields: "Please complete all required fields.",
    supabaseError: "Could not send the order. Please try again.",
    customProduct: "Custom T-Shirt",
    color: "Color",
    size: "Size",
    design: "Design",
    position: "Position",
    center: "Center",
    left: "Left Chest",
    back: "Back",
    black: "Black",
    white: "White",
    grey: "Grey",
    beige: "Beige"
  },

  ar: {
    announcement: "اكتشفوا مجموعة ELCARTHAGI الجديدة",
    home: "الرئيسية",
    shop: "المتجر",
    collections: "المجموعات",
    customize: "خصص تصميمك",
    collaborations: "التعاونات",
    about: "قصتنا",

    searchPlaceholder: "ابحث عن المنتجات...",

    heroLabel: "جذور من التاريخ. تصميم للحاضر.",
    heroTitle: "ارتدِ هويتك.",
    heroDescription: "ليست مجرد ملابس، بل تعبير عن الثقافة والهوية والأسلوب العصري.",
    shopNow: "اكتشف المجموعة",
    designNow: "اصنع تصميمك",

    categoriesTitle: "اكتشف أسلوبك",
    categoriesDescription: "قطع تعبر عن شخصيتك.",
    tshirts: "قمصان",
    sportswear: "ملابس رياضية",
    customTshirts: "تصاميم مخصصة",
    hoodies: "هوديز",
    accessories: "إكسسوارات",

    shopTitle: "أحدث المجموعة",
    shopDescription: "اكتشف أحدث منتجاتنا.",
    all: "الكل",
    sortDefault: "المميزة",
    priceLow: "السعر: من الأقل",
    priceHigh: "السعر: من الأعلى",
    newest: "الأحدث",
    loadMore: "عرض المزيد",

    customTitle: "اصنع تصميمك الخاص",
    customDescription: "حوّل فكرتك إلى تصميم شخصي.",
    chooseColor: "اختر اللون",
    chooseSize: "اختر المقاس",
    uploadDesign: "ارفع تصميمك",
    addText: "أضف نصاً",
    designPosition: "مكان التصميم",
    addCustomCart: "أضف التصميم إلى السلة",

    collabTitle: "الإبداع بلا حدود.",
    collabDescription: "نؤمن بالإبداع والمجتمع والتعاون الحقيقي.",
    collabText: "فنانون ومصممون ومبدعون، لنبنِ شيئاً معاً.",
    contactUs: "تعاون معنا",

    aboutTitle: "مستوحاة من قرطاج.",
    aboutDescription: "تجمع ELCARTHAGI بين التراث والملابس العصرية. علامة مبنية على الهوية والإبداع والتعبير عن الذات.",

    newsletterTitle: "كن جزءاً من الحكاية.",
    newsletterDescription: "احصل على آخر أخبار المجموعات والإصدارات.",
    subscribe: "اشترك",

    cartTitle: "سلة المشتريات",
    emptyCart: "سلتك فارغة.",
    total: "المجموع",
    shippingNote: "يتم احتساب التوصيل بشكل منفصل.",
    checkout: "إتمام الطلب",

    checkoutTitle: "أكمل طلبك",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    address: "العنوان",
    city: "المدينة",
    notes: "ملاحظات الطلب",
    paymentTitle: "طريقة الدفع",
    orderTotal: "المجموع النهائي",
    placeOrder: "تأكيد الطلب",
    secureNote: "سيتم الدفع عبر القناة الرسمية بعد ربط خدمة الدفع.",

    successTitle: "شكراً لك!",
    successDescription: "تم استلام طلبك.",
    orderNumber: "رقم الطلب:",
    continueShopping: "مواصلة التسوق",

    footerDescription: "جذور من التراث. تصميم للحاضر.",
    quickLinks: "اكتشف",
    customerService: "تواصل معنا",
    rights: "جميع الحقوق محفوظة.",

    addToCart: "أضف إلى السلة",
    added: "تمت الإضافة",
    remove: "حذف",
    quantity: "الكمية",
    outOfStock: "غير متوفر",
    emptySearch: "لم يتم العثور على منتجات.",
    newsletterNotConnected: "خدمة النشرة البريدية غير مربوطة بعد.",
    cartEmptyAlert: "السلة فارغة.",
    orderError: "حدث خطأ. حاول مجدداً.",
    orderSavedLocal: "تم حفظ الطلب على هذا الجهاز فقط، ولم يتم إرساله إلى المتجر.",
    orderSent: "تم إرسال طلبك إلى المتجر.",
    invalidPhone: "يرجى إدخال رقم هاتف صحيح.",
    designRequired: "يرجى رفع تصميم أو كتابة نص.",
    requiredFields: "يرجى إكمال البيانات المطلوبة.",
    supabaseError: "تعذر إرسال الطلب. حاول مجدداً.",
    customProduct: "قميص بتصميم خاص",
    color: "اللون",
    size: "المقاس",
    design: "التصميم",
    position: "المكان",
    center: "الوسط",
    left: "جهة الصدر",
    back: "الخلف",
    black: "أسود",
    white: "أبيض",
    grey: "رمادي",
    beige: "بيج"
  }
};

/* ==========================================
   HELPERS
========================================== */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

function getStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Storage error:", error);
  }
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function formatPrice(price) {
  return `${Number(price).toFixed(3)} ${CURRENCY}`;
}

function createOrderNumber() {
  return "ELC-" + Date.now().toString().slice(-9);
}

function notify(message) {
  alert(message);
}

function translate(key) {
  return TRANSLATIONS[state.language]?.[key] ||
         TRANSLATIONS.en[key] ||
         key;
}

/* ==========================================
   APPLICATION STATE
========================================== */

const state = {
  language: getStorage(STORAGE.language, "en"),
  cart: getStorage(STORAGE.cart, []),
  filter: "all",
  search: "",
  sort: "default",
  visibleProducts: PRODUCTS_PER_PAGE,
  designImage: null
};

/* ==========================================
   LANGUAGE
========================================== */

function applyLanguage() {
  const lang = state.language;
  const dictionary = TRANSLATIONS[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.dir = lang === "ar" ? "rtl" : "ltr";

  const languageButton = $("#languageToggle");

  if (languageButton) {
    languageButton.textContent = lang === "en" ? "AR" : "EN";
  }

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  $$("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;

    if (dictionary[key]) {
      element.placeholder = dictionary[key];
    }
  });

  renderProducts();
  renderCart();
}

function toggleLanguage() {
  state.language = state.language === "en" ? "ar" : "en";

  setStorage(STORAGE.language, state.language);
  applyLanguage();
}

/* ==========================================
   MOBILE NAVIGATION
========================================== */

function setupNavigation() {
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");

  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");
    menuToggle.classList.toggle("active");

    menuToggle.setAttribute(
      "aria-expanded",
      mainNav.classList.contains("active")
    );
  });

  $$(".main-nav a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ==========================================
   SEARCH
========================================== */

function setupSearch() {
  const searchToggle = $("#searchToggle");
  const searchSection = $("#searchSection");
  const searchClose = $("#searchClose");
  const searchInput = $("#searchInput");

  if (!searchToggle || !searchSection) return;

  searchToggle.addEventListener("click", () => {
    searchSection.hidden = false;
    searchInput?.focus();
  });

  searchClose?.addEventListener("click", () => {
    searchSection.hidden = true;

    if (searchInput) {
      searchInput.value = "";
      state.search = "";
      renderProducts();
    }
  });

  searchInput?.addEventListener("input", event => {
    state.search = event.target.value.trim().toLowerCase();
    state.visibleProducts = PRODUCTS_PER_PAGE;
    renderProducts();
  });
}

/* ==========================================
   PRODUCTS
========================================== */

function getFilteredProducts() {
  let products = [...PRODUCTS];

  if (state.filter !== "all") {
    products = products.filter(
      product => product.category === state.filter
    );
  }

  if (state.search) {
    products = products.filter(product => {
      const searchable = [
        product.name,
        product.category,
        product.description
      ].join(" ").toLowerCase();

      return searchable.includes(state.search);
    });
  }

  if (state.sort === "price-low") {
    products.sort((a, b) => a.price - b.price);
  }

  if (state.sort === "price-high") {
    products.sort((a, b) => b.price - a.price);
  }

  if (state.sort === "newest") {
    products.reverse();
  }

  return products;
}

function renderProducts() {
  const grid = $("#productsGrid");
  const loadMore = $("#loadMoreProducts");

  if (!grid) return;

  const products = getFilteredProducts();
  const visible = products.slice(0, state.visibleProducts);

  if (!visible.length) {
    grid.innerHTML = `
      <p class="empty-products">
        ${escapeHTML(translate("emptySearch"))}
      </p>
    `;

    if (loadMore) loadMore.hidden = true;
    return;
  }

  grid.innerHTML = visible.map(product => {
    const imageHTML = product.image
      ? `<img src="${escapeHTML(product.image)}"
              alt="${escapeHTML(product.name)}"
              loading="lazy">`
      : `<div class="product-placeholder">ELCARTHAGI</div>`;

    return `
      <article class="product-card">
        <div class="product-image">
          ${product.badge
            ? `<span class="product-badge">${escapeHTML(product.badge)}</span>`
            : ""}
          ${imageHTML}
        </div>

        <div class="product-info">
          <p class="product-category">
            ${escapeHTML(translate(product.category))}
          </p>

          <h3 class="product-title">
            ${escapeHTML(product.name)}
          </h3>

          <p class="product-price">
            ${formatPrice(product.price)}
          </p>

          <div class="product-actions">
            <button
              class="product-add-btn"
              data-add-product="${escapeHTML(product.id)}"
              type="button">
              ${escapeHTML(translate("addToCart"))}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  if (loadMore) {
    loadMore.hidden = products.length <= state.visibleProducts;
    loadMore.textContent = translate("loadMore");
  }
}

function setupProductFilters() {
  $$(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      state.visibleProducts = PRODUCTS_PER_PAGE;

      $$(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn === button);
      });

      renderProducts();
    });
  });

  $$("[data-category-filter]").forEach(button => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.categoryFilter;
      state.visibleProducts = PRODUCTS_PER_PAGE;

      $$(".filter-btn").forEach(btn => {
        btn.classList.toggle(
          "active",
          btn.dataset.filter === state.filter
        );
      });

      $("#shop")?.scrollIntoView({ behavior: "smooth" });
      renderProducts();
    });
  });

  $("#sortProducts")?.addEventListener("change", event => {
    state.sort = event.target.value;
    renderProducts();
  });

  $("#loadMoreProducts")?.addEventListener("click", () => {
    state.visibleProducts += PRODUCTS_PER_PAGE;
    renderProducts();
  });

  $("#productsGrid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-add-product]");

    if (!button) return;

    addToCart(button.dataset.addProduct);
  });
}

/* ==========================================
   SHOPPING CART
========================================== */

function saveCart() {
  setStorage(STORAGE.cart, state.cart);
}

function addToCart(productId, customData = null) {
  let product;

  if (customData) {
    product = {
      id: productId,
      name: translate("customProduct"),
      category: "custom",
      price: customData.price,
      image: "",
      custom: customData
    };
  } else {
    product = PRODUCTS.find(item => item.id === productId);
  }

  if (!product) return;

  const existing = state.cart.find(
    item => item.cartId === productId
  );

  if (existing && !customData) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      cartId: productId,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || "",
      quantity: 1,
      custom: customData
    });
  }

  saveCart();
  renderCart();
  openCart();
}

function removeFromCart(cartId) {
  state.cart = state.cart.filter(
    item => item.cartId !== cartId
  );

  saveCart();
  renderCart();
}

function changeQuantity(cartId, change) {
  const item = state.cart.find(
    product => product.cartId === cartId
  );

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(cartId);
    return;
  }

  saveCart();
  renderCart();
}

function getCartTotal() {
  return state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

function renderCart() {
  const cartItems = $("#cartItems");
  const cartCount = $("#cartCount");
  const cartTotal = $("#cartTotal");
  const checkoutTotal = $("#checkoutTotal");

  const count = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cartCount) cartCount.textContent = count;

  if (cartTotal) {
    cartTotal.textContent = formatPrice(getCartTotal());
  }

  if (checkoutTotal) {
    checkoutTotal.textContent = formatPrice(getCartTotal());
  }

  if (!cartItems) return;

  if (!state.cart.length) {
    cartItems.innerHTML = `
      <p>${escapeHTML(translate("emptyCart"))}</p>
    `;
    return;
  }

  cartItems.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      ${
        item.image
          ? `<img class="cart-item-image"
                  src="${escapeHTML(item.image)}"
                  alt="${escapeHTML(item.name)}">`
          : `<div class="cart-item-image"></div>`
      }

      <div>
        <h4>${escapeHTML(item.name)}</h4>

        <p>${formatPrice(item.price)}</p>

        ${
          item.custom
            ? `<p>${escapeHTML(item.custom.color)} / ${escapeHTML(item.custom.size)}</p>`
            : ""
        }

        <div class="cart-quantity">
          <button type="button"
            data-quantity="${escapeHTML(item.cartId)}"
            data-change="-1">−</button>

          <span>${item.quantity}</span>

          <button type="button"
            data-quantity="${escapeHTML(item.cartId)}"
            data-change="1">+</button>
        </div>
      </div>

      <button
        type="button"
        data-remove="${escapeHTML(item.cartId)}"
        aria-label="${escapeHTML(translate("remove"))}">
        ✕
      </button>
    </div>
  `).join("");
}

function openCart() {
  const drawer = $("#cartDrawer");
  const overlay = $("#cartOverlay");

  if (!drawer || !overlay) return;

  overlay.hidden = false;

  requestAnimationFrame(() => {
    drawer.classList.add("open");
    overlay.classList.add("open");
  });

  document.body.style.overflow = "hidden";
}

function closeCart() {
  const drawer = $("#cartDrawer");
  const overlay = $("#cartOverlay");

  drawer?.classList.remove("open");
  overlay?.classList.remove("open");

  document.body.style.overflow = "";

  setTimeout(() => {
    if (overlay && !overlay.classList.contains("open")) {
      overlay.hidden = true;
    }
  }, 350);
}

function setupCart() {
  $("#cartToggle")?.addEventListener("click", openCart);
  $("#cartClose")?.addEventListener("click", closeCart);
  $("#cartOverlay")?.addEventListener("click", closeCart);

  $("#cartItems")?.addEventListener("click", event => {
    const removeButton = event.target.closest("[data-remove]");
    const quantityButton = event.target.closest("[data-quantity]");

    if (removeButton) {
      removeFromCart(removeButton.dataset.remove);
    }

    if (quantityButton) {
      changeQuantity(
        quantityButton.dataset.quantity,
        Number(quantityButton.dataset.change)
      );
    }
  });
}

/* ==========================================
   CUSTOM DESIGN
========================================== */

function setupCustomizer() {
  const form = $("#customizerForm");
  const color = $("#shirtColor");
  const text = $("#customText");
  const textPreview = $("#customTextPreview");
  const shirt = $("#shirtBaseImage");
  const upload = $("#designUpload");
  const position = $("#designPosition");
  const preview = $("#designPreview");

  if (!form || !shirt) return;

  const colors = {
    black: "#222222",
    white: "#ffffff",
    grey: "#999999",
    beige: "#d9c8ad"
  };

  function updatePreview() {
    shirt.style.background = colors[color?.value] || colors.black;

    if (textPreview) {
      textPreview.textContent = text?.value || "";

      textPreview.style.color =
        color?.value === "white" || color?.value === "beige"
          ? "#111111"
          : "#ffffff";
    }

    if (preview) {
      preview.classList.remove("position-left", "position-back");
      preview.classList.add(`position-${position?.value || "center"}`);
    }
  }

  color?.addEventListener("change", updatePreview);
  text?.addEventListener("input", updatePreview);
  position?.addEventListener("change", updatePreview);

  upload?.addEventListener("change", event => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      notify("Please select an image file.");
      upload.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      notify("Maximum image size is 5 MB.");
      upload.value = "";
      return;
    }

    if (state.designImage) {
      URL.revokeObjectURL(state.designImage);
    }

    state.designImage = URL.createObjectURL(file);

    let image = $("#uploadedDesignPreview");

    if (!image) {
      image = document.createElement("img");
      image.id = "uploadedDesignPreview";
      image.alt = "Your uploaded design";
      image.style.cssText = `
        position:absolute;
        width:100px;
        height:100px;
        object-fit:contain;
        z-index:3;
        pointer-events:none;
      `;

      preview?.appendChild(image);
    }

    image.src = state.designImage;
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const customText = text?.value.trim() || "";
    const hasImage = Boolean(state.designImage);

    if (!customText && !hasImage) {
      notify(translate("designRequired"));
      return;
    }

    const customData = {
      color: color?.value || "black",
      size: $("#shirtSize")?.value || "M",
      text: customText,
      image: null,
      position: position?.value || "center",
      price: 65
    };

    /*
      Note:
      Object URLs cannot be reused after page reload.
      Uploads must be transferred to storage before
      connecting custom designs to real orders.
    */

    const customId = "CUSTOM-" + Date.now();

    addToCart(customId, customData);

    form.reset();

    if (textPreview) textPreview.textContent = "";

    const uploaded = $("#uploadedDesignPreview");
    uploaded?.remove();

    if (state.designImage) {
      URL.revokeObjectURL(state.designImage);
      state.designImage = null;
    }

    updatePreview();
  });

  updatePreview();
}

/* ==========================================
   CHECKOUT
========================================== */

function openCheckout() {
  if (!state.cart.length) {
    notify(translate("cartEmptyAlert"));
    return;
  }

  closeCart();

  const section = $("#checkoutSection");

  if (section) {
    section.hidden = false;
    document.body.style.overflow = "hidden";
  }

  renderCart();
}

function closeCheckout() {
  const section = $("#checkoutSection");

  if (section) section.hidden = true;

  document.body.style.overflow = "";
}

function getCustomerData() {
  return {
    name: $("#customerName")?.value.trim() || "",
    phone: $("#customerPhone")?.value.trim() || "",
    email: $("#customerEmail")?.value.trim() || "",
    address: $("#customerAddress")?.value.trim() || "",
    city: $("#customerCity")?.value.trim() || "",
    notes: $("#orderNotes")?.value.trim() || "",
    payment: $('input[name="payment"]:checked')?.value || ""
  };
}

function validateCustomer(data) {
  if (
    !data.name ||
    !data.phone ||
    !data.address ||
    !data.city ||
    !data.payment
  ) {
    notify(translate("requiredFields"));
    return false;
  }

  const digits = data.phone.replace(/\D/g, "");

  if (digits.length < 8 || digits.length > 15) {
    notify(translate("invalidPhone"));
    return false;
  }

  return true;
}

function buildOrder(data) {
  return {
    order_number: createOrderNumber(),
    customer_name: data.name,
    phone: data.phone,
    email: data.email,
    address: data.address,
    city: data.city,
    notes: data.notes,
    payment_method: data.payment,
    items: state.cart.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      custom: item.custom || null
    })),
    total: getCartTotal(),
    status: "pending",
    created_at: new Date().toISOString()
  };
}

/* ==========================================
   OPTIONAL SUPABASE CONNECTION
========================================== */

async function sendOrderToSupabase(order) {
  const url = CONFIG.SUPABASE_URL;
  const key = CONFIG.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return {
      success: false,
      localOnly: true
    };
  }

  const endpoint = `${url.replace(/\/$/, "")}/rest/v1/orders`;

  const response = await fetch(endpoint, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      "apikey": key,
      "Authorization": `Bearer ${key}`,
      "Prefer": "return=representation"
    },

    body: JSON.stringify(order)
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Supabase order error:", error);

    throw new Error("Supabase request failed");
  }

  return {
    success: true,
    data: await response.json()
  };
}

async function submitOrder(event) {
  event.preventDefault();

  if (!state.cart.length) {
    notify(translate("cartEmptyAlert"));
    return;
  }

  const data = getCustomerData();

  if (!validateCustomer(data)) return;

  const order = buildOrder(data);
  const button = $("#placeOrderBtn");

  if (button) {
    button.disabled = true;
    button.textContent = state.language === "ar"
      ? "جارٍ إرسال الطلب..."
      : "SENDING ORDER...";
  }

  try {
    const result = await sendOrderToSupabase(order);

    if (result.localOnly) {
      const previousOrders = getStorage(STORAGE.orders, []);

      previousOrders.push(order);
      setStorage(STORAGE.orders, previousOrders);

      showOrderSuccess(
        order.order_number,
        translate("orderSavedLocal")
      );

    } else {
      showOrderSuccess(
        order.order_number,
        translate("orderSent")
      );
    }

    state.cart = [];
    saveCart();
    renderCart();

    $("#checkoutForm")?.reset();

  } catch (error) {
    console.error(error);
    notify(translate("supabaseError"));

  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = translate("placeOrder");
    }
  }
}

function showOrderSuccess(orderNumber, message) {
  closeCheckout();

  const success = $("#orderSuccess");

  if (success) {
    success.hidden = false;
    success.dataset.message = message;
  }

  const number = $("#orderNumber");

  if (number) {
    number.textContent = orderNumber;
  }

  const description = $("#orderSuccess p");

  if (description) {
    description.textContent = message;
  }

  document.body.style.overflow = "hidden";
}

function setupCheckout() {
  $("#checkoutToggle")?.addEventListener("click", openCheckout);
  $("#checkoutClose")?.addEventListener("click", closeCheckout);
  $("#checkoutForm")?.addEventListener("submit", submitOrder);

  $("#continueShopping")?.addEventListener("click", () => {
    $("#orderSuccess").hidden = true;
    document.body.style.overflow = "";
    $("#shop")?.scrollIntoView({ behavior: "smooth" });
  });
}

/* ==========================================
   NEWSLETTER
========================================== */

function setupNewsletter() {
  $("#newsletterForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const email = $("#newsletterEmail")?.value.trim();

    if (!email) return;

    /*
      Connect a newsletter provider or backend here.
      This demo does not subscribe users remotely.
    */

    notify(translate("newsletterNotConnected"));

    event.target.reset();
  });
}

/* ==========================================
   FOOTER
========================================== */

function setupFooter() {
  const year = $("#currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  $("#backToTop")?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* ==========================================
   KEYBOARD / ESCAPE
========================================== */

function setupKeyboard() {
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    closeCart();
    closeCheckout();

    const searchSection = $("#searchSection");

    if (searchSection) {
      searchSection.hidden = true;
    }

    $("#mainNav")?.classList.remove("active");
  });
}

/* ==========================================
   INITIALIZATION
========================================== */

function initializeApp() {
  /*
    Initialize visibility.
  */

  $("#checkoutSection") && ($("#checkoutSection").hidden = true);
  $("#orderSuccess") && ($("#orderSuccess").hidden = true);
  $("#searchSection") && ($("#searchSection").hidden = true);
  $("#cartOverlay") && ($("#cartOverlay").hidden = true);

  /*
    Initialize all features.
  */

  applyLanguage();

  setupNavigation();
  setupSearch();
  setupProductFilters();
  setupCart();
  setupCustomizer();
  setupCheckout();
  setupNewsletter();
  setupFooter();
  setupKeyboard();

  renderProducts();
  renderCart();

  console.log("ELCARTHAGI application initialized.");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}
