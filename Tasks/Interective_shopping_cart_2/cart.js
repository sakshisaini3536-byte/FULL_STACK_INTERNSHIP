const products = [
    { id: 1, name: "Mobile", price: 899 },
    { id: 2, name: "Laptop", price: 54999 },
    { id: 3, name: "Headphones", price: 1499 },
    { id: 4, name: "Keyboard", price: 799 },
    { id: 5, name: "Smart Watch", price: 2499 },
    { id: 6, name: "Mouse", price: 499 }
];

let cart = [];
let filteredProducts = products;

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");
const searchInput = document.getElementById("searchInput");
const cartSection = document.querySelector(".cart-section");

function renderProducts() {
    productList.innerHTML = filteredProducts.map((product) => {
        return `
            <div class="product-card">
                <p class="product-name">${product.name}</p>
                <p class="product-price">Rs. ${product.price}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    }).join("");

    if (filteredProducts.length === 0) {
        productList.innerHTML = `<p class="empty-cart">No products found.</p>`;
    }

    document.querySelectorAll(".product-card").forEach((card) => {
        const priceText = card.querySelector(".product-price").innerHTML;
        const price = Number(priceText.replace("Rs. ", ""));

        if (price > 1000) {
            card.classList.add("expensive");
        }
    });
}

function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    const cartProduct = cart.find((item) => item.id === productId);

    if (cartProduct) {
        cartProduct.quantity = cartProduct.quantity + 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    renderCart();
}

function updateQuantity(productId, change) {
    const cartProduct = cart.find((item) => item.id === productId);

    if (!cartProduct) {
        return;
    }

    cartProduct.quantity = cartProduct.quantity + change;

    if (cartProduct.quantity <= 0) {
        removeFromCart(productId);
    } else {
        renderCart();
    }
}

function calculateTotal() {
    let itemCount = 0;
    let priceTotal = 0;

    cart.forEach((item) => {
        itemCount = itemCount + item.quantity;
        priceTotal = priceTotal + item.price * item.quantity;
    });

    totalItems.innerHTML = itemCount;
    totalPrice.innerHTML = priceTotal;
}

function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Your cart is empty. Add a product to begin.</p>`;
        cartSection.classList.add("is-empty");
        calculateTotal();
        return;
    }

    cartSection.classList.remove("is-empty");

    cartItems.innerHTML = cart.map((item) => {
        const subtotal = item.price * item.quantity;
        const expensiveClass = item.price > 1000 ? "expensive" : "";

        return `
            <div class="cart-item ${expensiveClass}">
                <div class="cart-row">
                    <span class="cart-name">${item.name}</span>
                    <span>Rs. ${item.price}</span>
                </div>
                <div class="cart-row">
                    <span>Quantity: ${item.quantity}</span>
                    <span class="cart-subtotal">Subtotal: Rs. ${subtotal}</span>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    }).join("");

    calculateTotal();
}

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();

    filteredProducts = products.filter((product) => {
        return product.name.toLowerCase().includes(searchText);
    });

    renderProducts();
}

renderProducts();
renderCart();
