// DOM for the "Op-amp lab" lesson. The rules live in opamp-lab-logic.js.
import { GOALS, MODES, RF_VALUES, START, VIN_VALUES, advance, bandwidthHz, check, clipped, gain, hzLabel, isDone, nextStep, ohmLabel, out, rf, step, vin } from "./opamp-lab-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const feedbackEl = $("#feedback");
const SIZES = { m: MODES.length, f: RF_VALUES.length, v: VIN_VALUES.length };
const NAMES = { m: "amplifier type", f: "feedback resistor", v: "input voltage" };
const num = (x) => Number(x.toFixed(2));

// Scale: -12 V..12 V across x 50..500, so 0 V is x 275.
const px = (v) => 275 + (v / 12) * 225;

function render() {
    $("#val-m").textContent = `= ${MODES[state.m]}`;
    $("#val-f").textContent = `= ${ohmLabel(rf(state))}`;
    $("#val-v").textContent = `= ${vin(state)} V`;
    $("#out-gain").textContent = String(num(gain(state)));
    $("#out-volts").textContent = `${num(out(state))} V${clipped(state) ? " (clipped)" : ""}`;
    $("#out-bw").textContent = hzLabel(bandwidthHz(state));
    const o = out(state);
    const bar = $("#out-bar");
    bar.setAttribute("x", String(Math.min(px(0), px(o))));
    bar.setAttribute("width", String(Math.abs(px(o) - px(0))));
    for (const which of ["m", "f", "v"]) {
        $(`#${which}-down`).disabled = state[which] === 0;
        $(`#${which}-up`).disabled = state[which] === SIZES[which] - 1;
    }
    if (isDone(state)) {
        $("#goal-prompt").textContent = `All ${GOALS.length} goals done.`;
        $("#goal-count").textContent = `${GOALS.length} of ${GOALS.length} goals done`;
    } else {
        $("#goal-prompt").textContent = GOALS[state.goal].prompt;
        $("#goal-count").textContent = `Goal ${state.goal + 1} of ${GOALS.length}`;
    }
}

for (const which of ["m", "f", "v"]) {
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
        feedbackEl.textContent = `${result.message} All goals done: feedback sets the gain, the supply limits the output, and gain trades against bandwidth.`;
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal: change the circuit to match it.`;
    }
    render();
});

function coachStep() {
    const move = nextStep(state);
    if (move.type === "press") {
        const id = `${move.which}-${move.direction > 0 ? "up" : "down"}`;
        return {
            id: `press-${state.goal}-${id}-${state.m}-${state.f}-${state.v}`,
            hints: [
                move.which === "f" ? "The feedback resistor Rf sets the gain together with Rg = 1 kΩ." : move.which === "m" ? "Inverting and non-inverting amplifiers use different gain formulas." : "The output is the input times the gain, up to the rail.",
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
