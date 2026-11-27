
/* =========================================
   MACARON LAB — KARAKOL
   Главный JavaScript
========================================= */

// ВАЖНО:
// Впиши сюда настоящий номер магазина,
// когда он будет подтверждён.
// Формат: 996XXXXXXXXX, без + и пробелов.

const WHATSAPP_NUMBER = "996709509000";


/* =========================================
   1. ТОВАРЫ
========================================= */

const products = [
    {
        id: 1,
        name: "Классические макаронс",
        description: "Нежные французские пирожные с воздушной начинкой.",
        price: 120,
        category: "macarons",
        badge: "Хит продаж",
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600"
    },
    {
        id: 2,
        name: "Клубничные макаронс",
        description: "Нежный вкус клубники с ароматной начинкой.",
        price: 130,
        category: "macarons",
        badge: "Популярное",
        image: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=600"
    },
    {
        id: 3,
        name: "Малиновые макаронс",
        description: "Яркий ягодный вкус для любителей сладкого.",
        price: 130,
        category: "macarons",
        badge: "Новинка",
        image: "https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?w=600"
    },
    {
        id: 4,
        name: "Шоколадные макаронс",
        description: "Насыщенный шоколадный вкус и нежная текстура.",
        price: 140,
        category: "macarons",
        badge: "Любимый вкус",
        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600"
    },
    {
        id: 5,
        name: "Набор Sweet Box",
        description: "Ассорти из ярких и вкусных макаронс.",
        price: 650,
        category: "sets",
        badge: "Для подарка",
        image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=600"
    },
    {
        id: 6,
        name: "Набор Pink Love",
        description: "Красивый сладкий набор в нежных оттенках.",
        price: 850,
        category: "sets",
        badge: "Популярное",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600"
    },
    {
        id: 7,
        name: "Десертное ассорти",
        description: "Разнообразие сладких угощений.",
        price: 500,
        category: "desserts",
        badge: "Вкусно",
        image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600"
    },
    {
        id: 8,
        name: "Сладкий подарок",
        description: "Элегантный сладкий сюрприз для близких.",
        price: 950,
        category: "gifts",
        badge: "Особенный",
        image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600"
    },
    {
        id: 9,
        name: "Ванильные макаронс",
        description: "Мягкий сливочный вкус с ароматом ванили.",
        price: 120,
        category: "macarons",
        badge: "Классика",
        image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600"
    },
    {
        id: 10,
        name: "Большой Sweet Box",
        description: "Праздничный набор сладостей для компании.",
        price: 1200,
        category: "sets",
        badge: "Большой набор",
        image: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=600"
    },
    {
        id: 11,
        name: "Праздничный десерт",
        description: "Сладкое дополнение к праздничному столу.",
        price: 700,
        category: "desserts",
        badge: "Для праздника",
        image: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?w=600"
    },
    {
        id: 12,
        name: "Подарочный набор",
        description: "Сладкий подарок для особенного человека.",
        price: 1500,
        category: "gifts",
        badge: "Подарок",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600"
    }
];


/* =========================================
   2. СОСТОЯНИЕ
========================================= */

let cart = [];

try {
    const savedCart = localStorage.getItem("macaronLabCart");

    if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
            cart = parsedCart.filter(item => {
                const product = products.find(p => p.id === item.id);

                return product &&
                    Number.isInteger(item.quantity) &&
                    item.quantity > 0;
            });
        }
    }
} catch (error) {
    console.warn("Не удалось загрузить корзину:", error);
    cart = [];
}

let activeCategory = "all";
let searchValue = "";


/* =========================================
   3. ЭЛЕМЕНТЫ HTML
========================================= */

const productsGrid = document.getElementById("productsGrid");
const categories = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");

const cartCount = document.getElementById("cartCount");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartFooter = document.getElementById("cartFooter");
const cartTotal = document.getElementById("cartTotal");

const checkoutModal = document.getElementById("checkoutModal");
const modalTotal = document.getElementById("modalTotal");

const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");


/* =========================================
   4. ФОРМАТИРОВАНИЕ ЦЕНЫ
========================================= */

function formatPrice(price) {
    return new Intl.NumberFormat("ru-RU").format(price) + " сом";
}


/* =========================================
   5. СОХРАНЕНИЕ КОРЗИНЫ
========================================= */

