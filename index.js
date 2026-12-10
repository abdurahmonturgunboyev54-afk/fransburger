// ==========================================
// 1. MAHSULOTLAR BAZASI (10 ta asosiy + 6 ta qo'shimcha)
// ==========================================
const PRODUCTS = [
  {
    id: 1,
    name: "Classic Burger",
    category: "burgers",
    categoryLabel: "Burger",
    price: 32000,
    badge: "Mashhur",
    description: "100% mol go‘shti kotleti, yangi pomidor, tuzlangan bodring, aysberg va firmenniy sous.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Cheeseburger",
    category: "burgers",
    categoryLabel: "Burger",
    price: 36000,
    badge: "Top",
    description: "Olovda pishgan mol go‘shti kotleti, ikki qavat eritilgan chedder pishlog‘i va maxsus sous.",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Double Burger",
    category: "burgers",
    categoryLabel: "Burger",
    price: 48000,
    badge: "XL",
    description: "Ikkita suvli mol go‘shti kotleti, ikki hissa chedder pishlog‘i, qarsildoq piyoz halqalari.",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Spicy Chicken Burger",
    category: "burgers",
    categoryLabel: "Burger",
    price: 34000,
    badge: "Achchiq",
    description: "Qarsildoq tovuq filesi, xalapenyo qalampiri, chedder va achchiq-shirin sous.",
    image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Hot Dog",
    category: "hotdog",
    categoryLabel: "Hot-Dog",
    price: 22000,
    badge: "",
    description: "Yumshoq bulochka ichida dudlangan sosiska, xantal, ketchup va qovurilgan piyoz.",
    image: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Lavash",
    category: "hotdog",
    categoryLabel: "Lavash",
    price: 33000,
    badge: "Hit",
    description: "Yupqa xamir ichida barra mol go‘shti, chips, pomidor, bodring va sarimsoqli oq sous.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    name: "Royal Hot Dog",
    category: "hotdog",
    categoryLabel: "Hot-Dog",
    price: 28000,
    badge: "Yangi",
    description: "Ikkita sosiska, eritilgan pishloq sousi, tuzlangan bodring va maxsus grill sous.",
    image: "https://images.unsplash.com/photo-1541214113241-21578d2d9b62?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    name: "Pepperoni Pizza",
    category: "pizza",
    categoryLabel: "Pizza",
    price: 68000,
    badge: "32 sm",
    description: "Qarsildoq xamir, mozzarella pishlog‘i, dudlangan pepperoni kolbasasi va italyan sousi.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 9,
    name: "Four Cheese Pizza",
    category: "pizza",
    categoryLabel: "Pizza",
    price: 72000,
    badge: "32 sm",
    description: "Mozzarella, chedder, parmezan va dor-blyu pishloqlarining mukammal uyg‘unligi.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 10,
    name: "BBQ Meat Pizza",
    category: "pizza",
    categoryLabel: "Pizza",
    price: 78000,
    badge: "Shef tanlovi",
    description: "Mol go‘shti bo‘laklari, tovuq go‘shti, qizil piyoz, mozzarella va tutunli BBQ sous.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 11,
    name: "French Fries",
    category: "snacks",
    categoryLabel: "Snek",
    price: 16000,
    badge: "Krispi",
    description: "Oltin rangda qovurilgan, tashqarisi qarsildoq, ichi yumshoq kartoshka fri.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 12,
    name: "Nuggets",
    category: "snacks",
    categoryLabel: "Snek",
    price: 24000,
    badge: "9 dona",
    description: "Maxsus panirovkada qovurilgan yumshoq tovuq filesi bo‘laklari (9 dona).",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 13,
    name: "Crispy Wings",
    category: "snacks",
    categoryLabel: "Snek",
    price: 29000,
    badge: "6 dona",
    description: "Qarsildoq qobiqli, ichi suvli tovuq qanotchalari maxsus sous bilan.",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 14,
    name: "Coca-Cola",
    category: "drinks",
    categoryLabel: "Ichimlik",
    price: 10000,
    badge: "0.5 L",
    description: "Muzdek salqinlashtiruvchi Coca-Cola ichimligi (0.5 litr).",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 15,
    name: "Fanta",
    category: "drinks",
    categoryLabel: "Ichimlik",
    price: 10000,
    badge: "0.5 L",
    description: "Apelsin ta'mli salqin va gazlangan Fanta ichimligi (0.5 litr).",
    image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 16,
    name: "Berry Mojito",
    category: "drinks",
    categoryLabel: "Ichimlik",
    price: 18000,
    badge: "Muzdek",
    description: "Yangi yalpiz, laym va o‘rmon mevalari qo‘shilgan tetiklashtiruvchi limonad.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80",
  },
];

