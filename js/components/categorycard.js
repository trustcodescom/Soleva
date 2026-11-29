export function createCategoryCard(category, index) {

    const animations = [
        { type: "fade-up", delay: 0 },
        { type: "fade-up", delay: 150 },
        { type: "fade-up", delay: 300 },
        { type: "fade-up", delay: 450 }
    ];

    const animation = animations[index % animations.length];

    return `
        <a href="${category.link}"
           class="category-card"
           data-animate="${animation.type}"
           data-delay="${animation.delay}">

            <img
                src="${category.image}"
                alt="${category.name}"
                loading="lazy"
                decoding="async"
            >

            <div class="category-info">
                <h3>${category.name}</h3>
                <span>Explore &rarr;</span>
            </div>
        </a>
    `;
}