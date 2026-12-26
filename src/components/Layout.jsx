import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import AccountMenu from "./AccountMenu.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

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
            <div className="topbar">
                <div className="topbar-inner">
                    <Link className="brand" to="/">TheLearningTank</Link>
                    <div className="topnav">
                        <Link to="/">Topics</Link>
                        <AccountMenu />
                        <ThemeToggle />
                    </div>
                </div>
            </div>
            <main id="main" tabIndex={-1}>
                <Outlet />
            </main>
            <footer>
                <p>&copy; 2026 TheLearningTank</p>
            </footer>
        </>
    );
}
