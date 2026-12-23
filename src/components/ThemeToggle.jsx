import { useState } from "react";

const KEY = "theme";

// theme.js (in <head>) sets data-theme before the page paints. This button flips it and remembers the choice.
export default function ThemeToggle() {
    const root = document.documentElement;
    const [theme, setTheme] = useState(() => root.getAttribute("data-theme") || "light");

    function toggle() {
        const next = theme === "dark" ? "light" : "dark";
        try {
            localStorage.setItem(KEY, next);
        } catch (error) {
            // Private mode: the toggle still works for this visit.
        }
        root.setAttribute("data-theme", next);
        setTheme(next);
    }

    return (
        <button
            type="button"
            className="theme-toggle"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggle}
        >
            <svg className="icon-moon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" />
            </svg>
            <svg className="icon-sun" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
        </button>
    );
}
