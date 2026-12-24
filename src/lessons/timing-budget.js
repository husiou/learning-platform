// DOM for the "Timing budget" lesson. The rules live in timing-logic.js.
import { GOALS, START, advance, check, design, holdOk, isDone, nextStep, slack, stepDelay, stepPeriod } from "./timing-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const feedbackEl = $("#feedback");
const buttons = { "period-down": $("#period-down"), "period-up": $("#period-up"), "delay-down": $("#delay-down"), "delay-up": $("#delay-up") };

function row(label, value) {
    const div = document.createElement("div");
    div.innerHTML = "<dt></dt><dd></dd>";
    div.firstChild.textContent = label;
    div.lastChild.textContent = value;
    return div;
}

function render() {
    if (isDone(state)) {
        $("#goal-prompt").textContent = "All goals done.";
        $("#goal-count").textContent = `${GOALS.length} of ${GOALS.length} goals done`;
        return;
    }
    const d = design(state);
    $("#goal-prompt").textContent = GOALS[state.goal].prompt;
    $("#goal-count").textContent = `Goal ${state.goal + 1} of ${GOALS.length}`;
    const facts = d.kind === "setup"
        ? [row(d.name, ""), row("clk-to-q", `${d.clkToQ} ns`), row("slowest logic", `${d.logic} ns`), row("setup", `${d.setup} ns`)]
        : [row(d.name, ""), row("clk-to-q (fastest)", `${d.clkToQMin} ns`), row("fastest logic + added delay", `${d.logicMin + state.delay} ns`), row("hold time", `${d.hold} ns`)];
    $("#design-facts").replaceChildren(...facts);
    $("#out-period").textContent = `${state.period} ns`;
    if (d.kind === "setup") {
        const s = slack(state);
        $("#out-setup").textContent = s < 0 ? `fails (${-s} ns short)` : `passes (${s} ns slack)`;
        $("#out-hold").textContent = "not part of this goal";
    } else {
        $("#out-setup").textContent = "not part of this goal";
        $("#out-hold").textContent = holdOk(state) ? "met" : "violated";
    }
    const isHold = d.kind === "hold";
    buttons["delay-down"].hidden = !isHold;
    buttons["delay-up"].hidden = !isHold;
}

// The lab checks itself: reaching the goal moves on at once, and near misses get a nudge.
function settle() {
    if (isDone(state)) {
        return;
    }
    const result = check(state);
    if (result.passed) {
        state = advance(state);
        if (isDone(state)) {
            feedbackEl.textContent = "All goals done. Setup is cured by a slower clock. Hold is not: it needs a change to the circuit.";
            markInteractiveDone();
        } else {
            feedbackEl.textContent = "Got it. Next goal.";
        }
    } else if (!/too short/.test(result.message)) {
        feedbackEl.textContent = result.message;
    }
}

function act(fn) {
    state = fn(state);
    feedbackEl.textContent = "";
    settle();
    render();
}

buttons["period-down"].addEventListener("click", () => act((s) => stepPeriod(s, -1)));
buttons["period-up"].addEventListener("click", () => act((s) => stepPeriod(s, 1)));
buttons["delay-down"].addEventListener("click", () => act((s) => stepDelay(s, -1)));
buttons["delay-up"].addEventListener("click", () => act((s) => stepDelay(s, 1)));

$("#reset-btn").addEventListener("click", () => {
    state = { ...START, goal: state.goal };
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
        feedbackEl.textContent = "All goals done. Setup is cured by a slower clock. Hold is not: it needs a change to the circuit.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal.`;
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "period") {
        const key = step.by < 0 ? "period-down" : "period-up";
        return {
            id: `period-${state.goal}-${state.period}`,
            hints: ["Compare the clock period with clk-to-q + logic + setup. Is there slack to remove, or is the period too short?", `Press ${step.by < 0 ? "Period -1 ns" : "Period +1 ns"}.`],
            demo: async ({ cursor }) => cursor.click(buttons[key])
        };
    }
    if (step.type === "delay") {
        const key = step.by < 0 ? "delay-down" : "delay-up";
        return {
            id: `delay-${state.delay}`,
            hints: ["Hold needs the fastest change to arrive later than the hold time. Which button changes that?", `Press ${step.by < 0 ? "Delay -1 ns" : "Delay +1 ns"}.`],
            demo: async ({ cursor }) => cursor.click(buttons[key])
        };
    }
    if (step.type === "check") {
        return { id: `check-${state.goal}`, hints: ["This goal looks met. Time to check.", "Press Check my answer."], demo: async ({ cursor }) => cursor.click($("#check-btn")) };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the practice."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
