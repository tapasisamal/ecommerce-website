// -------- GET CART DATA FROM LOCALSTORAGE --------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const tbody = document.querySelector("#cart tbody");
const cartSubtotalElem = document.querySelector("#subtotal table tr:nth-child(1) td:nth-child(2)");
const cartTotalElem = document.querySelector("#subtotal table tr:nth-child(3) td:nth-child(2)");

const emptyCartMsg = document.getElementById("empty-cart-message");


// -------- FUNCTION TO DISPLAY CART ITEMS --------
function renderCart() {

    const cartTable = document.querySelector("#cart table");
    const cartAddSection = document.getElementById("cart-add");

    // -------- EMPTY CART --------
    if (cart.length === 0) {

        if (emptyCartMsg) emptyCartMsg.style.display = "block";
        if (cartTable) cartTable.style.display = "none";
        if (cartAddSection) cartAddSection.style.display = "none";
        if (cartSubtotalElem) cartSubtotalElem.textContent = "₹0.00";
        if (cartTotalElem) cartTotalElem.textContent = "₹0.00";

        document.dispatchEvent(new Event("cartUpdated"));
        return;
        
    }

    // -------- CART HAS ITEMS --------
    if (emptyCartMsg) emptyCartMsg.style.display = "none";
    if (cartTable) cartTable.style.display = "table";
    if (cartAddSection) cartAddSection.style.display = "flex";



    if (!tbody) return; //Prevents errors when this script runs on other pages (e.g.,shop.html)

    tbody.innerHTML = ""; // Clear existing cart rows before re-rendering
    let total = 0; // Used to calculate cart total dynamically

    cart.forEach((item, index) => {
        let subtotal = item.price * item.quantity;
        total += subtotal;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><a href="#" class="remove-item" data-index="${index}"><i class="far fa-times-circle"></i></a></td>
            <td><img src="${item.image}" alt=""></td>
            <td>${item.title}</td>
            <td>₹${item.price}</td>
            <td><input type="number" min="1" value="${item.quantity}" data-index="${index}"></td>
            <td>₹${subtotal.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });

    cartSubtotalElem.textContent = `₹${total.toFixed(2)}`;
    cartTotalElem.textContent = `₹${total.toFixed(2)}`;

    // Update header cart count after rendering
    document.dispatchEvent(new Event("cartUpdated"));
}

// -------- REMOVE ITEM FROM CART --------
if (tbody) {
    tbody.addEventListener("click", (e) => {
        if (e.target.closest(".remove-item")) {
            const index = e.target.closest(".remove-item").dataset.index;
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();

            // Dispatch event so header updates. Notify all pages that cart changed
            document.dispatchEvent(new Event("cartUpdated"));
        }
    });
}

// -------- UPDATE QUANTITY --------
if (tbody) {
    tbody.addEventListener("change", (e) => {
        if (e.target.type === "number") {
            const index = e.target.dataset.index;
            let newQty = Number(e.target.value);
            if (newQty < 1) newQty = 1;
            cart[index].quantity = newQty;
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();

            // Dispatch event so header updates. Notify all pages that cart changed
            document.dispatchEvent(new Event("cartUpdated"));
        }
    });
}

// -------- INITIAL RENDER --------
renderCart();
