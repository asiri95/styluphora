// Styluphora - Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {

    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        const toggleMenu = (open) => {
            const shouldOpen = typeof open === 'boolean' ? open : !navMenu.classList.contains('is-active');
            navMenu.classList.toggle('is-active', shouldOpen);
            navToggle.classList.toggle('is-active', shouldOpen);
            navToggle.setAttribute('aria-expanded', shouldOpen);
        };

        navToggle.addEventListener('click', () => toggleMenu());

        const navClose = document.querySelector('.nav-close');
        if (navClose) {
            navClose.addEventListener('click', () => toggleMenu(false));
        }
    }

    // Page-load hero animation
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        // Delay slightly to ensure styles are applied before animation starts
        setTimeout(() => {
            heroContent.classList.add('is-visible');
        }, 100);
    }

    // On-scroll animations
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach(el => animationObserver.observe(el));

    // Lazy loading for images
    const lazyImages = document.querySelectorAll('.lazy-image');

    const lazyImageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.addEventListener('load', () => {
                    // Add a class for fade-in effect via CSS
                    img.classList.add('is-loaded');
                });
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: "0px 0px 200px 0px" // Start loading 200px before it enters the viewport
    });

    lazyImages.forEach(img => {
        lazyImageObserver.observe(img);
    });

});

