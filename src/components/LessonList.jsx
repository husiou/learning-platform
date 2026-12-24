import { Link } from "react-router-dom";
import CheckIcon from "./CheckIcon.jsx";
import { progress } from "../progress.js";

// The numbered path through a course. Each lesson links to its page.
export default function LessonList({ course, visible = false }) {
    return (
        <ol className={visible ? "lessons is-visible" : "lessons"} id={`${course.id}-lessons`}>
            {course.subtopics.map((sub, index) => {
                const complete = progress.isComplete(`${course.id}/${sub.slug}`, sub);
                return (
                <li key={sub.slug} className={sub.lesson ? "has-lesson" : undefined}>
                    <span className={complete ? "step is-complete" : "step"}>
                        {complete ? <CheckIcon /> : index + 1}
                        {complete && <span className="sr-only">Completed</span>}
                    </span>
                    <Link className="lesson-title" to={`/courses/${course.id}/${sub.slug}`}>{sub.title}</Link>
                    <span>{sub.summary}</span>
                    <span className={sub.lesson ? "tag tag-accent" : "tag"}>
                        {sub.lesson ? "Interactive" : "Reading"}
                    </span>
                </li>
                );
            })}
        </ol>
    );
}
