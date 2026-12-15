const productGrid = document.getElementById("productGrid");

async function loadProducts() {
    try {
        const response = await fetch("http://localhost:5000/api/products");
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

            productGrid.appendChild(card);
        });
    } catch (error) {
        productGrid.innerHTML = "<p>Unable to load products.</p>";
        console.error("Error loading products:", error);
    }
}

loadProducts();
