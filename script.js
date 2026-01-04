const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if(bar){
    bar.addEventListener("click", () => {
        nav.classList.add("active");
    })
}

if(close){
    close.addEventListener("click", () => {
        nav.classList.remove("active");
    })
}





//To show the cart-count on the navbar of every pages

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalQty = 0;

    cart.forEach(item => {
        totalQty += item.quantity;
    });

    document.querySelectorAll(".cart-count").forEach(el => {
        el.textContent = totalQty;
    });
}

// Run on page load
document.addEventListener("DOMContentLoaded", updateCartCount);

// Listen for cart updates and changes the cart count live with user interection
document.addEventListener("cartUpdated", updateCartCount);








// To show the product details of all products
const productCards = document.querySelectorAll(".pro");

// Check if there are any product cards on this page
if (productCards.length > 0) {
    productCards.forEach(card => {
        card.addEventListener("click", () => {
            // Get the product id from data-id
            const id = card.dataset.id;

            // Redirect to product details page with id
            window.location.href = `sproduct.html?id=${id}`;
        });
    });
}







