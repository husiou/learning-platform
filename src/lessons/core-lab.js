// DOM for the "Core lab" lesson. The rules live in core-logic.js.
import { JOBS, SPEEDS, START, advance, check, isDone, job, nextStep, stepCores, stepSpeed, totalTime } from "./core-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const feedbackEl = $("#feedback");
const buttons = { "cores-down": $("#cores-down"), "cores-up": $("#cores-up"), "speed-down": $("#speed-down"), "speed-up": $("#speed-up") };

function render() {
    if (isDone(state)) {
        $("#goal-prompt").textContent = "All goals done.";
        $("#goal-count").textContent = `${JOBS.length} of ${JOBS.length} goals done`;
        return;
    }
    const j = job(state);
    $("#goal-prompt").textContent = j.prompt;
    $("#goal-count").textContent = `Goal ${state.goal + 1} of ${JOBS.length}`;
    $("#out-cores").textContent = String(state.cores);
    $("#out-speed").textContent = `${SPEEDS[state.speed]}x`;
    $("#out-time").textContent = `${totalTime(state)} min`;
    $("#out-target").textContent = `${j.target} min or less`;
}

// The lab checks itself: reaching the goal moves on at once, and near misses get a nudge.
function settle() {
    if (isDone(state)) return;
    const result = check(state);
    if (result.passed) {
        state = advance(state);
        if (isDone(state)) {
            feedbackEl.textContent = "All goals done. More cores speed up work that can be split into pieces. Work that cannot be split needs a faster core.";
            markInteractiveDone();
        } else {
            feedbackEl.textContent = "Got it. Next goal.";
        }
    } else if (!/^Too slow/.test(result.message)) {
        feedbackEl.textContent = result.message;
    }
}

function act(fn) {
    state = fn(state);
    feedbackEl.textContent = "";
    settle();
    render();
}

buttons["cores-down"].addEventListener("click", () => act((s) => stepCores(s, -1)));
buttons["cores-up"].addEventListener("click", () => act((s) => stepCores(s, 1)));
buttons["speed-down"].addEventListener("click", () => act((s) => stepSpeed(s, -1)));
buttons["speed-up"].addEventListener("click", () => act((s) => stepSpeed(s, 1)));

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
        feedbackEl.textContent = "All goals done. More cores speed up work that can be split into pieces. Work that cannot be split needs a faster core.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal.`;
    }
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "cores" || step.type === "speed") {
        const key = `${step.type}-${step.by < 0 ? "down" : "up"}`;
        const label = step.type === "cores" ? (step.by < 0 ? "Cores -1" : "Cores +1") : (step.by < 0 ? "Clock speed down" : "Clock speed up");
        return {
            id: `${key}-${state.goal}-${state.cores}-${state.speed}`,
            hints: [
                step.type === "cores" ? "Compare the total time with the target. Would more cores or fewer cores get you to the smallest number that works?" : "Does this job split into pieces? If not, what else makes one core finish sooner?",
                `Press ${label}.`
            ],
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
