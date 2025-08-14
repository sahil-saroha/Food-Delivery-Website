let cartCount = 0;
let cartItems = [];

// Add to Cart
function addToCart(itemName, price) {
    cartCount++;
    cartItems.push({ itemName, price });
    document.getElementById("cart-count").innerText = cartCount;
    alert(`${itemName} added to cart!`);
}

// Filter by category
function filterCategory(category) {
    let items = document.querySelectorAll(".menu-item");
    items.forEach(item => {
        if (category === "all" || item.getAttribute("data-category") === category) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

// Modal handling
const loginBtn = document.getElementById("login-btn");
const modal = document.getElementById("login-modal");
const closeModal = document.getElementById("close-modal");
const submitLogin = document.getElementById("submit-login");
const switchToSignup = document.getElementById("switch-to-signup");

let isSignup = false;

loginBtn.addEventListener("click", () => {
    modal.style.display = "flex";
    isSignup = false;
    document.getElementById("modal-title").innerText = "Login";
    submitLogin.innerText = "Login";
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

switchToSignup.addEventListener("click", (e) => {
    e.preventDefault();
    isSignup = true;
    document.getElementById("modal-title").innerText = "Sign Up";
    submitLogin.innerText = "Sign Up";
});

submitLogin.addEventListener("click", async () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
        alert("Please fill in both fields");
        return;
    }

    try {
        const endpoint = isSignup ? "/signup" : "/login";
        const res = await fetch(`http://localhost:3000${endpoint}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        alert(data.message);

        if (res.ok && !isSignup) {
            modal.style.display = "none";
            loginBtn.innerText = `Hello, ${username}`;
            loginBtn.disabled = true;
        }
    } catch (err) {
        console.error(err);
        alert("Something went wrong");
    }
});