// ==========================================
// 2. HOLAT (STATE) VA LOCALSTORAGE
// ==========================================
const CART_STORAGE_KEY = "frans_burger_cart_v1";
let cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
let currentCategory = "all";
let searchQuery = "";

// Narxni chiroyli formatlash (masalan: 35 000 so'm)
function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// ==========================================
// 3. DOM ELEMENTLAR
// ==========================================
const productsGrid = document.getElementById("productsGrid");
const emptySearchState = document.getElementById("emptySearchState");
const categoryTabs = document.getElementById("categoryTabs");
const searchInput = document.getElementById("searchInput");

const cartBadge = document.getElementById("cartBadge");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const footerCartLink = document.getElementById("footerCartLink");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartFooter = document.getElementById("cartFooter");
const cartTotalCount = document.getElementById("cartTotalCount");
const cartTotalPrice = document.getElementById("cartTotalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

const orderModal = document.getElementById("orderModal");
const closeOrderModalBtn = document.getElementById("closeOrderModalBtn");
const orderFormWrapper = document.getElementById("orderFormWrapper");
const orderSuccessWrapper = document.getElementById("orderSuccessWrapper");
const orderForm = document.getElementById("orderForm");
const modalTotalAmount = document.getElementById("modalTotalAmount");
const successDetailsText = document.getElementById("successDetailsText");
const finishOrderBtn = document.getElementById("finishOrderBtn");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuIconOpen = document.getElementById("menuIconOpen");
const menuIconClose = document.getElementById("menuIconClose");

// ==========================================
// 4. MAHSULOTLARNI CHIZISH VA FILTRLASH
// ==========================================
function renderProducts() {
  const filtered = PRODUCTS.filter((product) => {
    const matchCategory = currentCategory === "all" || product.category === currentCategory;
    const matchSearch =
      product.name.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery);
    return matchCategory && matchSearch;
  });

  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptySearchState.classList.remove("hidden");
    return;
  }

  emptySearchState.classList.add("hidden");

  filtered.forEach((product, index) => {
    const inCart = cart.find((item) => item.id === product.id);
    const qtyBadge = inCart
      ? `<span class="absolute top-3 right-3 z-10 bg-[#FF9900] text-[#111111] font-extrabold text-xs px-2.5 py-1 rounded-lg shadow-md">Savatda: ${inCart.quantity}</span>`
      : "";

    const badgeHtml = product.badge
      ? `<span class="absolute top-3 left-3 z-10 bg-[#E32636] text-white font-bold text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-md">${product.badge}</span>`
      : "";

    const card = document.createElement("div");
    card.style.animationDelay = `${index * 45}ms`;
    card.className =
      "product-card card-animate bg-[#1B1B1B] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between group";

    card.innerHTML = `
      <div>
        <div class="relative h-48 sm:h-52 overflow-hidden bg-[#121212]">
          ${badgeHtml}
          ${qtyBadge}
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            class="product-img w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-transparent to-transparent opacity-60"></div>
        </div>

        <div class="p-5 pb-3">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[11px] font-bold uppercase tracking-wider text-[#FF9900]">${product.categoryLabel}</span>
          </div>
          <h3 class="font-bold text-lg sm:text-xl text-white group-hover:text-[#FF9900] transition-colors">
            ${product.name}
          </h3>
          <p class="text-gray-400 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">
            ${product.description}
          </p>
        </div>
      </div>

      <div class="p-5 pt-3 flex items-center justify-between gap-3 border-t border-white/5 mt-2">
        <div>
          <span class="text-[11px] text-gray-500 block">Narxi:</span>
          <span class="font-extrabold text-base sm:text-lg text-white">${formatPrice(product.price)}</span>
        </div>

        <button
          onclick="addToCart(${product.id})"
          class="btn-add-cart btn btn-sm sm:btn-md bg-[#FF9900] hover:bg-[#e68a00] text-[#111111] border-none font-extrabold rounded-xl px-4 shadow-md shadow-[#FF9900]/15 flex items-center gap-1.5"
        >
          <i data-lucide="plus" class="w-4 h-4 stroke-[2.5]"></i>
          <span>Savatga</span>
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  lucide.createIcons();
}

// ==========================================
// 5. SAVAT FUNKSIYALARI
// ==========================================
function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  saveCart();
  updateCartUI();
  renderProducts();
  showToast(`${product.name} savatga qo‘shildi!`);
}

function increaseQuantity(productId) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.quantity += 1;
  saveCart();
  updateCartUI();
  renderProducts();
}

function decreaseQuantity(productId) {
  const itemIndex = cart.findIndex((i) => i.id === productId);
  if (itemIndex === -1) return;

  if (cart[itemIndex].quantity > 1) {
    cart[itemIndex].quantity -= 1;
  } else {
    cart.splice(itemIndex, 1);
  }

  saveCart();
  updateCartUI();
  renderProducts();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
  renderProducts();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderProducts();
}

function getCartTotals() {
  return cart.reduce(
    (acc, item) => {
      acc.totalItems += item.quantity;
      acc.totalPrice += item.price * item.quantity;
      return acc;
    },
    { totalItems: 0, totalPrice: 0 }
  );
}

function updateCartUI() {
  const { totalItems, totalPrice } = getCartTotals();

  // Navbar badge
  cartBadge.textContent = totalItems;
  cartBadge.classList.add("scale-125");
  setTimeout(() => cartBadge.classList.remove("scale-125"), 180);

  // Drawer ichidagi ro'yxat
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
        <div class="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4 text-4xl">
          🛒
        </div>
        <h4 class="font-bold text-xl text-white">Savatingiz hozircha bo‘sh</h4>
        <p class="text-gray-400 text-sm mt-2 max-w-xs">
          Mazali burger, pizza yoki ichimliklarni menyudan tanlab savatga qo‘shing.
        </p>
        <button
          onclick="closeCart()"
          class="btn mt-6 bg-[#FF9900] hover:bg-[#e68a00] text-[#111111] border-none font-bold rounded-xl px-6"
        >
          Menyuga o‘tish
        </button>
      </div>
    `;
    cartFooter.classList.add("hidden");
    return;
  }

  cartFooter.classList.remove("hidden");
  cartTotalCount.textContent = `${totalItems} ta`;
  cartTotalPrice.textContent = formatPrice(totalPrice);

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#1E1E1E] border border-white/10">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="w-16 h-16 rounded-xl object-cover shrink-0"
        />

        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <h4 class="font-bold text-sm text-white truncate">${item.name}</h4>
            <button
              onclick="removeFromCart(${item.id})"
              aria-label="O'chirish"
              class="text-gray-500 hover:text-[#E32636] transition-colors"
            >
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>

          <p class="text-xs text-gray-400 mt-0.5">${formatPrice(item.price)} × ${item.quantity}</p>

          <div class="flex items-center justify-between mt-2.5">
            <div class="inline-flex items-center bg-[#111111] rounded-lg border border-white/10">
              <button
                onclick="decreaseQuantity(${item.id})"
                class="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-[#FF9900] font-bold"
              >−</button>
              <span class="px-2.5 text-xs font-bold text-white">${item.quantity}</span>
              <button
                onclick="increaseQuantity(${item.id})"
                class="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-[#FF9900] font-bold"
              >+</button>
            </div>

            <span class="font-extrabold text-sm text-[#FF9900]">
              ${formatPrice(item.price * item.quantity)}
            </span>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  lucide.createIcons();
}

