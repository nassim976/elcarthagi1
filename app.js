
/* =====================================================
   ELCARTHAGI — OFFICIAL STORE JAVASCRIPT
   Works with root-level files (no images folder)
===================================================== */

"use strict";

/* =====================================================
   1. STORE CONFIGURATION
===================================================== */

const STORE = {
    currency: "TND",
    cartKey: "elcarthagi_cart",
    languageKey: "elcarthagi_language",
    ordersKey: "elcarthagi_orders"
};

/*
  IMPORTANT:
  Add the real product prices below.
  Example: price: 45

  Images are stored beside index.html.
*/

const PRODUCTS = [
    {
        id: "EC001",
        name: "ELCARTHAGI T-Shirt 01",
        nameAr: "تيشيرت ELCARTHAGI 01",
        category: "tshirts",
        price: null,
        image: "img4.JPG",
        description: "Discover the ELCARTHAGI identity.",
        descriptionAr: "اكتشف هوية ELCARTHAGI."
    },
    {
        id: "EC002",
        name: "ELCARTHAGI T-Shirt 02",
        nameAr: "تيشيرت ELCARTHAGI 02",
        category: "tshirts",
        price: null,
        image: "img5.JPG",
        description: "Contemporary streetwear design.",
        descriptionAr: "تصميم عصري مستوحى من ثقافة الشارع."
    },
    {
        id: "EC003",
        name: "ELCARTHAGI Collection 03",
        nameAr: "مجموعة ELCARTHAGI 03",
        category: "collections",
        price: null,
        image: "img6.heic",
        description: "A unique ELCARTHAGI design.",
        descriptionAr: "تصميم مميز من ELCARTHAGI."
    },
    {
        id: "EC004",
        name: "ELCARTHAGI Collection 04",
        nameAr: "مجموعة ELCARTHAGI 04",
        category: "sportswear",
        price: null,
        image: "img7.heic",
        description: "Express your identity.",
        descriptionAr: "عبّر عن هويتك."
    }
];


/* =====================================================
   2. TRANSLATIONS
===================================================== */

const TRANSLATIONS = {
    en: {
        home: "Home",
        shop: "Shop",
        collections: "Collections",
        about: "About",
        contact: "Contact",
        search: "Search products...",
        filter: "Filter",
        cart: "Your Shopping Bag",
        emptyCart: "Your shopping bag is empty.",
        subtotal: "Subtotal",
        checkout: "PROCEED TO CHECKOUT",
        continue: "Continue Shopping",
        remove: "Remove",
        product: "Products",
        size: "Size",
        quantity: "Quantity",
        customer: "Customer Information",
        payment: "Payment Method",
        add: "ADD TO CART",
        new: "NEW",
        noProducts: "No products found.",
        chooseSize: "Please select a size.",
        priceMissing: "Please add a price to this product first.",
        orderEmpty: "Your cart is empty.",
        success: "Thank you for your order!",
        successText: "Your order has been recorded.",
        reference: "Order reference",
        currency: "TND"
    },

    ar: {
        home: "الرئيسية",
        shop: "المتجر",
        collections: "المجموعات",
        about: "من نحن",
        contact: "اتصل بنا",
        search: "ابحث عن منتج...",
        filter: "تصفية",
        cart: "سلة المشتريات",
        emptyCart: "سلة المشتريات فارغة.",
        subtotal: "المجموع",
        checkout: "متابعة الشراء",
        continue: "مواصلة التسوق",
        remove: "حذف",
        product: "منتجات",
        size: "المقاس",
        quantity: "الكمية",
        customer: "معلومات الحريف",
        payment: "طريقة الدفع",
        add: "أضف إلى السلة",
        new: "جديد",
        noProducts: "لا توجد منتجات.",
        chooseSize: "يرجى اختيار المقاس.",
        priceMissing: "يرجى إضافة سعر المنتج أولاً.",
        orderEmpty: "سلة المشتريات فارغة.",
        success: "شكراً على طلبك!",
        successText: "تم تسجيل طلبك.",
        reference: "رقم الطلب",
        currency: "د.ت"
    }
};


/* =====================================================
   3. STATE & HELPERS
===================================================== */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

