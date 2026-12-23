import { Link } from "react-router-dom";

// The numbered path through a course. Each lesson links to its page.
export default function LessonList({ topic, visible = false }) {
    return (
        <ol className={visible ? "lessons is-visible" : "lessons"} id={`${topic.id}-lessons`}>
            {topic.subtopics.map((sub, index) => (
                <li key={sub.slug} className={sub.lesson ? "has-lesson" : undefined}>
                    <span className="step">{index + 1}</span>
                    <Link className="lesson-title" to={`/topics/${topic.id}/${sub.slug}`}>{sub.title}</Link>
                    <span>{sub.summary}</span>
                    <span className={sub.lesson ? "tag tag-accent" : "tag"}>
                        {sub.lesson ? "Interactive" : "Reading"}
                    </span>
                </li>
            ))}
        </ol>
    );
}
