import { categories } from "../data/categories.js";
import { createCategoryCard } from "../components/categorycard.js";
import { observeAnimations } from "../animation.js";

const categoriesGrid = document.querySelector(".categories-grid");

if (categoriesGrid) {
    categoriesGrid.innerHTML = categories
        .map((category, index) => createCategoryCard(category, index))
        .join("");

    observeAnimations(categoriesGrid);
}