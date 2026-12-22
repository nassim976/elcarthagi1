
/* =====================================================
   ELCARTHAGI — STORE APPLICATION
   Images: images/img1.jpg ... images/img9.jpg
   ===================================================== */

"use strict";

/* =====================================================
   1. STORE SETTINGS
===================================================== */

const STORE = {
  currency: "TND",
  storageCart: "elcarthagi_cart",
  storageOrders: "elcarthagi_orders",
  storageLanguage: "elcarthagi_language",
  whatsappNumber: "" // أضف رقم واتساب المتجر لاحقاً مع رمز الدولة
};

/*
  ضع أسماء المنتجات وأسعارها الحقيقية هنا.
  price: null يعني أن السعر لم يُحدد بعد.
*/

const PRODUCTS = [
  {
    id: "EC001",
    name: "ELCARTHAGI T-Shirt 01",
    nameAr: "تيشيرت ELCARTHAGI 01",
    category: "tshirts",
    price: null,
    image: "images/img4.jpg",
    description: "ELCARTHAGI streetwear collection.",
    descriptionAr: "من مجموعة ELCARTHAGI."
  },
  {
    id: "EC002",
    name: "ELCARTHAGI T-Shirt 02",
    nameAr: "تيشيرت ELCARTHAGI 02",
    category: "tshirts",
    price: null,
    image: "images/img5.jpg",
    description: "Designed for everyday streetwear.",
    descriptionAr: "تصميم مستوحى من ثقافة الشارع."
  },
  {
    id: "EC003",
    name: "ELCARTHAGI T-Shirt 03",
    nameAr: "تيشيرت ELCARTHAGI 03",
    category: "tshirts",
    price: null,
    image: "images/img6.jpg",
    description: "Discover the ELCARTHAGI identity.",
    descriptionAr: "اكتشف هوية ELCARTHAGI."
  },
  {
    id: "EC004",
    name: "ELCARTHAGI Sportswear 01",
    nameAr: "ملابس رياضية 01",
    category: "sportswear",
    price: null,
    image: "images/img7.jpg",
    description: "Sportswear collection.",
    descriptionAr: "من مجموعة الملابس الرياضية."
  },
  {
    id: "EC005",
    name: "ELCARTHAGI Hoodie 01",
    nameAr: "هودي ELCARTHAGI 01",
    category: "hoodies",
    price: null,
    image: "images/img8.jpg",
    description: "Premium streetwear hoodie.",
    descriptionAr: "هودي من مجموعة الملابس العصرية."
  },
  {
    id: "EC006",
    name: "ELCARTHAGI Collection 01",
    nameAr: "مجموعة ELCARTHAGI 01",
    category: "collections",
    price: null,
    image: "images/img9.jpg",
    description: "Selected ELCARTHAGI collection.",
    descriptionAr: "من مختارات مجموعة ELCARTHAGI."
  }
];


/* =====================================================
   2. TRANSLATIONS
===================================================== */

