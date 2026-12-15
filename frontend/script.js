console.log("ShopEase JavaScript Loaded");
const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

let cart = [];

async function loadProducts() {
    try {
        const response = await fetch("/api/products");
        const products = await response.json();

        productGrid.innerHTML = "";

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <h3>${product.name}</h3>
                <p>Category: ${product.category}</p>
                <p>Price: ₹${product.price}</p>
                <button>Add to Cart</button>
            `;

            card.querySelector("button").addEventListener("click", () => {
                console.log("Button event attached:", product.name);
                addToCart(product);
            });

            productGrid.appendChild(card);
        });

    } catch (error) {
        productGrid.innerHTML = "<p>Unable to load products.</p>";
        console.error(error);
    }
}

function addToCart(product) {
    console.log("Add to Cart clicked:", product.name);
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    displayCart();
}

function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const div = document.createElement("div");

        div.innerHTML = `
            <p>
                ${item.name} - ₹${item.price}
                × ${item.quantity}
            </p>
        `;

        cartItems.appendChild(div);
    });

    cartTotal.textContent = `Total: ₹${total}`;
}

loadProducts();
