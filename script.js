
// Select all furniture product cards
const products = document.querySelectorAll(".product");

// Add interactive 3D tilt effect
products.forEach((product) => {

    
    product.addEventListener("mousemove", (event) => {

        const rect = product.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 18;
        const rotateY = (x - centerX) / 18;

        product.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    // Reset card when mouse leaves
    product.addEventListener("mouseleave", () => {

        product.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

// Observe sections
document.querySelectorAll(
    ".collections, .about, .contact"
).forEach((section) => {

    section.classList.add("reveal");
    observer.observe(section);

});

// Current year in footer
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML =
        `<p>© ${new Date().getFullYear()} Perfect Kitchens Trolly & Furniture</p>`;
}

/* =================================
   AUTOMATIC HERO IMAGE SLIDER
================================= */

const heroSlides = document.querySelectorAll(".hero-slide");
const heroCounter = document.getElementById("hero-counter");
const nextButton = document.getElementById("hero-next");
const prevButton = document.getElementById("hero-prev");

let currentSlide = 0;
let heroTimer;

function showHeroSlide(index) {
    if (heroSlides.length === 0) return;

    currentSlide = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    if (heroCounter) {
        heroCounter.textContent =
            `0${currentSlide + 1} / 0${heroSlides.length}`;
    }
}

function startHeroSlider() {
    clearInterval(heroTimer);

    heroTimer = setInterval(() => {
        showHeroSlide(currentSlide + 1);
    }, 5000);
}

if (heroSlides.length > 0) {
    showHeroSlide(0);
    startHeroSlider();
}

if (nextButton) {
    nextButton.addEventListener("click", () => {
        showHeroSlide(currentSlide + 1);
        startHeroSlider();
    });
}

if (prevButton) {
    prevButton.addEventListener("click", () => {
        showHeroSlide(currentSlide - 1);
        startHeroSlider();
    });
}
