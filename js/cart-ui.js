import { getCartCount } from "./cart.js";

// UPDATE CART BADGE
export function updateCartUI() {

    document.querySelectorAll(".cart-link").forEach(cartLink => {

        let badge = cartLink.querySelector(".cart-count");

        // CREATE BADGE IF IT DOESN'T EXIST
        if (!badge) {
            badge = document.createElement("span");
            badge.className = "cart-count";
            cartLink.appendChild(badge);
        }

        const count = getCartCount();

        badge.textContent = count > 99 ? "99+" : count;

        badge.hidden = count === 0;

    });

}


// INITIALIZE
updateCartUI();


// LISTEN FOR CART CHANGES
window.addEventListener("cartUpdated", updateCartUI);