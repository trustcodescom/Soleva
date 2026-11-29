import { products } from "../data/products.js";
import { createProductCard } from "../components/productcard.js";
import { observeAnimations } from "../animation.js";

const newArrivalsGrid = document.querySelector("#new-arrivals-grid");

if (newArrivalsGrid) {

    // new arrivals filtering logic.
    const newArrivals = products.filter(product => product.isNew).slice(0, 4);


    newArrivalsGrid.innerHTML = newArrivals
        .map((product, index) => createProductCard(product, true, index))
        .join("");

    observeAnimations(newArrivalsGrid);

}





