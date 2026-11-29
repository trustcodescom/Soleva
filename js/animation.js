// ==========================================
// SCROLL ANIMATION OBSERVER
// ==========================================

const animationObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});


// ==========================================
// OBSERVE ANIMATED ELEMENTS
// ==========================================

export function observeAnimations(container = document) {

    const animatedElements = container.querySelectorAll('[data-animate]');

    animatedElements.forEach(element => {

        // Prevent observing an element twice
        if (element.dataset.animationObserved) return;

        const duration = element.dataset.duration || 800;
        const delay = element.dataset.delay || 0;

        element.style.setProperty(
            '--animation-duration',
            `${duration}ms`
        );

        element.style.setProperty(
            '--animation-delay',
            `${delay}ms`
        );

        element.dataset.animationObserved = 'true';

        animationObserver.observe(element);
    });

}