// DOM for the "Which processor?" lesson. The rules live in processor-logic.js.
import { JOBS, OPTIONS, START, check, isDone, nextStep, pick } from "./processor-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const feedbackEl = $("#feedback");
const optionButtons = {};

for (const option of OPTIONS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tool";
    button.textContent = option;
    button.addEventListener("click", () => {
        if (isDone(state)) return;
        const result = check(pick(state, option)); // choosing checks straight away
        state = result.state;
        feedbackEl.textContent = state.message;
        if (isDone(state)) {
            feedbackEl.textContent = "All eight jobs sorted. A GPU wins on the same simple job done on lots of separate data. A CPU wins on one task, decisions and dependent steps.";
            markInteractiveDone();
        }
        render();
    });
    optionButtons[option] = button;
    $("#options").append(button);
}

function render() {
    if (isDone(state)) {
        $("#job-text").textContent = "All eight jobs sorted.";
        $("#goal-count").textContent = `${JOBS.length} of ${JOBS.length} jobs done`;
        $("#options").hidden = true;
        return;
    }
    $("#job-text").textContent = JOBS[state.index].text;
    $("#goal-count").textContent = `Job ${state.index + 1} of ${JOBS.length}${state.wrong ? ` · ${state.wrong} wrong so far` : ""}`;
    for (const option of OPTIONS) {
        optionButtons[option].setAttribute("aria-pressed", String(state.picked === option));
    }
}

$("#reset-btn").addEventListener("click", () => {
    state = { ...START };
    feedbackEl.textContent = "";
    $("#options").hidden = false;
    render();
});

$("#check-btn").addEventListener("click", () => {
    if (isDone(state)) return;
    const result = check(state);
    state = result.state;
    feedbackEl.textContent = state.message;
    if (isDone(state)) {
        feedbackEl.textContent = "All eight jobs sorted. A GPU wins on the same simple job done on lots of separate data. A CPU wins on one task, decisions and dependent steps.";
        markInteractiveDone();
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "pick") {
        return {
            id: `pick-${state.index}-${state.wrong}`,
            hints: ["Is this the same simple job on lots of separate pieces of data, or one task with decisions?", `Choose ${step.option}.`],
            demo: async ({ cursor }) => cursor.click(optionButtons[step.option])
        };
    }
    if (step.type === "check") {
        return { id: `check-${state.index}`, hints: ["You have chosen. Time to check.", "Press Check my answer."], demo: async ({ cursor }) => cursor.click($("#check-btn")) };
    }
    return { id: "done", hints: ["You finished every job.", "Go back to the lesson and take the practice."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
