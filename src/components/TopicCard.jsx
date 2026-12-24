import { useState } from "react";
import { Link } from "react-router-dom";
import LessonList from "./LessonList.jsx";
import ProgressBar from "./ProgressBar.jsx";
import CourseIcon from "./CourseIcon.jsx";
import { progress } from "../progress.js";

// One course on the home page. The data arrives as the `topic` prop.
export default function TopicCard({ topic }) {
    const [isOpen, setIsOpen] = useState(false);
    const interactive = topic.subtopics.filter((sub) => sub.lesson).length;
    const { done, total } = progress.summarize(topic);

    return (
        <section data-course={topic.id} className={isOpen ? "topic-card is-open" : "topic-card"}>
            <h2>
                <button
                    type="button"
                    className="topic-toggle"
                    aria-expanded={isOpen}
                    aria-controls={`${topic.id}-lessons`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span className="topic-name"><CourseIcon id={topic.id} />{topic.title}</span>
                    <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </button>
            </h2>
            <p>{topic.description}</p>
            <p className="course-meta">
                {topic.subtopics.length} lessons{interactive > 0 ? ` · ${interactive} interactive` : ""}
            </p>
            <ProgressBar done={done} total={total} />
            <LessonList topic={topic} />
            <p className="card-more">
                <Link className="course-link" to={`/topics/${topic.id}`}>Open course</Link>
            </p>
        </section>
    );
}
