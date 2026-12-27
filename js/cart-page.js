import {
    getCart,
    updateCartQuantity,
    removeFromCart,
    getCartTotal
} from "./cart.js";


// ==========================================
// CHECK IF CART PAGE EXISTS
// ==========================================

const cartPage = document.querySelector(".cart-page");

if (cartPage) {

    // CART ELEMENTS
    const cartItemsContainer = document.querySelector("#cart-items");
    const emptyCart = document.querySelector("#empty-cart");
    const cartItemsCount = document.querySelector("#cart-items-count");

    const cartSubtotal = document.querySelector("#cart-subtotal");
    const cartTotal = document.querySelector("#cart-total");

    const checkoutButton = document.querySelector("#checkout-btn");


    // FORMAT PRICE
    function formatPrice(price) {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);
    }


    // RENDER CART
    function renderCart() {

        const cart = getCart();

        // UPDATE ITEM COUNT
        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        cartItemsCount.textContent = `${totalItems} Items`;


        // CHECK EMPTY CART
        if (cart.length === 0) {

            cartItemsContainer.innerHTML = "";
            emptyCart.hidden = false;

        } else {

            emptyCart.hidden = true;

            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item" data-product-id="${item.id}">

                    <!-- CLICKABLE PRODUCT INFORMATION -->
                    <a href="detailspage.html?id=${item.id}" class="cart-item-link">

                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>

                        <div class="cart-item-details">
                            <h3>${item.name}</h3>

                            <div class="cart-item-meta">
                                <p>Size: <span>${item.size || "Not selected"}</span></p>
                                <p>Colour: <span>${item.color || "Not selected"}</span></p>
                                <p class="cart-item-stock">In Stock</p>
                            </div>
                        </div>

                        <div class="cart-item-price">
                            ${formatPrice(item.price)}
                        </div>

                    </a>

                    <!-- REMOVE BUTTON -->
                    <button type="button" class="remove-cart-item">
                        <i class="fa-regular fa-trash-can"></i>
                        <span>Remove</span>
                    </button>

                    <!-- QUANTITY CONTROLS -->
                    <div class="cart-item-quantity">

                        <button type="button" class="quantity-minus">
                            <i class="fa-solid fa-minus"></i>
                        </button>

                        <span class="quantity-value">${item.quantity}</span>

                        <button type="button" class="quantity-plus">
                            <i class="fa-solid fa-plus"></i>
                        </button>

                    </div>

                </div>
            `).join("");

        }


        // UPDATE SUMMARY
        const total = getCartTotal();

        cartSubtotal.textContent = formatPrice(total);
        cartTotal.textContent = formatPrice(total);

    }


    // CART BUTTON ACTIONS
    cartItemsContainer.addEventListener("click", (event) => {

        const cartItemElement = event.target.closest(".cart-item");

        if (!cartItemElement) return;

        const productId = cartItemElement.dataset.productId;
        const cart = getCart();

        const product = cart.find(
            item => String(item.id) === String(productId)
        );

        if (!product) return;


        // INCREASE QUANTITY
        if (event.target.closest(".quantity-plus")) {
            updateCartQuantity(productId, product.quantity + 1);
        }


        // DECREASE QUANTITY
        if (event.target.closest(".quantity-minus")) {
            updateCartQuantity(productId, product.quantity - 1);
        }


        // REMOVE PRODUCT
        if (event.target.closest(".remove-cart-item")) {
            removeFromCart(productId);
        }

    });


    // UPDATE CART WHEN CHANGED
    window.addEventListener("cartUpdated", renderCart);


    // CHECKOUT BUTTON
    checkoutButton.addEventListener("click", () => {

        if (getCart().length === 0) return;

        window.location.href = "checkout.html";

    });


    // INITIAL RENDER
    renderCart();

}