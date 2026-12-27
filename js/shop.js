import { products } from "./data/products.js";
import { createProductCard } from "./components/productcard.js";
import { addToCart, getCartItem, updateCartQuantity } from "./cart.js";

// ==========================================
// 1. PRODUCT ELEMENTS
// ==========================================

const shopProducts = document.querySelector("#shop-products");
const productCount = document.querySelector("#product-count");
const loadMoreBtn = document.querySelector("#load-more");
const sortSelect = document.querySelector("#sort-select");

const minPriceInput = document.querySelector("#min-price");
const maxPriceInput = document.querySelector("#max-price");

const filterApply = document.querySelector(".filter-apply");
const filterReset = document.querySelector(".filter-reset");

const filterToggle = document.querySelector("#filter-toggle");
const filterClose = document.querySelector("#filter-close");
const filterPanel = document.querySelector("#shop-filters");
const filterBackdrop = document.querySelector("#filter-backdrop");

const productsPerLoad = 12;
let visibleProducts = productsPerLoad;


// ==========================================
// 2. CATEGORY NORMALIZATION
// ==========================================

const categoryAliases = {
    formal: "formal shoes",
    sports: "sports shoes"
};

function normalizeCategory(category = "") {
    return category
        .trim()
        .toLowerCase()
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ");
}

function normalizeValue(value = "") {
    return value
        .trim()
        .toLowerCase()
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ");
}


// ==========================================
// 3. CATEGORY URL FILTER
// ==========================================

const categoryParam = new URLSearchParams(
    window.location.search
).get("category");

const requestedCategory = categoryParam
    ? normalizeCategory(
        categoryAliases[normalizeCategory(categoryParam)] || categoryParam
    )
    : "";

const categoryProducts = requestedCategory
    ? products.filter(product =>
        normalizeCategory(product.category) === requestedCategory
    )
    : [...products];


// ==========================================
// 4. PRODUCT SORTING
// ==========================================

function sortProducts(productList, sortValue) {

    const sortedList = [...productList];

    switch (sortValue) {

        case "price-asc":
            return sortedList.sort((a, b) => a.price - b.price);

        case "price-desc":
            return sortedList.sort((a, b) => b.price - a.price);

        case "name-asc":
            return sortedList.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        case "name-desc":
            return sortedList.sort((a, b) =>
                b.name.localeCompare(a.name)
            );

        default:
            return sortedList;
    }
}

let displayedProducts = sortProducts(
    categoryProducts,
    sortSelect?.value || "default"
);


// ==========================================
// 5. APPLIED FILTER VALUES
// ==========================================

let appliedMinPrice = 0;
let appliedMaxPrice = Infinity;

let appliedCategories = [];
let appliedGenders = [];
let appliedAvailability = [];


// ==========================================
// 6. PRODUCT FILTERING
// ==========================================

function filterProducts(productList) {

    return productList.filter(product => {

        // PRICE
        const matchesPrice =
            product.price >= appliedMinPrice &&
            product.price <= appliedMaxPrice;


        // CATEGORY
        const productCategory = normalizeCategory(product.category);

        const matchesCategory =
            appliedCategories.length === 0 ||
            appliedCategories.some(category => {

                const selectedCategory =
                    categoryAliases[category] || category;

                return normalizeCategory(selectedCategory) === productCategory;
            });


        // GENDER
        const productGender = normalizeValue(product.gender || "");

        const matchesGender =
            appliedGenders.length === 0 ||
            appliedGenders.includes(productGender);


        // AVAILABILITY
        const productAvailability = normalizeValue(
            product.availability || ""
        );

        const matchesAvailability =
            appliedAvailability.length === 0 ||
            appliedAvailability.includes(productAvailability);


        // ALL FILTERS MUST MATCH
        return (
            matchesPrice &&
            matchesCategory &&
            matchesGender &&
            matchesAvailability
        );

    });
}


// ==========================================
// 7. RENDER PRODUCTS
// ==========================================

