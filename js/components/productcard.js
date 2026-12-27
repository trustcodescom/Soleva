export function createProductCard(
    product,
    showNewBadge = false,
    index = 0,
    delay = 150,
    animate = true
) {
    return `
        <div
            class="product-card"
            data-product-id="${product.id}"
            ${animate ? `data-animate="fade-up" data-delay="${index * delay}"` : ""}
        >

            <!-- WISHLIST BUTTON -->
            <button
                class="wishlist-btn"
                type="button"
                data-product-id="${product.id}"
                aria-label="Add ${product.name} to wishlist"
            >
                <i class="fa-regular fa-heart"></i>
            </button>


            <!-- CLICKABLE PRODUCT DETAILS -->
            <a
                href="detailspage.html?id=${product.id}"
                class="product-card-link"
            >

                <div class="product-image">

                    ${showNewBadge && product.isNew
                        ? '<span class="product-badge">NEW</span>'
                        : ''
                    }

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        width="600"
                        height="750"
                        loading="lazy"
                        decoding="async"
                    >

                </div>


                <div class="product-info">

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3>${product.name}</h3>

                    <p class="product-price">
                        ₦${product.price.toLocaleString("en-NG")}
                    </p>

                </div>

            </a>


            <!-- CART ACTION -->
            <div class="cart-action">

                <button
                    class="add-to-cart-btn"
                    type="button"
                    data-product-id="${product.id}"
                >
                    <i class="fa-solid fa-bag-shopping"></i>
                    <span>Add to Cart</span>
                </button>


                <!-- QUANTITY CONTROL -->
                <div class="quantity-control" hidden>

                    <button
                        class="quantity-minus"
                        type="button"
                        aria-label="Decrease quantity"
                    >
                        <i class="fa-solid fa-minus"></i>
                    </button>

                    <span class="quantity-value">1</span>

                    <button
                        class="quantity-plus"
                        type="button"
                        aria-label="Increase quantity"
                    >
                        <i class="fa-solid fa-plus"></i>
                    </button>

                </div>

            </div>

        </div>
    `;
}