
/* =========================================
   ELCARTHAGI — PREMIUM E-COMMERCE
   Arabic / English
   Cart / Products / Customizer / Orders
========================================= */

"use strict";

/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {
  currency: "TND",
  shipping: 7,
  productsPerPage: 8,

  // Add Supabase credentials later in config.js
  supabaseUrl: window.ELCARTHAGI_CONFIG?.supabaseUrl || "",
  supabaseKey: window.ELCARTHAGI_CONFIG?.supabaseKey || "",

  ordersTable: "orders",
  productsTable: "products"
};

/* =========================================
   TRANSLATIONS
========================================= */

const translations = {
  ar: {
    announcement: "ELCARTHAGI — ارتدِ هويتك",
    home: "الرئيسية",
    shop: "المتجر",
    collections: "المجموعات",
    customize: "صمم قميصك",
    collaborations: "التعاونات",
    about: "من نحن",
    searchPlaceholder: "ابحث عن منتج...",
    heroLabel: "أزياء الشارع الأصيلة",
    heroTitle: "ارتدِ هويتك. اصنع أسلوبك.",
    heroDescription: "اكتشف عالماً من الملابس المستوحاة من الهوية القرطاجية، حيث تلتقي الأصالة بالتصميم العصري.",
    shopNow: "تسوق الآن",
    designNow: "صمم قميصك",
    categoriesTitle: "اكتشف مجموعاتنا",
    categoriesDescription: "اختر أسلوبك واكتشف مجموعتك المفضلة.",
    tshirts: "القمصان",
    sportswear: "الملابس الرياضية",
    customTshirts: "قمصان مخصصة",
    hoodies: "هوديز",
    accessories: "الإكسسوارات",
    shopTitle: "اكتشف منتجاتنا",
    shopDescription: "قطع مختارة بعناية لتعبر عن شخصيتك.",
    all: "الكل",
    sortDefault: "ترتيب المنتجات",
    priceLow: "السعر: من الأقل",
    priceHigh: "السعر: من الأعلى",
    newest: "الأحدث",
    loadMore: "عرض المزيد",
    addToCart: "أضف إلى السلة",
    added: "تمت الإضافة",
    noProducts: "لا توجد منتجات حالياً.",
    noSearchResults: "لم يتم العثور على منتجات.",
    customTitle: "صمم قميصك الخاص",
    customDescription: "اختر اللون والمقاس، أضف تصميمك أو صورتك، واصنع قطعة فريدة تحمل بصمتك.",
    customFeature1: "اختيار لون القميص",
    customFeature2: "اختيار المقاس",
    customFeature3: "رفع صورتك أو تصميمك",
    customFeature4: "إضافة نص خاص بك",
    startDesign: "ابدأ التصميم",
    builderTitle: "أداة تخصيص القميص",
    builderDescription: "حول فكرتك إلى تصميم خاص بك.",
    chooseColor: "لون القميص",
    chooseSize: "المقاس",
    uploadDesign: "ارفع التصميم",
    addText: "أضف نصاً",
    designPosition: "مكان التصميم",
    addCustomCart: "أضف التصميم إلى السلة",
    collabTitle: "التعاونات والشراكات",
    collabDescription: "نؤمن بأن الإبداع يصبح أقوى عندما نتشارك الأفكار.",
    collabText: "هل لديك فكرة أو مشروع أو علامة تجارية؟ لنعمل معاً على صناعة شيء مختلف.",
    contactUs: "تواصل معنا",
    aboutTitle: "أكثر من مجرد ملابس",
    aboutDescription: "ELCARTHAGI علامة ملابس تجمع بين الإبداع والهوية والثقافة والتصميم العصري. نهدف إلى تقديم قطع تعبر عن الشخصية وتمنح كل شخص أسلوبه الخاص.",
    socialTitle: "تابع عالم ELCARTHAGI",
    cartTitle: "سلة المشتريات",
    emptyCart: "سلة المشتريات فارغة.",
    total: "المجموع",
    checkout: "متابعة الطلب",
    shippingNote: "تكلفة التوصيل تُحدد حسب المنطقة.",
    checkoutTitle: "إتمام الطلب",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    address: "العنوان",
    city: "المدينة",
    notes: "ملاحظات إضافية",
    paymentTitle: "طريقة الدفع",
    orderTotal: "إجمالي الطلب",
    placeOrder: "إرسال الطلب",
    secureNote: "سيتم تأكيد الطلب والدفع عبر القنوات الرسمية.",
    successTitle: "تم تسجيل طلبك!",
    successDescription: "شكراً لثقتك في ELCARTHAGI. سنتواصل معك لتأكيد الطلب.",
    orderNumber: "رقم الطلب:",
    continueShopping: "مواصلة التسوق",
    newsletterTitle: "كن أول من يعرف جديدنا",
    newsletterDescription: "اكتشف أحدث المنتجات والمجموعات.",
    subscribe: "اشتراك",
    footerDescription: "ارتدِ هويتك. اصنع أسلوبك.",
    quickLinks: "روابط سريعة",
    customerService: "خدمة العملاء",
    rights: "جميع الحقوق محفوظة.",
    remove: "حذف",
    quantity: "الكمية",
    size: "المقاس",
    color: "اللون",
    shipping: "التوصيل",
    orderError: "تعذر تسجيل الطلب. حاول مرة أخرى.",
    emptyCheckout: "سلة المشتريات فارغة.",
    invalidPhone: "يرجى إدخال رقم هاتف صحيح.",
    designName: "قميص بتصميم خاص",
    freeShipping: "التوصيل",
    newsletterSuccess: "شكراً لاشتراكك!",
    selectPayment: "اختر طريقة الدفع.",
    paymentPending: "الدفع غير مربوط حالياً. سيتم تأكيد طريقة الدفع معك.",
    colorBlack: "أسود",
    colorWhite: "أبيض",
    colorGray: "رمادي",
    colorNavy: "كحلي",
    positionCenter: "الوسط",
    positionLeft: "اليسار",
    positionRight: "اليمين"
  },

  en: {
    announcement: "ELCARTHAGI — WEAR YOUR IDENTITY",
    home: "Home",
    shop: "Shop",
    collections: "Collections",
    customize: "Customize",
    collaborations: "Collaborations",
    about: "About",
    searchPlaceholder: "Search products...",
    heroLabel: "AUTHENTIC STREETWEAR",
    heroTitle: "Wear Your Identity. Create Your Style.",
    heroDescription: "Discover clothing inspired by Carthaginian identity, where authenticity meets modern design.",
    shopNow: "Shop Now",
    designNow: "Design Yours",
    categoriesTitle: "Explore Our Collections",
    categoriesDescription: "Choose your style and discover your favorite collection.",
    tshirts: "T-Shirts",
    sportswear: "Sportswear",
    customTshirts: "Custom T-Shirts",
    hoodies: "Hoodies",
    accessories: "Accessories",
    shopTitle: "Discover Our Products",
    shopDescription: "Carefully selected pieces that express your personality.",
    all: "All",
    sortDefault: "Sort Products",
    priceLow: "Price: Low to High",
    priceHigh: "Price: High to Low",
    newest: "Newest",
    loadMore: "Load More",
    addToCart: "Add to Cart",
    added: "Added",
    noProducts: "No products available.",
    noSearchResults: "No products found.",
    customTitle: "Create Your Own T-Shirt",
    customDescription: "Choose your color and size, upload your design, and create a unique piece.",
    customFeature1: "Choose your shirt color",
    customFeature2: "Choose your size",
    customFeature3: "Upload your image or design",
    customFeature4: "Add your own text",
    startDesign: "Start Designing",
    builderTitle: "T-Shirt Customizer",
    builderDescription: "Turn your idea into your own design.",
    chooseColor: "Shirt Color",
    chooseSize: "Size",
    uploadDesign: "Upload Design",
    addText: "Add Text",
    designPosition: "Design Position",
    addCustomCart: "Add Custom Design to Cart",
    collabTitle: "Collaborations & Partnerships",
    collabDescription: "We believe creativity becomes stronger when ideas come together.",
    collabText: "Have an idea, project, or brand? Let's create something different together.",
    contactUs: "Contact Us",
    aboutTitle: "More Than Just Clothing",
    aboutDescription: "ELCARTHAGI is a clothing brand combining creativity, identity, culture, and modern design. We create pieces that express personality and individual style.",
    socialTitle: "Follow the ELCARTHAGI World",
    cartTitle: "Shopping Cart",
    emptyCart: "Your shopping cart is empty.",
    total: "Subtotal",
    checkout: "Continue to Checkout",
    shippingNote: "Delivery cost depends on your location.",
    checkoutTitle: "Checkout",
    fullName: "Full Name",
    phone: "Phone Number",
    email: "Email Address",
    address: "Address",
    city: "City",
    notes: "Additional Notes",
    paymentTitle: "Payment Method",
    orderTotal: "Order Total",
    placeOrder: "Submit Order",
    secureNote: "Your order and payment method will be confirmed through official channels.",
    successTitle: "Your Order Has Been Registered!",
    successDescription: "Thank you for choosing ELCARTHAGI. We will contact you to confirm your order.",
    orderNumber: "Order Number:",
    continueShopping: "Continue Shopping",
    newsletterTitle: "Be the First to Know",
    newsletterDescription: "Discover our latest products and collections.",
    subscribe: "Subscribe",
    footerDescription: "Wear Your Identity. Create Your Style.",
    quickLinks: "Quick Links",
    customerService: "Customer Service",
    rights: "All Rights Reserved.",
    remove: "Remove",
    quantity: "Quantity",
    size: "Size",
    color: "Color",
    shipping: "Delivery",
    orderError: "Unable to register your order. Please try again.",
    emptyCheckout: "Your shopping cart is empty.",
    invalidPhone: "Please enter a valid phone number.",
    designName: "Custom T-Shirt",
    freeShipping: "Delivery",
    newsletterSuccess: "Thank you for subscribing!",
    selectPayment: "Please select a payment method.",
    paymentPending: "Online payment is not connected yet. We will confirm your payment method.",
    colorBlack: "Black",
    colorWhite: "White",
    colorGray: "Gray",
    colorNavy: "Navy",
    positionCenter: "Center",
    positionLeft: "Left",
    positionRight: "Right"
  }
};

