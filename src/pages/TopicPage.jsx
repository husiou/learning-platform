import { Link, useParams } from "react-router-dom";
import CourseList from "../components/CourseList.jsx";
import CourseIcon from "../components/CourseIcon.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import { progress } from "../progress.js";
import NotFoundPage from "./NotFoundPage.jsx";
import useDocumentTitle from "../useDocumentTitle.js";
import { findTopic } from "../topics.js";

// One topic: its description and the courses inside it. Lives at /topics/:topicId.
export default function TopicPage() {
    const { topicId } = useParams();
    const topic = findTopic(topicId);
    useDocumentTitle(topic ? topic.title : "Page not found");

    if (!topic) {
        return <NotFoundPage />;
    }

    const { done, total } = topic.courses.reduce(
        (sum, course) => {
            const part = progress.summarize(course);
            return { done: sum.done + part.done, total: sum.total + part.total };
        },
        { done: 0, total: 0 }
    );

    return (
        <div data-course={topic.id}>
            <div className="page-head is-course">
                <nav className="breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Topics</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{topic.title}</span>
                </nav>
                <h1 className="course-title"><CourseIcon id={topic.id} />{topic.title}</h1>
                <p>{topic.description}</p>
                <ProgressBar done={done} total={total} />
            </div>
            <CourseList topic={topic} visible />
        </div>
    );
}
