// DOM for the "Latch lab" lesson. The rules live in latch-logic.js, which uses the simulator.
import { GOALS, START, advance, check, isDone, nextStep, releaseBoth, toggle } from "./latch-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
let log = [];
const feedbackEl = $("#feedback");
const buttons = {};

for (const which of ["s", "r"]) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bit";
    button.setAttribute("aria-label", `${which.toUpperCase()} input`);
    button.addEventListener("click", () => {
        state = toggle(state, which);
        addLog(`${which.toUpperCase()} = ${state[which]}  (S = ${state.s}, R = ${state.r})  ->  Q = ${state.q}, Q' = ${state.qn}`);
        feedbackEl.textContent = "";
        settle();
        render();
    });
    const label = document.createElement("span");
    label.className = "bit-weight";
    label.textContent = which === "s" ? "S (set)" : "R (reset)";
    buttons[which] = button;
    li.append(button, label);
    $("#inputs").append(li);
}

function addLog(text) {
    log = [text, ...log].slice(0, 6);
}

// The lab checks itself: reaching the goal moves on at once.
function settle() {
    if (isDone(state)) {
        return;
    }
    const result = check(state);
    if (!result.passed) {
        return;
    }
    state = advance(state);
    if (isDone(state)) {
        feedbackEl.textContent = "All goals done. A latch remembers by feeding its outputs back into its inputs. That is the first memory element: every register in a computer is built from this idea.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = "Got it. Next goal.";
    }
}

function render() {
    for (const which of ["s", "r"]) {
        buttons[which].textContent = String(state[which]);
        buttons[which].setAttribute("aria-pressed", String(state[which] === 1));
    }
    $("#out-q").textContent = state.stable ? String(state.q) : "?";
    $("#out-qn").textContent = state.stable ? String(state.qn) : "?";
    const note = $("#sim-note");
    if (!state.stable) {
        note.textContent = "Both gates tried to switch at once, and each switch undid the other. With no delays in this model the outputs flip back and forth forever. In real hardware one gate is a little faster and the result is unpredictable.";
    } else if (state.s === 1 && state.r === 1) {
        note.textContent = "Both outputs are 0, so Q and Q' are not opposites. This input combination is not allowed.";
    } else if (state.s === 0 && state.r === 0) {
        note.textContent = "Both inputs are off, so the latch holds its value.";
    } else {
        note.textContent = "";
    }
    $("#release-btn").hidden = !(state.s === 1 && state.r === 1);
    $("#log").replaceChildren(...log.map((text) => Object.assign(document.createElement("li"), { textContent: text })));
    $("#goal-prompt").textContent = isDone(state) ? "All goals done." : GOALS[state.goal].prompt;
    $("#goal-count").textContent = isDone(state) ? `${GOALS.length} of ${GOALS.length} goals done` : `Goal ${state.goal + 1} of ${GOALS.length}`;
}

$("#release-btn").addEventListener("click", () => {
    state = releaseBoth(state);
    addLog("S and R both released together  ->  Q and Q' unpredictable");
    feedbackEl.textContent = "";
    settle();
    render();
});

$("#reset-btn").addEventListener("click", () => {
    state = { ...START, goal: state.goal };
    log = [];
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
        feedbackEl.textContent = "All goals done. A latch remembers by feeding its outputs back into its inputs. That is the first memory element: every register in a computer is built from this idea.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal.`;
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "toggle") {
        const which = step.which.toUpperCase();
        return {
            id: `toggle-${state.goal}-${step.which}-${step.to}`,
            hints: [
                `Look at the goal, then at S and R. Which input is not at the value you need?`,
                `Select ${which} to turn it ${step.to === 1 ? "on (1)" : "off (0)"}.`
            ],
            demo: async ({ cursor }) => cursor.click(buttons[step.which])
        };
    }
    if (step.type === "release") {
        return {
            id: "release",
            hints: ["Both inputs are on. Look for the button that releases them together.", "Press Release both at once."],
            demo: async ({ cursor }) => cursor.click($("#release-btn"))
        };
    }
    if (step.type === "check") {
        return {
            id: `check-${state.goal}`,
            hints: ["The goal is met. Time to check.", "Press Check my answer."],
            demo: async ({ cursor }) => cursor.click($("#check-btn"))
        };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the practice."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
