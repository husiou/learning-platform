import { useState } from "react";
import { Link } from "react-router-dom";
import CourseList from "./CourseList.jsx";
import ProgressBar from "./ProgressBar.jsx";
import CourseIcon from "./CourseIcon.jsx";
import { progress } from "../progress.js";
import { countInteractive, countLessons, plural } from "../topics.js";

// One topic on the home page. The whole card opens and closes; the courses inside link to their pages.
export default function TopicCard({ topic, featured = false }) {
    // The main courses start open and the others start closed. Either can be opened or closed.
    const [isOpen, setIsOpen] = useState(featured);
    const lessons = topic.courses.reduce((sum, course) => sum + countLessons(course), 0);
    const interactive = topic.courses.reduce((sum, course) => sum + countInteractive(course), 0);
    const { done, total } = topic.courses.reduce(
        (sum, course) => {
            const part = progress.summarize(course);
            return { done: sum.done + part.done, total: sum.total + part.total };
        },
        { done: 0, total: 0 }
    );
    const meta = (
        <p className="course-meta">
            {topic.courses.length > 1 ? `${topic.courses.length} courses · ` : ""}
            {plural(lessons, "lesson")}{interactive > 0 ? ` · ${interactive} with practice` : ""}
        </p>
    );
    const chevron = (
        <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
        </svg>
    );
    const className = ["topic-card", featured && "is-featured", isOpen && "is-open"].filter(Boolean).join(" ");

    return (
        <section data-course={topic.id} className={className}>
            {featured && <p className="main-tag">Main course</p>}
            <h2>
                <button
                    type="button"
                    className="topic-toggle"
                    aria-expanded={isOpen}
                    aria-controls={`${topic.id}-courses`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span className="topic-name"><CourseIcon id={topic.id} />{topic.title}</span>
                    {chevron}
                </button>
            </h2>
            <p className={featured ? "featured-text" : undefined}>{topic.description}</p>
            {meta}
            <ProgressBar done={done} total={total} />
            <div className="collapse" inert={!isOpen}>
                <div className="collapse-inner">
                    <CourseList topic={topic} />
                    <p className="card-more">
                        <Link className="start-btn is-secondary btn-small" to={`/topics/${topic.id}`}>Open topic &rarr;</Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
