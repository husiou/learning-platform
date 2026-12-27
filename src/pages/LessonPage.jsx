import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation, useParams } from "react-router-dom";
import CheckIcon from "../components/CheckIcon.jsx";
import { progress } from "../progress.js";
import Quiz from "../components/Quiz.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import LessonBlocks from "../components/LessonBlocks.jsx";
import Comments from "../components/Comments.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { findCourse, findLesson, topicOf, unitOf, unitsOf } from "../topics.js";
import { pickReview } from "../review.js";
import { afterLesson } from "../continue.js";
import { firstPracticeSection } from "../lesson-structure.js";

// Skips the reading: scrolls to the interactive and puts keyboard focus on its heading.
function jumpToPractice() {
    const target = document.getElementById("practice");
    if (!target) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    const heading = target.querySelector("h2, strong");
    if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
    }
}

// One lesson: course outline on the side, the text, the key idea, and previous/next links.
// Lives at /courses/:courseId/:lessonSlug.
export default function LessonPage() {
    const { courseId, lessonSlug } = useParams();
    const location = useLocation();
    // "Open the interactive" on the course page sends the learner here with a request to scroll to it.
    useEffect(() => {
        if (location.state && location.state.jump) {
            const frame = requestAnimationFrame(() => requestAnimationFrame(jumpToPractice));
            return () => cancelAnimationFrame(frame);
        }
        return undefined;
    }, [location.key, location.state]);
    const [, setVersion] = useState(0); // bumped when the quiz is passed, so the checkmarks refresh
    const course = findCourse(courseId);
    const lesson = course ? findLesson(course, lessonSlug) : undefined;
    useDocumentTitle(lesson ? lesson.title : "Page not found");
    // Chosen once per visit, so answering in the review never reshuffles the questions under the learner.
    const review = useMemo(
        () => (course && lesson && lesson.sections ? pickReview(course, lesson, lesson.format === "task" ? 2 : 4, (slug) => progress.missedQuestions(`${course.id}/${slug}`)) : []),
        [course, lesson]
    );

    if (!lesson) {
        return <NotFoundPage />;
    }

    const topic = topicOf(course);
    const index = course.subtopics.indexOf(lesson);
    const previous = course.subtopics[index - 1];
    const next = course.subtopics[index + 1];
    const unit = unitOf(course, lesson);
    const lastOfUnit = unit && unit.lessons[unit.lessons.length - 1] === lesson ? unit : undefined;
    const lessonPath = (sub) => `/courses/${course.id}/${sub.slug}`;

    // Older lessons keep their interactive lab (and any extra practice) after the reading, at the bottom.
    const hasBottomPractice = !(lesson.sections && firstPracticeSection(lesson) >= 0) && Boolean((lesson.lesson && lesson.format !== "task") || (lesson.extras && lesson.extras.length > 0));

    const courseDone = progress.summarize(course);
    const unitDone = (u) => u.lessons.filter((sub) => progress.isComplete(`${course.id}/${sub.slug}`, sub)).length;

    return (
        <div className="lesson-layout" data-course={topic.id}>
            <nav className="lesson-nav" aria-label={`${course.title} lessons`}>
                <p className="lesson-nav-title">
                    <Link to={`/courses/${course.id}`}>{course.title}</Link>
                </p>
                <ProgressBar done={courseDone.done} total={courseDone.total} />
                {unitsOf(course).map((u) => (
                    <div key={u.number}>
                        {course.units && (
                            <p className="lesson-nav-unit">
                                <span>Unit {u.number} · {u.title}</span>
                                <span className={unitDone(u) === u.lessons.length ? "lesson-nav-count is-finished" : "lesson-nav-count"}>
                                    {unitDone(u) === u.lessons.length ? <CheckIcon /> : null}
                                    {unitDone(u)}/{u.lessons.length}
                                    <span className="sr-only"> lessons complete</span>
                                </span>
                            </p>
                        )}
                        <ol>
                            {u.lessons.map((sub) => (
                                <li key={sub.slug}>
                                    <NavLink to={lessonPath(sub)}>
                                        {sub.title}
                                        {progress.isComplete(`${course.id}/${sub.slug}`, sub) && (
                                            <>
                                                <CheckIcon />
                                                <span className="sr-only"> (completed)</span>
                                            </>
                                        )}
                                    </NavLink>
                                </li>
                            ))}
                        </ol>
                    </div>
                ))}
            </nav>

            <article className="lesson-article" key={lesson.slug}>
                <nav className="breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Topics</Link>
                    <span aria-hidden="true">/</span>
                    <Link to={`/topics/${topic.id}`}>{topic.title}</Link>
                    <span aria-hidden="true">/</span>
                    <Link to={`/courses/${course.id}`}>{course.title}</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{lesson.title}</span>
                </nav>
                <p className="lesson-meta">
                    {unit ? `Unit ${unit.number} · ${unit.title} · ` : ""}Lesson {index + 1} of {course.subtopics.length} · {lesson.lesson || (lesson.sections && firstPracticeSection(lesson) >= 0) ? "Interactive" : "Reading"}{lesson.minutes ? ` · About ${lesson.minutes} min` : ""}
                    {progress.isComplete(`${course.id}/${lesson.slug}`, lesson) ? " · Complete" : ""}
                </p>
                <h1>{lesson.title}</h1>

                {(hasBottomPractice || (lesson.sections && firstPracticeSection(lesson) >= 0)) && (
                    <p className="jump-practice">
                        <button type="button" className="start-btn is-secondary" onClick={jumpToPractice}>Jump to the interactive &darr;</button>
                    </p>
                )}

                <LessonBlocks key={lesson.slug} lesson={lesson} lessonKey={`${course.id}/${lesson.slug}`} />

                <aside className="takeaway">
                    <strong>{lesson.recap ? "Summary" : "Key idea"}</strong>
                    {lesson.recap ? (
                        <ul>
                            {lesson.recap.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                    ) : (
                        <p>{lesson.takeaway}</p>
                    )}
                </aside>

                {hasBottomPractice && (
                    <div id="practice" className="practice-bottom">
                {lesson.lesson && lesson.format !== "task" && (
                    <aside className="interactive-callout" aria-label="Interactive lesson">
                        <div>
                            <strong>Interactive lab</strong>
                            <span>Try it yourself, with a coach if you get stuck.</span>
                        </div>
                        <a className="start-btn" href={lesson.lesson}>Open the interactive</a>
                    </aside>
                )}

                {lesson.extras && lesson.extras.length > 0 && (
                    <aside className="extras" aria-label="More practice labs">
                        <strong>More practice</strong>
                        <ul>
                            {lesson.extras.map((extra) => (
                                <li key={extra.id}>
                                    <a href={extra.href}>{extra.title}</a>
                                    <span>{extra.blurb}</span>
                                    {progress.get(`${course.id}/${lesson.slug}`)[`extra-${extra.id}`] && <span className="tag">Done</span>}
                                </li>
                            ))}
                        </ul>
                    </aside>
                )}
                    </div>
                )}

                <Quiz
                    key={`${lesson.slug}-quiz`}
                    id={lesson.slug}
                    title={lesson.sections ? "Quick quiz" : "Check your understanding"}
                    questions={lesson.quiz}
                    lessonKey={`${course.id}/${lesson.slug}`}
                    next={progress.isComplete(`${course.id}/${lesson.slug}`, lesson) ? afterLesson(course, lesson) : undefined}
                    onComplete={() => setVersion((v) => v + 1)}
                    perfectNote={
                        progress.isComplete(`${course.id}/${lesson.slug}`, lesson)
                            ? "Lesson complete."
                            : lesson.format === "task" ? "Quiz passed. Finish the interactive task above to complete this lesson." : "Quiz passed. Finish the interactive lab above to complete this lesson."
                    }
                />

                {review.length > 0 && (
                    <Quiz
                        key={`${lesson.slug}-review`}
                        id={`${lesson.slug}-review`}
                        title="Review from earlier lessons"
                        intro="Coming back to old material after a while is one of the best ways to remember it. These do not count toward finishing this lesson."
                        questions={review}
                        courseId={course.id}
                    />
                )}

                <Comments lessonKey={`${course.id}/${lesson.slug}`} />

                <nav className="lesson-pager" aria-label="Previous and next lesson">
                    {previous ? (
                        <Link to={lessonPath(previous)}>&larr; {previous.title}</Link>
                    ) : (
                        <span />
                    )}
                    {next ? <Link to={lessonPath(next)}>{next.title} &rarr;</Link> : <span />}
                </nav>
                {lastOfUnit && (
                    <p className="unit-review-link">
                        You finished the lessons in Unit {lastOfUnit.number}. <Link to={`/courses/${course.id}/unit/${lastOfUnit.number}`}>Review the unit</Link>
                    </p>
                )}
            </article>
        </div>
    );
}
