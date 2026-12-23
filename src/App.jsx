import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import TopicPage from "./pages/TopicPage.jsx";
import LessonPage from "./pages/LessonPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// URL -> page. Layout wraps every page (top bar and footer).
export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/topics/:topicId" element={<TopicPage />} />
                <Route path="/topics/:topicId/:lessonSlug" element={<LessonPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}
