import { useState } from "react";
import TopicList from "../components/TopicList.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { TOPICS } from "../topics.js";
import { progress } from "../progress.js";

export default function HomePage() {
    useDocumentTitle("");
    const [version, setVersion] = useState(0);

    function resetProgress() {
        if (window.confirm("Clear your saved progress on this device?")) {
            progress.reset();
            setVersion(version + 1);
        }
    }

    return (
        <>
            <div className="page-head">
                <h1>Learn by doing</h1>
                <p>Four short courses. Open one to see its lessons.</p>
            </div>
            <TopicList key={version} topics={TOPICS} />
            <p className="progress-note">
                Your progress is saved in this browser only.{" "}
                <button type="button" className="link-button" onClick={resetProgress}>Reset progress</button>
            </p>
        </>
    );
}