const TEXT = {
  en: {
    home: "Home",
    shop: "Shop",
    collections: "Collections",
    about: "About",
    contact: "Contact",
    search: "Search products...",
    add: "ADD TO CART",
    view: "VIEW PRODUCT",
    outOfPrice: "Price to be announced",
    selectSize: "Select size",
    quantity: "Quantity",
    cart: "Your Shopping Bag",
    emptyCart: "Your shopping bag is empty.",
    subtotal: "Subtotal",
    checkout: "PROCEED TO CHECKOUT",
    continue: "Continue shopping",
    remove: "Remove",
    product: "Product",
    size: "Size",
    total: "Total",
    customer: "Customer information",
    fullName: "Full name",
    phone: "Phone number",
    email: "Email address",
    address: "Full address",
    city: "City",
    notes: "Order notes (optional)",
    payment: "Payment method",
    d17: "D17",
    flouci: "Flouci",
    confirm: "CONFIRM ORDER",
    success: "Thank you for your order!",
    successText: "Your order has been recorded.",
    reference: "Order reference",
    required: "Please complete all required fields.",
    priceMissing: "Please add the product prices before checkout.",
    chooseSize: "Please select a size.",
    orderEmpty: "Your cart is empty.",
    orderError: "Something went wrong. Please try again.",
    currency: "TND",
    all: "All products",
    noProducts: "No products found.",
    new: "NEW",
    filter: "FILTER",
    sort: "Sort by",
    featured: "Featured",
    lowHigh: "Price: Low to High",
    highLow: "Price: High to Low",
    newest: "Newest",
    orderNumber: "Order number"
  },

  ar: {
    home: "الرئيسية",
    shop: "المتجر",
    collections: "المجموعات",
    about: "من نحن",
    contact: "اتصل بنا",
    search: "ابحث عن منتج...",
    add: "أضف إلى السلة",
    view: "عرض المنتج",
    outOfPrice: "السعر سيحدد لاحقاً",
    selectSize: "اختر المقاس",
    quantity: "الكمية",
    cart: "سلة المشتريات",
    emptyCart: "سلة المشتريات فارغة.",
    subtotal: "المجموع",
    checkout: "متابعة الشراء",
    continue: "مواصلة التسوق",
    remove: "حذف",
    product: "المنتج",
    size: "المقاس",
    total: "الإجمالي",
    customer: "معلومات الحريف",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    address: "العنوان الكامل",
    city: "المدينة",
    notes: "ملاحظات الطلب (اختياري)",
    payment: "طريقة الدفع",
    d17: "D17",
    flouci: "Flouci",
    confirm: "تأكيد الطلب",
    success: "شكراً على طلبك!",
    successText: "تم تسجيل طلبك.",
    reference: "مرجع الطلب",
    required: "يرجى ملء جميع المعلومات المطلوبة.",
    priceMissing: "يرجى إضافة أسعار المنتجات قبل تأكيد الطلب.",
    chooseSize: "يرجى اختيار المقاس.",
    orderEmpty: "سلة المشتريات فارغة.",
    orderError: "حدث خطأ. حاول مرة أخرى.",
    currency: "د.ت",
    all: "كل المنتجات",
    noProducts: "لا توجد منتجات.",
    new: "جديد",
    filter: "تصفية",
    sort: "ترتيب حسب",
    featured: "المميزة",
    lowHigh: "السعر: من الأقل للأعلى",
    highLow: "السعر: من الأعلى للأقل",
    newest: "الأحدث",
    orderNumber: "رقم الطلب"
  }
};


/* =====================================================
   3. HELPERS
===================================================== */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

let language =
  localStorage.getItem(STORE.storageLanguage) || "ar";

let cart = loadStorage(STORE.storageCart, []);
let activeProduct = null;
let activeCategory = "all";
let currentSlide = 0;

function loadStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function t(key) {
  return TEXT[language][key] || key;
}

function money(value) {
  if (value === null || value === undefined) {
    return t("outOfPrice");
  }

  return `${Number(value).toFixed(2)} ${t("currency")}`;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function getProduct(id) {
  return PRODUCTS.find(product => product.id === id);
}

function getProductName(product) {
  return language === "ar" ? product.nameAr : product.name;
}

function getProductDescription(product) {
  return language === "ar"
    ? product.descriptionAr
    : product.description;
}

function scrollToShop() {
  $("#shop")?.scrollIntoView({ behavior: "smooth" });
}


/* =====================================================
   4. LANGUAGE SWITCHING
===================================================== */

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (TEXT[language][key]) {
      element.textContent = TEXT[language][key];
    }
  });

  $$("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;

    if (TEXT[language][key]) {
      element.placeholder = TEXT[language][key];
    }
  });

  const languageButton = $("#languageToggle");

  if (languageButton) {
    languageButton.textContent = language === "ar" ? "EN" : "AR";
  }

  renderProducts();
  renderCart();

  if (activeProduct) {
    openProduct(activeProduct.id, false);
  }

  updateHeroPagination();
}

function toggleLanguage() {
  language = language === "ar" ? "en" : "ar";

  localStorage.setItem(STORE.storageLanguage, language);
  applyLanguage();
}

$("#languageToggle")?.addEventListener("click", toggleLanguage);


/* =====================================================
   5. HERO GALLERY
===================================================== */

function setupGallery() {
  const gallery = $("#heroGallery");
  if (!gallery) return;

  const slides = $$(".hero-slide", gallery);

  if (!slides.length) return;

  slides.forEach((slide, index) => {
    const image = $("img", slide);

    if (image && !image.getAttribute("src")) {
      image.src = `images/img${index + 1}.jpg`;
    }

    slide.classList.toggle("active", index === 0);
  });

  currentSlide = 0;
  updateHeroPagination();

  const previous = $("#heroPrevious");
  const next = $("#heroNext");

  previous?.addEventListener("click", () => changeSlide(-1));
  next?.addEventListener("click", () => changeSlide(1));

  const pagination = $("#heroPagination");

  if (pagination && !pagination.children.length) {
    slides.forEach((_, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.setAttribute("aria-label", `Slide ${index + 1}`);

      button.addEventListener("click", () => {
        currentSlide = index;
        showSlide();
      });

      pagination.appendChild(button);
    });
  }

  if (slides.length > 1) {
    setInterval(() => changeSlide(1), 5000);
  }
}

