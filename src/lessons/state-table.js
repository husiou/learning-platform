// DOM for the "State table" lesson. The rules live in state-table-logic.js.
import { CELLS, GOALS, INPUTS, STATES, START, advance, check, chooseFinal, cycleCell, isDone, markWrong, nextStep, RUN } from "./state-table-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
let state = { ...START };
const cellButtons = {};
const finalButtons = {};
const feedbackEl = $("#feedback");

const table = document.createElement("table");
table.className = "trace";
table.innerHTML = `<caption class="sr-only">Transition table</caption><thead><tr><th>State</th>${INPUTS.map((i) => `<th>Input: ${i}</th>`).join("")}</tr></thead>`;
const body = document.createElement("tbody");
for (const s of STATES) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = s;
    tr.append(th);
    for (const i of INPUTS) {
        const td = document.createElement("td");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "tool";
        button.setAttribute("aria-label", `Next state from ${s} on ${i}`);
        button.addEventListener("click", () => {
            state = cycleCell(state, `${s}|${i}`);
            feedbackEl.textContent = "";
            render();
        });
        cellButtons[`${s}|${i}`] = button;
        td.append(button);
        tr.append(td);
    }
    body.append(tr);
}
table.append(body);
$("#table-area").append(table);

for (const name of STATES) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tool";
    button.textContent = name;
    button.addEventListener("click", () => {
        state = chooseFinal(state, name);
        feedbackEl.textContent = "";
        render();
    });
    finalButtons[name] = button;
    $("#final-row").append(button);
}

function render() {
    for (const c of CELLS) {
        const button = cellButtons[c.key];
        button.textContent = state.cells[c.key] ?? "?";
        const bad = state.wrong.includes(c.key);
        button.classList.toggle("is-wrong", bad);
        button.setAttribute("aria-invalid", String(bad));
    }
    $("#final-area").hidden = state.goal < 1;
    for (const name of STATES) {
        finalButtons[name].setAttribute("aria-pressed", String(state.final === name));
    }
    const prompt = isDone(state) ? "All goals done." : GOALS[state.goal].prompt;
    $("#goal-prompt").textContent = state.goal === 1 ? `${prompt} (${RUN.join(", ")})` : prompt;
    $("#goal-count").textContent = isDone(state) ? `${GOALS.length} of ${GOALS.length} goals done` : `Goal ${state.goal + 1} of ${GOALS.length}`;
}

$("#check-btn").addEventListener("click", () => {
    if (isDone(state)) {
        return;
    }
    const result = check(state);
    if (!result.passed) {
        state = markWrong(state, result.wrong);
        feedbackEl.textContent = result.message;
        render();
        return;
    }
    state = advance(state);
    if (isDone(state)) {
        feedbackEl.textContent = "All goals done. A complete table plus a start state is the whole machine: with it you can trace any run, one edge at a time.";
        markInteractiveDone();
    } else {
        feedbackEl.textContent = `${result.message} Next goal.`;
    }
    render();
});

$("#reset-btn").addEventListener("click", () => {
    state = { ...START, goal: state.goal };
    feedbackEl.textContent = "";
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "cell") {
        return {
            id: `cell-${step.key}-${step.to}`,
            hints: [
                `Look at the row ${step.state} and the column ${step.input}. Is there an arrow for that input in the description?`,
                `From ${step.state} on ${step.input} the next state is ${step.to}. Select the cell until it shows ${step.to}.`
            ],
            demo: async ({ cursor, sleep }) => {
                for (let n = 0; n < 4 && cellButtons[step.key].textContent !== step.to; n++) {
                    await cursor.click(cellButtons[step.key]);
                    await sleep?.(150);
                }
            }
        };
    }
    if (step.type === "final") {
        return {
            id: "final",
            hints: ["Trace it one input at a time. Write down the state after each edge.", `The run ends in ${step.to}. Choose it.`],
            demo: async ({ cursor }) => cursor.click(finalButtons[step.to])
        };
    }
    if (step.type === "check") {
        return {
            id: `check-${state.goal}`,
            hints: ["This part is ready. Time to check.", "Press Check my answer."],
            demo: async ({ cursor }) => cursor.click($("#check-btn"))
        };
    }
    return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and take the practice."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
