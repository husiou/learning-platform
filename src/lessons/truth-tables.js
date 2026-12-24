// DOM for the "Truth tables" lesson. The rules live in truth-logic.js.
import { GOALS, advance, check, flip, isDone, nextStep, rowsOf } from "./truth-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { goal: 0, out: [0, 0, 0, 0] };
const feedbackEl = $("#feedback");
let cells = [];

function build() {
    const goal = GOALS[state.goal];
    $("#expr").textContent = goal.label;
    const head = $("#truth-head");
    head.replaceChildren(
        ...goal.inputs.map((name) => Object.assign(document.createElement("th"), { scope: "col", textContent: name })),
        Object.assign(document.createElement("th"), { scope: "col", textContent: "Out" })
    );
    const body = $("#truth-body");
    body.replaceChildren();
    cells = [];
    rowsOf(goal).forEach((inputs, row) => {
        const tr = document.createElement("tr");
        for (const value of inputs) {
            tr.append(Object.assign(document.createElement("td"), { textContent: String(value) }));
        }
        const td = document.createElement("td");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "truth-out";
        button.setAttribute("aria-label", `Output for ${goal.inputs.map((n, i) => `${n}=${inputs[i]}`).join(", ")}`);
        button.addEventListener("click", () => {
            state = flip(state, row);
            feedbackEl.textContent = "";
            render();
        });
        cells.push(button);
        td.append(button);
        tr.append(td);
        body.append(tr);
    });
}

function render() {
    state.out.forEach((value, i) => {
        cells[i].textContent = String(value);
        cells[i].setAttribute("aria-pressed", String(value === 1));
    });
    $("#goal-count").textContent = isDone(state) ? "3 of 3 tables done" : `Table ${state.goal + 1} of ${GOALS.length}`;
}

$("#reset-btn").addEventListener("click", () => {
    state = { ...state, out: state.out.map(() => 0) };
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
        $("#truth-body").replaceChildren();
        $("#truth-head").replaceChildren();
        $("#expr").textContent = "all three tables";
        feedbackEl.textContent = "All three tables done. A truth table is a complete description of a logic function: n inputs always give 2^n rows.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next table.`;
        build();
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "flip") {
        const goal = GOALS[state.goal];
        const inputs = rowsOf(goal)[step.row];
        const where = goal.inputs.map((n, i) => `${n}=${inputs[i]}`).join(", ");
        return {
            id: `flip-${state.goal}-${step.row}`,
            hints: [
                `At least one output is wrong. ${goal.hint}`,
                `Set the output to ${step.to} in the row where ${where}.`
            ],
            demo: async ({ cursor }) => cursor.click(cells[step.row])
        };
    }
    if (step.type === "check") {
        return {
            id: `check-${state.goal}`,
            hints: ["Every output looks right. Time to check.", "Press Check my answer."],
            demo: async ({ cursor }) => cursor.click($("#check-btn"))
        };
    }
    return { id: "done", hints: ["You finished every table.", "Go back to the lesson and take the quiz."], demo: async () => {} };
}

build();
render();
createCoach($("#coach"), coachStep);