// ==========================================
// 6. SAVAT DRAWER OCHISH / YOPISH
// ==========================================
function openCart() {
  cartOverlay.classList.remove("hidden");
  requestAnimationFrame(() => {
    cartOverlay.classList.remove("opacity-0");
    cartDrawer.classList.remove("translate-x-full");
  });
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartOverlay.classList.add("opacity-0");
  cartDrawer.classList.add("translate-x-full");
  setTimeout(() => {
    cartOverlay.classList.add("hidden");
  }, 300);
  document.body.style.overflow = "";
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
footerCartLink.addEventListener("click", openCart);
clearCartBtn.addEventListener("click", () => {
  clearCart();
  showToast("Savat tozalandi");
});

// ==========================================
// 7. BUYURTMA BERISH MODALI VA FORMA TEKSHIRUVI
// ==========================================
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;

  const { totalPrice } = getCartTotals();
  modalTotalAmount.textContent = formatPrice(totalPrice);

  orderFormWrapper.classList.remove("hidden");
  orderSuccessWrapper.classList.add("hidden");
  orderForm.reset();
  hideFormErrors();

  closeCart();
  orderModal.showModal();
});

closeOrderModalBtn.addEventListener("click", () => {
  orderModal.close();
});

finishOrderBtn.addEventListener("click", () => {
  orderModal.close();
});

