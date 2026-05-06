// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add to cart
function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    saveCart();
    updateCart();
}

// Update cart UI
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const totalDisplay = document.getElementById("total");
    const cartCount = document.getElementById("cartCount");

    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        count += item.qty;

        const li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ₹${item.price} x ${item.qty}
            <button onclick="changeQty(${index}, -1)">−</button>
            <button onclick="changeQty(${index}, 1)">+</button>
        `;

        cartItems.appendChild(li);
    });

    totalDisplay.textContent = total;
    cartCount.textContent = count;

    saveCart();
}

// Change quantity
function changeQty(index, change) {
    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// Section switching
function showSection(sectionId) {
    document.getElementById("products").classList.add("hidden");
    document.getElementById("cartSection").classList.add("hidden");
    document.getElementById("payment").classList.add("hidden");

    document.getElementById(sectionId).classList.remove("hidden");
}

// Proceed to payment
function showPayment() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    showSection("payment");
}

// Confirm order
function confirmOrder() {
    const name = document.getElementById("custName").value;
    const phone = document.getElementById("custPhone").value;
    const address = document.getElementById("custAddress").value;

    if (!name || !phone || !address) {
        alert("Please fill all details!");
        return;
    }

    alert("✅ Order placed successfully!\nThank you " + name);

    cart = [];
    saveCart();
    updateCart();
    showSection("products");
}

// Run on page load
window.onload = function () {
    updateCart();
};