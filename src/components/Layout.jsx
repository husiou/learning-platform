import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import AccountMenu from "./AccountMenu.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { BUG_URL } from "../pages/info-content.js";

// The frame around every page: top bar, the current page, footer.
export default function Layout() {
    const { pathname } = useLocation();

    // A new page should start at the top.
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <div className="topbar" role="banner">
                <div className="topbar-inner">
                    <Link className="brand" to="/">TheLearningTank</Link>
                    <nav className="topnav" aria-label="Main">
                        <Link to="/">Topics</Link>
                        <AccountMenu />
                        <ThemeToggle />
                    </nav>
                </div>
            </div>
            <main id="main" tabIndex={-1}>
                <Outlet />
            </main>
            <footer>
                <nav className="footer-links" aria-label="About this site">
                    <Link to="/privacy">Privacy</Link>
                    <Link to="/terms">Terms</Link>
                    <Link to="/guidelines">Community guidelines</Link>
                    <Link to="/about">About and contact</Link>
                    <a href={BUG_URL} target="_blank" rel="noopener noreferrer">Report a bug</a>
                </nav>
                <p>&copy; 2026 TheLearningTank &middot; Version {__APP_VERSION__} ({__BUILD_DATE__})</p>
            </footer>
        </>
    );
}
