document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader-transition");
    const menuToggle = document.getElementById("mobile-menu");
    const navList = document.getElementById("nav-list");

    function hideLoader() {
        if (!loader) return;
        loader.classList.add("loader-hidden");
        loader.classList.remove("loader-visible");
    }

    function closeMobileMenu() {
        if (!menuToggle || !navList) return;

        navList.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        if (icon) {
            icon.classList.replace("fa-times", "fa-bars");
        }
    }

    function showLoader(targetUrl) {
        if (!loader) return;

        loader.classList.remove("loader-hidden");
        loader.classList.add("loader-visible");

        setTimeout(() => {
            window.location.href = targetUrl;
        }, 700);
    }

    setTimeout(hideLoader, 700);

    document.querySelectorAll("a[href]").forEach((link) => {
        const rawHref = link.getAttribute("href") || "";

        if (rawHref === "#") {
            return;
        }

        if (rawHref.startsWith("#")) {
            link.addEventListener("click", (e) => {
                const target = document.querySelector(rawHref);
                if (!target) return;

                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                closeMobileMenu();
            });

            return;
        }

        if (
            rawHref.startsWith("mailto:") ||
            rawHref.startsWith("tel:") ||
            rawHref.startsWith("javascript:") ||
            link.target === "_blank"
        ) {
            return;
        }

        link.addEventListener("click", (e) => {
            if (!loader || link.hostname !== window.location.hostname) return;

            e.preventDefault();
            closeMobileMenu();
            showLoader(link.href);
        });
    });

    if (menuToggle && navList) {
        menuToggle.addEventListener("click", () => {
            navList.classList.toggle("active");
            const icon = menuToggle.querySelector("i");

            if (!icon) return;

            if (navList.classList.contains("active")) {
                icon.classList.replace("fa-bars", "fa-times");
            } else {
                icon.classList.replace("fa-times", "fa-bars");
            }
        });
    }

    window.addEventListener("pageshow", (event) => {
        const navEntry = performance.getEntriesByType("navigation")[0];
        const fromBackForward = navEntry && navEntry.type === "back_forward";

        if (event.persisted || fromBackForward) {
            hideLoader();
        }
    });
});
