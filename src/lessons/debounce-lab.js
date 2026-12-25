// DOM for the "Debounce lab" lesson. The rules live in debounce-lab-logic.js.
import { GOALS, N_VALUES, SIGNAL, START, advance, check, isDone, nextStep, outcome, step, waitOf } from "./debounce-lab-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const feedbackEl = $("#feedback");

// Plot area: x 50..500 over every sample, y 30 (high) and 100 (low).
const px = (i) => 50 + (i / SIGNAL.length) * 450;
const py = (bit) => (bit === "1" ? 30 : 100);

function stepLine(bits) {
    const points = [];
    for (let i = 0; i < bits.length; i++) {
        if (i > 0 && bits[i] !== bits[i - 1]) points.push(`${px(i).toFixed(1)},${py(bits[i - 1])}`);
        points.push(`${px(i).toFixed(1)},${py(bits[i])}`);
    }
    points.push(`${px(bits.length).toFixed(1)},${py(bits.at(-1))}`);
    return points.join(" ");
}

function believed(log) {
    let current = SIGNAL[0];
    let next = 0;
    let out = "";
    for (let i = 0; i < SIGNAL.length; i++) {
        while (next < log.length && log[next].t <= i) current = log[next++].state;
        out += current;
    }
    return out;
}

function render() {
    const o = outcome(state);
    $("#val-n").textContent = `${waitOf(state)} sample${waitOf(state) === 1 ? "" : "s"} in a row`;
    $("#raw-line").setAttribute("points", stepLine(SIGNAL));
    $("#believed-line").setAttribute("points", stepLine(believed(o.log)));
    $("#out-wait").textContent = `${waitOf(state)} ms`;
    $("#out-presses").textContent = String(o.presses);
    $("#out-released").textContent = o.presses > 0 ? (o.released ? "yes" : "no") : "n/a";
    $("#n-down").disabled = state.n === 0;
    $("#n-up").disabled = state.n === N_VALUES.length - 1;
    if (isDone(state)) {
        $("#goal-prompt").textContent = `All ${GOALS.length} goals done.`;
        $("#goal-count").textContent = `${GOALS.length} of ${GOALS.length} goals done`;
    } else {
        $("#goal-prompt").textContent = GOALS[state.goal].prompt;
        $("#goal-count").textContent = `Goal ${state.goal + 1} of ${GOALS.length}`;
    }
}

for (const [id, direction] of [["n-down", -1], ["n-up", 1]]) {
    $(`#${id}`).addEventListener("click", () => {
        state = step(state, direction);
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
        feedbackEl.textContent = `${result.message} All goals done: the wait must be longer than the bounce but shorter than both the press and the gaps you need to see.`;
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal: change the wait to match it.`;
    }
    render();
});

function coachStep() {
    const move = nextStep(state);
    if (move.type === "press") {
        const id = move.direction > 0 ? "n-up" : "n-down";
        return {
            id: `press-${state.goal}-${id}-${state.n}`,
            hints: [
                move.direction > 0 ? "Waiting for more equal samples makes the program harder to fool, but slower to react." : "Waiting for fewer equal samples lets bounces through sooner.",
                `Select the ${move.direction > 0 ? "+" : "minus"} button.`
            ],
            demo: async ({ cursor }) => cursor.click($(`#${id}`))
        };
    }
    if (move.type === "check") {
        return { id: `check-${state.goal}`, hints: ["The result matches the goal. Time to check.", "Press Check my answer."], demo: async ({ cursor }) => cursor.click($("#check-btn")) };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the quiz."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
