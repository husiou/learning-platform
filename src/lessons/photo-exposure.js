// DOM for the "Fix the exposure" lesson. The rules live in photo-logic.js.
import { START, brightness, check, contrast, filterFor, nextStep } from "./photo-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
const edit = { ...START };
let showOriginal = false;

const photo = $("#photo");
const inputs = { exposure: $("#exposure"), contrast: $("#contrast") };
const compareBtn = $("#compare-btn");
const feedbackEl = $("#feedback");

function render() {
    // The original is never changed: "Show original" just draws it without the edit.
    photo.style.filter = filterFor(showOriginal ? START : edit);
    compareBtn.setAttribute("aria-pressed", String(showOriginal));
    for (const [name, input] of Object.entries(inputs)) {
        input.value = String(edit[name]);
        $(`#${name}-out`).textContent = String(edit[name]);
    }
    $("#readout").textContent = showOriginal
        ? "Showing the original, as shot."
        : `Brightness ${brightness(edit).toFixed(2)} · Contrast ${contrast(edit).toFixed(2)}`;
}

function changed() {
    showOriginal = false;
    feedbackEl.textContent = "";
    render();
}

for (const [name, input] of Object.entries(inputs)) {
    input.addEventListener("input", () => {
        edit[name] = Number(input.value);
        changed();
    });
}

compareBtn.addEventListener("click", () => {
    showOriginal = !showOriginal;
    render();
});

$("#reset-btn").addEventListener("click", () => {
    Object.assign(edit, START);
    changed();
});

$("#check-btn").addEventListener("click", () => {
    const result = check(edit);
    feedbackEl.replaceChildren();
    if (result.passed) {
        feedbackEl.textContent = "Good edit. You can see detail in the shadows and the sky, and the photo has some punch. Your original file is untouched.";
        markInteractiveDone();
        return;
    }
    const list = document.createElement("ul");
    for (const message of result.messages) {
        const item = document.createElement("li");
        item.textContent = message;
        list.append(item);
    }
    feedbackEl.append(list);
});

function coachStep() {
    const step = nextStep(edit);
    if (step.type === "set" && step.control === "exposure") {
        return {
            id: `exposure-${step.tooDark ? "dark" : "bright"}`,
            hints: [
                step.tooDark
                    ? "Compare the photo with a real scene: the grass and sky are both dull. It is underexposed (too dark)."
                    : "Look at the sky: the detail around the sun has washed out to white. It is overexposed.",
                `Drag Exposure to about ${step.value}.`
            ],
            demo: async ({ cursor }) => cursor.dragRange(inputs.exposure, step.value)
        };
    }
    if (step.type === "set") {
        return {
            id: `contrast-${step.tooFlat ? "flat" : "harsh"}`,
            hints: [
                step.tooFlat
                    ? "The brightness is right, but the image looks flat: light and dark areas are too close together."
                    : "The shadows under the tree have gone solid black. There is too much contrast.",
                `Drag Contrast to about ${step.value}.`
            ],
            demo: async ({ cursor }) => cursor.dragRange(inputs.contrast, step.value)
        };
    }
    return {
        id: "check",
        hints: ["The photo looks balanced to me. Time to see what the check says.", "Press Check my edit."],
        demo: async ({ cursor }) => cursor.click($("#check-btn"))
    };
}

render();
createCoach($("#coach"), coachStep);