function hideFormErrors() {
  document.getElementById("nameError").classList.add("hidden");
  document.getElementById("phoneError").classList.add("hidden");
  document.getElementById("addressError").classList.add("hidden");
}

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  hideFormErrors();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const note = document.getElementById("customerNote").value.trim();

  let isValid = true;

  if (name.length < 3) {
    document.getElementById("nameError").classList.remove("hidden");
    isValid = false;
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (digitsOnly.length < 9) {
    document.getElementById("phoneError").classList.remove("hidden");
    isValid = false;
  }

  if (address.length < 5) {
    document.getElementById("addressError").classList.remove("hidden");
    isValid = false;
  }

  if (!isValid) return;

  const { totalPrice } = getCartTotals();

  successDetailsText.innerHTML = `
    Hurmatli <strong>${name}</strong>, <strong>${formatPrice(totalPrice)}</strong> lik buyurtmangiz muvaffaqiyatli rasmiylashtirildi!<br/>
    Manzil: <strong>${address}</strong> • Tel: <strong>${phone}</strong>
    ${note ? `<br/>Izoh: <em>"${note}"</em>` : ""}
  `;

  orderFormWrapper.classList.add("hidden");
  orderSuccessWrapper.classList.remove("hidden");

  clearCart();
  lucide.createIcons();
});

// ==========================================
// 8. KATEGORIYA, QIDIRUV, MOBIL MENYU VA SCROLL
// ==========================================
categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".category-btn");
  if (!btn) return;

  document.querySelectorAll(".category-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  currentCategory = btn.dataset.category;
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderProducts();
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener("click", () => {
  const isHidden = mobileMenu.classList.toggle("hidden");
  menuIconOpen.classList.toggle("hidden", !isHidden);
  menuIconClose.classList.toggle("hidden", isHidden);
});

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuIconOpen.classList.remove("hidden");
    menuIconClose.classList.add("hidden");
  });
});

// Toast xabarnoma
function showToast(message) {
  const toastContainer = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className =
    "alert bg-[#1E1E1E] border border-[#FF9900]/50 text-white shadow-2xl rounded-2xl py-3 px-4 flex items-center gap-2 text-sm font-semibold";
  toast.innerHTML = `<span class="text-[#FF9900]">🍔</span> <span>${message}</span>`;

  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

// Navbar Scroll & Reveal Observer
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Preloader va boshlang'ich ishga tushirish
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("opacity-0");
    setTimeout(() => preloader.remove(), 500);
  }, 400);
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
renderProducts();
updateCartUI();
lucide.createIcons();