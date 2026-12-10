// Cart Array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save Cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add To Cart
function addToCart(name, price) {
    let item = {
        name: name,
        price: price
    };
    cart.push(item);
    saveCart();
    showCart();
    alert(name + " added to your bag!");
}

// Show Cart
function showCart() {
    let cartItems = document.querySelector(".cart-items");
    let cartTotal = document.querySelector(".cart-total-value");
    let cartCount = document.querySelector(".cart-count");
    let total = 0;
    if (cartItems) {
        cartItems.innerHTML = "";
        if (cart.length == 0) {
            cartItems.innerHTML = "<p>Your bag is empty.</p>";
        }
        for (let i = 0; i < cart.length; i++) {
            total += cart[i].price;
            cartItems.innerHTML += `
                <div class="cart-item">
                    <p>${cart[i].name}</p>
                    <p>EGP ${cart[i].price}</p>
                    <button onclick="removeItem(${i})">Remove</button>
                </div>
            `;
        }
    }
    if (cartTotal) {
        cartTotal.innerHTML = "EGP " + total;
    }
    if (cartCount) {
        cartCount.innerHTML = cart.length;
    }
}

// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    showCart();
}

// Open Cart
let cartTrigger = document.querySelector(".cart-trigger");
if (cartTrigger) {
    cartTrigger.onclick = function () {
        document.body.classList.add("cart-open");
    };
}

// Close Cart
let cartClose = document.querySelector(".cart-close");
if (cartClose) {
    cartClose.onclick = function () {
        document.body.classList.remove("cart-open");
    };
}

// Close Cart Overlay
let cartOverlay = document.querySelector(".cart-overlay");
if (cartOverlay) {
    cartOverlay.onclick = function () {
        document.body.classList.remove("cart-open");
    };
}

// Checkout
let checkout = document.querySelector(".checkout-btn");
if (checkout) {
    checkout.onclick = function () {
        if (cart.length == 0) {
            alert("Your bag is empty!");
        } else {
            alert("Thank you for shopping with us!");
        }
    };
}

// Show Cart When Page Opens
showCart();

// Form Validation
let form = document.getElementById("contactForm");
if (form) {
    form.onsubmit = function (event) {
        event.preventDefault();
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let product = document.getElementById("product").value;
        let message = document.getElementById("message").value;
        if (name == "") {
            alert("Please enter your name");
        }
        else if (email == "") {
            alert("Please enter your email");
        }
        else if (!email.includes("@") || !email.includes(".")) {
            alert("Please enter a valid email");
        }
        else if (product == "") {
            alert("Please enter a product");
        }
        else if (message == "") {
            alert("Please enter your message");
        }
        else {
            alert("Your message has been sent!");
            form.reset();
        }
    };
}
