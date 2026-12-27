import { Link } from "react-router-dom";
import CheckIcon from "./CheckIcon.jsx";
import { progress } from "../progress.js";
import { firstPracticeSection } from "../lesson-structure.js";

// The numbered path through a course. Each lesson links to its page.
// `lessons` lets a unit show just its own lessons; `start` keeps the numbering running across units.
export default function LessonList({ course, visible = false, lessons = course.subtopics, start = 0 }) {
    return (
        <ol className={visible ? "lessons is-visible" : "lessons"} id={`${course.id}-lessons-${start}`}>
            {lessons.map((sub, offset) => {
                const index = start + offset;
                const complete = progress.isComplete(`${course.id}/${sub.slug}`, sub);
                return (
                <li key={sub.slug} className={sub.lesson || sub.format === "task" ? "has-lesson" : undefined}>
                    <span className={complete ? "step is-complete" : "step"}>
                        {complete ? <CheckIcon /> : index + 1}
                        {complete && <span className="sr-only">Completed</span>}
                    </span>
                    <Link className="lesson-title" to={`/courses/${course.id}/${sub.slug}`}>{sub.title}</Link>
                    <span>{sub.summary}</span>
                    {sub.format === "task" || (sub.sections && firstPracticeSection(sub) >= 0) ? (
                        // The interactive sits inside the lesson, so this opens the lesson and scrolls straight to it.
                        <Link className="interactive-link" to={`/courses/${course.id}/${sub.slug}`} state={{ jump: true }}>Open the interactive</Link>
                    ) : sub.lesson ? (
                        <a className="interactive-link" href={sub.lesson}>Open the interactive</a>
                    ) : (
                        <span className="tag">Reading</span>
                    )}
                </li>
                );
            })}
        </ol>
    );
}