let language = localStorage.getItem(STORE.languageKey) || "ar";

if (!TRANSLATIONS[language]) language = "ar";

let cart = readStorage(STORE.cartKey, []);
let activeCategory = "all";
let activeProduct = null;
let currentSlide = 0;
let slideTimer = null;

function t(key) {
    return TRANSLATIONS[language][key] || key;
}

function getProduct(id) {
    return PRODUCTS.find(product => product.id === id);
}

function productName(product) {
    return language === "ar" ? product.nameAr : product.name;
}

function productDescription(product) {
    return language === "ar"
        ? product.descriptionAr
        : product.description;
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

function formatPrice(price) {
    if (price === null || price === undefined) {
        return language === "ar"
            ? "السعر يحدد لاحقاً"
            : "Price to be announced";
    }

    return `${Number(price).toFixed(2)} ${t("currency")}`;
}


/* =====================================================
   4. LANGUAGE
===================================================== */

function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (TRANSLATIONS[language][key]) {
            element.textContent = t(key);
        }
    });

    $$("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder = t(key);
    });

    const languageButton = $("#languageToggle");

    if (languageButton) {
        languageButton.textContent =
            language === "ar" ? "EN" : "AR";
    }

    renderProducts();
    renderCart();

    if (activeProduct) {
        updateProductModal(activeProduct);
    }
}

$("#languageToggle")?.addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";

    localStorage.setItem(STORE.languageKey, language);

    applyLanguage();
});


/* =====================================================
   5. HERO SLIDER
===================================================== */

function setupHero() {
    const slides = $$(".hero-slide");

    if (!slides.length) return;

    slides.forEach((slide, index) => {
        const image = $("img", slide);

        if (image) {
            image.src = `img${index + 1}.JPG`;
        }

        slide.classList.toggle("active", index === 0);
    });

    const pagination = $("#heroPagination");

    if (pagination) {
        pagination.innerHTML = "";

        slides.forEach((slide, index) => {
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

    $("#heroPrevious")?.addEventListener("click", () => {
        changeSlide(-1);
    });

    $("#heroNext")?.addEventListener("click", () => {
        changeSlide(1);
    });

    if (slides.length > 1) {
        slideTimer = setInterval(() => changeSlide(1), 5000);
    }

    updatePagination();
}

function changeSlide(direction) {
    const slides = $$(".hero-slide");
    if (!slides.length) return;

    currentSlide =
        (currentSlide + direction + slides.length) % slides.length;

    showSlide();
}

function showSlide() {
    $$(".hero-slide").forEach((slide, index) => {
        slide.classList.toggle("active", index === currentSlide);
    });

    updatePagination();
}

function updatePagination() {
    $$("#heroPagination button").forEach((button, index) => {
        button.classList.toggle("active", index === currentSlide);
    });
}


/* =====================================================
   6. PRODUCT DISPLAY
===================================================== */

function renderProducts() {
    const grid = $("#productGrid");
    if (!grid) return;

    const search = ($("#searchInput")?.value || "")
        .trim()
        .toLowerCase();

    let products = [...PRODUCTS];

    if (activeCategory !== "all") {
        products = products.filter(product =>
            product.category === activeCategory
        );
    }

    if (search) {
        products = products.filter(product => {
            const text = [
                product.name,
                product.nameAr,
                product.category,
                product.id
            ].join(" ").toLowerCase();

            return text.includes(search);
        });
    }

    const sort = $("#sortProducts")?.value;

    if (sort === "low-high") {
        products.sort((a, b) =>
            (a.price ?? Infinity) - (b.price ?? Infinity)
        );
    }

    if (sort === "high-low") {
        products.sort((a, b) =>
            (b.price ?? -1) - (a.price ?? -1)
        );
    }

    if (!products.length) {
        grid.innerHTML = `
            <div class="no-products">
                <h3>${t("noProducts")}</h3>
            </div>
        `;
    } else {
        grid.innerHTML = products.map(product => `
            <article class="product-card">

                <button
                    class="product-image"
                    type="button"
                    data-open-product="${escapeHTML(product.id)}"
                    aria-label="${escapeHTML(productName(product))}"
                >
                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(productName(product))}"
                        loading="lazy"
                    >

                    <span class="product-badge">${t("new")}</span>
                </button>

                <div class="product-info">

                    <div>
                        <h3>${escapeHTML(productName(product))}</h3>

                        <p>${escapeHTML(product.category)}</p>

                        <strong class="product-price">
                            ${formatPrice(product.price)}
                        </strong>
                    </div>

                    <button
                        class="product-action"
                        type="button"
                        data-open-product="${escapeHTML(product.id)}"
                        aria-label="View product"
                    >+</button>

                </div>

            </article>
        `).join("");
    }

    const count = $("#productsCount");

    if (count) {
        count.textContent = `${products.length} ${t("product")}`;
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

    activeCategory = button.dataset.filter;

    $$("#categoryFilters button").forEach(item => {
        item.classList.toggle("active", item === button);
    });

    renderProducts();
});

$$("[data-category-link]").forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.categoryLink;

        $$("#categoryFilters button").forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.filter === activeCategory
            );
        });

        renderProducts();

        $("#shop")?.scrollIntoView({ behavior: "smooth" });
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

