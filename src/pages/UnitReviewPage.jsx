import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import Quiz from "../components/Quiz.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { progress } from "../progress.js";
import { findCourse, topicOf, unitsOf } from "../topics.js";
import { keyTermsOf, pickUnitReview } from "../unit-review.js";

// The end-of-unit review: the unit's key terms, then a mixed quiz from all of its lessons.
// Lives at /courses/:courseId/unit/:unitNumber. It does not count toward finishing any lesson.
export default function UnitReviewPage() {
    const { courseId, unitNumber } = useParams();
    const course = findCourse(courseId);
    const unitIndex = course?.units ? unitsOf(course).findIndex((u) => String(u.number) === unitNumber) : -1;
    const unit = unitIndex >= 0 ? unitsOf(course)[unitIndex] : undefined;
    useDocumentTitle(unit ? `Unit ${unit.number} review: ${unit.title}` : "Page not found");
    // Chosen once per visit, so answering never reshuffles the questions under the learner.
    const questions = useMemo(
        () => (unit ? pickUnitReview(unit.lessons, 8, (slug) => progress.missedQuestions(`${course.id}/${slug}`)) : []),
        [course, unit]
    );

    if (!unit) {
        return <NotFoundPage />;
    }

    const topic = topicOf(course);
    const terms = keyTermsOf(course.units[unitIndex]);
    const next = unitsOf(course)[unitIndex + 1];
    return (
        <div data-course={topic.id}>
            <div className="page-head">
                <nav className="breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Topics</Link>
                    <span aria-hidden="true">/</span>
                    <Link to={`/courses/${course.id}`}>{course.title}</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Unit {unit.number} review</span>
                </nav>
                <h1>Unit {unit.number} review: {unit.title}</h1>
                <p>{unit.summary}</p>
            </div>
            <article className="lesson-article unit-review">
                {terms.length > 0 && (
                    <section aria-labelledby="terms-title">
                        <h2 id="terms-title">Key terms</h2>
                        <dl className="key-terms">
                            {terms.map(({ term, definition }) => (
                                <div key={term}>
                                    <dt>{term}</dt>
                                    <dd>{definition}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}
                {questions.length > 0 && (
                    <Quiz
                        id={`unit-${unit.number}-review`}
                        title="Mixed review"
                        intro="Questions from every lesson in this unit. Missed ones come back here first. They do not count toward finishing a lesson."
                        questions={questions}
                        courseId={course.id}
                    />
                )}
                <nav className="lesson-pager" aria-label="Unit navigation">
                    <Link to={`/courses/${course.id}`}>&larr; All units</Link>
                    {next ? <Link to={`/courses/${course.id}/unit/${next.number}`}>Unit {next.number} review &rarr;</Link> : <span />}
                </nav>
            </article>
        </div>
    );
}