function changeSlide(direction) {
  const slides = $$(".hero-slide", $("#heroGallery"));
  if (!slides.length) return;

  currentSlide =
    (currentSlide + direction + slides.length) % slides.length;

  showSlide();
}

function showSlide() {
  const slides = $$(".hero-slide", $("#heroGallery"));

  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === currentSlide);
  });

  updateHeroPagination();
}

function updateHeroPagination() {
  const pagination = $("#heroPagination");
  if (!pagination) return;

  [...pagination.children].forEach((button, index) => {
    button.classList.toggle("active", index === currentSlide);
  });
}


/* =====================================================
   6. PRODUCT CATALOG
===================================================== */

function renderProducts(list = PRODUCTS) {
  const grid = $("#productGrid");
  if (!grid) return;

  const searchValue =
    ($("#searchInput")?.value || "").trim().toLowerCase();

  let filtered = [...list];

  if (activeCategory !== "all") {
    filtered = filtered.filter(
      product => product.category === activeCategory
    );
  }

  if (searchValue) {
    filtered = filtered.filter(product => {
      const searchable = [
        product.name,
        product.nameAr,
        product.category,
        product.id
      ].join(" ").toLowerCase();

      return searchable.includes(searchValue);
    });
  }

  const sort = $("#sortProducts")?.value;

  if (sort === "low-high") {
    filtered.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  }

  if (sort === "high-low") {
    filtered.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
  }

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="no-products">
        <h3>${t("noProducts")}</h3>
      </div>
    `;
  } else {
    grid.innerHTML = filtered.map(product => `
      <article class="product-card" data-product="${escapeHTML(product.id)}">

        <button
          class="product-image"
          type="button"
          data-open-product="${escapeHTML(product.id)}"
          aria-label="${escapeHTML(getProductName(product))}"
        >
          <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(getProductName(product))}"
            loading="lazy"
            onerror="this.style.opacity='0.15'"
          >

          <span class="product-badge">${t("new")}</span>
        </button>

        <div class="product-info">
          <div>
            <h3>${escapeHTML(getProductName(product))}</h3>

            <p>${escapeHTML(product.category)}</p>

            <strong class="product-price">
              ${money(product.price)}
            </strong>
          </div>

          <button
            class="product-action"
            type="button"
            data-open-product="${escapeHTML(product.id)}"
            aria-label="${t("view")}"
          >+</button>
        </div>

      </article>
    `).join("");
  }

  const count = $("#productsCount");

  if (count) {
    count.textContent = `${filtered.length} ${t("product")}`;
  }
}

$("#productGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-open-product]");
  if (!button) return;

  openProduct(button.dataset.openProduct);
});


/* =====================================================
   7. CATEGORY FILTERS
===================================================== */

$("#categoryFilters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeCategory = button.dataset.filter || "all";

  $$("[data-filter]", $("#categoryFilters")).forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderProducts();
});

$$("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter || "all";
    renderProducts();
  });
});


/* =====================================================
   8. SEARCH
===================================================== */

$("#searchToggle")?.addEventListener("click", () => {
  const panel = $("#searchPanel");

  if (!panel) return;

  panel.hidden = !panel.hidden;

  if (!panel.hidden) {
    $("#searchInput")?.focus();
  }
});

$("#closeSearch")?.addEventListener("click", () => {
  const panel = $("#searchPanel");
  if (panel) panel.hidden = true;
});

$("#searchInput")?.addEventListener("input", () => {
  renderProducts();
});

$("#searchForm")?.addEventListener("submit", event => {
  event.preventDefault();
  scrollToShop();

  const panel = $("#searchPanel");
  if (panel) panel.hidden = true;
});


/* =====================================================
   9. SORTING
===================================================== */

$("#sortProducts")?.addEventListener("change", () => {
  renderProducts();
});


/* =====================================================
   10. PRODUCT DETAILS MODAL
===================================================== */

function openProduct(id, showModal = true) {
  const product = getProduct(id);
  if (!product) return;

  activeProduct = product;

  const modal = $("#productModal");
  if (!modal) return;

  const image = $("#modalProductImage");
  const name = $("#modalProductName");
  const price = $("#modalProductPrice");
  const description = $("#modalProductDescription");

  if (image) {
    image.src = product.image;
    image.alt = getProductName(product);
  }

  if (name) name.textContent = getProductName(product);
  if (price) price.textContent = money(product.price);

  if (description) {
    description.textContent = getProductDescription(product);
  }

  const sizeSelect = $("#productSize");

  if (sizeSelect) {
    sizeSelect.value = "";
  }

  const quantityInput = $("#productQuantity");

  if (quantityInput) {
    quantityInput.value = 1;
  }

  modal.hidden = !showModal;
}

function closeProductModal() {
  const modal = $("#productModal");
  if (modal) modal.hidden = true;

  activeProduct = null;
}

$("#productModal")?.addEventListener("click", event => {
  if (
    event.target === $("#productModal") ||
    event.target.closest(".modal-close")
  ) {
    closeProductModal();
  }
});


/* =====================================================
   11. SHOPPING CART
===================================================== */

function addToCart(product, size, quantity = 1) {
  if (!product) return;

  if (product.price === null || Number(product.price) <= 0) {
    alert(t("priceMissing"));
    return;
  }

  if (!size) {
    alert(t("chooseSize"));
    return;
  }

  const existing = cart.find(item =>
    item.id === product.id && item.size === size
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      size,
      quantity,
      price: Number(product.price)
    });
  }

  saveStorage(STORE.storageCart, cart);
  renderCart();
  closeProductModal();
  openCart();
}

$("#addToCartButton")?.addEventListener("click", () => {
  if (!activeProduct) return;

  const size = $("#productSize")?.value || "";
  const quantity = Math.max(
    1,
    parseInt($("#productQuantity")?.value || "1", 10)
  );

  addToCart(activeProduct, size, quantity);
});

function cartSubtotal() {
  return cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
}

function renderCart() {
  const container = $("#cartItems");
  if (!container) return;

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const countElement = $("#cartCount");
  if (countElement) countElement.textContent = count;

  const empty = $("#cartEmpty");
  const footer = $("#cartFooter");

  if (!cart.length) {
    container.innerHTML = "";

    if (empty) empty.hidden = false;
    if (footer) footer.hidden = true;

    updateCheckoutSummary();
    return;
  }

  if (empty) empty.hidden = true;
  if (footer) footer.hidden = false;

  container.innerHTML = cart.map((item, index) => {
    const product = getProduct(item.id);
    if (!product) return "";

    return `
      <article class="cart-item">

        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(getProductName(product))}"
        >

        <div>
          <h4>${escapeHTML(getProductName(product))}</h4>

          <p>${t("size")}: ${escapeHTML(item.size)}</p>

          <p>${t("quantity")}: ${item.quantity}</p>

          <strong class="cart-item-price">
            ${money(item.price * item.quantity)}
          </strong>

          <button
            type="button"
            class="cart-item-remove"
            data-remove-cart="${index}"
          >${t("remove")}</button>
        </div>

      </article>
    `;
  }).join("");

  const subtotal = $("#cartSubtotal");
  if (subtotal) subtotal.textContent = money(cartSubtotal());

  updateCheckoutSummary();
}

$("#cartItems")?.addEventListener("click", event => {
  const button = event.target.closest("[data-remove-cart]");
  if (!button) return;

  const index = Number(button.dataset.removeCart);

  cart.splice(index, 1);

  saveStorage(STORE.storageCart, cart);
  renderCart();
});

function openCart() {
  $("#cartDrawer")?.classList.add("active");
  $("#cartOverlay")?.classList.add("active");

  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("#cartDrawer")?.classList.remove("active");
  $("#cartOverlay")?.classList.remove("active");

  document.body.style.overflow = "";
}

$("#cartToggle")?.addEventListener("click", openCart);

$("#cartOverlay")?.addEventListener("click", closeCart);

$("#closeCart")?.addEventListener("click", closeCart);


/* =====================================================
   12. CHECKOUT
===================================================== */

function updateCheckoutSummary() {
  const itemsContainer = $("#checkoutItems");

  if (itemsContainer) {
    itemsContainer.innerHTML = cart.map(item => {
      const product = getProduct(item.id);
      if (!product) return "";

      return `
        <div class="checkout-item">
          <span>
            ${escapeHTML(getProductName(product))}
            × ${item.quantity}
          </span>

          <strong>${money(item.price * item.quantity)}</strong>
        </div>
      `;
    }).join("");
  }

  const total = $("#checkoutTotal");

  if (total) {
    total.textContent = money(cartSubtotal());
  }
}

function openCheckout() {
  if (!cart.length) {
    alert(t("orderEmpty"));
    return;
  }

  const hasMissingPrice = cart.some(item =>
    !Number.isFinite(item.price) || item.price <= 0
  );

  if (hasMissingPrice) {
    alert(t("priceMissing"));
    return;
  }

  closeCart();

  const checkout = $("#checkoutSection");

  if (checkout) {
    checkout.hidden = false;
    checkout.scrollIntoView({ behavior: "smooth" });
  }

  updateCheckoutSummary();
}

$("#checkoutButton")?.addEventListener("click", openCheckout);

$("#backToShop")?.addEventListener("click", () => {
  const checkout = $("#checkoutSection");

  if (checkout) checkout.hidden = true;

  scrollToShop();
});


/* =====================================================
   13. ORDER CONFIRMATION
===================================================== */

function getFieldValue(form, names) {
  for (const name of names) {
    const field = form.querySelector(
      `[name="${name}"], #${name}`
    );

    if (field && field.value.trim()) {
      return field.value.trim();
    }
  }

  return "";
}

