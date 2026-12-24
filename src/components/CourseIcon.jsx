// A small icon per course, so each course is recognizable at a glance (it also has the course color).
const PATHS = {
    "content-creation": <path d="M4 5h16v14H4zM4 9h16M8 5v4M12 5v4M16 5v4" />,
    hardware: <path d="M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />,
    cybersecurity: <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM9 12l2 2 4-4" />,
    coding: <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13.5 5l-3 14" />
};

export default function CourseIcon({ id }) {
    if (!PATHS[id]) {
        return null;
    }
    return (
        <svg className="course-icon" viewBox="0 0 24 24" aria-hidden="true">
            {PATHS[id]}
        </svg>
    );
}
