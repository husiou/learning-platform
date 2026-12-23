import { useState } from "react";
import { TOPICS } from "./topics.js";

// Everything is in this one component for now. Phase 3 asks YOU to split it into
// TopicList and TopicCard and pass the data down as props.
export default function App() {
    // Which cards are open, by topic id. React redraws whenever this changes.
    const [openIds, setOpenIds] = useState([]);

    function toggle(id) {
        setOpenIds((current) =>
            current.includes(id) ? current.filter((openId) => openId !== id) : [...current, id]
        );
    }

    return TOPICS.map((topic) => {
        const isOpen = openIds.includes(topic.id);
        const interactive = topic.subtopics.filter((sub) => sub.lesson).length;

        return (
            <section key={topic.id} className={isOpen ? "topic-card is-open" : "topic-card"}>
                <h2>
                    <button
                        type="button"
                        className="topic-toggle"
                        aria-expanded={isOpen}
                        aria-controls={`${topic.id}-lessons`}
                        onClick={() => toggle(topic.id)}
                    >
                        <span>{topic.title}</span>
                        <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </button>
                </h2>
                <p>{topic.description}</p>
                <p className="course-meta">
                    {topic.subtopics.length} lessons{interactive > 0 ? ` · ${interactive} interactive` : ""}
                </p>
                <ol className="lessons" id={`${topic.id}-lessons`}>
                    {topic.subtopics.map((sub, index) => (
                        <li key={sub.title} className={sub.lesson ? "has-lesson" : undefined}>
                            <span className="step">{index + 1}</span>
                            <strong>{sub.title}</strong>
                            <span>{sub.summary}</span>
                            {sub.lesson ? (
                                <a className="lesson-link" href={sub.lesson}>Start lesson</a>
                            ) : (
                                <span className="tag">Coming soon</span>
                            )}
                        </li>
                    ))}
                </ol>
            </section>
        );
    });
}
