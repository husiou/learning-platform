// DOM for the "Spot the phishing" lesson. The rules live in phishing-logic.js.
import { ITEMS, START, check, itemById, nextStep, toggle } from "./phishing-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let flagged = [...START];

const list = $("#email-parts");
const feedbackEl = $("#feedback");
const buttons = new Map();

for (const item of ITEMS) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "email-part";
    button.setAttribute("aria-pressed", "false");
    button.textContent = item.label;
    button.addEventListener("click", () => {
        flagged = toggle(flagged, item.id);
        feedbackEl.textContent = "";
        render();
    });
    buttons.set(item.id, button);
    li.append(button);
    list.append(li);
}

function render() {
    for (const [id, button] of buttons) {
        button.setAttribute("aria-pressed", String(flagged.includes(id)));
    }
    $("#flag-count").textContent = `${flagged.length} flagged`;
}

$("#reset-btn").addEventListener("click", () => {
    flagged = [...START];
    feedbackEl.textContent = "";
    render();
});

$("#check-btn").addEventListener("click", () => {
    const result = check(flagged);
    feedbackEl.replaceChildren();
    if (result.passed) {
        feedbackEl.textContent = "Spotted them all. Look-alike sender, urgency, a generic greeting, a link to the wrong site and a surprise attachment: any one is a reason to stop and go to the real website yourself.";
        markInteractiveDone();
        return;
    }
    const ul = document.createElement("ul");
    for (const message of result.messages) {
        const li = document.createElement("li");
        li.textContent = message;
        ul.append(li);
    }
    feedbackEl.append(ul);
});

function coachStep() {
    const step = nextStep(flagged);
    if (step.type === "flag") {
        const item = itemById(step.id);
        return {
            id: `flag-${step.id}`,
            hints: [
                "There is still a warning sign you have not flagged. Read each line as if you did not expect this email.",
                `Flag this one: "${item.label}". ${item.why}`
            ],
            demo: async ({ cursor }) => cursor.click(buttons.get(step.id))
        };
    }
    if (step.type === "unflag") {
        const item = itemById(step.id);
        return {
            id: `unflag-${step.id}`,
            hints: [
                "One of your flags is not actually a warning sign.",
                `Un-flag "${item.label}". ${item.why}`
            ],
            demo: async ({ cursor }) => cursor.click(buttons.get(step.id))
        };
    }
    return {
        id: "check",
        hints: ["Your flags look right. Time to check.", "Press Check my answer."],
        demo: async ({ cursor }) => cursor.click($("#check-btn"))
    };
}

render();
createCoach($("#coach"), coachStep);
