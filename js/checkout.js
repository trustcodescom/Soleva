import { getCart } from "./cart.js";

const checkoutPage = document.querySelector(".checkout-page");

if (checkoutPage) {

    // =========================
// ORDER SUMMARY
// =========================

const checkoutProducts = document.querySelector("#checkout-products");
const checkoutItemCount = document.querySelector("#checkout-item-count");

const checkoutSubtotal = document.querySelector("#checkout-subtotal");
const checkoutDelivery = document.querySelector("#checkout-delivery");
const checkoutTotal = document.querySelector("#checkout-total");

function formatPrice(price) {
    return `₦${price.toLocaleString("en-NG")}`;
}

function renderCheckoutSummary() {

    const cart = getCart();

    if (!cart.length) {
        checkoutProducts.innerHTML = `
            <p>Your cart is empty.</p>
        `;

        return;
    }

    let subtotal = 0;

    checkoutProducts.innerHTML = cart.map(item => {

        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;
        
        return `
            <div class="checkout-product">

                <div class="checkout-product-image">
                    <img src="${item.image}" alt="${item.name}">
                    <span>${item.quantity}</span>
                </div>

                <div class="checkout-product-details">
                    <h3>${item.name}</h3>

                    <p>
                        ${[
                            item.size ? `Size: ${item.size}` : "",
                            item.color ? `Colour: ${item.color}` : ""
                        ].filter(Boolean).join(" · ")}
                    </p>
                </div>

                <span class="checkout-product-price">
                    ${formatPrice(itemTotal)}
                </span>

            </div>
        `;

    }).join("");

    checkoutItemCount.textContent =
        `${cart.reduce((total, item) => total + item.quantity, 0)} items`;

    checkoutSubtotal.textContent = formatPrice(subtotal);

    // Delivery fee will be calculated later.
    checkoutDelivery.textContent = "To be confirmed";

    checkoutTotal.textContent = formatPrice(subtotal);
}

renderCheckoutSummary();


    const checkoutForm = document.querySelector("#checkout-form");

    // FORM INPUTS
    const email = document.querySelector("#checkout-email");
    const firstName = document.querySelector("#first-name");
    const lastName = document.querySelector("#last-name");
    const phone = document.querySelector("#checkout-phone");

    const address = document.querySelector("#checkout-address");
    const city = document.querySelector("#checkout-city");
    const state = document.querySelector("#checkout-state");

    checkoutForm.addEventListener("submit", (event) => {

        event.preventDefault();

        let isValid = true;

        // EMAIL VALIDATION
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            isValid = false;
            alert("Please enter a valid email address.");
        }

        // NAME VALIDATION
        else if (firstName.value.trim().length < 2) {
            isValid = false;
            alert("Please enter a valid first name.");
        }

        else if (lastName.value.trim().length < 2) {
            isValid = false;
            alert("Please enter a valid last name.");
        }

        // PHONE VALIDATION
        const phonePattern = /^(0[789][01]\d{8}|234[789][01]\d{8}|\+234[789][01]\d{8})$/;

        if (isValid && !phonePattern.test(phone.value.trim())) {
            isValid = false;
            alert("Please enter a valid Nigerian phone number.");
        }

        // ADDRESS VALIDATION
        if (isValid && address.value.trim().length < 5) {
            isValid = false;
            alert("Please enter your delivery address.");
        }

        else if (isValid && city.value.trim().length < 2) {
            isValid = false;
            alert("Please enter your city.");
        }

        else if (isValid && !state.value) {
            isValid = false;
            alert("Please select your state.");
        }

        // DELIVERY VALIDATION
        if (isValid && !checkoutForm.querySelector('input[name="delivery"]:checked')) {
            isValid = false;
            alert("Please select a delivery method.");
        }

        // PAYMENT VALIDATION
        if (isValid && !checkoutForm.querySelector('input[name="payment"]:checked')) {
            isValid = false;
            alert("Please select a payment method.");
        }

        if (isValid) {
            window.location.href = "payment.html";
        }

    });

}