/* =========================================
   PRODUCT CATALOG
   Replace demo products with real products.
========================================= */

const defaultProducts = [
  {
    id: "EC001",
    name: "Carthage Classic Tee",
    nameAr: "قميص قرطاج الكلاسيكي",
    category: "tshirts",
    price: 39,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
    description: "Premium everyday T-shirt",
    descriptionAr: "قميص يومي بجودة ممتازة",
    newest: 6
  },
  {
    id: "EC002",
    name: "Identity Oversized Tee",
    nameAr: "قميص الهوية الواسع",
    category: "tshirts",
    price: 45,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700",
    description: "Modern oversized fit",
    descriptionAr: "قصة واسعة وعصرية",
    newest: 5
  },
  {
    id: "EC003",
    name: "Carthage Sport",
    nameAr: "قميص قرطاج الرياضي",
    category: "sportswear",
    price: 55,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700",
    description: "Active lifestyle collection",
    descriptionAr: "من مجموعة الملابس الرياضية",
    newest: 4
  },
  {
    id: "EC004",
    name: "Essential Hoodie",
    nameAr: "هودي أساسي",
    category: "hoodies",
    price: 89,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700",
    description: "Premium comfort hoodie",
    descriptionAr: "هودي مريح بجودة ممتازة",
    newest: 3
  },
  {
    id: "EC005",
    name: "Custom Identity Tee",
    nameAr: "قميص بتصميمك الخاص",
    category: "custom",
    price: 55,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700",
    description: "Make it yours",
    descriptionAr: "صمم قميصك بطريقتك",
    newest: 2
  },
  {
    id: "EC006",
    name: "Streetwear Sports Set",
    nameAr: "طقم ملابس رياضية",
    category: "sportswear",
    price: 95,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=700",
    description: "Everyday sportswear",
    descriptionAr: "ملابس رياضية للاستخدام اليومي",
    newest: 1
  },
  {
    id: "EC007",
    name: "Carthage Cap",
    nameAr: "قبعة قرطاج",
    category: "accessories",
    price: 29,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700",
    description: "Classic streetwear accessory",
    descriptionAr: "إكسسوار كلاسيكي",
    newest: 0
  },
  {
    id: "EC008",
    name: "Limited Collection Tee",
    nameAr: "قميص المجموعة المحدودة",
    category: "collections",
    price: 49,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=700",
    description: "Limited collection",
    descriptionAr: "من مجموعة محدودة",
    newest: 0
  }
];

