
/* =========================================
   ELCARTHAGI — STORE APPLICATION
========================================= */

const HERO_IMAGES = [
  "img9.hiec",
  "img8.hiec",
  "img7.heic",
  "img6.heic"
];

const PRODUCTS = [
  {
    id: "EC001",
    name: "ELCARTHAGI T-Shirt 01",
    nameAr: "تيشيرت ELCARTHAGI 01",
    category: "tshirts",
    image: "img1.JPG",
    price: null,
    description: "ELCARTHAGI original streetwear design."
  },
  {
    id: "EC002",
    name: "ELCARTHAGI T-Shirt 02",
    nameAr: "تيشيرت ELCARTHAGI 02",
    category: "tshirts",
    image: "img2.JPG",
    price: null,
    description: "Original design from ELCARTHAGI."
  },
  {
    id: "EC003",
    name: "ELCARTHAGI Collection 03",
    nameAr: "مجموعة ELCARTHAGI 03",
    category: "collections",
    image: "img3.JPG",
    price: null,
    description: "Discover the ELCARTHAGI collection."
  },
  {
    id: "EC004",
    name: "ELCARTHAGI Collection 04",
    nameAr: "مجموعة ELCARTHAGI 04",
    category: "collections",
    image: "img4.JPG",
    price: null,
    description: "A unique ELCARTHAGI piece."
  },
  {
    id: "EC005",
    name: "ELCARTHAGI Collection 05",
    nameAr: "مجموعة ELCARTHAGI 05",
    category: "sportswear",
    image: "img5.JPG",
    price: null,
    description: "Explore our original collection."
  }
];

/* =========================================
   TRANSLATIONS
========================================= */

const TRANSLATIONS = {
  en: {
    announcement: "ELCARTHAGI — Wear Your Identity",
    navHome: "Home",
    navCollections: "Collections",
    navShop: "Shop",
    navCustom: "Custom Design",
    navAbout: "About",
    navContact: "Contact",
    heroTitle: "WEAR YOUR IDENTITY.",
    heroText: "More than clothing. A statement of identity, culture and individuality.",
    shopNow: "DISCOVER THE COLLECTION",
    introTitle: "NOT JUST A BRAND. A CULTURE.",
    introText: "ELCARTHAGI represents identity, creativity and originality. Inspired by our heritage and designed for those who dare to be different. Every piece tells a story.",
    categoriesTitle: "OUR COLLECTIONS",
    shopTitle: "SHOP ALL PRODUCTS",
    filterTitle: "CATEGORIES",
    customTitle: "YOUR IDEA. YOUR DESIGN.",
    customText: "Create something unique. Personalize your own ELCARTHAGI design and express your identity.",
    customButton: "CREATE YOUR DESIGN",
    collabTitle: "COLLABORATIONS",
    collabText: "We welcome artists, creators and brands to build something original together.",
    searchPlaceholder: "Search products..."
  },

  ar: {
    announcement: "ELCARTHAGI — ارتدِ هويتك",
    navHome: "الرئيسية",
    navCollections: "المجموعات",
    navShop: "المتجر",
    navCustom: "تصميم خاص",
    navAbout: "من نحن",
    navContact: "اتصل بنا",
    heroTitle: "ارتدِ هويتك.",
    heroText: "أكثر من مجرد ملابس. تعبير عن الهوية والثقافة والتفرد.",
    shopNow: "اكتشف المجموعة",
    introTitle: "ليست مجرد علامة تجارية، بل ثقافة.",
    introText: "تمثل ELCARTHAGI الهوية والإبداع والأصالة، مستوحاة من تراثنا ومصممة لمن يجرؤون على الاختلاف. كل قطعة تحكي قصة.",
    categoriesTitle: "مجموعاتنا",
    shopTitle: "اكتشف جميع المنتجات",
    filterTitle: "التصنيفات",
    customTitle: "فكرتك. تصميمك.",
    customText: "ابتكر شيئاً فريداً وصمم قطعة ELCARTHAGI تعبر عن هويتك.",
    customButton: "أنشئ تصميمك",
    collabTitle: "التعاون والشراكات",
    collabText: "نرحب بالفنانين والمبدعين والعلامات التجارية لصناعة شيء مميز معاً.",
    searchPlaceholder: "ابحث عن المنتجات..."
  }
};

let currentLanguage = "en";
let currentFilter = "all";
let currentProduct = null;
let cart = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);


/* =========================================
   HERO GALLERY
   الصور محددة في HTML.
   لا نعيد تعيين src هنا.
========================================= */

