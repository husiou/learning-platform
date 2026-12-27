import { Link, useParams } from "react-router-dom";
import LessonList from "../components/LessonList.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import CourseIcon from "../components/CourseIcon.jsx";
import { progress } from "../progress.js";
import { nextLesson } from "../continue.js";
import NotFoundPage from "./NotFoundPage.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { countInteractive, findCourse, plural, topicOf, unitsOf, upcomingOf } from "../topics.js";

// One course: its description and the full lesson path. Lives at /courses/:courseId.
export default function CoursePage() {
    const { courseId } = useParams();
    const course = findCourse(courseId);
    useDocumentTitle(course ? course.title : "Page not found");

    if (!course) {
        return <NotFoundPage />;
    }

    const topic = topicOf(course);
    const interactive = countInteractive(course);
    const upcoming = upcomingOf(course);
    const { done, total } = progress.summarize(course);
    const units = unitsOf(course);
    const next = nextLesson([course], progress);
    const hasUnits = Boolean(course.units);
    let start = 0;

    return (
        <div data-course={topic.id}>
            <div className="page-head is-course">
                <nav className="breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Topics</Link>
                    <span aria-hidden="true">/</span>
                    <Link to={`/topics/${topic.id}`}>{topic.title}</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{course.title}</span>
                </nav>
                <h1 className="course-title"><CourseIcon id={topic.id} />{course.title}</h1>
                <p>{course.description}</p>
                <p className="lesson-meta">
                    {hasUnits ? `${plural(units.length, "unit")} · ` : ""}{plural(course.subtopics.length, "lesson")}{interactive > 0 ? ` · ${interactive} with practice` : ""}
                    {upcoming.length > 0 ? ` · ${upcoming.length} coming up` : ""}
                </p>
                <ProgressBar done={done} total={total} />
                {next ? (
                    <p className="course-continue">
                        <Link className="start-btn" to={`/courses/${course.id}/${next.lesson.slug}`}>
                            {next.started ? "Continue" : "Start"}: {next.lesson.title}
                        </Link>
                    </p>
                ) : (
                    <p className="all-done">You have finished every lesson in this course. Nice work.</p>
                )}
            </div>
            {units.map((unit) => {
                const first = start;
                start += unit.lessons.length;
                const unitDone = unit.lessons.filter((sub) => progress.isComplete(`${course.id}/${sub.slug}`, sub)).length;
                const list = <LessonList course={course} lessons={unit.lessons} start={first} visible />;
                if (!hasUnits) {
                    return <section key={unit.number} className="unit">{list}</section>;
                }
                // Each unit is a dropdown: the heading is always visible, the lessons open on click.
                return (
                    <details key={unit.number} className="unit">
                        <summary className="unit-head">
                            <span className="unit-label">Unit {unit.number}</span>
                            <h2>{unit.title}</h2>
                            <span className="unit-summary">{unit.summary}</span>
                            <span className="unit-progress">{unitDone} of {plural(unit.lessons.length, "lesson")} complete</span>
                        </summary>
                        {list}
                        <p className="unit-review-link"><Link className="start-btn is-secondary" to={`/courses/${course.id}/unit/${unit.number}`}>Review this unit &rarr;</Link></p>
                    </details>
                );
            })}
            {upcoming.length > 0 && (
                <section className="upcoming" aria-labelledby="upcoming-title">
                    <h2 id="upcoming-title">Coming up</h2>
                    <ul>
                        {upcoming.map((item) => (
                            <li key={item.title}>
                                <span className="upcoming-unit">{item.unit}</span>
                                <strong>{item.title}</strong>
                                <span>{item.summary}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}
