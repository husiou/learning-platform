import { useState } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import CheckIcon from "../components/CheckIcon.jsx";
import { progress } from "../progress.js";
import Quiz from "../components/Quiz.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { findLesson, findTopic } from "../topics.js";

// One lesson: course outline on the side, the text, the key idea, and previous/next links.
// Lives at /topics/:topicId/:lessonSlug.
export default function LessonPage() {
    const { topicId, lessonSlug } = useParams();
    const [, setVersion] = useState(0); // bumped when the quiz is passed, so the checkmarks refresh
    const topic = findTopic(topicId);
    const lesson = topic ? findLesson(topic, lessonSlug) : undefined;
    useDocumentTitle(lesson ? lesson.title : "");

    if (!lesson) {
        return <NotFoundPage />;
    }

    const index = topic.subtopics.indexOf(lesson);
    const previous = topic.subtopics[index - 1];
    const next = topic.subtopics[index + 1];
    const lessonPath = (sub) => `/topics/${topic.id}/${sub.slug}`;

    return (
        <div className="lesson-layout" data-course={topic.id}>
            <nav className="lesson-nav" aria-label={`${topic.title} lessons`}>
                <p className="lesson-nav-title">
                    <Link to={`/topics/${topic.id}`}>{topic.title}</Link>
                </p>
                <ol>
                    {topic.subtopics.map((sub) => (
                        <li key={sub.slug}>
                            <NavLink to={lessonPath(sub)}>
                                {sub.title}
                                {progress.isComplete(`${topic.id}/${sub.slug}`, sub) && (
                                    <>
                                        <CheckIcon />
                                        <span className="sr-only"> (completed)</span>
                                    </>
                                )}
                            </NavLink>
                        </li>
                    ))}
                </ol>
            </nav>

            <article className="lesson-article">
                <nav className="breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Courses</Link>
                    <span aria-hidden="true">/</span>
                    <Link to={`/topics/${topic.id}`}>{topic.title}</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{lesson.title}</span>
                </nav>
                <p className="lesson-meta">
                    Lesson {index + 1} of {topic.subtopics.length} · {lesson.lesson ? "Interactive" : "Reading"}
                    {progress.isComplete(`${topic.id}/${lesson.slug}`, lesson) ? " · Complete" : ""}
                </p>
                <h1>{lesson.title}</h1>

                {lesson.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}

                <aside className="takeaway">
                    <strong>Key idea</strong>
                    <p>{lesson.takeaway}</p>
                </aside>

                {lesson.lesson && (
                    <a className="start-btn" href={lesson.lesson}>Start the interactive lesson</a>
                )}

                <Quiz
                    key={lesson.slug}
                    id={lesson.slug}
                    questions={lesson.quiz}
                    lessonKey={`${topic.id}/${lesson.slug}`}
                    onComplete={() => setVersion((v) => v + 1)}
                    perfectNote={
                        progress.isComplete(`${topic.id}/${lesson.slug}`, lesson)
                            ? "Lesson complete."
                            : "Quiz passed. Finish the interactive lesson to complete this lesson."
                    }
                />

                <nav className="lesson-pager" aria-label="Previous and next lesson">
                    {previous ? (
                        <Link to={lessonPath(previous)}>&larr; {previous.title}</Link>
                    ) : (
                        <span />
                    )}
                    {next ? <Link to={lessonPath(next)}>{next.title} &rarr;</Link> : <span />}
                </nav>
            </article>
        </div>
    );
}
