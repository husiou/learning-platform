import { useState } from "react";
import { Link } from "react-router-dom";
import { nextLesson } from "../continue.js";
import PathMap from "../components/PathMap.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import TopicList from "../components/TopicList.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { COURSES, TOPICS, findCourse } from "../topics.js";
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
    const main = findCourse("content-creation");
    const mainSummary = progress.summarize(main);
    const others = TOPICS.filter((topic) => topic.id !== "content-creation");

    return (
        <>
            <section className="hero2" data-course={next ? next.course.id : main.id}>
                <div className="hero2-copy">
                    <p className="hero2-kicker">Free, interactive, no sign-up</p>
                    <h1>Learn by doing</h1>
                    <p>Short lessons with real practice. Edit a video, fix a photo, mix audio, then check your answers.</p>
                </div>
                <div className="hero2-card">
                    {next ? (
                        <>
                            <p className="hero2-label">{next.started ? "Pick up where you left off" : "Start here"}</p>
                            <h2>{next.lesson.title}</h2>
                            <p className="hero2-course">{next.course.title}</p>
                            <Link className="start-btn" to={`/courses/${next.course.id}/${next.lesson.slug}`}>
                                {next.started ? "Continue" : "Start learning"}
                            </Link>
                        </>
                    ) : (
                        <p className="all-done">You have finished every lesson. Nice work.</p>
                    )}
                </div>
            </section>

            <section className="home2-section" key={version}>
                <div className="home2-head">
                    <h2>{main.title}: your path</h2>
                    <ProgressBar done={mainSummary.done} total={mainSummary.total} />
                </div>
                <PathMap course={main} nextSlug={next && next.course.id === main.id ? next.lesson.slug : null} />
            </section>

            <section className="home2-section">
                <h2>More to explore</h2>
                <TopicList key={version} topics={others} />
            </section>

            <p className="progress-note">
                Your progress is saved in this browser only.{" "}
                <button type="button" className="link-button" onClick={resetProgress}>Reset progress</button>
            </p>
        </>
    );
}
