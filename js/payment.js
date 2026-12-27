import { getCartTotal, clearCart } from "./cart.js";

const paymentPage = document.querySelector(".payment-page");

if (paymentPage) {

    const paymentTotal = document.querySelector("#payment-total");

    const total = getCartTotal();

    paymentTotal.textContent = `₦${total.toLocaleString("en-NG")}`;

}


const continuePayment = document.querySelector("#continue-payment");

if (paymentPage && continuePayment) {

    continuePayment.addEventListener("click", () => {

        const selectedMethod = document.querySelector(
            'input[name="payment-method"]:checked'
        );

        if (!selectedMethod) {
            alert("Please select a payment method.");
            return;
        }

        const method = selectedMethod.value;

        alert(`Demo: ${method.toUpperCase()} payment completed.`);

        clearCart();

        window.location.href = "payment-success.html";

    });

}