function setupHero() {
  const slides = [...$$(".hero-slide")];
  const pagination = $("#heroPagination");

  if (!slides.length) return;

  // Ensure the exact agreed image order.
  slides.forEach((slide, index) => {
    const img = slide.querySelector("img");
    if (img && HERO_IMAGES[index]) {
      img.src = HERO_IMAGES[index];
    }
    slide.classList.toggle("active", index === 0);
  });

  let activeIndex = 0;
  let timer;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === activeIndex);
    });

    if (pagination) {
      [...pagination.children].forEach((dot, i) => {
        dot.classList.toggle("active", i === activeIndex);
      });
    }
  }

  if (pagination) {
    pagination.innerHTML = "";

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show image ${index + 1}`);

      dot.addEventListener("click", () => {
        showSlide(index);
        restartTimer();
      });

      pagination.appendChild(dot);
    });
  }

  $("#heroNext")?.addEventListener("click", () => {
    showSlide(activeIndex + 1);
    restartTimer();
  });

  $("#heroPrevious")?.addEventListener("click", () => {
    showSlide(activeIndex - 1);
    restartTimer();
  });

  function restartTimer() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(activeIndex + 1), 5000);
  }

  showSlide(0);
  restartTimer();
}


/* =========================================
   LANGUAGE
========================================= */

function setLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const translation = TRANSLATIONS[language][key];

    if (translation) {
      element.textContent = translation;
    }
  });

  $$("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    const translation = TRANSLATIONS[language][key];

    if (translation) {
      element.placeholder = translation;
    }
  });

  const button = $("#languageToggle");
  if (button) {
    button.textContent = language === "en" ? "AR" : "EN";
  }

  renderProducts();
}

$("#languageToggle")?.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "ar" : "en");
});


/* =========================================
   PRODUCT DISPLAY
========================================= */

function formatPrice(price) {
  if (price === null || price === undefined) {
    return currentLanguage === "ar"
      ? "السعر عند التواصل"
      : "Contact us for price";
  }

  return `${price} TND`;
}

function renderProducts() {
  const grid = $("#productGrid");
  if (!grid) return;

  let filtered = PRODUCTS.filter(product => {
    return currentFilter === "all" ||
      product.category === currentFilter;
  });

  const sort = $("#sortProducts")?.value;

  if (sort === "low") {
    filtered.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  }

  if (sort === "high") {
    filtered.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  }

  grid.innerHTML = "";

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.openProduct = product.id;

    const name = currentLanguage === "ar"
      ? product.nameAr
      : product.name;

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${name}" loading="lazy">
      </div>

      <div class="product-info">
        <h3>${name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
        <button class="product-action" type="button">
          ${currentLanguage === "ar" ? "عرض المنتج" : "VIEW PRODUCT"}
        </button>
      </div>
    `;

    card.addEventListener("click", () => openProduct(product.id));
    grid.appendChild(card);
  });

  const count = $("#productsCount");
  if (count) {
    count.textContent = `${filtered.length} ${currentLanguage === "ar" ? "منتجات" : "Products"}`;
  }
}

$("#sortProducts")?.addEventListener("change", renderProducts);


/* =========================================
   CATEGORY FILTERS
========================================= */

function setFilter(category) {
  currentFilter = category;

  $$("[data-filter]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === category
    );
  });

  renderProducts();
}

$("#categoryFilters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  setFilter(button.dataset.filter);
});

$$("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    setFilter(link.dataset.categoryLink);
  });
});


/* =========================================
   PRODUCT MODAL
========================================= */

function openProduct(id) {
  const product = PRODUCTS.find(item => item.id === id);
  if (!product) return;

  currentProduct = product;

  const modal = $("#productModal");
  if (!modal) return;

  const name = currentLanguage === "ar"
    ? product.nameAr
    : product.name;

  $("#modalProductImage").src = product.image;
  $("#modalProductImage").alt = name;
  $("#modalProductName").textContent = name;
  $("#modalProductPrice").textContent = formatPrice(product.price);
  $("#modalProductDescription").textContent = product.description;

  $("#productQuantity").value = 1;

  modal.classList.add("active");
}

function closeProductModal() {
  $("#productModal")?.classList.remove("active");
}

$(".modal-close")?.addEventListener("click", closeProductModal);

$("#productModal")?.addEventListener("click", event => {
  if (event.target.id === "productModal") {
    closeProductModal();
  }
});


/* =========================================
   SHOPPING CART
========================================= */

function saveCart() {
  localStorage.setItem("elcarthagi_cart", JSON.stringify(cart));
}

function loadCart() {
  try {
    cart = JSON.parse(localStorage.getItem("elcarthagi_cart")) || [];
  } catch {
    cart = [];
  }
  renderCart();
}

function addToCart() {
  if (!currentProduct) return;

  if (currentProduct.price === null) {
    alert(currentLanguage === "ar"
      ? "يرجى التواصل معنا لمعرفة السعر قبل الطلب."
      : "Please contact us to confirm the product price.");
    return;
  }

  const quantity = Math.max(
    1,
    Number($("#productQuantity")?.value || 1)
  );

  const size = $("#productSize")?.value || "M";

  const existing = cart.find(item =>
    item.id === currentProduct.id && item.size === size
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: currentProduct.id,
      name: currentProduct.name,
      image: currentProduct.image,
      price: currentProduct.price,
      size,
      quantity
    });
  }

  saveCart();
  renderCart();
  closeProductModal();
  openCart();
}

