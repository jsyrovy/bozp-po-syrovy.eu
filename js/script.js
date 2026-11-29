// Mobile Menu Toggle
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuIcon = mobileMenuButton.querySelector("i");

function setMobileMenuOpen(open) {
    mobileMenu.classList.toggle("hidden", !open);
    mobileMenuIcon.classList.toggle("fa-bars", !open);
    mobileMenuIcon.classList.toggle("fa-times", open);
    mobileMenuButton.setAttribute("aria-expanded", String(open));
}

mobileMenuButton.addEventListener("click", () => {
    setMobileMenuOpen(mobileMenu.classList.contains("hidden"));
});

// Close mobile menu when clicking on a link
mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
});

// Scroll to Top Button
const scrollTopButton = document.getElementById("scroll-top");

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

// Highlight active section in navigation
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function highlightActiveSection() {
    let currentSection = "";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 100) {
            currentSection = section.id;
        }
    });

    // Poslední sekce nedojede k hornímu okraji, na konci stránky ji zvýrazni napevno
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) {
        currentSection = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${currentSection}`;
        link.classList.toggle("text-primary", active);
        link.classList.toggle("font-bold", active);
        link.classList.toggle("text-gray-700", !active);
    });
}

// Navbar shadow on scroll
const navbar = document.getElementById("navbar");

function onScroll() {
    scrollTopButton.classList.toggle("hidden", window.scrollY <= 300);
    navbar.classList.toggle("shadow-lg", window.scrollY > 50);
    highlightActiveSection();
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Add animation on scroll (fade in elements), skipped when the user prefers reduced motion
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px",
        },
    );

    // Observe all sections except hero, which is visible immediately
    document.querySelectorAll("section:not(#hero)").forEach((section) => {
        section.style.opacity = "0";
        section.style.transform = "translateY(20px)";
        section.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(section);
    });
}

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
