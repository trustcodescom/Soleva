import fs from "fs";
import path from "path";

// =====================================
// FILE PATHS
// =====================================

const productsFile = "./js/data/products.js";

const imageFolders = {
    "Sneakers": "./assets/products/sneakers",
    "Formal Shoes": "./assets/products/formalshoes",
    "Heels": "./assets/products/heel",
    "Sandals": "./assets/products/sandals"
};

const allowedCategories = Object.keys(imageFolders);

const extensions = [".webp", ".jpg", ".jpeg", ".png"];

// =====================================
// READ PRODUCTS
// =====================================

let content = fs.readFileSync(productsFile, "utf8");

const productsMatch = content.match(
    /export const products = \[([\s\S]*)\];/
);

if (!productsMatch) {
    throw new Error("Could not find products array.");
}

const products = eval(`[${productsMatch[1]}]`);

// =====================================
// GET CATEGORY IMAGES
// =====================================

const imageCollections = {};

for (const [category, folder] of Object.entries(imageFolders)) {

    if (!fs.existsSync(folder)) {
        throw new Error(`Missing folder: ${folder}`);
    }

    imageCollections[category] = fs.readdirSync(folder)
        .filter(file =>
            extensions.includes(path.extname(file).toLowerCase())
        )
        .sort()
        .map(file => `${folder.replace("./", "")}/${file}`);

    if (!imageCollections[category].length) {
        throw new Error(`No images found in ${folder}`);
    }
}

// =====================================
// UPDATE PRODUCTS
// =====================================

const counters = {};

const updatedProducts = products
    .filter(product =>
        allowedCategories.includes(product.category)
    )
    .map(product => {

        const category = product.category;
        const images = imageCollections[category];

        counters[category] = counters[category] || 0;

        const start = counters[category];

        const gallery = Array.from(
            { length: Math.min(4, images.length) },
            (_, index) => images[(start + index) % images.length]
        );

        counters[category]++;

        return {
            ...product,
            image: gallery[0],
            images: gallery
        };
    });

// =====================================
// BACKUP ORIGINAL FILE
// =====================================

fs.copyFileSync(
    productsFile,
    "./js/data/products.backup.js"
);

// =====================================
// SAVE UPDATED PRODUCTS
// =====================================

const newContent =
    `export const products = ${JSON.stringify(updatedProducts, null, 4)};\n`;

fs.writeFileSync(productsFile, newContent, "utf8");

// =====================================
// RESULTS
// =====================================

console.log("PRODUCT UPDATE COMPLETE!");
console.log("------------------------");

console.log(`Products remaining: ${updatedProducts.length}`);

for (const category of allowedCategories) {
    console.log(
        `${category}: ${counters[category] || 0} products`
    );
}

console.log("Backup: js/data/products.backup.js");