// Light/dark theme. Follows the OS until the visitor picks one with the toggle;
// the choice is remembered in localStorage. Loaded in <head> so the page never flashes the wrong theme.

(function () {
    const KEY = "theme";
    const root = document.documentElement;
    const osDark = window.matchMedia("(prefers-color-scheme: dark)");

    function saved() {
        try {
            return localStorage.getItem(KEY);
        } catch (error) {
            return null;
        }
    }

    function apply(theme) {
        root.setAttribute("data-theme", theme);
    }

    apply(saved() || (osDark.matches ? "dark" : "light"));

    osDark.addEventListener("change", (event) => {
        if (!saved()) {
            apply(event.matches ? "dark" : "light");
        }
    });

    document.addEventListener("DOMContentLoaded", () => {
        const button = document.querySelector("#theme-toggle");
        if (!button) {
            return;
        }
        button.hidden = false;

        function label() {
            const dark = root.getAttribute("data-theme") === "dark";
            button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
        }
        label();

        button.addEventListener("click", () => {
            const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            try {
                localStorage.setItem(KEY, next);
            } catch (error) {
                // Private mode: the toggle still works for this visit.
            }
            apply(next);
            label();
        });
    });
})();