function saveCart() {
    try {
        localStorage.setItem(
            "macaronLabCart",
            JSON.stringify(cart)
        );
    } catch (error) {
        console.warn("Не удалось сохранить корзину:", error);
    }
}


/* =========================================
   6. ОТОБРАЖЕНИЕ ТОВАРОВ
========================================= */

function renderProducts() {

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            activeCategory === "all" ||
            product.category === activeCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.description.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {

        productsGrid.innerHTML = `
            <div class="empty-products">
                <div style="font-size:50px">🍬</div>
                <h3>Ничего не найдено</h3>
                <p>Попробуй изменить поисковый запрос.</p>
            </div>
        `;

        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => {

        return `
            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <span class="product-badge">
                        ${product.badge}
                    </span>

                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="product-bottom">

                        <span class="product-price">
                            ${formatPrice(product.price)}
                        </span>

                        <button
                            class="add-button"
                            data-add="${product.id}"
                        >
                            + Добавить
                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join("");
}


/* =========================================
   7. ФИЛЬТРАЦИЯ
========================================= */

categories.addEventListener("click", function(event) {

    const button = event.target.closest(".category");

    if (!button) return;

    document.querySelectorAll(".category").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    activeCategory = button.dataset.category;

    renderProducts();
});


/* =========================================
   8. ПОИСК
========================================= */

searchInput.addEventListener("input", function() {

    searchValue = this.value.trim().toLowerCase();

    renderProducts();

});


/* =========================================
   9. ДОБАВЛЕНИЕ В КОРЗИНУ
========================================= */

productsGrid.addEventListener("click", function(event) {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const productId = Number(button.dataset.add);

    addToCart(productId);

    button.textContent = "✓ Добавлено";

    setTimeout(() => {
        button.textContent = "+ Добавить";
    }, 800);

});


function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCart();
}


/* =========================================
   10. УДАЛЕНИЕ И ИЗМЕНЕНИЕ КОЛИЧЕСТВА
========================================= */

function changeQuantity(productId, change) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }

    updateCart();
}


function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();
}


/* =========================================
   11. ОБНОВЛЕНИЕ КОРЗИНЫ
========================================= */

function updateCart() {

    saveCart();

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = getTotalPrice();

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = formatPrice(totalPrice);
    modalTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {

        cartItems.innerHTML = "";

        cartEmpty.style.display = "flex";
        cartFooter.style.display = "none";

        return;
    }

    cartEmpty.style.display = "none";
    cartFooter.style.display = "block";

    renderCartItems();
}


function getTotalPrice() {

    return cart.reduce((sum, item) => {

        const product = products.find(p => p.id === item.id);

        if (!product) return sum;

        return sum + product.price * item.quantity;

    }, 0);

}


/* =========================================
   12. ОТОБРАЖЕНИЕ КОРЗИНЫ
========================================= */

function renderCartItems() {

    cartItems.innerHTML = cart.map(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        return `

            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="cart-item-info">

                    <h4>${product.name}</h4>

                    <p>${formatPrice(product.price * item.quantity)}</p>

                    <div class="quantity-controls">

                        <button
                            data-minus="${product.id}"
                            aria-label="Уменьшить количество"
                        >−</button>

                        <span>${item.quantity}</span>

                        <button
                            data-plus="${product.id}"
                            aria-label="Увеличить количество"
                        >+</button>

                    </div>

                </div>

                <button
                    class="remove-item"
                    data-remove="${product.id}"
                    aria-label="Удалить товар"
                >×</button>

            </div>

        `;

    }).join("");
}


cartItems.addEventListener("click", function(event) {

    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) {
        changeQuantity(Number(plus.dataset.plus), 1);
    }

    if (minus) {
        changeQuantity(Number(minus.dataset.minus), -1);
    }

    if (remove) {
        removeFromCart(Number(remove.dataset.remove));
    }

});


/* =========================================
   13. ОТКРЫТИЕ И ЗАКРЫТИЕ КОРЗИНЫ
========================================= */

function openCart() {

    cartSidebar.classList.add("show");
    cartOverlay.classList.add("show");

    document.body.style.overflow = "hidden";
}


function closeCart() {

    cartSidebar.classList.remove("show");
    cartOverlay.classList.remove("show");

    document.body.style.overflow = "";
}


document.getElementById("openCart").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

document.getElementById("continueShopping").addEventListener("click", function() {

    closeCart();

    document.getElementById("catalog").scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================================
   14. ОТКРЫТИЕ ФОРМЫ ЗАКАЗА
========================================= */

document.getElementById("checkoutBtn").addEventListener("click", function() {

    if (cart.length === 0) return;

    modalTotal.textContent = formatPrice(getTotalPrice());

    closeCart();

    checkoutModal.classList.add("show");

    document.body.style.overflow = "hidden";

});


function closeCheckoutModal() {

    checkoutModal.classList.remove("show");

    document.body.style.overflow = "";

}


document.getElementById("closeModal").addEventListener(
    "click",
    closeCheckoutModal
);


checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {
        closeCheckoutModal();
    }

});


/* =========================================
   15. ПОДГОТОВКА ЗАКАЗА
========================================= */

function createOrderMessage(order) {

    const itemsText = order.items.map((item, index) => {

        return `${index + 1}. ${item.name}
Количество: ${item.quantity}
Цена: ${formatPrice(item.price * item.quantity)}`;

    }).join("\n\n");

    return `
🍬 НОВЫЙ ЗАКАЗ — MACARON LAB

👤 Имя: ${order.name}
📞 Телефон: ${order.phone}

🛍️ МОЙ ЗАКАЗ:

${itemsText}

------------------------

💰 ИТОГО: ${formatPrice(order.total)}

🚚 Получение: ${order.delivery}

📍 Адрес: ${order.address || "Самовывоз"}

💬 Комментарий:
${order.comment || "Нет"}

------------------------
Спасибо!
    `.trim();

}


/* =========================================
   16. ОТПРАВКА ЗАКАЗА
========================================= */

document.getElementById("checkoutForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Корзина пуста!");
            return;
        }

        const name = document.getElementById("customerName").value.trim();

        const phone = document.getElementById("customerPhone").value.trim();

        const delivery = document.getElementById("deliveryType").value;

        const address = document.getElementById("customerAddress").value.trim();

        const comment = document.getElementById("customerComment").value.trim();

        if (!name || !phone) {
            alert("Заполни имя и номер телефона.");
            return;
        }

        if (delivery === "Доставка" && !address) {
            alert("Укажи адрес доставки.");
            return;
        }

        const order = {

            name,
            phone,
            delivery,
            address,
            comment,

            items: cart.map(item => {

                const product = products.find(p => p.id === item.id);

                return {
                    name: product.name,
                    price: product.price,
                    quantity: item.quantity
                };

            }),

            total: getTotalPrice()

        };

        const message = createOrderMessage(order);

        // Если номер магазина уже настроен — открываем WhatsApp.

        if (/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {

            const whatsappURL =
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, "_blank", "noopener,noreferrer");

            alert(
                "Заказ подготовлен! Проверь WhatsApp и нажми кнопку отправки сообщения."
            );

        } else {

            // Пока номер магазина неизвестен,
            // копируем готовый заказ для ручной отправки.

            try {

                await navigator.clipboard.writeText(message);

                alert(
                    "Номер WhatsApp магазина ещё не настроен.\n\n" +
                    "Текст заказа скопирован! Его можно отправить магазину вручную."
                );

            } catch (error) {

                window.prompt(
                    "Скопируй текст заказа:",
                    message
                );

            }

        }

    }
);


/* =========================================
   17. МОБИЛЬНОЕ МЕНЮ
========================================= */

menuToggle.addEventListener("click", function() {

    nav.classList.toggle("open");

});


nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function() {

        nav.classList.remove("open");

    });

});


/* =========================================
   18. ЗАКРЫТИЕ ПО ESCAPE
========================================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeCart();

        closeCheckoutModal();

        nav.classList.remove("open");

    }

});


/* =========================================
   19. ЗАПУСК САЙТА
========================================= */

function init() {

    renderProducts();

    updateCart();

    console.log("🍬 MACARON LAB успешно запущен!");

}

init();


/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

document.addEventListener("DOMContentLoaded", function() {

    const animatedElements = document.querySelectorAll(
        ".section .container, .advantages-grid, .promo-content"
    );

    if (!("IntersectionObserver" in window)) {
        return;
    }

    animatedElements.forEach(element => {
        element.classList.add("scroll-reveal");
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });

});