$("#searchInput")?.addEventListener("input", renderProducts);

$("#searchForm")?.addEventListener("submit", event => {
    event.preventDefault();

    $("#shop")?.scrollIntoView({ behavior: "smooth" });

    $("#searchPanel").hidden = true;
});

$("#sortProducts")?.addEventListener("change", renderProducts);


/* =====================================================
   9. PRODUCT MODAL
===================================================== */

function updateProductModal(product) {
    const image = $("#modalProductImage");
    const name = $("#modalProductName");
    const price = $("#modalProductPrice");
    const description = $("#modalProductDescription");

    if (image) {
        image.src = product.image;
        image.alt = productName(product);
    }

    if (name) name.textContent = productName(product);
    if (price) price.textContent = formatPrice(product.price);

    if (description) {
        description.textContent = productDescription(product);
    }
}

function openProduct(id) {
    const product = getProduct(id);
    if (!product) return;

    activeProduct = product;

    updateProductModal(product);

    if ($("#productSize")) {
        $("#productSize").value = "";
    }

    if ($("#productQuantity")) {
        $("#productQuantity").value = 1;
    }

    $("#productModal").hidden = false;
    document.body.style.overflow = "hidden";
}

function closeProductModal() {
    const modal = $("#productModal");

    if (modal) modal.hidden = true;

    activeProduct = null;
    document.body.style.overflow = "";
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
   10. CART FUNCTIONS
===================================================== */

function saveCart() {
    writeStorage(STORE.cartKey, cart);
}

function cartCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function cartTotal() {
    return cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
}

function addToCart(product, size, quantity) {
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

    saveCart();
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


/* =====================================================
   11. RENDER CART
===================================================== */

function renderCart() {
    const container = $("#cartItems");
    if (!container) return;

    const count = $("#cartCount");

    if (count) count.textContent = cartCount();

    const empty = $("#cartEmpty");
    const footer = $("#cartFooter");

    if (!cart.length) {
        container.innerHTML = "";

        if (empty) {
            empty.hidden = false;
            empty.textContent = t("emptyCart");
        }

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
                    alt="${escapeHTML(productName(product))}"
                >

                <div>
                    <h4>${escapeHTML(productName(product))}</h4>

                    <p>${t("size")}: ${escapeHTML(item.size)}</p>

                    <p>${t("quantity")}: ${item.quantity}</p>

                    <strong class="cart-item-price">
                        ${formatPrice(item.price * item.quantity)}
                    </strong>

                    <button
                        type="button"
                        class="cart-item-remove"
                        data-remove-cart="${index}"
                    >
                        ${t("remove")}
                    </button>
                </div>

            </article>
        `;
    }).join("");

    const subtotal = $("#cartSubtotal");

    if (subtotal) {
        subtotal.textContent = formatPrice(cartTotal());
    }

    updateCheckoutSummary();
}

$("#cartItems")?.addEventListener("click", event => {
    const button = event.target.closest("[data-remove-cart]");
    if (!button) return;

    const index = Number(button.dataset.removeCart);

    if (!Number.isInteger(index)) return;

    cart.splice(index, 1);

    saveCart();
    renderCart();
});


/* =====================================================
   12. OPEN / CLOSE CART
===================================================== */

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
$("#closeCart")?.addEventListener("click", closeCart);
$("#cartOverlay")?.addEventListener("click", closeCart);


/* =====================================================
   13. CHECKOUT
===================================================== */

function updateCheckoutSummary() {
    const container = $("#checkoutItems");
    if (!container) return;

    container.innerHTML = cart.map(item => {
        const product = getProduct(item.id);
        if (!product) return "";

        return `
            <div class="checkout-item">
                <span>
                    ${escapeHTML(productName(product))}
                    × ${item.quantity}
                </span>

                <strong>
                    ${formatPrice(item.price * item.quantity)}
                </strong>
            </div>
        `;
    }).join("");

    const total = $("#checkoutTotal");

    if (total) {
        total.textContent = formatPrice(cartTotal());
    }
}

function openCheckout() {
    if (!cart.length) {
        alert(t("orderEmpty"));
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
    $("#checkoutSection").hidden = true;

    $("#shop")?.scrollIntoView({ behavior: "smooth" });
});


/* =====================================================
   14. ORDER SUBMISSION
===================================================== */

function fieldValue(form, name) {
    return form.elements[name]?.value?.trim() || "";
}

function createOrderReference() {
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
        reference.textContent =
            `${t("reference")}: ${order.number}`;
    }

    const paragraph = $("#orderSuccess p");

    if (paragraph) {
        paragraph.textContent = t("successText");
    }

    document.body.style.overflow = "hidden";
}

$("#checkoutForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!cart.length) {
        alert(t("orderEmpty"));
        return;
    }

    const invalidPrice = cart.some(item =>
        !Number.isFinite(item.price) || item.price <= 0
    );

    if (invalidPrice) {
        alert(t("priceMissing"));
        return;
    }

    if (!form.reportValidity()) return;

    const payment = form.querySelector(
        'input[name="payment"]:checked'
    );

    if (!payment) {
        alert(t("payment"));
        return;
    }

    const order = {
        number: createOrderReference(),

        customer: {
            name: fieldValue(form, "customerName"),
            phone: fieldValue(form, "phone"),
            email: fieldValue(form, "email"),
            address: fieldValue(form, "address"),
            city: fieldValue(form, "city"),
            notes: fieldValue(form, "notes")
        },

        payment: payment.value,

        items: cart.map(item => ({ ...item })),

        total: cartTotal(),

        date: new Date().toISOString(),

        status: "pending"
    };

    const orders = readStorage(STORE.ordersKey, []);

    orders.push(order);

    writeStorage(STORE.ordersKey, orders);

    cart = [];

    saveCart();
    renderCart();

    form.reset();

    $("#checkoutSection").hidden = true;

    showOrderSuccess(order);

    /*
      IMPORTANT:
      This version stores orders locally in the customer's browser.
      It does NOT send orders to the store owner.
      Backend / database integration is required for real orders.
    */
});


/* =====================================================
   15. SUCCESS MESSAGE
===================================================== */

$("#closeSuccess")?.addEventListener("click", () => {
    $("#orderSuccess").hidden = true;

    document.body.style.overflow = "";

    $("#shop")?.scrollIntoView({ behavior: "smooth" });
});


/* =====================================================
   16. MOBILE NAVIGATION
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
   17. KEYBOARD SUPPORT
===================================================== */

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    closeCart();
    closeProductModal();

    if ($("#searchPanel")) {
        $("#searchPanel").hidden = true;
    }

    $("#mainNavigation")?.classList.remove("active");
});


/* =====================================================
   18. INITIALIZE
===================================================== */

function initializeStore() {
    setupHero();

    applyLanguage();

    renderProducts();

    renderCart();

    if ($("#checkoutSection")) {
        $("#checkoutSection").hidden = true;
    }

    if ($("#productModal")) {
        $("#productModal").hidden = true;
    }

    if ($("#orderSuccess")) {
        $("#orderSuccess").hidden = true;
    }

    if ($("#searchPanel")) {
        $("#searchPanel").hidden = true;
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeStore);
} else {
    initializeStore();
}
