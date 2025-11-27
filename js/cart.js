// ================= CART INITIAL SETUP ===================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Cart save function
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Cart count update
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-count").textContent = count;
}
updateCartCount();


// ================= ADD TO CART ===================
document.querySelectorAll(".add-cart-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const product = {
            id: btn.dataset.id,
            name: btn.dataset.name,
            price: parseInt(btn.dataset.price),
            img: btn.dataset.img,
        };

        const exist = cart.find(item => item.id === product.id);

        if (exist) {
            exist.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }

        saveCart();
        updateCartCount();
        renderCart();
    });
});


// ================= OPEN CART POPUP ===================
function openCart() {
    let cartBox = document.createElement("div");
    cartBox.className = "cart-box";
    cartBox.innerHTML = `
        <div class="cart-container">
            <h2>Your Cart</h2>
            <div id="cart-items"></div>
            <button class="close-btn" onclick="closeCart()">Close</button>
        </div>
    `;
    document.body.appendChild(cartBox);
    renderCart();
}

function closeCart() {
    document.querySelector(".cart-box").remove();
}


// ================= RENDER CART ===================
function renderCart() {
    const container = document.getElementById("cart-items");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "<h3 style='text-align:center;'>Cart is Empty</h3>";
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" />
            <div class="info">
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>
                
                <div class="qty-box">
                    <button onclick="decreaseQty('${item.id}')">-</button>
                    <span>${item.qty}</span>
                    <button onclick="increaseQty('${item.id}')">+</button>
                </div>

                <button class="remove-btn" onclick="removeItem('${item.id}')">
                    Remove
                </button>
            </div>
        </div>
    `).join("");
}

function openSignin() {
    document.getElementById("signin-popup").style.display = "flex";
}

function closeSignin() {
    document.getElementById("signin-popup").style.display = "none";
}

function loginUser() {
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("signin-error");

    // Static login credentials
    let staticEmail = "shailendra@gmail.com";
    let staticPassword = "123456";

    if (email === staticEmail && pass === staticPassword) {
        msg.style.color = "green";
        msg.innerText = "Login Successful!";

        

        setTimeout(() => {
            closeSignin();
            openDashboard();
        }, 800);
    } else {
        msg.innerText = "Invalid Email or Password!";
    }
    function openDashboard() {
    document.getElementById("user-dashboard").style.display = "flex";
}

function closeDashboard() {
    document.getElementById("user-dashboard").style.display = "none";
}

    
}


// ================= QUANTITY FUNCTIONS ===================
function increaseQty(id) {
    const item = cart.find(i => i.id === id);
    item.qty++;
    saveCart();
    updateCartCount();
    renderCart();
}

function decreaseQty(id) {
    const item = cart.find(i => i.id === id);

    if (item.qty > 1) {
        item.qty--;
    } else {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart();
    updateCartCount();
    renderCart();
}


// ================= REMOVE ITEM ===================
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartCount();
    renderCart();

}

// ================= NAV BAR SEARCH ===================
function searchProducts() {
    let query = document.getElementById("navSearch").value.toLowerCase();
    let category = document.querySelector(".search-select").value;

    document.querySelectorAll(".product-card").forEach(card => {
        let name = card.querySelector("h3").innerText.toLowerCase();

        // Simple category check (static)
        let inCategory = true;
        if (category !== "all") {
            inCategory = name.includes(category);
        }

        // Match search query
        if (name.includes(query) && inCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Typing search
document.getElementById("navSearch").addEventListener("keyup", searchProducts);

// Search icon click
document.querySelector(".search-icon").addEventListener("click", searchProducts);
