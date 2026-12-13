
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
