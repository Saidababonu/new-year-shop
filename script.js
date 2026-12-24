

// 1. MAHSULOTLAR MASSIVI

const products = [
    { id: 1, name: "Yangi yil archasi", price: 250000, category: "Bezaklar", emoji: "🎄" },
    { id: 2, name: "Oltin archa shari", price: 15000, category: "Bezaklar", emoji: "🟡" },
    { id: 3, name: "Qizil archa shari", price: 15000, category: "Bezaklar", emoji: "🔴" },
    { id: 4, name: "Yulduzcha bezak", price: 25000, category: "Bezaklar", emoji: "⭐" },
    { id: 5, name: "Qor parchasi bezagi", price: 20000, category: "Bezaklar", emoji: "❄️" },
    { id: 6, name: "Archa girlyandasi", price: 85000, category: "Chiroqlar", emoji: "✨" },
    { id: 7, name: "LED chiroqlar", price: 65000, category: "Chiroqlar", emoji: "💡" },
    { id: 8, name: "Rangli chiroqlar", price: 55000, category: "Chiroqlar", emoji: "🌈" },
    { id: 9, name: "Oltin chiroqli yulduz", price: 45000, category: "Chiroqlar", emoji: "🌟" },
    { id: 10, name: "Deraza chiroqlari", price: 70000, category: "Chiroqlar", emoji: "🪟" },
    { id: 11, name: "Sovg'a qutisi", price: 35000, category: "Sovg'alar", emoji: "🎁" },
    { id: 12, name: "Bayram sovg'a paketi", price: 18000, category: "Sovg'alar", emoji: "🛍️" },
    { id: 13, name: "Yangi yil krujkasi", price: 45000, category: "Sovg'alar", emoji: "☕" },
    { id: 14, name: "Qorbobo yumshoq o'yinchoq", price: 95000, category: "O'yinchoqlar", emoji: "🎅" },
    { id: 15, name: "Qor odam o'yinchog'i", price: 65000, category: "O'yinchoqlar", emoji: "⛄" },
    { id: 16, name: "Kiyikcha o'yinchog'i", price: 55000, category: "O'yinchoqlar", emoji: "🦌" },
    { id: 17, name: "Qorbobo shapkasi", price: 30000, category: "O'yinchoqlar", emoji: "🧑‍🎄" },
    { id: 18, name: "Archa etagi", price: 75000, category: "Bezaklar", emoji: "🎄" },
    { id: 19, name: "Dekorativ sham", price: 28000, category: "Bezaklar", emoji: "🕯️" },
    { id: 20, name: "Bayram gulchambari", price: 90000, category: "Bezaklar", emoji: "🌿" },
    { id: 21, name: "Oltin rangli lenta", price: 12000, category: "Bezaklar", emoji: "🎀" },
    { id: 22, name: "Qor purkagich", price: 25000, category: "Bezaklar", emoji: "❄️" },
    { id: 23, name: "Yulduzli projektor", price: 120000, category: "Chiroqlar", emoji: "🌠" },
    { id: 24, name: "LED shamlar", price: 40000, category: "Chiroqlar", emoji: "🕯️" },
    { id: 25, name: "Qorbobo qo'g'irchog'i", price: 110000, category: "O'yinchoqlar", emoji: "🎅" },
    { id: 26, name: "Bayram ayiqchasi", price: 85000, category: "O'yinchoqlar", emoji: "🧸" },
    { id: 27, name: "Sovg'a savatchasi", price: 60000, category: "Sovg'alar", emoji: "🧺" },
    { id: 28, name: "Bayram paypoqlari", price: 35000, category: "Sovg'alar", emoji: "🧦" },
    { id: 29, name: "Yangi yil otkritkasi", price: 10000, category: "Sovg'alar", emoji: "💌" },
    { id: 30, name: "Qorli sharcha", price: 50000, category: "O'yinchoqlar", emoji: "🔮" }
];

// 2. SAVAT MASSIVI

let cart = [];

// 3. HTML ELEMENTLARI

const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search-input");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");
const clearCartBtn = document.getElementById("clear-cart");

let selectedCategory = "Barchasi";

// 4. NARXNI FORMATLASH

function formatPrice(price) {
    return price.toLocaleString("uz-UZ") + " so'm";
}

// 5. MAHSULOTLARNI EKRANGA CHIQARISH

function renderProducts(list) {
    productList.innerHTML = "";

    if (list.length === 0) {
        productList.innerHTML =
            '<p class="no-products">😔 Mahsulot topilmadi!</p>';
        return;
    }

    list.forEach(function (product) {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img
                    src="https://loremflickr.com/600/450/christmas?lock=${product.id}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
                >
                <div class="image-fallback">${product.emoji}</div>
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-price">${formatPrice(product.price)}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    🛒 Savatga qo'shish
                </button>
            </div>
        `;

        productList.appendChild(card);
    });
}

// 6. SAVATGA MAHSULOT QO'SHISH

function addToCart(productId) {
    const product = products.find(function (item) {
        return item.id === productId;
    });

    const existingProduct = cart.find(function (item) {
        return item.id === productId;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
}

// 7. SAVATDAGI MAHSULOTLAR SONINI HISOBLASH

function renderCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Savat hozircha bo‘sh 🎁</p>';
    }

    let total = 0;
    let count = 0;

    cart.forEach(function (item) {
        total += item.price * item.quantity;
        count += item.quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <h4>${item.emoji} ${item.name}</h4>
                <p>${formatPrice(item.price)} × ${item.quantity}</p>
            </div>

            <div class="cart-controls">
                <button class="quantity-btn"
                    onclick="changeQuantity(${item.id}, -1)">−</button>

                <strong>${item.quantity}</strong>

                <button class="quantity-btn"
                    onclick="changeQuantity(${item.id}, 1)">+</button>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">✕</button>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = count;
    totalPrice.textContent = formatPrice(total);
}

// 8. MAHSULOT MIQDORINI O'ZGARTIRISH

function changeQuantity(productId, amount) {
    const product = cart.find(function (item) {
        return item.id === productId;
    });

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    renderCart();
}

// 9. SAVATDAN MAHSULOTNI O'CHIRISH

function removeFromCart(productId) {
    cart = cart.filter(function (item) {
        return item.id !== productId;
    });

    renderCart();
}

// 10. SAVATNI TOZALASH

clearCartBtn.addEventListener("click", function () {
    cart = [];
    renderCart();
});

// 11. QIDIRUV

searchInput.addEventListener("input", function () {
    filterProducts();
});

// 12. KATEGORIYALAR

const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        categoryButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        filterProducts();
    });
});

// 13. QIDIRUV VA KATEGORIYANI BIRGALIKDA ISHLATISH

function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(function (product) {
        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "Barchasi" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    renderProducts(filteredProducts);
}

// 14. SAYTNI ISHGA TUSHIRISH

renderProducts(products);
renderCart();
