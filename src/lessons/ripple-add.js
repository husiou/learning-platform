// DOM for the "Add by hand" lesson. The rules live in ripple-logic.js.
import { PROBLEMS, START, advance, carryIn, check, flip, isDone, nextStep } from "./ripple-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START, sum: [...START.sum], carry: [...START.carry] };
const feedbackEl = $("#feedback");
const buttons = { sum: [], carry: [] };
const cinCells = [];
const aCells = [];
const bCells = [];

const cell = (text) => Object.assign(document.createElement("td"), { textContent: text });

function makeToggle(kind, col, row) {
    const td = document.createElement("td");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "truth-out";
    button.setAttribute("aria-label", `${kind === "sum" ? "Sum" : "Carry out"} for bit ${3 - col}`);
    button.addEventListener("click", () => {
        state = flip(state, kind, col);
        feedbackEl.textContent = "";
        render();
    });
    buttons[kind][col] = button;
    td.append(button);
    row.append(td);
}

for (let col = 0; col < 4; col++) {
    const cin = cell("");
    cinCells.push(cin);
    $("#row-cin").append(cin);
    const a = cell("");
    const b = cell("");
    aCells.push(a);
    bCells.push(b);
    $("#row-a").append(a);
    $("#row-b").append(b);
    makeToggle("carry", col, $("#row-carry"));
    makeToggle("sum", col, $("#row-sum"));
}

function render() {
    const done = isDone(state);
    if (!done) {
        const problem = PROBLEMS[state.problem];
        $("#problem").textContent = `${problem.a.join("")} + ${problem.b.join("")}`;
        problem.a.forEach((bit, i) => (aCells[i].textContent = String(bit)));
        problem.b.forEach((bit, i) => (bCells[i].textContent = String(bit)));
    }
    for (let col = 0; col < 4; col++) {
        cinCells[col].textContent = done ? "" : String(carryIn(state, col));
        for (const kind of ["sum", "carry"]) {
            buttons[kind][col].textContent = String(state[kind][col]);
            buttons[kind][col].setAttribute("aria-pressed", String(state[kind][col] === 1));
        }
    }
    $("#goal-count").textContent = done ? "3 of 3 additions done" : `Addition ${state.problem + 1} of ${PROBLEMS.length}`;
}

$("#reset-btn").addEventListener("click", () => {
    state = { ...state, sum: [0, 0, 0, 0], carry: [0, 0, 0, 0] };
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
        feedbackEl.textContent = "All three additions done. That is exactly what four full adders do: each column makes a sum bit and passes its carry to the left.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next addition.`;
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "flip") {
        const bit = 3 - step.col;
        const name = step.kind === "sum" ? "Sum" : "Carry out";
        return {
            id: `flip-${state.problem}-${step.kind}-${step.col}`,
            hints: [
                `Start at the right. Look at the column for bit ${bit}: add its two bits and the carry coming in, and check the ${name} cell.`,
                `Set ${name} in the bit ${bit} column to ${step.to}.`
            ],
            demo: async ({ cursor }) => cursor.click(buttons[step.kind][step.col])
        };
    }
    if (step.type === "check") {
        return {
            id: `check-${state.problem}`,
            hints: ["Every column looks right. Time to check.", "Press Check my answer."],
            demo: async ({ cursor }) => cursor.click($("#check-btn"))
        };
    }
    return { id: "done", hints: ["You finished every addition.", "Go back to the lesson and take the quiz."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
