// DOM for the "PWM lab" lesson. The rules live in pwm-lab-logic.js.
import { DUTIES, GOALS, PRESCALERS, START, TOPS, advance, check, compare, dutyPercent, frequency, hzLabel, isDone, nextStep, prescaler, step, tick, top, volts } from "./pwm-lab-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const feedbackEl = $("#feedback");
const LISTS = { p: PRESCALERS, t: TOPS, d: DUTIES };
const NAMES = { p: "prescaler", t: "top value", d: "duty cycle" };

// Two periods across x 50..500; high at y 30, low at y 90.
function wavePoints(s) {
    const high = dutyPercent(s) / 100;
    const out = [];
    for (let period = 0; period < 2; period++) {
        const x0 = 50 + period * 225;
        out.push(`${x0},30`, `${x0 + 225 * high},30`, `${x0 + 225 * high},90`, `${x0 + 225},90`);
        if (period === 0) out.push(`${x0 + 225},30`);
    }
    return out.join(" ");
}

function render() {
    $("#val-p").textContent = `= ${prescaler(state)}`;
    $("#val-t").textContent = `= ${top(state)} (${top(state) + 1} counts)`;
    $("#val-d").textContent = `= ${dutyPercent(state)}%`;
    $("#wave").setAttribute("points", wavePoints(state));
    $("#out-tick").textContent = hzLabel(tick(state));
    $("#out-freq").textContent = hzLabel(frequency(state));
    $("#out-compare").textContent = `${compare(state)} of ${top(state) + 1}`;
    $("#out-volts").textContent = `${Number(volts(state).toFixed(2))} V`;
    for (const which of ["p", "t", "d"]) {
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

for (const which of ["p", "t", "d"]) {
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
        feedbackEl.textContent = `${result.message} All goals done: the prescaler and top set the frequency, the duty sets the average.`;
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal: change the timer to match it.`;
    }
    render();
});

function coachStep() {
    const move = nextStep(state);
    if (move.type === "press") {
        const id = `${move.which}-${move.direction > 0 ? "up" : "down"}`;
        return {
            id: `press-${state.goal}-${id}-${state.p}-${state.t}-${state.d}`,
            hints: [
                move.which === "d" ? "The duty cycle sets the average voltage; it does not change the frequency." : "The prescaler and the top value together set the frequency.",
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