$("#addToCartButton")?.addEventListener("click", addToCart);

function renderCart() {
  const container = $("#cartItems");
  if (!container) return;

  container.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    count += item.quantity;

    const element = document.createElement("div");
    element.className = "cart-item";

    element.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>Size: ${item.size}</p>
        <p>${item.price} TND × ${item.quantity}</p>
        <button type="button" data-remove="${index}">Remove</button>
      </div>
    `;

    container.appendChild(element);
  });

  if (cart.length === 0) {
    container.innerHTML = `<p id="cartEmpty">Your cart is empty.</p>`;
  }

  $("#cartCount").textContent = count;
  $("#cartSubtotal").textContent = `${total.toFixed(2)} TND`;

  $("#cartFooter")?.classList.toggle("active", cart.length > 0);
}

$("#cartItems")?.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;

  cart.splice(Number(button.dataset.remove), 1);
  saveCart();
  renderCart();
});


/* =========================================
   CART DRAWER
========================================= */

function openCart() {
  $("#cartDrawer")?.classList.add("active");
  $("#cartOverlay")?.classList.add("active");
}

function closeCart() {
  $("#cartDrawer")?.classList.remove("active");
  $("#cartOverlay")?.classList.remove("active");
}

$("#cartToggle")?.addEventListener("click", openCart);
$("#closeCart")?.addEventListener("click", closeCart);
$("#cartOverlay")?.addEventListener("click", closeCart);


/* =========================================
   CHECKOUT
========================================= */

function renderCheckout() {
  const container = $("#checkoutItems");
  if (!container) return;

  container.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const row = document.createElement("div");
    row.className = "checkout-item";

    row.innerHTML = `
      <span>${item.name} × ${item.quantity}</span>
      <strong>${(item.price * item.quantity).toFixed(2)} TND</strong>
    `;

    container.appendChild(row);
  });

  $("#checkoutTotal").textContent = `${total.toFixed(2)} TND`;
}

$("#checkoutButton")?.addEventListener("click", () => {
  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }

  renderCheckout();
  closeCart();

  $("#checkoutSection")?.scrollIntoView({
    behavior: "smooth"
  });
});

$("#backToShop")?.addEventListener("click", () => {
  $("#shop")?.scrollIntoView({ behavior: "smooth" });
});

$("#checkoutForm")?.addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);

  const order = {
    reference: "EC-" + Date.now().toString().slice(-8),
    customer: {
      name: formData.get("customerName"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      address: formData.get("address"),
      city: formData.get("city"),
      notes: formData.get("notes")
    },
    payment: formData.get("payment"),
    products: cart,
    total: cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    ),
    createdAt: new Date().toISOString()
  };

  // Local browser storage only.
  // A backend is required to send the order to the store owner.
  const orders = JSON.parse(
    localStorage.getItem("elcarthagi_orders") || "[]"
  );

  orders.push(order);
  localStorage.setItem("elcarthagi_orders", JSON.stringify(orders));

  $("#orderReference").textContent = order.reference;
  $("#orderSuccess")?.classList.add("active");

  cart = [];
  saveCart();
  renderCart();
  form.reset();
});

$("#closeSuccess")?.addEventListener("click", () => {
  $("#orderSuccess")?.classList.remove("active");
  $("#shop")?.scrollIntoView({ behavior: "smooth" });
});


/* =========================================
   SEARCH
========================================= */

$("#searchToggle")?.addEventListener("click", () => {
  $("#searchPanel")?.classList.toggle("active");
});

$("#closeSearch")?.addEventListener("click", () => {
  $("#searchPanel")?.classList.remove("active");
});

$("#searchForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const query = $("#searchInput").value.trim().toLowerCase();

  if (!query) {
    renderProducts();
    return;
  }

  const results = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.nameAr.includes(query)
  );

  const grid = $("#productGrid");
  if (!grid) return;

  grid.innerHTML = "";

  results.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <h3>${currentLanguage === "ar" ? product.nameAr : product.name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
      </div>
    `;

    card.addEventListener("click", () => openProduct(product.id));
    grid.appendChild(card);
  });

  $("#productsCount").textContent = `${results.length} Products`;
  $("#shop")?.scrollIntoView({ behavior: "smooth" });
});


/* =========================================
   MOBILE MENU
========================================= */

$("#menuToggle")?.addEventListener("click", () => {
  $("#mainNavigation")?.classList.toggle("active");
});

$$(".main-navigation a").forEach(link => {
  link.addEventListener("click", () => {
    $("#mainNavigation")?.classList.remove("active");
  });
});


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  setupHero();
  loadCart();
  renderProducts();
});
