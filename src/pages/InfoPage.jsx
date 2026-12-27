import { Link } from "react-router-dom";
import useDocumentTitle from "../useDocumentTitle.js";
import NotFoundPage from "./NotFoundPage.jsx";
import { BUG_URL, INFO_PAGES, ISSUES_URL } from "./info-content.js";

// Plain-language pages: privacy, terms, community guidelines, and contact. Lives at /privacy, /terms,
// /guidelines and /about.
export default function InfoPage({ page }) {
    const info = INFO_PAGES[page];
    useDocumentTitle(info ? info.title : "Page not found");
    if (!info) return <NotFoundPage />;
    return (
        <div className="info-page">
            <div className="page-head">
                <h1>{info.title}</h1>
                <p>{info.intro}</p>
            </div>
            {info.sections.map((section) => (
                <section key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
                    {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
                </section>
            ))}
            {page === "about" && (
                <section>
                    <p>
                        <a href={BUG_URL} target="_blank" rel="noopener noreferrer">Report a bug or request a fix</a>
                        {" "}&middot;{" "}
                        <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer">See open issues</a>
                    </p>
                    <p className="comments-note">Version {__APP_VERSION__}, built {__BUILD_DATE__}.</p>
                </section>
            )}
            <p><Link to="/">Back to all courses</Link></p>
        </div>
    );
}
