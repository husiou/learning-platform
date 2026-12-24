import { Navigate, useParams } from "react-router-dom";
import NotFoundPage from "./NotFoundPage.jsx";
import { findLesson, findTopic } from "../topics.js";

// Old links looked like /topics/hardware/gpus. Lessons now live at /courses/hardware/gpus,
// so send old links (and old bookmarks) to the new address.
export default function LegacyLessonRedirect() {
    const { topicId, lessonSlug } = useParams();
    const topic = findTopic(topicId);
    const course = topic ? topic.courses.find((c) => findLesson(c, lessonSlug)) : undefined;
    if (!course) {
        return <NotFoundPage />;
    }
    return <Navigate to={`/courses/${course.id}/${lessonSlug}`} replace />;
}
