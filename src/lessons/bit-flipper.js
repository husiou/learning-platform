// DOM for the "Flip the bits" lesson. The rules live in bits-logic.js.
import { GOALS, START, WEIGHTS, advance, check, flip, isDone, nextStep, toBinary, toHex, valueOf } from "./bits-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START, bits: [...START.bits] };

const row = $("#bit-row");
const feedbackEl = $("#feedback");
const bitButtons = [];

WEIGHTS.forEach((weight, index) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bit";
    button.setAttribute("aria-label", `Bit worth ${weight}`);
    button.addEventListener("click", () => {
        state = flip(state, index);
        feedbackEl.textContent = "";
        render();
    });
    const label = document.createElement("span");
    label.className = "bit-weight";
    label.textContent = String(weight);
    bitButtons.push(button);
    li.append(button, label);
    row.append(li);
});

function render() {
    state.bits.forEach((bit, i) => {
        bitButtons[i].textContent = String(bit);
        bitButtons[i].setAttribute("aria-pressed", String(bit === 1));
    });
    $("#out-decimal").textContent = String(valueOf(state.bits));
    $("#out-hex").textContent = toHex(state.bits);
    $("#out-binary").textContent = toBinary(state.bits);
    if (isDone(state)) {
        $("#goal-prompt").textContent = "All three goals done.";
        $("#goal-count").textContent = "3 of 3 goals done";
    } else {
        $("#goal-prompt").textContent = GOALS[state.goal].prompt;
        $("#goal-count").textContent = `Goal ${state.goal + 1} of ${GOALS.length}`;
    }
}

$("#reset-btn").addEventListener("click", () => {
    state = { ...state, bits: [...START.bits] };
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
        feedbackEl.textContent = "All three goals done. Decimal, hex and binary are three ways to write the same bits: each hex digit is exactly four bits, and eight bits stop at 255.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal: change the bits to match it.`;
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "flip") {
        const goal = GOALS[state.goal];
        const verb = step.to === 1 ? "turn on" : "turn off";
        return {
            id: `flip-${state.goal}-${step.index}`,
            hints: [
                `Work from the left. Compare the biggest weights to ${goal.value}: does it fit, or is it already too big?`,
                `Select the bit worth ${step.weight} to ${verb}.`
            ],
            demo: async ({ cursor }) => cursor.click(bitButtons[step.index])
        };
    }
    if (step.type === "check") {
        return {
            id: `check-${state.goal}`,
            hints: ["The readout matches the goal. Time to check.", "Press Check my answer."],
            demo: async ({ cursor }) => cursor.click($("#check-btn"))
        };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the quiz."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
