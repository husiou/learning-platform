import { Link, useParams } from "react-router-dom";
import LessonList from "../components/LessonList.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import CourseIcon from "../components/CourseIcon.jsx";
import { progress } from "../progress.js";
import NotFoundPage from "./NotFoundPage.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { findTopic } from "../topics.js";

// One course: its description and the full lesson path. Lives at /topics/:topicId.
export default function TopicPage() {
    const { topicId } = useParams();
    const topic = findTopic(topicId);
    useDocumentTitle(topic ? topic.title : "");

    if (!topic) {
        return <NotFoundPage />;
    }

    const interactive = topic.subtopics.filter((sub) => sub.lesson).length;
    const { done, total } = progress.summarize(topic);

    return (
        <div data-course={topic.id}>
            <div className="page-head is-course">
                <nav className="breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Courses</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{topic.title}</span>
                </nav>
                <h1 className="course-title"><CourseIcon id={topic.id} />{topic.title}</h1>
                <p>{topic.description}</p>
                <p className="lesson-meta">
                    {topic.subtopics.length} lessons{interactive > 0 ? ` · ${interactive} interactive` : ""}
                </p>
                <ProgressBar done={done} total={total} />
            </div>
            <LessonList topic={topic} visible />
        </div>
    );
}
