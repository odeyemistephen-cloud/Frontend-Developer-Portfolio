"use strict";

//
// MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

const navLinks = Array.from(
    document.querySelectorAll(".nav-menu a")
);

function setMenu(open) {
    if (!menuToggle || !navMenu) return;

    navMenu.classList.toggle("active", open);

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
    );
}

if (menuToggle && navMenu) {

    // Open and close menu
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.contains("active");

        setMenu(!isOpen);
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            setMenu(false);
        });
    });

    // Close menu when Escape is pressed
    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            navMenu.classList.contains("active")
        ) {
            setMenu(false);
            menuToggle.focus();
        }
    });

    // Close menu when clicking outside navigation
    document.addEventListener("click", (event) => {
        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            setMenu(false);
        }
    });

    // Close mobile navigation when switching to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            setMenu(false);
        }
    });

}


//
// AUTOMATIC COPYRIGHT YEAR
//

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}


//
// ACTIVE NAVIGATION LINK
//

const observedSections = navLinks
    .map((link) => {
        const href = link.getAttribute("href");

        // Only observe links pointing to page sections
        if (!href || !href.startsWith("#")) {
            return null;
        }

        return document.querySelector(href);
    })
    .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length > 0) {

    const observer = new IntersectionObserver(
        (entries) => {

            const visibleEntry = entries
                .filter((entry) => entry.isIntersecting)
                .sort(
                    (a, b) =>
                        b.intersectionRatio - a.intersectionRatio
                )[0];

            if (!visibleEntry) return;

            navLinks.forEach((link) => {

                const isCurrent =
                    link.getAttribute("href") ===
                    `#${visibleEntry.target.id}`;

                if (isCurrent) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }

            });

        },
        {
            rootMargin: "-20% 0px -65%",
            threshold: [0, 0.25, 0.5, 0.75]
        }
    );

    observedSections.forEach((section) => {
        observer.observe(section);
    });
}