let products = [...defaultProducts];
let cart = loadCart();
let currentLanguage = localStorage.getItem("elcarthagi_language") || "ar";
let activeFilter = "all";
let visibleProducts = CONFIG.productsPerPage;
let searchTerm = "";

/* =========================================
   HELPERS
========================================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function t(key) {
  return translations[currentLanguage]?.[key] || translations.en[key] || key;
}

function formatPrice(price) {
  return `${Number(price).toFixed(2)} ${CONFIG.currency}`;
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

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("elcarthagi_cart")) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("elcarthagi_cart", JSON.stringify(cart));
}

function generateOrderNumber() {
  return "EC-" + Date.now().toString().slice(-9);
}

function getProductName(product) {
  return currentLanguage === "ar"
    ? product.nameAr || product.name
    : product.name;
}

function getProductDescription(product) {
  return currentLanguage === "ar"
    ? product.descriptionAr || product.description
    : product.description;
}

/* =========================================
   LANGUAGE SYSTEM
========================================= */

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.body.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) {
      element.textContent = translations[currentLanguage][key];
    }
  });

  $$("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = t(key);
  });

  $("#languageToggle").textContent = currentLanguage === "ar" ? "EN" : "AR";

  $("#shirtColor").querySelectorAll("option").forEach(option => {
    const key = {
      Black: "colorBlack",
      White: "colorWhite",
      Gray: "colorGray",
      Navy: "colorNavy"
    }[option.value];

    if (key) option.textContent = t(key);
  });

  $("#designPosition").querySelectorAll("option").forEach(option => {
    const key = {
      center: "positionCenter",
      left: "positionLeft",
      right: "positionRight"
    }[option.value];

    if (key) option.textContent = t(key);
  });

  localStorage.setItem("elcarthagi_language", currentLanguage);

  renderProducts();
  renderCart();
}