function createOrderNumber() {
  return "EC-" + Date.now().toString().slice(-8);
}

function showOrderSuccess(order) {
  const success = $("#orderSuccess");

  if (!success) {
    alert(
      `${t("success")}\n${t("reference")}: ${order.number}`
    );
    return;
  }

  success.hidden = false;

  const reference = $("#orderReference");

  if (reference) {
    reference.textContent = `${t("reference")}: ${order.number}`;
  }

  const successText = $("#orderSuccess p");

  if (successText) {
    successText.textContent = t("successText");
  }
}

$("#checkoutForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;

  if (!cart.length) {
    alert(t("orderEmpty"));
    return;
  }

  if (cart.some(item => !item.price || item.price <= 0)) {
    alert(t("priceMissing"));
    return;
  }

  if (!form.reportValidity()) return;

  const payment = form.querySelector(
    'input[name="payment"]:checked, input[name="paymentMethod"]:checked'
  );

  if (!payment) {
    alert(t("payment"));
    return;
  }

  const customer = {
    name: getFieldValue(form, ["customerName", "fullName", "name"]),
    phone: getFieldValue(form, ["phone", "customerPhone"]),
    email: getFieldValue(form, ["email", "customerEmail"]),
    address: getFieldValue(form, ["address", "customerAddress"]),
    city: getFieldValue(form, ["city", "customerCity"]),
    notes: getFieldValue(form, ["notes", "orderNotes"])
  };

  const order = {
    number: createOrderNumber(),
    customer,
    payment: payment.value,
    items: [...cart],
    total: cartSubtotal(),
    date: new Date().toISOString(),
    status: "pending"
  };

  const orders = loadStorage(STORE.storageOrders, []);

  orders.push(order);

  saveStorage(STORE.storageOrders, orders);

  cart = [];
  saveStorage(STORE.storageCart, cart);

  renderCart();

  form.reset();

  const checkout = $("#checkoutSection");
  if (checkout) checkout.hidden = true;

  showOrderSuccess(order);

  /*
    الطلب محفوظ على جهاز الحريف فقط.
    لن يصلك الطلب إلى هاتفك أو قاعدة بياناتك
    إلا بعد ربط الموقع بخادم أو خدمة Backend.
  */
});


