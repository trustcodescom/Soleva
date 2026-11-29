import { products } from "../data/products.js";
import { createProductCard } from "../components/productcard.js";
import { observeAnimations } from "../animation.js";

const featuredProductsGrid = document.querySelector("#featured-products-grid");

if (featuredProductsGrid) {

    const featuredProducts = products
        .filter(product => product.isFeatured)
        .slice(0, 4);

    featuredProductsGrid.innerHTML = featuredProducts
        .map((product, index) => createProductCard(product, false, index))
        .join("");

    observeAnimations(featuredProductsGrid);
        
}