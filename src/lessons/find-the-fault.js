// DOM for the "Find the fault" lesson. The rules live in fault-logic.js; circuits come from netlist.js.
import "./fault-lab.css";
import { CIRCUIT, LEVELS, START, blame, isDone, mismatch, nextStep, probeReading, readings, select, setInput } from "./fault-logic.js";
import { createCoach } from "./coach.js";
import { markExtraDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
const NS = "http://www.w3.org/2000/svg";
let state = { ...START };
const feedbackEl = $("#feedback");

// Where things sit in the drawing.
const GATE_BOX = { w: 80, h: 56 };
const CENTERS = { x1: [200, 80], a1: [200, 150], x2: [400, 80], a2: [400, 200], o1: [580, 150] };
const PINS = { a: [40, 50], b: [40, 110], cin: [40, 250] };
const WIRES = [
    { net: "a", d: "M40 50 H100 V66 H160" },
    { net: "a", d: "M100 50 V136 H160" },
    { net: "b", d: "M40 110 H120 V94 H160" },
    { net: "b", d: "M120 110 V164 H160" },
    { net: "cin", d: "M40 250 H320 V94 H360" },
    { net: "cin", d: "M320 250 V214 H360" },
    { net: "p", d: "M240 80 H300 V66 H360" },
    { net: "p", d: "M300 80 V186 H360" },
    { net: "g", d: "M240 150 H500 V136 H540" },
    { net: "t", d: "M440 200 H500 V164 H540" },
    { net: "sum", d: "M440 80 H650" },
    { net: "cout", d: "M620 150 H650" }
];
const NET_LABELS = [["p", 262, 74], ["g", 470, 144], ["t", 470, 194]];

function el(name, attrs = {}, text) {
    const node = document.createElementNS(NS, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    return node;
}

const svg = el("svg", { class: "circuit", viewBox: "0 0 700 280", role: "group", "aria-label": "A full adder made of five gates" });
const wireEls = WIRES.map((w) => svg.appendChild(el("path", { class: "wire", d: w.d })));
for (const [net, x, y] of NET_LABELS) svg.appendChild(el("text", { class: "net-label", x, y }, net));
svg.appendChild(el("text", { class: "out-label", x: 655, y: 84 }, "Sum"));
svg.appendChild(el("text", { class: "out-label", x: 655, y: 154 }, "Cout"));

const pinEls = {};
for (const name of CIRCUIT.inputs) {
    const [x, y] = PINS[name];
    const g = svg.appendChild(el("g", { class: "pin", role: "button", tabindex: "0" }));
    g.append(el("circle", { cx: x, cy: y, r: 16 }), el("text", { class: "pin-value", x, y: y + 5 }, "0"), el("text", { class: "net-label", x: x - 12, y: y - 22 }, name === "cin" ? "Cin" : name.toUpperCase()));
    const flip = () => {
        state = setInput(state, name, 1 - state.inputs[name]);
        feedbackEl.textContent = "";
        render();
    };
    g.addEventListener("click", flip);
    g.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), flip()));
    pinEls[name] = g;
}

const gateEls = {};
for (const gate of CIRCUIT.gates) {
    const [cx, cy] = CENTERS[gate.id];
    const g = svg.appendChild(el("g", { class: "gate", role: "button", tabindex: "0", "aria-label": `Probe gate ${gate.id}, a ${gate.type.toUpperCase()}` }));
    g.append(
        el("rect", { x: cx - GATE_BOX.w / 2, y: cy - GATE_BOX.h / 2, width: GATE_BOX.w, height: GATE_BOX.h, rx: 6 }),
        el("text", { class: "gate-type", x: cx, y: cy + 3 }, gate.type.toUpperCase()),
        el("text", { class: "gate-id", x: cx, y: cy + 20 }, gate.id),
        el("circle", { class: "probed-dot", cx: cx + GATE_BOX.w / 2 - 8, cy: cy - GATE_BOX.h / 2 + 8, r: 4, fill: "none" })
    );
    const pick = () => {
        state = select(state, gate.id);
        feedbackEl.textContent = "";
        render();
    };
    g.addEventListener("click", pick);
    g.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick()));
    gateEls[gate.id] = g;
}
$("#circuit").append(svg);

function line(label, v) {
    return `${label} ${v.actual}${v.actual === v.expected ? "" : ` (a correct adder gives ${v.expected})`}`;
}

