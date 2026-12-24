// DOM for the "Run the ALU" lesson. The rules live in alu-logic.js.
import { FLAG_NAMES, PROBLEMS, START, advance, check, flip, isDone, nextStep } from "./alu-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START, r: [...START.r], flags: [...START.flags] };
const feedbackEl = $("#feedback");
const buttons = { r: [], flags: [] };
const aCells = [];
const bCells = [];
const cell = () => document.createElement("td");

function makeToggle(kind, index, parent, label) {
    const td = cell();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "truth-out";
    button.setAttribute("aria-label", label);
    button.addEventListener("click", () => {
        state = flip(state, kind, index);
        feedbackEl.textContent = "";
        render();
    });
    buttons[kind][index] = button;
    td.append(button);
    parent.append(td);
}

for (let i = 0; i < 4; i++) {
    const a = cell();
    const b = cell();
    aCells.push(a);
    bCells.push(b);
    $("#row-a").append(a);
    $("#row-b").append(b);
    makeToggle("r", i, $("#row-r"), `Result bit ${3 - i}`);
    makeToggle("flags", i, $("#row-flags"), `${FLAG_NAMES[i]} flag`);
}

function render() {
    const done = isDone(state);
    if (!done) {
        const problem = PROBLEMS[state.problem];
        $("#problem").textContent = `${problem.op} ${problem.a.join("")} ${problem.op === "SUB" ? "-" : problem.op === "AND" ? "&" : "+"} ${problem.b.join("")}`;
        problem.a.forEach((bit, i) => (aCells[i].textContent = String(bit)));
        problem.b.forEach((bit, i) => (bCells[i].textContent = String(bit)));
    }
    for (const kind of ["r", "flags"]) {
        state[kind].forEach((value, i) => {
            buttons[kind][i].textContent = String(value);
            buttons[kind][i].setAttribute("aria-pressed", String(value === 1));
        });
    }
    $("#goal-count").textContent = done ? "4 of 4 operations done" : `Operation ${state.problem + 1} of ${PROBLEMS.length}`;
}

$("#reset-btn").addEventListener("click", () => {
    state = { ...state, r: [0, 0, 0, 0], flags: [0, 0, 0, 0] };
    feedbackEl.textContent = "";
    render();
});

$("#check-btn").addEventListener("click", () => {
    if (isDone(state)) {
        return;
    }
    const result = check(state);
    if (!result.passed) {
        feedbackEl.textContent = result.message;
        return;
    }
    state = advance(state);
    if (isDone(state)) {
        feedbackEl.textContent = "All four operations done. This is what you will predict before every simulation: the result and the four flags, written down first.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next operation.`;
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "flip") {
        const name = step.kind === "r" ? `Result bit ${3 - step.index}` : `the ${FLAG_NAMES[step.index]} flag`;
        return {
            id: `flip-${state.problem}-${step.kind}-${step.index}`,
            hints: [
                step.kind === "r"
                    ? "Work out the result bits first: add, or subtract by adding NOT B plus 1, or AND each pair of bits."
                    : "The result bits are right. Now look at the flags: zero, negative, carry and overflow.",
                `Set ${name} to ${step.to}.`
            ],
            demo: async ({ cursor }) => cursor.click(buttons[step.kind][step.index])
        };
    }
    if (step.type === "check") {
        return {
            id: `check-${state.problem}`,
            hints: ["Result and flags look right. Time to check.", "Press Check my answer."],
            demo: async ({ cursor }) => cursor.click($("#check-btn"))
        };
    }
    return { id: "done", hints: ["You finished every operation.", "Go back to the lesson and take the quiz."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