$("#languageToggle").addEventListener("click", () => {
  currentLanguage = currentLanguage === "ar" ? "en" : "ar";
  applyLanguage();
});

/* =========================================
   PRODUCT RENDERING
========================================= */

function renderProducts() {
  const grid = $("#productsGrid");
  const sort = $("#sortProducts").value;

  let filtered = [...products];

  if (activeFilter !== "all") {
    filtered = filtered.filter(product => product.category === activeFilter);
  }

  if (searchTerm) {
    filtered = filtered.filter(product => {
      const searchable = [
        product.name,
        product.nameAr,
        product.description,
        product.descriptionAr,
        product.category
      ].join(" ").toLowerCase();

      return searchable.includes(searchTerm.toLowerCase());
    });
  }

  if (sort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "newest") {
    filtered.sort((a, b) => b.newest - a.newest);
  }

  const displayed = filtered.slice(0, visibleProducts);

  if (!displayed.length) {
    grid.innerHTML = `<div class="products-loading">${t("noSearchResults")}</div>`;
    $("#loadMoreProducts").hidden = true;
    return;
  }

  grid.innerHTML = displayed.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(getProductName(product))}"
          loading="lazy"
          onerror="this.src='https://placehold.co/500x600/222/fff?text=ELCARTHAGI'"
        >
      </div>

      <div class="product-info">
        <h3>${escapeHTML(getProductName(product))}</h3>
        <p>${escapeHTML(getProductDescription(product))}</p>
        <span class="product-price">${formatPrice(product.price)}</span>

        <button
          class="product-add"
          data-add-product="${escapeHTML(product.id)}"
          type="button"
        >
          + ${t("addToCart")}
        </button>
      </div>
    </article>
  `).join("");

  $("#loadMoreProducts").hidden = displayed.length >= filtered.length;
}

$("#productsGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-add-product]");
  if (!button) return;

  const product = products.find(p => p.id === button.dataset.addProduct);
  if (!product) return;

  addToCart(product);
  button.textContent = "✓ " + t("added");

  setTimeout(() => {
    button.textContent = "+ " + t("addToCart");
  }, 1000);
});

$$("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    visibleProducts = CONFIG.productsPerPage;

    $$(".filter-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    renderProducts();
  });
});

$$("[data-category-filter]").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.categoryFilter;
    visibleProducts = CONFIG.productsPerPage;

    $$(".filter-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === activeFilter);
    });

    renderProducts();
    $("#shop").scrollIntoView({ behavior: "smooth" });
  });
});

$("#sortProducts").addEventListener("change", renderProducts);

$("#loadMoreProducts").addEventListener("click", () => {
  visibleProducts += CONFIG.productsPerPage;
  renderProducts();
});

/* =========================================
   SEARCH
========================================= */

$("#searchToggle").addEventListener("click", () => {
  $("#searchSection").hidden = false;
  $("#searchInput").focus();
});

$("#searchClose").addEventListener("click", () => {
  $("#searchSection").hidden = true;
  $("#searchInput").value = "";
  searchTerm = "";
  renderProducts();
});

$("#searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim();
  visibleProducts = CONFIG.productsPerPage;
  renderProducts();
});

/* =========================================
   CART SYSTEM
========================================= */

function addToCart(product, options = {}) {
  const key = `${product.id}-${options.size || ""}-${options.color || ""}-${options.customText || ""}`;

  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      nameAr: product.nameAr,
      price: Number(product.price),
      image: product.image,
      quantity: 1,
      size: options.size || "",
      color: options.color || "",
      customText: options.customText || "",
      design: options.design || "",
      category: product.category
    });
  }

  saveCart();
  renderCart();
}

function changeQuantity(key, amount) {
  const item = cart.find(item => item.key === key);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.key !== key);
  }

  saveCart();
  renderCart();
}

function removeCartItem(key) {
  cart = cart.filter(item => item.key !== key);
  saveCart();
  renderCart();
}

function getCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function renderCart() {
  const container = $("#cartItems");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  $("#cartCount").textContent = count;

  if (!cart.length) {
    container.innerHTML = `<p>${t("emptyCart")}</p>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${escapeHTML(item.image)}" alt="" onerror="this.src='https://placehold.co/100x120/222/fff?text=EC'">

        <div class="cart-item-info">
          <h4>${escapeHTML(currentLanguage === "ar" ? item.nameAr || item.name : item.name)}</h4>

          ${item.size ? `<p>${t("size")}: ${escapeHTML(item.size)}</p>` : ""}
          ${item.color ? `<p>${t("color")}: ${escapeHTML(item.color)}</p>` : ""}

          <p>${formatPrice(item.price)}</p>

          <div class="cart-quantity">
            <button type="button" data-quantity="-1" data-key="${escapeHTML(item.key)}">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="1" data-key="${escapeHTML(item.key)}">+</button>
          </div>

          <button type="button" data-remove="${escapeHTML(item.key)}">
            ${t("remove")}
          </button>
        </div>
      </div>
    `).join("");
  }

  $("#cartTotal").textContent = formatPrice(getCartTotal());
  $("#checkoutTotal").textContent = formatPrice(getCartTotal());
}

$("#cartItems").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    changeQuantity(
      quantityButton.dataset.key,
      Number(quantityButton.dataset.quantity)
    );
  }

  if (removeButton) {
    removeCartItem(removeButton.dataset.remove);
  }
});

/* =========================================
   CART DRAWER
========================================= */

function openCart() {
  $("#cartOverlay").hidden = false;
  $("#cartDrawer").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("#cartOverlay").hidden = true;
  $("#cartDrawer").classList.remove("open");
  document.body.style.overflow = "";
}

$("#cartToggle").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#cartOverlay").addEventListener("click", closeCart);

/* =========================================
   MOBILE MENU
========================================= */

$("#menuToggle").addEventListener("click", () => {
  $("#mainNav").classList.toggle("active");
});

$$(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    $("#mainNav").classList.remove("active");
  });
});

/* =========================================
   T-SHIRT CUSTOMIZER
========================================= */

let uploadedDesign = "";

const shirtColors = {
  Black: "#222222",
  White: "#f4f4f4",
  Gray: "#888888",
  Navy: "#172b4d"
};

function updateCustomizerPreview() {
  const color = $("#shirtColor").value;
  const text = $("#customText").value;
  const position = $("#designPosition").value;

  $("#shirtBaseImage").style.background = shirtColors[color] || "#eee";
  $("#shirtBaseImage").style.filter = color === "Black" ? "brightness(.65)" : "none";

  $("#customTextPreview").textContent = text;
  $("#customTextPreview").style.color = color === "White" || color === "Gray" ? "#111" : "#fff";

  const design = $("#designPreview");

  design.style.left = position === "left" ? "15%" :
                      position === "right" ? "55%" : "35%";
}

$("#shirtColor").addEventListener("change", updateCustomizerPreview);
$("#customText").addEventListener("input", updateCustomizerPreview);
$("#designPosition").addEventListener("change", updateCustomizerPreview);

$("#designUpload").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please upload an image.");
    return;
  }

  if (file.size > 3 * 1024 * 1024) {
    alert("Maximum image size is 3 MB.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    uploadedDesign = reader.result;
    $("#designPreview").src = uploadedDesign;
    $("#designPreview").hidden = false;
  };

  reader.readAsDataURL(file);
});

$("#customizerForm").addEventListener("submit", event => {
  event.preventDefault();

  const color = $("#shirtColor").value;
  const size = $("#shirtSize").value;
  const customText = $("#customText").value.trim();

  const customProduct = {
    id: "CUSTOM-" + Date.now(),
    name: "Custom T-Shirt",
    nameAr: "قميص بتصميم خاص",
    category: "custom",
    price: 55,
    image: uploadedDesign || "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
  };

  addToCart(customProduct, {
    color,
    size,
    customText,
    design: uploadedDesign
  });

  openCart();
});

/* =========================================
   CHECKOUT
========================================= */

$("#checkoutToggle").addEventListener("click", () => {
  if (!cart.length) {
    alert(t("emptyCheckout"));
    return;
  }

  closeCart();
  $("#checkoutSection").hidden = false;
  document.body.style.overflow = "hidden";
});

function closeCheckout() {
  $("#checkoutSection").hidden = true;
  document.body.style.overflow = "";
}

$("#checkoutClose").addEventListener("click", closeCheckout);

/* =========================================
   SUPABASE ORDER SUBMISSION
========================================= */

async function saveOrderToSupabase(order) {
  if (!CONFIG.supabaseUrl || !CONFIG.supabaseKey) {
    return { saved: false, reason: "not_configured" };
  }

  const response = await fetch(
    `${CONFIG.supabaseUrl}/rest/v1/${CONFIG.ordersTable}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": CONFIG.supabaseKey,
        "Authorization": `Bearer ${CONFIG.supabaseKey}`,
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({
        order_number: order.orderNumber,
        customer_name: order.customer.name,
        customer_phone: order.customer.phone,
        customer_email: order.customer.email,
        customer_address: order.customer.address,
        customer_city: order.customer.city,
        notes: order.customer.notes,
        items: order.items,
        subtotal: order.subtotal,
        shipping: order.shipping,
        total: order.total,
        payment_method: order.paymentMethod,
        payment_status: "pending",
        order_status: "pending"
      })
    }
  );

  if (!response.ok) {
    throw new Error("Supabase order submission failed");
  }

  return { saved: true };
}

