import TopicCard from "./TopicCard.jsx";

// The grid of course cards. `topics` is the list to show.
export default function TopicList({ topics }) {
    return (
        <div className="course-grid">
            {topics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
            ))}
        </div>
    );
}
