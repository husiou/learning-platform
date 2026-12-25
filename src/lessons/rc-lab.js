// DOM for the "RC lab" lesson. The rules live in rc-lab-logic.js.
import { C_VALUES, GOALS, R_VALUES, START, WINDOW_MS, advance, check, curvePoints, isDone, label, nextStep, settleMs, step, t90Ms, tauMs } from "./rc-lab-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const feedbackEl = $("#feedback");
const ms = (x) => `${Number(x.toFixed(2))} ms`;

// Plot area of the SVG: x 50..500 for 0..100 ms, y 170..20 for 0..5 V.
const px = (t) => 50 + (t / WINDOW_MS) * 450;
const py = (v) => 170 - (v / 5) * 150;

function render() {
    $("#val-r").textContent = `= ${label.r(R_VALUES[state.r])}`;
    $("#val-c").textContent = `= ${label.c(C_VALUES[state.c])}`;
    const tau = tauMs(state);
    $("#out-tau").textContent = ms(tau);
    $("#out-90").textContent = ms(t90Ms(state));
    $("#out-settle").textContent = ms(settleMs(state));
    $("#curve-line").setAttribute("points", curvePoints(tau).map((p) => `${px(p.t).toFixed(1)},${py(p.v).toFixed(1)}`).join(" "));
    const markT = Math.min(tau, WINDOW_MS);
    $("#tau-mark").setAttribute("d", tau <= WINDOW_MS ? `M${px(markT)} 170 V${py(5 * 0.6321)} H50` : "");
    $("#r-down").disabled = state.r === 0;
    $("#r-up").disabled = state.r === R_VALUES.length - 1;
    $("#c-down").disabled = state.c === 0;
    $("#c-up").disabled = state.c === C_VALUES.length - 1;
    if (isDone(state)) {
        $("#goal-prompt").textContent = "All three goals done.";
        $("#goal-count").textContent = `${GOALS.length} of ${GOALS.length} goals done`;
    } else {
        $("#goal-prompt").textContent = GOALS[state.goal].prompt;
        $("#goal-count").textContent = `Goal ${state.goal + 1} of ${GOALS.length}`;
    }
}

for (const [id, which, direction] of [["r-down", "r", -1], ["r-up", "r", 1], ["c-down", "c", -1], ["c-up", "c", 1]]) {
    $(`#${id}`).addEventListener("click", () => {
        state = step(state, which, direction);
        feedbackEl.textContent = "";
        render();
    });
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
        feedbackEl.textContent = `${result.message} All three goals done: the time constant R x C controls how fast the curve rises, whatever the individual values.`;
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal: change R and C to match it.`;
    }
    render();
});

function coachStep() {
    const move = nextStep(state);
    if (move.type === "press") {
        const id = `${move.which}-${move.direction > 0 ? "up" : "down"}`;
        const what = move.which === "r" ? "resistor" : "capacitor";
        return {
            id: `press-${state.goal}-${id}-${state.r}-${state.c}`,
            hints: [
                "The curve rises faster when R x C is small and slower when it is big.",
                `Select the ${move.direction > 0 ? "+" : "minus"} button for the ${what}.`
            ],
            demo: async ({ cursor }) => cursor.click($(`#${id}`))
        };
    }
    if (move.type === "check") {
        return {
            id: `check-${state.goal}`,
            hints: ["Your circuit meets the goal. Time to check.", "Press Check my answer."],
            demo: async ({ cursor }) => cursor.click($("#check-btn"))
        };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the quiz."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
