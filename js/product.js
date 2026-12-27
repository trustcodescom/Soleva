import { products } from "./data/products.js";
import { createProductCard } from "./components/productcard.js";

import {
    addToCart,
    getCartItem,
    updateCartQuantity,
    updateCartItem
} from "./cart.js";

// CHECK IF THIS IS THE PRODUCT DETAIL PAGE
const productSection = document.querySelector(".product-detail-section");

if (!productSection) {
    
} else {
    // Product detail functionality goes inside this block


// GET PRODUCT ID FROM URL
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

// FIND SELECTED PRODUCT
const product = products.find(item => item.id === productId);

// PRODUCT ELEMENTS
const mainProductImage = document.querySelector("#main-product-image");
const productThumbnails = document.querySelector("#product-thumbnails");

const productCategory = document.querySelector("#product-category");
const productName = document.querySelector("#product-name");
const productGender = document.querySelector("#product-gender");
const productPrice = document.querySelector("#product-price");
const productAvailability = document.querySelector("#product-availability");
const productDescription = document.querySelector("#product-description");

// COLOUR ELEMENTS
const colorOptions = document.querySelector("#color-options");
const selectedColor = document.querySelector("#selected-color");

// SIZE ELEMENTS
const sizeOptions = document.querySelector("#size-options");

// SELECTED PRODUCT OPTIONS
let selectedColorValue = null;
let selectedSizeValue = null;

// QUANTITY ELEMENTS
const quantityMinus = document.querySelector("#quantity-minus");
const quantityPlus = document.querySelector("#quantity-plus");
const quantityValue = document.querySelector("#quantity-value");

// RELATED PRODUCTS ELEMENT
const relatedProductsContainer = document.querySelector("#related-products");


// CHECK IF PRODUCT EXISTS

if (!product) {
    document.querySelector(".product-detail-section").innerHTML = `
        <div class="product-not-found">
            <h2>Product Not Found</h2>
            <p>Sorry, this product is unavailable.</p>
            <a href="shop.html">Return to Shop</a>
        </div>
    `;

    throw new Error("Product not found");
}

// DISPLAY PRODUCT INFORMATION

productCategory.textContent = product.category;
productGender.textContent = product.gender;
productName.textContent = product.name;

productPrice.textContent = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
}).format(product.price);

productAvailability.textContent = product.availability;
productDescription.textContent = product.description;




// DISPLAY MAIN PRODUCT IMAGE

let currentImageIndex = 0;

function displayMainImage(index) {
    mainProductImage.src = product.images[index];
    mainProductImage.alt = product.name;

    currentImageIndex = index;

    // UPDATE ACTIVE THUMBNAIL
    document.querySelectorAll(".product-thumbnail").forEach((thumbnail, i) => {
        thumbnail.classList.toggle("active", i === index);
    });
}

// GENERATE PRODUCT THUMBNAILS

function renderThumbnails() {
    productThumbnails.innerHTML = "";

    product.images.forEach((image, index) => {
        const thumbnail = document.createElement("button");

        thumbnail.type = "button";
        thumbnail.className = "product-thumbnail";
        thumbnail.setAttribute("aria-label", `View product image ${index + 1}`);

        thumbnail.innerHTML = `
            <img src="${image}" alt="${product.name} view ${index + 1}">
        `;

        thumbnail.addEventListener("click", () => {
            displayMainImage(index);
        });

        productThumbnails.appendChild(thumbnail);
    });

    displayMainImage(0);
}

// INITIALIZE GALLERY
renderThumbnails();


// GALLERY PREVIOUS BUTTON

const galleryPrev = document.querySelector(".gallery-prev");
const galleryNext = document.querySelector(".gallery-next");

galleryPrev.addEventListener("click", () => {
    let newIndex = currentImageIndex - 1;

    if (newIndex < 0) {
        newIndex = product.images.length - 1;
    }

    displayMainImage(newIndex);
});


// GALLERY NEXT BUTTON

galleryNext.addEventListener("click", () => {
    let newIndex = currentImageIndex + 1;

    if (newIndex >= product.images.length) {
        newIndex = 0;
    }

    displayMainImage(newIndex);
});


// GENERATE COLOUR OPTIONS

