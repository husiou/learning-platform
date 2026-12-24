import { Link } from "react-router-dom";
import useDocumentTitle from "../useDocumentTitle.js";

export default function NotFoundPage() {
    useDocumentTitle("Page not found");

    return (
        <div className="page-head">
            <h1>Page not found</h1>
            <p>That page doesn't exist. <Link to="/">Back to all courses</Link></p>
        </div>
    );
}
