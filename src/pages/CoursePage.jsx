import { Link, useParams } from "react-router-dom";
import LessonList from "../components/LessonList.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import CourseIcon from "../components/CourseIcon.jsx";
import { progress } from "../progress.js";
import NotFoundPage from "./NotFoundPage.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { countInteractive, findCourse, topicOf } from "../topics.js";

// One course: its description and the full lesson path. Lives at /courses/:courseId.
export default function CoursePage() {
    const { courseId } = useParams();
    const course = findCourse(courseId);
    useDocumentTitle(course ? course.title : "");

    if (!course) {
        return <NotFoundPage />;
    }

    const topic = topicOf(course);
    const interactive = countInteractive(course);
    const { done, total } = progress.summarize(course);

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
                    {course.subtopics.length} lessons{interactive > 0 ? ` · ${interactive} interactive` : ""}
                </p>
                <ProgressBar done={done} total={total} />
            </div>
            <LessonList course={course} visible />
        </div>
    );
}
