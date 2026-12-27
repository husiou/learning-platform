import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar.jsx";
import { progress } from "../progress.js";
import { countInteractive, countLessons, plural, upcomingOf } from "../topics.js";

// The courses inside a topic. Each row links to the course page.
export default function CourseList({ topic, visible = false }) {
    return (
        <ul className={visible ? "course-list is-visible" : "course-list"} id={`${topic.id}-courses`}>
            {topic.courses.map((course) => {
                const { done, total } = progress.summarize(course);
                const interactive = countInteractive(course);
                const upcoming = upcomingOf(course).length;
                return (
                    <li key={course.id} className="course-row">
                        <Link className="course-row-title" to={`/courses/${course.id}`}>{course.title}</Link>
                        <span className="course-row-text">{course.description}</span>
                        <span className="course-meta">
                            {plural(countLessons(course), "lesson")}
                            {interactive > 0 ? ` · ${interactive} with practice` : ""}
                            {upcoming > 0 ? ` · ${upcoming} coming up` : ""}
                        </span>
                        <ProgressBar done={done} total={total} />
                    </li>
                );
            })}
        </ul>
    );
}
