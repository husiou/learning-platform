import { useState } from "react";
import { Link } from "react-router-dom";
import { nextLesson } from "../continue.js";
import TopicList from "../components/TopicList.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { COURSES, TOPICS } from "../topics.js";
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

    const next = nextLesson(COURSES, progress);

    return (
        <>
            <div className="page-head">
                <h1>Learn by doing</h1>
                <p>Short courses with quizzes and hands-on lessons, from video editing to staying safe online.</p>
                {next ? (
                    <Link className="start-btn" to={`/courses/${next.course.id}/${next.lesson.slug}`}>
                        {next.started ? "Continue" : "Start"}: {next.lesson.title}
                    </Link>
                ) : (
                    <p className="all-done">You have finished every lesson. Nice work.</p>
                )}
            </div>
            <TopicList key={version} topics={TOPICS} />
            <p className="progress-note">
                Your progress is saved in this browser only.{" "}
                <button type="button" className="link-button" onClick={resetProgress}>Reset progress</button>
            </p>
        </>
    );
}
