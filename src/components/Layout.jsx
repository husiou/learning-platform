import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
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
            <div className="topbar">
                <div className="topbar-inner">
                    <Link className="brand" to="/">TheLearningTank</Link>
                    <div className="topnav">
                        <Link to="/">Courses</Link>
                        <ThemeToggle />
                    </div>
                </div>
            </div>
            <main>
                <Outlet />
            </main>
            <footer>
                <p>&copy; 2026 TheLearningTank</p>
            </footer>
        </>
    );
}
