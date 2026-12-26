import TopicCard from "./TopicCard.jsx";

// The two main courses get large cards, side by side. The rest sit below at a smaller size.
const MAIN = ["content-creation", "hardware"];

// The grid of course cards. `topics` is the list to show.
export default function TopicList({ topics }) {
    const main = topics.filter((topic) => MAIN.includes(topic.id));
    const others = topics.filter((topic) => !MAIN.includes(topic.id));
    return (
        <>
            {main.length > 0 && (
                <div className="course-grid is-main">
                    {main.map((topic) => (
                        <TopicCard key={topic.id} topic={topic} featured />
                    ))}
                </div>
            )}
            {others.length > 0 && (
                <>
                    {main.length > 0 && <h2 className="also-here">Also here</h2>}
                    <div className="course-grid is-minor">
                        {others.map((topic) => (
                            <TopicCard key={topic.id} topic={topic} />
                        ))}
                    </div>
                </>
            )}
        </>
    );
}