function renderProducts(productList) {

    if (!shopProducts) return;

    const filteredList = filterProducts(productList);

    const visibleList = filteredList.slice(0, visibleProducts);

    shopProducts.innerHTML = visibleList.length
        ? visibleList.map((product, index) => {

            return createProductCard(
                product,
                true,
                index,
                50,
                false
            );

        }).join("")

        : '<p class="no-products-message">No products found. Try adjusting your filters.</p>';

    // SYNCHRONIZE CART BUTTONS
    shopProducts.querySelectorAll(".product-card").forEach(card => {
        const productId = card.dataset.productId;
        const cartItem = getCartItem(productId);

        const addButton = card.querySelector(".add-to-cart-btn");
        const quantityControl = card.querySelector(".quantity-control");

        if (!addButton || !quantityControl) return;

        addButton.hidden = !!cartItem;
        quantityControl.hidden = !cartItem;

        if (cartItem) {
            quantityControl.querySelector(".quantity-value").textContent =
                cartItem.quantity;
        }
    });

    // PRODUCT COUNT
    if (productCount) {
        productCount.textContent = `${filteredList.length} Products`;
    }


    // LOAD MORE
    if (loadMoreBtn) {
        loadMoreBtn.hidden =
            visibleList.length >= filteredList.length;
    }

}

renderProducts(displayedProducts);


// ==========================================
// 8. LOAD MORE
// ==========================================

if (loadMoreBtn) {

    loadMoreBtn.addEventListener("click", () => {

        visibleProducts += productsPerLoad;

        renderProducts(displayedProducts);

    });

}


// ==========================================
// 9. SORTING EVENT
// ==========================================

if (sortSelect) {

    sortSelect.addEventListener("change", () => {

        displayedProducts = sortProducts(
            categoryProducts,
            sortSelect.value
        );

        visibleProducts = productsPerLoad;

        renderProducts(displayedProducts);

    });

}


// ==========================================
// 10. FILTER PANEL
// ==========================================

// DESKTOP ACCESSIBILITY

function updateFilterAccessibility() {

    if (!filterPanel) return;

    const isDesktop = window.matchMedia(
        "(min-width: 1024px)"
    ).matches;

    filterPanel.setAttribute(
        "aria-hidden",
        isDesktop ? "false" : "true"
    );

}

updateFilterAccessibility();

window.addEventListener("resize", updateFilterAccessibility);


// OPEN FILTERS

function openFilters() {

    if (!filterPanel || !filterBackdrop) return;

    filterPanel.setAttribute("aria-hidden", "false");

    filterPanel.classList.add("active");

    filterBackdrop.classList.add("active");

    document.body.style.overflow = "hidden";

    filterToggle?.setAttribute("aria-expanded", "true");

}


// CLOSE FILTERS

function closeFilters() {

    if (!filterPanel || !filterBackdrop) return;

    // Desktop sidebar remains visible
    if (window.matchMedia("(min-width: 1024px)").matches) {
        return;
    }

    // Move focus outside before hiding the panel
    filterToggle?.focus();

    filterPanel.classList.remove("active");

    filterBackdrop.classList.remove("active");

    document.body.style.overflow = "";

    filterToggle?.setAttribute("aria-expanded", "false");

    filterPanel.setAttribute("aria-hidden", "true");

}


// FILTER EVENTS

if (filterToggle && filterClose && filterPanel && filterBackdrop) {

    filterToggle.addEventListener("click", openFilters);

    filterClose.addEventListener("click", closeFilters);

    filterBackdrop.addEventListener("click", closeFilters);

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeFilters();
        }

    });

}


// ==========================================
// 11. TOAST NOTIFICATION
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
// 12. APPLY ALL FILTERS
// ==========================================

if (filterApply) {

    filterApply.addEventListener("click", () => {

        // GET PRICE VALUES

        const minPrice = minPriceInput.value === ""
            ? 0
            : Number(minPriceInput.value);

        const maxPrice = maxPriceInput.value === ""
            ? Infinity
            : Number(maxPriceInput.value);


        // VALIDATE PRICE

        if (
            !Number.isFinite(minPrice) ||
            minPrice < 0 ||
            (maxPrice !== Infinity &&
                (!Number.isFinite(maxPrice) || maxPrice < 0))
        ) {

            showToast("Please enter a valid price");

            return;

        }

        if (minPrice > maxPrice) {

            showToast("Minimum price cannot exceed maximum price");

            return;

        }


        // SAVE PRICE FILTERS

        appliedMinPrice = minPrice;

        appliedMaxPrice = maxPrice;


        // SAVE CATEGORY FILTERS

        appliedCategories = [
            ...filterPanel.querySelectorAll(
                'input[name="category"]:checked'
            )
        ].map(input => input.value);


        // SAVE GENDER FILTERS

        appliedGenders = [
            ...filterPanel.querySelectorAll(
                'input[name="gender"]:checked'
            )
        ].map(input => normalizeValue(input.value));


        // SAVE AVAILABILITY FILTERS

        appliedAvailability = [
            ...filterPanel.querySelectorAll(
                'input[name="availability"]:checked'
            )
        ].map(input => normalizeValue(
            input.value === "in-stock"
                ? "In Stock"
                : input.value === "out-of-stock"
                    ? "Out of Stock"
                    : input.value
        ));


        // RESET PAGINATION

        visibleProducts = productsPerLoad;


        // DISPLAY FILTERED PRODUCTS

        renderProducts(displayedProducts);


        // CLOSE FILTER PANEL

        closeFilters();

    });

}


