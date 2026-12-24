// DOM for the "Fix the audio levels" lesson. The rules live in audio-logic.js.
import { START, VOICE_MAX, VOICE_MIN, HUM_MAX, check, effectiveHum, nextStep } from "./audio-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
const mix = { ...START };

const inputs = { voice: $("#voice"), music: $("#music"), hum: $("#hum") };
const noiseBox = $("#noise-removal");
const feedbackEl = $("#feedback");

function placeZones() {
    const good = $("#zone-voice");
    good.style.left = `${VOICE_MIN}%`;
    good.style.width = `${VOICE_MAX - VOICE_MIN}%`;
    const clip = $("#zone-clip");
    clip.style.left = `${VOICE_MAX}%`;
    clip.style.width = `${100 - VOICE_MAX}%`;
    $("#mark-hum").style.left = `${HUM_MAX}%`;
}

function render() {
    for (const [name, input] of Object.entries(inputs)) {
        input.value = String(mix[name]);
    }
    noiseBox.checked = mix.noiseRemoval;

    $("#fill-voice").style.width = `${mix.voice}%`;
    $("#fill-music").style.width = `${mix.music}%`;
    $("#fill-hum").style.width = `${effectiveHum(mix)}%`;
    $("#mark-voice").style.left = `${mix.voice}%`;

    $("#voice-out").textContent = String(mix.voice);
    $("#music-out").textContent = String(mix.music);
    $("#hum-out").textContent = mix.noiseRemoval ? `${mix.hum} (heard as ${effectiveHum(mix)})` : String(mix.hum);
}

function changed() {
    feedbackEl.textContent = "";
    render();
}

for (const [name, input] of Object.entries(inputs)) {
    input.addEventListener("input", () => {
        mix[name] = Number(input.value);
        changed();
    });
}
noiseBox.addEventListener("change", () => {
    mix.noiseRemoval = noiseBox.checked;
    changed();
});

$("#reset-btn").addEventListener("click", () => {
    Object.assign(mix, START);
    changed();
});

$("#check-btn").addEventListener("click", () => {
    const result = check(mix);
    feedbackEl.replaceChildren();
    if (result.passed) {
        feedbackEl.textContent = "Good mix. The voice is clear and not distorted, the music sits underneath it, and the hum is gone.";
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

function coachStep() {
    const step = nextStep(mix);
    if (step.type === "set" && step.control === "voice") {
        return {
            id: `voice-${mix.voice < VOICE_MIN ? "low" : "high"}`,
            hints: [
                mix.voice < VOICE_MIN
                    ? "Look at the Voice meter. The voice is below the Good zone, so it is too quiet to follow comfortably."
                    : "Look at the Voice meter. The voice has run into the Clipping zone, which means it would distort.",
                `Drag the Voice slider so the bar ends inside the Good zone, around ${step.value}.`
            ],
            demo: async ({ cursor }) => cursor.dragRange(inputs.voice, step.value)
        };
    }
    if (step.type === "set") {
        return {
            id: "music",
            hints: [
                "The music should support the voice, not compete with it. Compare the Music meter with the Voice marker on it.",
                `Drag the Music slider well below the Voice marker, around ${step.value}. It should stay audible.`
            ],
            demo: async ({ cursor }) => cursor.dragRange(inputs.music, step.value)
        };
    }
    if (step.type === "toggle") {
        return {
            id: "hum",
            hints: [
                "Something steady is still buzzing under the voice. Look at the Background hum meter.",
                "Turn on Noise removal, which turns the hum right down."
            ],
            demo: async ({ cursor }) => cursor.click(noiseBox)
        };
    }
    return {
        id: "check",
        hints: ["The levels look right to me. Time to see what the check says.", "Press Check my mix."],
        demo: async ({ cursor }) => cursor.click($("#check-btn"))
    };
}

placeZones();
render();
createCoach($("#coach"), coachStep);