function render() {
    if (isDone(state)) {
        $("#goal-prompt").textContent = "All faults found.";
        $("#goal-count").textContent = `All ${LEVELS.length} faults found · ${state.probesTotal} probes · ${state.wrong} wrong guesses`;
        $("#blame-btn").disabled = true;
        $("#probe").textContent = "";
        return;
    }
    const { expected, actual } = readings(state);
    $("#goal-prompt").textContent = LEVELS[state.level].goal;
    $("#goal-count").textContent = `Fault ${state.level + 1} of ${LEVELS.length} · ${state.probesTotal} probes so far · ${state.wrong} wrong guesses`;
    for (const name of CIRCUIT.inputs) {
        pinEls[name].classList.toggle("is-on", state.inputs[name] === 1);
        pinEls[name].querySelector(".pin-value").textContent = String(state.inputs[name]);
        pinEls[name].setAttribute("aria-label", `Input ${name}, now ${state.inputs[name]}. Select to flip.`);
    }
    WIRES.forEach((w, i) => wireEls[i].classList.toggle("is-on", actual[w.net] === 1));
    for (const gate of CIRCUIT.gates) {
        gateEls[gate.id].classList.toggle("is-selected", state.selected === gate.id);
        gateEls[gate.id].classList.toggle("is-probed", state.probed.includes(gate.id));
    }
    for (const net of CIRCUIT.outputs) {
        $(`#exp-${net}`).textContent = String(expected[net]);
        const cell = $(`#act-${net}`);
        cell.textContent = String(actual[net]);
        cell.classList.toggle("is-wrong", expected[net] !== actual[net]);
    }
    const probe = $("#probe");
    probe.replaceChildren();
    if (state.selected) {
        const r = probeReading(state, state.selected);
        const title = document.createElement("p");
        title.innerHTML = `<strong>Gate ${r.gate.id}</strong> (${r.gate.type.toUpperCase()})`;
        probe.append(title);
        for (const input of r.inputs) {
            const p = document.createElement("p");
            p.className = input.actual === input.expected ? "probe-line" : "probe-line is-wrong";
            p.textContent = `In ${line(input.net, input)}`;
            probe.append(p);
        }
        const out = document.createElement("p");
        out.className = r.outputOk ? "probe-line" : "probe-line is-wrong";
        out.textContent = `Out ${line(r.output.net, r.output)}`;
        probe.append(out);
    } else {
        probe.textContent = mismatch(state) ? "The outputs are wrong. Select a gate to probe it." : "Flip the inputs until the outputs go wrong. Then select a gate to probe it.";
    }
    $("#blame-btn").disabled = !state.selected;
}

$("#blame-btn").addEventListener("click", () => {
    const before = state.level;
    state = blame(state);
    feedbackEl.textContent = state.message;
    if (isDone(state)) {
        feedbackEl.textContent = `All ${LEVELS.length} faults found with ${state.probesTotal} probes. The method: find a wrong output, then trace backward to a gate whose inputs are right but whose output is wrong.`;
        markExtraDone("find-the-fault");
    } else if (state.level !== before) {
        feedbackEl.textContent = `${state.message} Next circuit.`;
    }
    render();
});

$("#reset-btn").addEventListener("click", () => {
    state = { ...START, level: state.level, probesTotal: state.probesTotal, wrong: state.wrong };
    feedbackEl.textContent = "";
    render();
});

function coachStep() {
    const step = nextStep(state);
    if (step.type === "input") {
        return {
            id: `input-${state.level}-${step.name}-${step.to}`,
            hints: ["The outputs look right at the moment. A fault only shows for some inputs, so try other input combinations.", `Flip input ${step.name === "cin" ? "Cin" : step.name.toUpperCase()}.`],
            demo: async ({ cursor }) => cursor.click(pinEls[step.name])
        };
    }
    if (step.type === "select") {
        return {
            id: `select-${state.level}`,
            hints: ["Which output is wrong? Trace back toward the inputs and look for a gate whose inputs are right but whose output is wrong.", `Probe gate ${step.gate}.`],
            demo: async ({ cursor }) => cursor.click(gateEls[step.gate])
        };
    }
    if (step.type === "blame") {
        return { id: `blame-${state.level}`, hints: ["This gate has right inputs and a wrong output.", "Press This gate is faulty."], demo: async ({ cursor }) => cursor.click($("#blame-btn")) };
    }
    return { id: "done", hints: ["You found every fault.", "Go back to the lesson and take the practice."], demo: async () => {} };
}

render();
createCoach($("#coach"), coachStep);