/* =====================================================
   14. CLOSE SUCCESS MESSAGE
===================================================== */

$("#closeSuccess")?.addEventListener("click", () => {
  const success = $("#orderSuccess");

  if (success) success.hidden = true;

  scrollToShop();
});


/* =====================================================
   15. MOBILE NAVIGATION
===================================================== */

$("#menuToggle")?.addEventListener("click", () => {
  $("#mainNavigation")?.classList.toggle("active");
});

$$(".main-navigation a").forEach(link => {
  link.addEventListener("click", () => {
    $("#mainNavigation")?.classList.remove("active");
  });
});


/* =====================================================
   16. CATEGORY LINKS
===================================================== */

$$("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.categoryLink || "all";
    renderProducts();
    scrollToShop();
  });
});


/* =====================================================
   17. KEYBOARD SUPPORT
===================================================== */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProductModal();

    $("#searchPanel")?.setAttribute("hidden", "");

    $("#mainNavigation")?.classList.remove("active");
  }
});


/* =====================================================
   18. INITIALIZE STORE
===================================================== */

function initializeStore() {
  setupGallery();
  applyLanguage();
  renderProducts();
  renderCart();

  const checkout = $("#checkoutSection");
  if (checkout) checkout.hidden = true;

  const success = $("#orderSuccess");
  if (success) success.hidden = true;

  const modal = $("#productModal");
  if (modal) modal.hidden = true;

  const search = $("#searchPanel");
  if (search) search.hidden = true;
}

document.addEventListener("DOMContentLoaded", initializeStore);
