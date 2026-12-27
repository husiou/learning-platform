import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import TopicPage from "./pages/TopicPage.jsx";
import CoursePage from "./pages/CoursePage.jsx";
import LegacyLessonRedirect from "./pages/LegacyLessonRedirect.jsx";
import UnitReviewPage from "./pages/UnitReviewPage.jsx";
import LessonPage from "./pages/LessonPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import InfoPage from "./pages/InfoPage.jsx";

// URL -> page. /topics/x is a topic, /courses/x a course, /courses/x/y a lesson.
// Layout wraps every page (top bar and footer).
export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/topics/:topicId" element={<TopicPage />} />
                <Route path="/topics/:topicId/:lessonSlug" element={<LegacyLessonRedirect />} />
                <Route path="/courses/:courseId" element={<CoursePage />} />
                <Route path="/courses/:courseId/unit/:unitNumber" element={<UnitReviewPage />} />
                <Route path="/courses/:courseId/:lessonSlug" element={<LessonPage />} />
                <Route path="/privacy" element={<InfoPage page="privacy" />} />
                <Route path="/terms" element={<InfoPage page="terms" />} />
                <Route path="/guidelines" element={<InfoPage page="guidelines" />} />
                <Route path="/about" element={<InfoPage page="about" />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}
