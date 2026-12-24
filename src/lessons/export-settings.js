// DOM for the "Export for a short-form app" lesson. The rules live in export-logic.js.
import { MAX_MB, START, check, nextStep, sizeMB } from "./export-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
const settings = { ...START };
const bitrateInput = $("#bitrate");
const feedbackEl = $("#feedback");

const SIZE_SCALE_MB = 100; // the size bar is 0 to 100 MB wide

function radio(name, value) {
    return document.querySelector(`input[name="${name}"][value="${value}"]`);
}

function render() {
    for (const name of ["format", "aspect", "resolution"]) {
        radio(name, settings[name]).checked = true;
    }
    bitrateInput.value = String(settings.bitrate);
    $("#bitrate-out").textContent = `${settings.bitrate} Mbps`;

    const [w, h] = settings.aspect.split(":").map(Number);
    $("#shape").style.aspectRatio = `${w} / ${h}`;
    $("#shape-label").textContent = `Frame shape ${settings.aspect}`;

    const size = sizeMB(settings);
    $("#size-out").textContent = `${size} MB`;
    $("#size-fill").style.width = `${Math.min(100, (size / SIZE_SCALE_MB) * 100)}%`;
    $("#size-limit").style.left = `${(MAX_MB / SIZE_SCALE_MB) * 100}%`;
}

function changed() {
    feedbackEl.textContent = "";
    render();
}

for (const name of ["format", "aspect", "resolution"]) {
    for (const input of document.querySelectorAll(`input[name="${name}"]`)) {
        input.addEventListener("change", () => {
            settings[name] = input.value;
            changed();
        });
    }
}
bitrateInput.addEventListener("input", () => {
    settings.bitrate = Number(bitrateInput.value);
    changed();
});

$("#reset-btn").addEventListener("click", () => {
    Object.assign(settings, START);
    changed();
});

$("#check-btn").addEventListener("click", () => {
    const result = check(settings);
    feedbackEl.replaceChildren();
    if (result.passed) {
        feedbackEl.textContent = `Good export. MP4, ${settings.aspect}, ${settings.resolution}, about ${sizeMB(settings)} MB: it will upload and look sharp.`;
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
    format: "Check the app's rules in the goal: it accepts one format only.",
    aspect: "Look at the frame shape preview. This is a vertical app, so the shape needs to match.",
    resolution: "Look at your resolution. It is either too low to look sharp, or far more than a phone screen needs."
};

function coachStep() {
    const step = nextStep(settings);
    if (step.type === "choose") {
        return {
            id: `${step.control}-${settings[step.control]}`,
            hints: [NUDGES[step.control], `Choose ${step.label}.`],
            demo: async ({ cursor }) => cursor.click(radio(step.control, step.value).closest("label"))
        };
    }
    if (step.type === "set") {
        return {
            id: "bitrate",
            hints: [
                step.tooBig
                    ? "Look at the file size bar. The file would go past the upload limit."
                    : "The bitrate is too low for this resolution, so the picture will look blocky.",
                `Drag the Bitrate slider to about ${step.value} Mbps. That gives a file of ${sizeMB({ bitrate: step.value })} MB.`
            ],
            demo: async ({ cursor }) => cursor.dragRange(bitrateInput, step.value)
        };
    }
    return {
        id: "check",
        hints: ["Your settings follow all the rules. Time to see what the check says.", "Press Check my export."],
        demo: async ({ cursor }) => cursor.click($("#check-btn"))
    };
}

render();
createCoach($("#coach"), coachStep);
