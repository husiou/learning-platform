// Builds one card per topic from TOPICS (see topics.js) and handles opening/closing.

function createCard(topic) {
    const card = document.createElement("section");
    card.className = "topic-card";

    const heading = document.createElement("h2");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "topic-toggle";
    toggle.textContent = topic.title;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", `${topic.id}-subtopics`);
    heading.append(toggle);

    const description = document.createElement("p");
    description.textContent = topic.description;

    const list = document.createElement("ul");
    list.className = "subtopics";
    list.id = `${topic.id}-subtopics`;
    for (const sub of topic.subtopics) {
        const item = document.createElement("li");
        const name = document.createElement("strong");
        name.textContent = sub.title;
        const summary = document.createElement("span");
        summary.textContent = sub.summary;
        item.append(name, summary);
        if (sub.lesson) {
            const link = document.createElement("a");
            link.href = sub.lesson;
            link.textContent = "Try the interactive lesson";
            item.append(link);
        }
        list.append(item);
    }

    toggle.addEventListener("click", () => {
        const isOpen = card.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    card.append(heading, description, list);
    return card;
}

const topicList = document.querySelector("#topic-list");
for (const topic of TOPICS) {
    topicList.append(createCard(topic));
}
