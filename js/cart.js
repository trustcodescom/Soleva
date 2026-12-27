const CART_KEY = "soleva-cart";

// Get all cart items
export function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// Save cart items
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    // Notify other parts of the website
    window.dispatchEvent(new Event("cartUpdated"));
}

// Add a product to cart
export function addToCart(product, options = {}) {

    const cart = getCart();

    const selectedSize = options.size || null;
    const selectedColor = options.color || null;
    const selectedQuantity = options.quantity || 1;

    const existingProduct = cart.find(item =>
        String(item.id) === String(product.id)
    );

    if (existingProduct) {

        existingProduct.size = selectedSize;
        existingProduct.color = selectedColor;
        existingProduct.quantity = selectedQuantity;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedSize,
            color: selectedColor,
            quantity: selectedQuantity
        });

    }

    saveCart(cart);

    return getCartItem(product.id);
}

// Check whether a product is in the cart
export function isInCart(productId) {
    return getCart().some(
        item => String(item.id) === String(productId)
    );
}

// Get a particular cart item
export function getCartItem(productId) {
    return getCart().find(
        item => String(item.id) === String(productId)
    ) || null;
}

// Update product quantity
export function updateCartQuantity(productId, quantity) {
    const cart = getCart();

    const product = cart.find(
        item => String(item.id) === String(productId)
    );

    if (!product) return;

    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    product.quantity = quantity;

    saveCart(cart);
}

export function updateCartItem(productId, options = {}) {

    const cart = getCart();

    const product = cart.find(
        item => String(item.id) === String(productId)
    );

    if (!product) return;

    product.color = options.color;
    product.size = options.size;
    product.quantity = options.quantity;

    saveCart(cart);
}
// Remove product from cart
export function removeFromCart(productId) {
    const cart = getCart().filter(
        item => String(item.id) !== String(productId)
    );

    saveCart(cart);
}

// Get number of unique products in cart
export function getCartCount() {
    return getCart().length;
}

// Get total cart price
export function getCartTotal() {
    return getCart().reduce(
        (total, item) => total + (item.price * item.quantity),
        0
    );
}





// CLEAR CART
export function clearCart() {
    localStorage.removeItem("soleva-cart");
}