// Builds one card per topic from TOPICS (see topics.js) and handles opening/closing.

function createCard(topic) {
    const card = document.createElement("section");
    card.className = "topic-card";

    const heading = document.createElement("h2");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "topic-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", `${topic.id}-lessons`);
    const title = document.createElement("span");
    title.textContent = topic.title;
    toggle.append(title, createChevron());
    heading.append(toggle);

    const description = document.createElement("p");
    description.textContent = topic.description;

    const interactive = topic.subtopics.filter((sub) => sub.lesson).length;
    const meta = document.createElement("p");
    meta.className = "course-meta";
    meta.textContent = `${topic.subtopics.length} lessons` + (interactive > 0 ? ` \u00b7 ${interactive} interactive` : "");

    // The course outline: numbered lessons, with a link where an interactive lesson exists.
    const list = document.createElement("ol");
    list.className = "lessons";
    list.id = `${topic.id}-lessons`;
    topic.subtopics.forEach((sub, index) => {
        const item = document.createElement("li");
        const step = document.createElement("span");
        step.className = "step";
        step.textContent = String(index + 1);
        const name = document.createElement("strong");
        name.textContent = sub.title;
        const summary = document.createElement("span");
        summary.textContent = sub.summary;
        item.append(step, name, summary);
        if (sub.lesson) {
            item.classList.add("has-lesson");
            const link = document.createElement("a");
            link.className = "lesson-link";
            link.href = sub.lesson;
            link.textContent = "Start lesson";
            item.append(link);
        } else {
            const tag = document.createElement("span");
            tag.className = "tag";
            tag.textContent = "Coming soon";
            item.append(tag);
        }
        list.append(item);
    });

    toggle.addEventListener("click", () => {
        const isOpen = card.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    card.append(heading, description, meta, list);
    return card;
}

function createChevron() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "chevron");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M6 9l6 6 6-6");
    svg.append(path);
    return svg;
}

const topicList = document.querySelector("#topic-list");
for (const topic of TOPICS) {
    topicList.append(createCard(topic));
}
