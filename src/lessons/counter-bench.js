// DOM for the "Counter bench" lesson. The rules live in counter-logic.js.
import { BITS, GOALS, MAX, START, clock, isDone, nextStep, predict, setSwitch } from "./counter-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
let finished = false;
const switches = {};
const guessButtons = [];

for (const which of ["reset", "enable"]) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bit";
    button.setAttribute("aria-label", `${which} switch`);
    button.addEventListener("click", () => {
        state = setSwitch(state, which, 1 - state[which]);
        render();
    });
    const label = document.createElement("span");
    label.className = "bit-weight";
    label.textContent = which;
    switches[which] = button;
    li.append(button, label);
    $("#inputs").append(li);
}

for (let n = 0; n <= MAX; n++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tool";
    button.textContent = String(n);
    button.addEventListener("click", () => {
        state = predict(state, n);
        render();
    });
    guessButtons.push(button);
    $("#predict-row").append(button);
}

function render() {
    for (const which of ["reset", "enable"]) {
        switches[which].textContent = String(state[which]);
        switches[which].setAttribute("aria-pressed", String(state[which] === 1));
    }
    $("#out-count").textContent = String(state.value);
    $("#out-bin").textContent = state.value.toString(2).padStart(BITS, "0");
    guessButtons.forEach((button, n) => button.setAttribute("aria-pressed", String(state.prediction === n)));
    const last = state.last;
    let note = state.note;
    if (!note && last) {
        note = last.correct
            ? `Right: ${last.before} became ${last.after}.`
            : `You predicted ${last.predicted}, but ${last.before} became ${last.after} (reset ${last.reset}, enable ${last.enable}).`;
    }
    $("#sim-note").textContent = note;
    $("#score").textContent = state.total ? `Predictions right: ${state.right} of ${state.total}` : "";
    $("#goal-prompt").textContent = isDone(state) ? "All goals done." : GOALS[state.goal].prompt;
    $("#goal-count").textContent = isDone(state) ? `${GOALS.length} of ${GOALS.length} goals done` : `Goal ${state.goal + 1} of ${GOALS.length}`;
    if (isDone(state) && !finished) {
        finished = true;
        $("#feedback").textContent = `All goals done. You predicted ${state.right} of ${state.total} edges correctly. The habit that gets you there: look at reset first, then enable, then add one.`;
        markInteractiveDone();
    }
}

$("#clock-btn").addEventListener("click", () => {
    state = clock(state);
    render();
});

$("#reset-btn").addEventListener("click", () => {
    state = { ...START, goal: state.goal, right: state.right, total: state.total };
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "switch") {
        return {
            id: `switch-${state.goal}-${step.which}-${step.to}`,
            hints: [
                "Read the goal, then check the reset and enable switches. One of them is not where it needs to be.",
                `Turn ${step.which} ${step.to === 1 ? "on (1)" : "off (0)"}.`
            ],
            demo: async ({ cursor }) => cursor.click(switches[step.which])
        };
    }
    if (step.type === "predict") {
        return {
            id: `predict-${state.goal}-${state.value}-${state.reset}-${state.enable}`,
            hints: [
                "Reset first: if it is on, the count goes to 0. Otherwise, if enable is on, add one (7 wraps to 0). If neither, nothing changes.",
                `Work it through, then choose ${step.value}.`
            ],
            demo: async ({ cursor }) => cursor.click(guessButtons[step.value])
        };
    }
    if (step.type === "clock") {
        return {
            id: `clock-${state.goal}-${state.value}`,
            hints: ["You have made a prediction. Now clock it.", "Press Clock."],
            demo: async ({ cursor }) => cursor.click($("#clock-btn"))
        };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the practice."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
