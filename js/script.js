// Mobile Menu Toggle
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

// The hamburger/close icon follows aria-expanded (group-aria-expanded: classes in index.html)
function setMobileMenuOpen(open) {
    mobileMenu.classList.toggle("hidden", !open);
    mobileMenuButton.setAttribute("aria-expanded", String(open));
}

mobileMenuButton.addEventListener("click", () => {
    setMobileMenuOpen(mobileMenu.classList.contains("hidden"));
});

// Close mobile menu when clicking on a link
mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
});

// Smooth scrolling only when the user does not prefer reduced motion
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const scrollBehavior = () => (reducedMotion.matches ? "auto" : "smooth");

// Scroll to Top Button
const scrollTopButton = document.getElementById("scroll-top");

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: scrollBehavior(),
    });
});

// Space for the fixed navbar (its height plus a gap), keep in sync with scroll-padding-top in src/input.css
const NAV_OFFSET = 80;

// Smooth scroll for anchor links. Native anchors would scroll to the section's animated (shifted) position
// and Safari then corrects the scroll a second time, so the target is computed from the layout position.
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
        const hash = anchor.getAttribute("href");
        const target = document.querySelector(hash);
        if (!target) return;

        e.preventDefault();
        window.scrollTo({
            top: target.offsetTop - NAV_OFFSET,
            behavior: scrollBehavior(),
        });

        // Keep the section in the URL (shareable link, back button)
        if (location.hash !== hash) {
            history.pushState(null, "", hash);
        }
    });
});

// Highlight active section in navigation
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function highlightActiveSection() {
    let currentSection = "";

    sections.forEach((section) => {
        // A section becomes active 20 px before it reaches the navbar
        if (window.scrollY >= section.offsetTop - NAV_OFFSET - 20) {
            currentSection = section.id;
        }
    });

    // Poslední sekce nedojede k hornímu okraji, na konci stránky ji zvýrazni napevno
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) {
        currentSection = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
        // Styled by the aria-[current=true]: classes in index.html
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.setAttribute("aria-current", "true");
        } else {
            link.removeAttribute("aria-current");
        }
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

// Fade in sections on scroll. The animation itself is in src/input.css (screen only, skipped when the user prefers
// reduced motion), JS only marks the page as scripted and the sections that have been reached.
// Without IntersectionObserver (Safari 12.0 and older) the sections would stay hidden, so the page is not marked
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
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
    document.querySelectorAll("section:not(#hero)").forEach((section) => observer.observe(section));
    document.documentElement.classList.add("js");
}

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
