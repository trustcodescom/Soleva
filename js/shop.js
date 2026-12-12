import { products } from "./data/products.js";
import { createProductCard } from "./components/productcard.js";


// ==========================================
// 1. PRODUCT RENDERING
// ==========================================

const shopProducts = document.querySelector("#shop-products");
const productCount = document.querySelector("#product-count");
const loadMoreBtn = document.querySelector("#load-more");

const productsPerLoad = 12;
let visibleProducts = productsPerLoad;

function renderProducts(productList) {
    if (!shopProducts) return;

    const visibleList = productList.slice(0, visibleProducts);

    shopProducts.innerHTML = visibleList
        .map((product, index) => {
            return createProductCard(product, true, index, 50, false);
        })
        .join("");

    if (productCount) {
        productCount.textContent = `${productList.length} Products`;
    }

    if (loadMoreBtn) {
        loadMoreBtn.hidden = visibleList.length >= productList.length;
    }
}

renderProducts(products);

if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
        visibleProducts += productsPerLoad;
        renderProducts(products);
    });
}
// PRODUCT SORTING

const sortSelect = document.querySelector("#sort-select");

if (sortSelect) {
    sortSelect.addEventListener("change", () => {
        let sortedProducts = [...products];

        switch (sortSelect.value) {
            case "price-asc":
                sortedProducts.sort((a, b) => a.price - b.price);
                break;

            case "price-desc":
                sortedProducts.sort((a, b) => b.price - a.price);
                break;

            case "name-asc":
                sortedProducts.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );
                break;

            case "name-desc":
                sortedProducts.sort((a, b) =>
                    b.name.localeCompare(a.name)
                );
                break;

            default:
                sortedProducts = [...products];
        }

        renderProducts(sortedProducts);
    });
}


// ==========================================
// 2. SHOP FILTER PANEL
// ==========================================

const filterToggle = document.querySelector("#filter-toggle");
const filterClose = document.querySelector("#filter-close");
const filterPanel = document.querySelector("#shop-filters");
const filterBackdrop = document.querySelector("#filter-backdrop");

if (filterToggle && filterClose && filterPanel && filterBackdrop) {

    function openFilters() {
        filterPanel.classList.add("active");
        filterBackdrop.classList.add("active");

        document.body.style.overflow = "hidden";

        filterToggle.setAttribute("aria-expanded", "true");
        filterPanel.setAttribute("aria-hidden", "false");
    }

    function closeFilters() {
        filterPanel.classList.remove("active");
        filterBackdrop.classList.remove("active");

        document.body.style.overflow = "";

        filterToggle.setAttribute("aria-expanded", "false");
        filterPanel.setAttribute("aria-hidden", "true");
    }

    filterToggle.addEventListener("click", openFilters);
    filterClose.addEventListener("click", closeFilters);
    filterBackdrop.addEventListener("click", closeFilters);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeFilters();
        }
    });
}


// ==========================================
// 3. TOAST NOTIFICATION
// ==========================================

const toast = document.querySelector("#toast");
const toastMessage = document.querySelector("#toast-message");

let toastTimer;

function showToast(message) {

    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}


// ==========================================
// 4. WISHLIST TOGGLE
// ==========================================

document.addEventListener("click", (event) => {

    const wishlistBtn = event.target.closest(".wishlist-btn");

    if (!wishlistBtn) return;

    wishlistBtn.classList.toggle("active");

    const icon = wishlistBtn.querySelector("i");

    if (wishlistBtn.classList.contains("active")) {

        icon.classList.replace("fa-regular", "fa-solid");

        showToast("Added to wishlist successfully");

    } else {

        icon.classList.replace("fa-solid", "fa-regular");

        showToast("Removed from wishlist");
    }
});


// ==========================================
// 5. CART QUANTITY CONTROL
// ==========================================

const cart = {};

document.addEventListener("click", (event) => {

    const addBtn = event.target.closest(".add-to-cart-btn");
    const plusBtn = event.target.closest(".quantity-plus");
    const minusBtn = event.target.closest(".quantity-minus");


    // ADD PRODUCT

    if (addBtn) {

        if (addBtn.disabled) return;

        addBtn.disabled = true;

        const productId = addBtn.dataset.productId;
        const cartAction = addBtn.closest(".cart-action");
        const quantityControl = cartAction.querySelector(".quantity-control");

        const icon = addBtn.querySelector("i");
        const text = addBtn.querySelector("span");

        cart[productId] = 1;

        showToast("Added to cart successfully");

        // Show confirmation

        icon.classList.replace("fa-bag-shopping", "fa-check");

        text.textContent = "Added to Cart";

        addBtn.classList.add("added");


        // Show quantity control

        setTimeout(() => {

            addBtn.hidden = true;

            quantityControl.hidden = false;

            quantityControl.querySelector(".quantity-value").textContent = 1;

            // Restore original button

            icon.classList.replace("fa-check", "fa-bag-shopping");

            text.textContent = "Add to Cart";

            addBtn.classList.remove("added");

            addBtn.disabled = false;

        }, 600);
    }


    // INCREASE QUANTITY

    if (plusBtn) {

        const productId = plusBtn.closest(".product-card").dataset.productId;

        const quantityControl = plusBtn.closest(".quantity-control");

        cart[productId]++;

        quantityControl.querySelector(".quantity-value").textContent =
            cart[productId];
    }


    // DECREASE QUANTITY

    if (minusBtn) {

        const productId = minusBtn.closest(".product-card").dataset.productId;

        const quantityControl = minusBtn.closest(".quantity-control");

        const cartAction = minusBtn.closest(".cart-action");

        const addButton = cartAction.querySelector(".add-to-cart-btn");

        cart[productId]--;

        if (cart[productId] <= 0) {

            delete cart[productId];

            quantityControl.hidden = true;

            addButton.hidden = false;

        } else {

            quantityControl.querySelector(".quantity-value").textContent =
                cart[productId];
        }
    }

});