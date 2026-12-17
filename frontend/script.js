
const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

let cart = [];

async function loadProducts() {
    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        const products = await response.json();

        productGrid.innerHTML = "";

        products.forEach(product => {
            // MongoDB uses _id; fallback to id if available
            const productId = String(product._id || product.id);

            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <h3>${product.name}</h3>
                <p>Category: ${product.category}</p>
                <p>Price: ₹${product.price}</p>
                <button type="button">Add to Cart</button>
            `;

            card.querySelector("button").addEventListener("click", () => {
                addToCart({
                    ...product,
                    id: productId
                });
            });

            productGrid.appendChild(card);
        });

    } catch (error) {
        console.error("Product loading error:", error);
        productGrid.innerHTML = "<p>Unable to load products.</p>";
    }
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}

function increaseQuantity(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
        displayCart();
    }
}

function decreaseQuantity(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }

        displayCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "Total: ₹0";
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += Number(item.price) * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <button type="button" class="increase">+</button>
            <button type="button" class="decrease">-</button>
            <button type="button" class="remove">Remove</button>
        `;

        div.querySelector(".increase").addEventListener("click", () => {
            increaseQuantity(item.id);
        });

        div.querySelector(".decrease").addEventListener("click", () => {
            decreaseQuantity(item.id);
        });

        div.querySelector(".remove").addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartItems.appendChild(div);
    });

    cartTotal.textContent = `Total: ₹${total}`;
}

displayCart();
loadProducts();