/* =========================================
   PLACE ORDER
========================================= */

$("#checkoutForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!cart.length) {
    alert(t("emptyCheckout"));
    return;
  }

  const form = new FormData(event.currentTarget);

  const customer = {
    name: String(form.get("name") || "").trim(),
    phone: String(form.get("phone") || "").trim(),
    email: String(form.get("email") || "").trim(),
    address: String(form.get("address") || "").trim(),
    city: String(form.get("city") || "").trim(),
    notes: String(form.get("notes") || "").trim()
  };

  const phoneDigits = customer.phone.replace(/\D/g, "");

  if (phoneDigits.length < 8) {
    alert(t("invalidPhone"));
    return;
  }

  const paymentMethod = form.get("payment");

  if (!paymentMethod) {
    alert(t("selectPayment"));
    return;
  }

  const subtotal = getCartTotal();
  const shipping = CONFIG.shipping;
  const total = subtotal + shipping;

  const order = {
    orderNumber: generateOrderNumber(),
    customer,
    items: cart.map(item => ({
      id: item.id,
      name: item.name,
      nameAr: item.nameAr,
      price: item.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
      customText: item.customText,
      design: item.design
    })),
    subtotal,
    shipping,
    total,
    paymentMethod,
    paymentStatus: "pending",
    orderStatus: "pending",
    createdAt: new Date().toISOString()
  };

  const submitButton = $("#placeOrderBtn");
  submitButton.disabled = true;
  submitButton.textContent = currentLanguage === "ar" ? "جارٍ تسجيل الطلب..." : "Submitting...";

  try {
    let result;

    try {
      result = await saveOrderToSupabase(order);
    } catch (error) {
      console.error(error);
      alert(t("orderError"));
      return;
    }

    if (!result.saved) {
      // Local demo only. Not visible to store owner or other devices.
      const localOrders = JSON.parse(
        localStorage.getItem("elcarthagi_demo_orders") || "[]"
      );

      localOrders.push(order);
      localStorage.setItem("elcarthagi_demo_orders", JSON.stringify(localOrders));

      alert(
        currentLanguage === "ar"
          ? "تنبيه: لم يتم ربط قاعدة البيانات بعد. تم حفظ الطلب على هذا الجهاز فقط للتجربة."
          : "Database is not connected. The order was saved on this device for testing only."
      );
    }

    $("#orderNumber").textContent = order.orderNumber;

    cart = [];
    saveCart();
    renderCart();

    event.currentTarget.reset();
    uploadedDesign = "";
    $("#designPreview").hidden = true;
    $("#designPreview").src = "";
    $("#customTextPreview").textContent = "";

    closeCheckout();

    $("#orderSuccess").hidden = false;
    document.body.style.overflow = "hidden";

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = t("placeOrder");
  }
});

