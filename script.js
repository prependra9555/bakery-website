// ==============================
// MOBILE MENU
// ==============================

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// Close mobile menu when clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


// ==============================
// PRODUCT FILTER
// ==============================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const products =
    document.querySelectorAll(".product-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class
        button.classList.add("active");

        const category =
            button.dataset.category;

        products.forEach(product => {

            if (
                category === "all" ||
                product.dataset.category === category
            ) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

});


// ==============================
// CART
// ==============================

let cart = [];

const cartButton =
    document.getElementById("cartButton");

const cartSidebar =
    document.getElementById("cartSidebar");

const cartOverlay =
    document.getElementById("cartOverlay");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");


// Open cart

cartButton.addEventListener("click", () => {

    cartSidebar.classList.add("active");

    cartOverlay.classList.add("active");

});


// Close cart

closeCart.addEventListener("click", closeCartPanel);

cartOverlay.addEventListener("click", closeCartPanel);


function closeCartPanel() {

    cartSidebar.classList.remove("active");

    cartOverlay.classList.remove("active");

}


// ==============================
// ADD TO CART
// ==============================

const addButtons =
    document.querySelectorAll(".add-cart");


addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name =
            button.dataset.name;

        const price =
            Number(button.dataset.price);


        const existingItem =
            cart.find(item => item.name === name);


        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({

                name: name,
                price: price,
                quantity: 1

            });

        }


        updateCart();

        showToast(`${name} added to cart!`);

    });

});


// ==============================
// UPDATE CART
// ==============================

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let quantity = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div>🛍️</div>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add something delicious!
                </p>

            </div>

        `;

    }


    cart.forEach((item, index) => {

        total +=
            item.price * item.quantity;

        quantity += item.quantity;


        const cartItem =
            document.createElement("div");

        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <div class="cart-item-icon">
                🍰
            </div>

            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <p>
                    ₹${item.price} × ${item.quantity}
                </p>

            </div>

            <button
                class="remove-item"
                onclick="removeItem(${index})"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    cartCount.textContent = quantity;

    cartTotal.textContent =
        `₹${total}`;

}


// ==============================
// REMOVE ITEM
// ==============================

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// ==============================
// TOAST MESSAGE
// ==============================

function showToast(message) {

    const toast =
        document.getElementById("toast");

    toast.querySelector("span")
        .textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// ==============================
// CONTACT FORM
// ==============================

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    showToast(
        `Thank you ${name}! Your message has been sent.`
    );

    contactForm.reset();

});


// ==============================
// CHECKOUT
// ==============================

const checkoutButton =
    document.getElementById("checkoutBtn");


checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your cart is empty!");

        return;

    }


    showToast(
        "Checkout system coming soon!"
    );

});