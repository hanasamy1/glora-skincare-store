/* ========================================
   NAVBAR INTERACTIONS
   Theme control + shared cart-count display
   ======================================== */
(function () {
    "use strict";

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-toggle-icon");
    const cartCount = document.getElementById("navbar-cart-count");

    function updateThemeToggle() {
        if (!themeToggle || !themeIcon) {
            return;
        }

        const currentTheme = document.documentElement.getAttribute("data-theme");
        const isDark = currentTheme === "dark";

        themeIcon.textContent = isDark ? "☀" : "☾";
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light theme" : "Switch to dark theme"
        );
        themeToggle.setAttribute("aria-pressed", String(isDark));
    }

    function updateNavbarCartCount(count) {
        if (!cartCount) {
            return;
        }

        let safeCount = Number(count);
        if (!Number.isFinite(safeCount) || safeCount < 0) {
            safeCount = 0;
        }

        safeCount = Math.floor(safeCount);
        cartCount.textContent = String(safeCount);
        cartCount.setAttribute("aria-label", safeCount + " items in cart");
        cartCount.hidden = safeCount === 0;
    }

    function readCartCount() {
        if (typeof window.getCartCount !== "function") {
            updateNavbarCartCount(0);
            return;
        }

        try {
            updateNavbarCartCount(window.getCartCount());
        } catch (error) {
            updateNavbarCartCount(0);
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            if (typeof window.toggleTheme === "function") {
                window.toggleTheme();
            }
        });
    }

    window.addEventListener("themechange", updateThemeToggle);
    window.addEventListener("cartUpdated", readCartCount);
    window.addEventListener("storage", readCartCount);

    // Public hook for the Cart page/team integration.
    window.updateNavbarCartCount = updateNavbarCartCount;

    updateThemeToggle();
    readCartCount();
}());
