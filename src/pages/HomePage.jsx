import TopicList from "../components/TopicList.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { TOPICS } from "../topics.js";

export default function HomePage() {
    useDocumentTitle("");

    return (
        <>
            <div className="page-head">
                <h1>Learn by doing</h1>
                <p>Four short courses. Open one to see its lessons.</p>
            </div>
            <TopicList topics={TOPICS} />
        </>
    );
}
