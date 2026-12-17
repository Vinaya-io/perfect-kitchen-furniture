

// =====================================
// PERFECT KITCHENS TROLLY & FURNITURE
// PREMIUM WEBSITE INTERACTIONS
// =====================================


// 1. FURNITURE CARD TILT EFFECT
const products = document.querySelectorAll(".product");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (!reduceMotion && finePointer) {
    products.forEach((product) => {

        product.addEventListener("mousemove", (event) => {
            const rect = product.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateX = (rect.height / 2 - y) / 35;
            const rotateY = (x - rect.width / 2) / 35;

            product.style.transform =
                `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        product.addEventListener("mouseleave", () => {
            product.style.transform = "";
        });
    });
}


// 2. PREMIUM SCROLL REVEAL
if (!reduceMotion && "IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    document.querySelectorAll(
        "section:not(.hero), .product, .gallery-item, .exclusive-item"
    ).forEach((element) => {

        element.classList.add("reveal");
        observer.observe(element);

    });

} else {
    document.querySelectorAll(".reveal").forEach((element) => {
        element.classList.add("visible");
    });
}


// 3. AUTOMATIC FOOTER YEAR
const footerYear = document.querySelector("footer small");

if (footerYear) {
    footerYear.textContent =
        `© ${new Date().getFullYear()} All Rights Reserved.`;
}


// 4. PREMIUM HERO IMAGE SLIDER
const heroSlides = document.querySelectorAll(".hero-slide");
const heroCounter = document.getElementById("hero-counter");
const nextButton = document.getElementById("hero-next");
const prevButton = document.getElementById("hero-prev");

let currentSlide = 0;
let heroTimer = null;

function showHeroSlide(index) {

    if (!heroSlides.length) return;

    currentSlide =
        (index + heroSlides.length) % heroSlides.length;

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

    if (reduceMotion || heroSlides.length < 2) return;

    heroTimer = setInterval(() => {
        showHeroSlide(currentSlide + 1);
    }, 5000);
}

if (heroSlides.length > 0) {

    showHeroSlide(0);
    startHeroSlider();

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

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            clearInterval(heroTimer);
        } else {
            startHeroSlider();
        }

    });
}


// 5. WHATSAPP CUSTOMER ENQUIRY FORM
const enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("customer-name")?.value.trim() || "";

        const phone =
            document.getElementById("customer-phone")?.value.trim() || "";

        const category =
            document.getElementById("product-category")?.value || "";

        const message =
            document.getElementById("customer-message")?.value.trim() || "";

        const whatsappNumber = "917875908260";

        if (!name || !/^[0-9]{10}$/.test(phone)) {
            alert("Please enter your name and a valid 10-digit phone number.");
            return;
        }

        const enquiryMessage =
`Hello Perfect Kitchens Trolly & Furniture!

Name: ${name}
Phone: ${phone}
Interested In: ${category}

Requirements: ${message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`;

        window.open(whatsappURL, "_blank");

    });

}
