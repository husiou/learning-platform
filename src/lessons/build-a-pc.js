// DOM for the "Build a PC" lesson. The rules live in pc-logic.js.
import {
    BUDGET, PARTS, SLOTS, SLOT_NAMES, START, check, draw, neededWatts, nextStep, part, totalPrice
} from "./pc-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
const build = { ...START };
const feedbackEl = $("#feedback");

const COST_SCALE = 1000; // the cost bar is $0 to $1000 wide
const WATT_SCALE = 900; // the power bar is 0 to 900 W wide

function radio(slot, id) {
    return document.querySelector(`input[name="${slot}"][value="${id}"]`);
}

// One group of radio choices per slot.
for (const slot of SLOTS) {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "choice";
    const legend = document.createElement("legend");
    legend.textContent = SLOT_NAMES[slot];
    fieldset.append(legend);
    for (const p of PARTS[slot]) {
        const label = document.createElement("label");
        label.className = "choice-option";
        const input = document.createElement("input");
        input.type = "radio";
        input.name = slot;
        input.value = p.id;
        input.addEventListener("change", () => {
            build[slot] = p.id;
            feedbackEl.textContent = "";
            render();
        });
        const text = document.createElement("span");
        text.textContent = `${p.name} · $${p.price}`;
        label.append(input, " ", text);
        fieldset.append(label);
    }
    $("#slots").append(fieldset);
}

function render() {
    for (const slot of SLOTS) {
        radio(slot, build[slot]).checked = true;
    }
    const cost = totalPrice(build);
    $("#cost-out").textContent = `$${cost}`;
    $("#cost-fill").style.width = `${Math.min(100, (cost / COST_SCALE) * 100)}%`;
    $("#cost-limit").style.left = `${(BUDGET / COST_SCALE) * 100}%`;

    const needed = neededWatts(build);
    const supply = part("psu", build.psu).capacity;
    $("#watts-out").textContent = `${needed} W`;
    $("#psu-out").textContent = `${supply} W`;
    $("#watts-fill").style.width = `${Math.min(100, (needed / WATT_SCALE) * 100)}%`;
    $("#psu-limit").style.left = `${(supply / WATT_SCALE) * 100}%`;

    const cpu = part("cpu", build.cpu);
    const board = part("board", build.board);
    const ram = part("ram", build.ram);
    $("#spec").textContent =
        `CPU socket ${cpu.socket} · Board socket ${board.socket}, ${board.ram} · RAM ${ram.type} · Draw about ${draw(build)} W`;
}

$("#reset-btn").addEventListener("click", () => {
    Object.assign(build, START);
    feedbackEl.textContent = "";
    render();
});

$("#check-btn").addEventListener("click", () => {
    const result = check(build);
    feedbackEl.replaceChildren();
    if (result.passed) {
        feedbackEl.textContent =
            `It boots. Everything fits, the power supply has room to spare, it can edit video and play games, and it costs $${totalPrice(build)}, under the $${BUDGET} budget.`;
        markInteractiveDone();
        return;
    }
    const list = document.createElement("ul");
    for (const message of result.messages) {
        const item = document.createElement("li");
        item.textContent = message;
        list.append(item);
    }
    feedbackEl.append(list);
});

const NUDGES = {
    socket: "Look at the CPU and motherboard. The CPU has to physically fit the board's socket.",
    ramtype: "Compare the memory type with what the motherboard takes. They have to be the same generation.",
    ramsize: "Look at how much RAM there is. Editing video keeps a lot in memory at once.",
    storage: "Think about speed. Opening and scrubbing video files needs fast storage.",
    gpu: "Look at the graphics slot. This PC has to edit video and play games.",
    psu: "Look at the power bar: what the build needs has to stay to the left of the supply mark.",
    budget: "Look at the cost bar. You are past the budget mark, so something costs more than it needs to."
};

function coachStep() {
    const step = nextStep(build);
    if (step.type === "set") {
        const target = part(step.slot, step.id);
        return {
            id: `${step.rule}-${step.slot}`,
            hints: [NUDGES[step.rule], `Choose "${target.name}" for ${SLOT_NAMES[step.slot].toLowerCase()}.`],
            demo: async ({ cursor }) => cursor.click(radio(step.slot, step.id).closest("label"))
        };
    }
    return {
        id: "check",
        hints: ["Everything fits and you are within budget. Time to see what the check says.", "Press Check my build."],
        demo: async ({ cursor }) => cursor.click($("#check-btn"))
    };
}

render();
createCoach($("#coach"), coachStep);