// ==========================================
// 13. RESET ALL FILTERS
// ==========================================

if (filterReset) {

    filterReset.addEventListener("click", () => {

        // CLEAR PRICE INPUTS

        if (minPriceInput) {
            minPriceInput.value = "";
        }

        if (maxPriceInput) {
            maxPriceInput.value = "";
        }


        // UNCHECK ALL CHECKBOXES

        if (filterPanel) {

            filterPanel.querySelectorAll(
                'input[type="checkbox"]'
            ).forEach(input => {

                input.checked = false;

            });

        }


        // RESET APPLIED VALUES

        appliedMinPrice = 0;

        appliedMaxPrice = Infinity;

        appliedCategories = [];

        appliedGenders = [];

        appliedAvailability = [];


        // RESET PAGINATION

        visibleProducts = productsPerLoad;


        // RESTORE PRODUCTS

        renderProducts(displayedProducts);


        // CLOSE FILTER PANEL

        closeFilters();

    });

}


// ==========================================
// 14. WISHLIST TOGGLE
// ==========================================

document.addEventListener("click", event => {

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
// 15. CART QUANTITY CONTROL
// ==========================================

document.addEventListener("click", event => {

    const addBtn = event.target.closest(".add-to-cart-btn");
    const plusBtn = event.target.closest(".quantity-plus");
    const minusBtn = event.target.closest(".quantity-minus");


    // ADD PRODUCT
    if (addBtn) {

        if (addBtn.disabled) return;

        const productId = addBtn.dataset.productId;

        const product = products.find(
            item => String(item.id) === String(productId)
        );

        if (!product) return;

        const cartAction = addBtn.closest(".cart-action");

        const quantityControl = cartAction.querySelector(
            ".quantity-control"
        );

        const icon = addBtn.querySelector("i");
        const text = addBtn.querySelector("span");

        addBtn.disabled = true;

        const cartItem = addToCart(product);

        showToast("Added to cart successfully");

        icon.classList.replace("fa-bag-shopping", "fa-check");
        text.textContent = "Added to Cart";

        addBtn.classList.add("added");

        setTimeout(() => {

            addBtn.hidden = true;
            quantityControl.hidden = false;

            quantityControl.querySelector(
                ".quantity-value"
            ).textContent = cartItem.quantity;

            icon.classList.replace("fa-check", "fa-bag-shopping");
            text.textContent = "Add to Cart";

            addBtn.classList.remove("added");
            addBtn.disabled = false;

        }, 600);

    }


    // INCREASE QUANTITY
    if (plusBtn) {

        const card = plusBtn.closest(".product-card");

        const productId = card.dataset.productId;

        const cartItem = getCartItem(productId);

        if (!cartItem) return;

        updateCartQuantity(
            productId,
            cartItem.quantity + 1
        );

        plusBtn.closest(".quantity-control")
            .querySelector(".quantity-value")
            .textContent = cartItem.quantity + 1;

    }


    // DECREASE QUANTITY
    if (minusBtn) {

        const card = minusBtn.closest(".product-card");

        const productId = card.dataset.productId;

        const cartItem = getCartItem(productId);

        if (!cartItem) return;

        const newQuantity = cartItem.quantity - 1;

        updateCartQuantity(productId, newQuantity);

        const cartAction = minusBtn.closest(".cart-action");

        const quantityControl = cartAction.querySelector(
            ".quantity-control"
        );

        const addButton = cartAction.querySelector(
            ".add-to-cart-btn"
        );

        if (newQuantity <= 0) {

            quantityControl.hidden = true;
            addButton.hidden = false;

        } else {

            quantityControl.querySelector(
                ".quantity-value"
            ).textContent = newQuantity;

        }

    }

});
