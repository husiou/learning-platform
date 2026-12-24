// DOM for the "Overflow lab" lesson. The rules live in overflow-logic.js.
import { GOALS, START, WEIGHTS, add4, advance, check, flip, isDone, nextStep, signed } from "./overflow-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { a: [...START.a], b: [...START.b], goal: 0 };
const feedbackEl = $("#feedback");
const buttons = { a: [], b: [] };
const unsigned = (bits) => bits.reduce((n, bit) => n * 2 + bit, 0);

for (const which of ["a", "b"]) {
    const row = $(`#row-${which}`);
    WEIGHTS.forEach((weight, index) => {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "bit";
        button.setAttribute("aria-label", `${which.toUpperCase()}, bit worth ${weight}`);
        button.addEventListener("click", () => {
            state = flip(state, which, index);
            feedbackEl.textContent = "";
            render();
        });
        const label = document.createElement("span");
        label.className = "bit-weight";
        label.textContent = String(weight);
        buttons[which].push(button);
        li.append(button, label);
        row.append(li);
    });
}

const yesNo = (flag) => (flag ? "yes" : "no");

function render() {
    for (const which of ["a", "b"]) {
        state[which].forEach((bit, i) => {
            buttons[which][i].textContent = String(bit);
            buttons[which][i].setAttribute("aria-pressed", String(bit === 1));
        });
        $(`#val-${which}`).textContent = `= ${signed(state[which])} signed, ${unsigned(state[which])} unsigned`;
    }
    const result = add4(state.a, state.b);
    $("#out-sum").textContent = result.sum.join("");
    $("#out-values").textContent = `${unsigned(result.sum)} / ${signed(result.sum)}`;
    $("#out-carry").textContent = yesNo(result.carry);
    $("#out-overflow").textContent = yesNo(result.overflow);
    if (isDone(state)) {
        $("#goal-prompt").textContent = "All three goals done.";
        $("#goal-count").textContent = "3 of 3 goals done";
    } else {
        $("#goal-prompt").textContent = GOALS[state.goal].prompt;
        $("#goal-count").textContent = `Goal ${state.goal + 1} of ${GOALS.length}`;
    }
}

$("#reset-btn").addEventListener("click", () => {
    state = { ...state, a: [...START.a], b: [...START.b] };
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
        feedbackEl.textContent = "All three goals done. Carry-out and signed overflow are separate flags: you can get either one without the other, or both.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal: change A and B to match it.`;
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "flip") {
        const verb = step.to === 1 ? "turn on" : "turn off";
        const goal = GOALS[state.goal];
        return {
            id: `flip-${state.goal}-${step.which}-${step.index}`,
            hints: [
                goal.id === "carry"
                    ? "A carry-out means the unsigned total went past 15. Try numbers that are big as unsigned."
                    : goal.id === "overflow"
                      ? "Signed overflow means two positives gave a negative, or two negatives gave a positive. Try two positives that add past 7."
                      : "You need two negatives whose sum is too negative to fit, which also carries out. Try the most negative number twice.",
                `Select the ${step.which.toUpperCase()} bit worth ${step.weight} to ${verb}.`
            ],
            demo: async ({ cursor }) => cursor.click(buttons[step.which][step.index])
        };
    }
    if (step.type === "check") {
        return {
            id: `check-${state.goal}`,
            hints: ["The flags match the goal. Time to check.", "Press Check my answer."],
            demo: async ({ cursor }) => cursor.click($("#check-btn"))
        };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the quiz."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
