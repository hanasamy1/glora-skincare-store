(function () {
    "use strict";

    const root = document.documentElement;
    const STORAGE_KEY = "glora-theme";
    const DEFAULT_THEME = "light";
    const VALID_THEMES = ["light", "dark"];

    function getTheme() {
        return root.getAttribute("data-theme") || DEFAULT_THEME;
    }

    function setTheme(name) {
        if (!VALID_THEMES.includes(name)) {
            return false;
        }

        root.setAttribute("data-theme", name);

        try {
            window.localStorage.setItem(STORAGE_KEY, name);
        } catch (error) {

        }

        window.dispatchEvent(new CustomEvent("themechange", {
            detail: { theme: name }
        }));

        return true;
    }

    function toggleTheme() {
        return setTheme(getTheme() === "dark" ? "light" : "dark");
    }

    function initializeTheme() {
        let savedTheme = null;

        try {
            savedTheme = window.localStorage.getItem(STORAGE_KEY);
        } catch (error) {

        }

        const initialTheme = VALID_THEMES.includes(savedTheme)
            ? savedTheme
            : DEFAULT_THEME;

        root.setAttribute("data-theme", initialTheme);
    }

    window.getTheme = getTheme;
    window.setTheme = setTheme;
    window.toggleTheme = toggleTheme;

    initializeTheme();
}());