/* =========================================
   SUCCESS SCREEN
========================================= */

$("#continueShopping").addEventListener("click", () => {
  $("#orderSuccess").hidden = true;
  document.body.style.overflow = "";
  $("#shop").scrollIntoView({ behavior: "smooth" });
});

/* =========================================
   NEWSLETTER
========================================= */

$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("#newsletterEmail").value.trim();

  if (!email) return;

  const subscribers = JSON.parse(
    localStorage.getItem("elcarthagi_subscribers") || "[]"
  );

  if (!subscribers.includes(email)) {
    subscribers.push(email);
    localStorage.setItem("elcarthagi_subscribers", JSON.stringify(subscribers));
  }

  alert(t("newsletterSuccess"));
  event.currentTarget.reset();
});

/* =========================================
   BACK TO TOP
========================================= */

window.addEventListener("scroll", () => {
  $("#backToTop").classList.toggle("visible", window.scrollY > 400);
});

$("#backToTop").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* =========================================
   OPTIONAL PRODUCT LOADING FROM SUPABASE
========================================= */

async function loadProductsFromSupabase() {
  if (!CONFIG.supabaseUrl || !CONFIG.supabaseKey) return;

  try {
    const response = await fetch(
      `${CONFIG.supabaseUrl}/rest/v1/${CONFIG.productsTable}?select=*&active=eq.true`,
      {
        headers: {
          apikey: CONFIG.supabaseKey,
          Authorization: `Bearer ${CONFIG.supabaseKey}`
        }
      }
    );

    if (!response.ok) return;

    const data = await response.json();

    if (Array.isArray(data) && data.length) {
      products = data.map(product => ({
        id: String(product.id),
        name: product.name_en || product.name,
        nameAr: product.name_ar || product.name,
        category: product.category,
        price: Number(product.price),
        image: product.image_url,
        description: product.description_en || "",
        descriptionAr: product.description_ar || "",
        newest: Number(product.created_at ? new Date(product.created_at).getTime() : 0)
      }));

      renderProducts();
    }
  } catch (error) {
    console.error("Product loading error:", error);
  }
}

/* =========================================
   INITIALIZATION
========================================= */

function initializeStore() {
  $("#cartOverlay").hidden = true;
  $("#searchSection").hidden = true;
  $("#checkoutSection").hidden = true;
  $("#orderSuccess").hidden = true;

  $("#currentYear").textContent = new Date().getFullYear();

  applyLanguage();
  updateCustomizerPreview();
  renderProducts();
  renderCart();

  loadProductsFromSupabase();

  console.log("ELCARTHAGI Store initialized successfully.");
}

initializeStore();