function renderColors() {
    colorOptions.innerHTML = "";

    product.colors.forEach((color, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "color-option";
        button.style.backgroundColor = color.toLowerCase();
        button.setAttribute("aria-label", `Select ${color}`);

        button.addEventListener("click", () => {
            document.querySelectorAll(".color-option").forEach(option => {
                option.classList.remove("active");
            });

            button.classList.add("active");
            selectedColor.textContent = color;
            selectedColorValue = color;
        });

        colorOptions.appendChild(button);

        // Select the first colour by default
        if (index === 0) {
            button.classList.add("active");
            selectedColor.textContent = color;
            selectedColorValue = color;
        }
    });
}

// INITIALIZE COLOURS
renderColors();



// GENERATE SIZE OPTIONS

function renderSizes() {
    sizeOptions.innerHTML = "";

    product.sizes.forEach(size => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "size-option";
        button.textContent = size;

        button.addEventListener("click", () => {
            document.querySelectorAll(".size-option").forEach(option => {
                option.classList.remove("active");
            });

            button.classList.add("active");
            selectedSizeValue = size;
        });

        sizeOptions.appendChild(button);
    });
}

// INITIALIZE SIZES
renderSizes();


// ==========================================
// QUANTITY AND CART CONTROL
// ==========================================

// GET EXISTING CART ITEM
let cartItem = getCartItem(product.id);

// SET INITIAL QUANTITY
let quantity = cartItem ? cartItem.quantity : 1;

quantityValue.textContent = quantity;


// INCREASE QUANTITY
quantityPlus.addEventListener("click", () => {

    quantity++;

    quantityValue.textContent = quantity;

    if (cartItem) {
        updateCartQuantity(product.id, quantity);
    }

});


// DECREASE QUANTITY
quantityMinus.addEventListener("click", () => {

    if (quantity > 1) {

        quantity--;

        quantityValue.textContent = quantity;

        if (cartItem) {
            updateCartQuantity(product.id, quantity);
        }

    }

});


// ADD TO CART BUTTON
const addToCartButton = document.querySelector("#product-add-cart");

if (addToCartButton) {

    if (cartItem) {
        addToCartButton.innerHTML = `
            <i class="fa-solid fa-rotate"></i>
            Update Cart
        `;
    }

    addToCartButton.addEventListener("click", () => {

        // VALIDATE COLOUR
        if (!selectedColorValue) {
            alert("Please select a colour.");
            return;
        }

        // VALIDATE SIZE
        if (!selectedSizeValue) {
            alert("Please select a size.");
            return;
        }

        if (cartItem) {

            // UPDATE EXISTING CART ITEM
            updateCartItem(product.id, {
                color: selectedColorValue,
                size: selectedSizeValue,
                quantity: quantity
            });

        } else {

            // ADD NEW PRODUCT
            addToCart(product, {
                color: selectedColorValue,
                size: selectedSizeValue,
                quantity: quantity
            });

            cartItem = getCartItem(product.id);

        }

        addToCartButton.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Updated Successfully
        `;

    });

}





// PRODUCT INFORMATION TABS

const extraTabs = document.querySelectorAll(".extra-tab");
const extraPanels = document.querySelectorAll(".extra-panel");

extraTabs.forEach(tab => {
    tab.addEventListener("click", () => {

        // REMOVE ACTIVE CLASS FROM ALL TABS AND PANELS
        extraTabs.forEach(item => item.classList.remove("active"));
        extraPanels.forEach(panel => panel.classList.remove("active"));

        // ACTIVATE SELECTED TAB
        tab.classList.add("active");

        // DISPLAY MATCHING PANEL
        const targetPanel = document.querySelector(`#${tab.dataset.tab}`);

        if (targetPanel) {
            targetPanel.classList.add("active");
        }
    });
});


// DISPLAY RELATED PRODUCTS

function renderRelatedProducts() {

    const relatedProducts = products
        .filter(item =>
            item.category === product.category &&
            item.id !== product.id
        )
        .slice(0, 4);

    relatedProductsContainer.innerHTML = relatedProducts
        .map(item => createProductCard(item))
        .join("");
}

// INITIALIZE RELATED PRODUCTS
renderRelatedProducts();

}