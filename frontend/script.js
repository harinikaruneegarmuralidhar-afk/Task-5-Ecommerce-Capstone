
const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const productForm = document.getElementById("productForm");
const formMessage = document.getElementById("formMessage");

let cart = [];

async function loadProducts() {
    try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("Unable to fetch products");

        const products = await response.json();
        productGrid.innerHTML = "";

        if (products.length === 0) {
            productGrid.innerHTML = "<p>No products available.</p>";
            return;
        }

        products.forEach(product => {
            const id = String(product._id || product.id);
            const card = document.createElement("div");
            card.className = "product-card";

            const name = document.createElement("h3");
            name.textContent = product.name;

            const category = document.createElement("p");
            category.textContent = "Category: " + product.category;

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + product.price;

            const addButton = document.createElement("button");
            addButton.textContent = "Add to Cart";
            addButton.onclick = () => addToCart({ ...product, id });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete Product";
            deleteButton.className = "delete-btn";
            deleteButton.onclick = () => deleteProduct(id);

            card.append(name, category, price, addButton, deleteButton);
            productGrid.appendChild(card);
        });
    } catch (error) {
        console.error(error);
        productGrid.innerHTML = "<p>Unable to load products. Check backend connection.</p>";
    }
}

productForm.addEventListener("submit", async event => {
    event.preventDefault();

    const product = {
        name: document.getElementById("productName").value.trim(),
        category: document.getElementById("productCategory").value.trim(),
        price: Number(document.getElementById("productPrice").value)
    };

    if (!product.name || !product.category || !Number.isFinite(product.price) || product.price < 0) {
        formMessage.textContent = "Please enter valid product details.";
        return;
    }

    try {
        const response = await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Product could not be added");

        productForm.reset();
        formMessage.textContent = "Product added successfully!";
        await loadProducts();
    } catch (error) {
        formMessage.textContent = error.message;
    }
});

async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
        const response = await fetch(`/api/products/${encodeURIComponent(id)}`, {
            method: "DELETE"
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Delete failed");

        cart = cart.filter(item => item.id !== id);
        displayCart();
        await loadProducts();
    } catch (error) {
        alert(error.message);
    }
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    displayCart();
}

function increaseQuantity(id) {
    const item = cart.find(product => product.id === id);
    if (item) item.quantity++;
    displayCart();
}

function decreaseQuantity(id) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    displayCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
        cartTotal.textContent = "Total: ₹0";
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += Number(item.price) * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = `₹${item.price} × ${item.quantity}`;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.onclick = () => increaseQuantity(item.id);

        const decrease = document.createElement("button");
        decrease.textContent = "-";
        decrease.onclick = () => decreaseQuantity(item.id);

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => removeFromCart(item.id);

        div.append(name, price, increase, decrease, remove);
        cartItems.appendChild(div);
    });

    cartTotal.textContent = `Total: ₹${total.toFixed(2)}`;
}

displayCart();
loadProducts();
