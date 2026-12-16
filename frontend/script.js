
const API_URL = "http://localhost:5000";

let allProducts = [];

async function loadProducts() {
    const message = document.getElementById("message");

    try {
        message.textContent = "Loading products...";

        // Check backend health
        const healthResponse = await fetch(`${API_URL}/health`);

        if (!healthResponse.ok) {
            throw new Error("Backend is not responding.");
        }

        document.getElementById("systemStatus").textContent = "Online";

        // Fetch products from PostgreSQL through Flask
        const response = await fetch(`${API_URL}/api/products`);

        if (!response.ok) {
            throw new Error("Could not retrieve products.");
        }

        allProducts = await response.json();

        displayProducts(allProducts);
        updateStatistics(allProducts);

        message.textContent = `${allProducts.length} products loaded successfully.`;

    } catch (error) {
        message.textContent = "Error: " + error.message;
        document.getElementById("systemStatus").textContent = "Offline";
        console.error(error);
    }
}

function displayProducts(products) {
    const table = document.getElementById("productTable");

    table.innerHTML = "";

    products.forEach(product => {
        const row = document.createElement("tr");

        const stockStatus = Number(product.quantity) <= 10
            ? "Low Stock"
            : "Available";

        row.innerHTML = `
            <td>${product.id}</td>
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category || "General")}</td>
            <td>${Number(product.price).toLocaleString("en-US")}</td>
            <td>${product.quantity}</td>
            <td>
                <span class="${Number(product.quantity) <= 10
                    ? "status low-stock"
                    : "status"}">
                    ${stockStatus}
                </span>
            </td>
        `;

        table.appendChild(row);
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function updateStatistics(products) {
    const totalProducts = products.length;

    const totalStock = products.reduce(
        (sum, product) => sum + Number(product.quantity), 0
    );

    const totalValue = products.reduce(
        (sum, product) => sum + Number(product.price), 0
    );

    const averagePrice = totalProducts
        ? totalValue / totalProducts
        : 0;

    document.getElementById("totalProducts").textContent =
        totalProducts;

    document.getElementById("totalStock").textContent =
        totalStock.toLocaleString();

    document.getElementById("averagePrice").textContent =
        "RWF " + averagePrice.toLocaleString("en-US", {
            maximumFractionDigits: 0
        });
}

document.getElementById("searchInput").addEventListener(
    "input",
    function () {
        const search = this.value.toLowerCase();

        const filteredProducts = allProducts.filter(product =>
            product.name.toLowerCase().includes(search) ||
            (product.category || "").toLowerCase().includes(search)
        );

        displayProducts(filteredProducts);
        document.getElementById("message").textContent =
            `${filteredProducts.length} matching products found.`;
    }
);

loadProducts();
