// DOM for the "Divider lab" lesson. The rules live in divider-lab-logic.js.
import { GOALS, LOADS, R2_VALUES, START, VIN, advance, check, connected, isDone, load, nextStep, ohms, outVolts, r2, sagPercent, sourceAmps, step, unloadedVolts } from "./divider-lab-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const feedbackEl = $("#feedback");
const LISTS = { r: R2_VALUES, l: LOADS };
const NAMES = { r: "R2 resistor", l: "load" };
const volts = (x) => `${Number(x.toFixed(2))} V`;
const bar = (id, v) => $(id).setAttribute("width", String((v / VIN) * 416));

function render() {
    $("#val-r").textContent = `= ${ohms(r2(state))}`;
    $("#val-l").textContent = `= ${ohms(load(state))}`;
    $("#out-unloaded").textContent = volts(unloadedVolts(state));
    $("#out-loaded").textContent = volts(outVolts(state));
    $("#out-sag").textContent = connected(state) ? `${Number(sagPercent(state).toFixed(1))}%` : "none";
    const mA = sourceAmps(state) * 1000;
    $("#out-amps").textContent = `${Number(mA.toFixed(2))} mA`;
    bar("#bar-unloaded", unloadedVolts(state));
    bar("#bar-loaded", outVolts(state));
    for (const which of ["r", "l"]) {
        $(`#${which}-down`).disabled = state[which] === 0;
        $(`#${which}-up`).disabled = state[which] === LISTS[which].length - 1;
    }
    if (isDone(state)) {
        $("#goal-prompt").textContent = `All ${GOALS.length} goals done.`;
        $("#goal-count").textContent = `${GOALS.length} of ${GOALS.length} goals done`;
    } else {
        $("#goal-prompt").textContent = GOALS[state.goal].prompt;
        $("#goal-count").textContent = `Goal ${state.goal + 1} of ${GOALS.length}`;
    }
}

for (const which of ["r", "l"]) {
    for (const [suffix, direction] of [["down", -1], ["up", 1]]) {
        $(`#${which}-${suffix}`).addEventListener("click", () => {
            state = step(state, which, direction);
            feedbackEl.textContent = "";
            render();
        });
    }
}

$("#reset-btn").addEventListener("click", () => {
    state = { ...START, goal: state.goal };
    feedbackEl.textContent = "";
    render();
});

$("#check-btn").addEventListener("click", () => {
    if (isDone(state)) return;
    const result = check(state);
    if (!result.passed) {
        feedbackEl.textContent = result.message;
        return;
    }
    state = advance(state);
    if (isDone(state)) {
        feedbackEl.textContent = `${result.message} All goals done: anything you connect to a divider is a load in parallel with R2, so it changes the output.`;
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal: change R2 and the load to match it.`;
    }
    render();
});

function coachStep() {
    const move = nextStep(state);
    if (move.type === "press") {
        const id = `${move.which}-${move.direction > 0 ? "up" : "down"}`;
        return {
            id: `press-${state.goal}-${id}-${state.r}-${state.l}`,
            hints: [
                move.which === "l" ? "A load is another path to ground, in parallel with R2. A smaller load resistance pulls the output down more." : "R2 sets the unloaded output: it is the share of 10 V that R2 takes.",
                `Select the ${move.direction > 0 ? "+" : "minus"} button for the ${NAMES[move.which]}.`
            ],
            demo: async ({ cursor }) => cursor.click($(`#${id}`))
        };
    }
    if (move.type === "check") {
        return { id: `check-${state.goal}`, hints: ["The readouts match the goal. Time to check.", "Press Check my answer."], demo: async ({ cursor }) => cursor.click($("#check-btn")) };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the quiz."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
