// DOM for the "Fix and time the captions" lesson. The rules live in caption-time-logic.js.
import { CLIP_END, WORDS, captions, check, fillerIn, initialState, nextStep, setWord, toggleBreak, toggleCut } from "./caption-time-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
const list = $("#cap-list");
const feedbackEl = $("#feedback");
const editEl = $("#cap-edit");
const input = $("#cap-input");

let state = initialState();
let selected = null;
let playing = null; // { startedAt, frame }

const shown = (i) => state.text[i];

function groupsByBreak() {
    const groups = [];
    let current = [];
    WORDS.forEach((w) => {
        current.push(w.index);
        if (state.breaks.includes(w.index)) {
            groups.push(current);
            current = [];
        }
    });
    if (current.length) groups.push(current);
    return groups;
}

function button(className, text, label, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = className;
    b.textContent = text;
    if (label) b.setAttribute("aria-label", label);
    b.addEventListener("click", onClick);
    return b;
}

function render() {
    const caps = captions(state);
    const byFirst = new Map(caps.map((c, n) => [c.indexes[0], { c, n }]));
    list.textContent = "";
    groupsByBreak().forEach((group, g, all) => {
        const card = document.createElement("div");
        const kept = group.filter((i) => !state.cut.includes(i));
        const info = kept.length ? byFirst.get(kept[0]) : null;
        card.className = `cap-card${info?.c.tooFast ? " is-fast" : ""}${info?.c.chars > 40 ? " is-long" : ""}`;
        const head = document.createElement("p");
        head.className = "cap-card-head";
        if (info) {
            const note = info.c.tooFast ? "too fast to read" : info.c.chars > 40 ? "too long" : "comfortable";
            head.textContent = `Caption ${info.n + 1}: ${note}`;
        } else {
            head.textContent = "Every word here is cut";
        }
        card.append(head);
        const row = document.createElement("div");
        row.className = "cap-words";
        group.forEach((i, k) => {
            const w = button(`cap-word${state.cut.includes(i) ? " is-cut" : ""}${selected === i ? " is-selected" : ""}`, shown(i), `${state.cut.includes(i) ? "Cut word" : "Word"}: ${shown(i)}. Select to fix or cut.`, () => select(i));
            w.dataset.index = String(i);
            row.append(w);
            if (k < group.length - 1) {
                const gap = button("cap-gap", "|", `Start a new caption after ${shown(i)}`, () => toggle(i));
                gap.dataset.gap = String(i);
                row.append(gap);
            }
        });
        card.append(row);
        list.append(card);
        if (g < all.length - 1) {
            const join = button("cap-join", "Join captions", `Join these two captions`, () => toggle(group.at(-1)));
            join.dataset.gap = String(group.at(-1));
            list.append(join);
        }
    });
    $("#cap-said").innerHTML = WORDS.map((w) => `<span data-w="${w.index}">${w.text}</span>`).join(" ");
}

function toggle(index) {
    state = toggleBreak(state, index);
    feedbackEl.textContent = "";
    render();
}

function select(i) {
    selected = i;
    editEl.hidden = false;
    $("#cap-edit-title").textContent = state.cut.includes(i) ? `"${shown(i)}" is cut out.` : `Selected: "${shown(i)}"`;
    input.value = shown(i);
    $("#cap-cut").textContent = state.cut.includes(i) ? "Bring it back" : "Cut this word";
    render();
    input.focus({ preventScroll: true });
}

function closeEdit() {
    selected = null;
    editEl.hidden = true;
    render();
}

$("#cap-save").addEventListener("click", () => {
    if (selected === null) return;
    state = setWord(state, selected, input.value);
    feedbackEl.textContent = "";
    select(selected);
});
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") $("#cap-save").click();
});
$("#cap-cut").addEventListener("click", () => {
    if (selected === null) return;
    state = toggleCut(state, selected);
    feedbackEl.textContent = "";
    select(selected);
});
$("#cap-close").addEventListener("click", closeEdit);

$("#reset-btn").addEventListener("click", () => {
    state = initialState();
    feedbackEl.textContent = "";
    stop();
    closeEdit();
});

$("#check-btn").addEventListener("click", () => {
    const result = check(state);
    feedbackEl.textContent = result.message;
    if (result.passed) markInteractiveDone();
});

// Play the captions over the clip, with the spoken word lit up, so the timing can be felt and not just read.
function stop() {
    if (playing) cancelAnimationFrame(playing.frame);
    playing = null;
    $("#play-label").textContent = "Play";
    $("#cap-now").textContent = "";
    document.querySelectorAll("#cap-said span").forEach((s) => s.classList.remove("is-speaking"));
}

function tickPlay() {
    if (!playing) return;
    const t = (performance.now() - playing.startedAt) / 1000;
    if (t > CLIP_END) {
        stop();
        return;
    }
    const caps = captions(state);
    const now = caps.find((c) => t >= c.show && t < c.hide);
    $("#cap-now").textContent = now ? now.text : "";
    document.querySelectorAll("#cap-said span").forEach((s) => {
        const w = WORDS[Number(s.dataset.w)];
        s.classList.toggle("is-speaking", t >= w.start && t < w.end);
    });
    playing.frame = requestAnimationFrame(tickPlay);
}

$("#play-btn").addEventListener("click", () => {
    if (playing) {
        stop();
        return;
    }
    playing = { startedAt: performance.now(), frame: 0 };
    $("#play-label").textContent = "Stop";
    playing.frame = requestAnimationFrame(tickPlay);
});

function middleBreak(caption) {
    const idx = captions(state)[caption].indexes;
    return idx[Math.floor((idx.length - 1) / 2)];
}

function coachStep() {
    const step = nextStep(state);
    const wordBtn = (i) => document.querySelector(`.cap-word[data-index="${i}"]`);
    const gapBtn = (i) => document.querySelector(`[data-gap="${i}"]`);
    const id = `${step.type}-${step.word ?? step.caption ?? step.after ?? ""}-${state.text.join("").length}-${state.cut.length}-${state.breaks.join(",")}`;
    switch (step.type) {
        case "word":
            return { id, hints: ["A caption does not match what was said. Read them side by side.", `Compare "${shown(step.word)}" with What was said, then select that word and fix it.`], demo: async ({ cursor }) => cursor.click(wordBtn(step.word)) };
        case "restore":
            return { id, hints: ["You cut a word the viewer needs.", `Select "${shown(step.word)}" and choose Bring it back.`], demo: async ({ cursor }) => cursor.click(wordBtn(step.word)) };
        case "sentence":
            return { id, hints: ["One caption holds two sentences.", `Select the small gap after "${shown(step.after)}" to start a new caption there.`], demo: async ({ cursor }) => cursor.click(gapBtn(step.after)) };
        case "long":
            return { id, hints: ["A caption is too long for two short lines.", "Split it at a natural pause, such as between two ideas, using a gap between words."], demo: async ({ cursor }) => cursor.click(gapBtn(middleBreak(step.caption))) };
        case "phrase":
            return { id, hints: ["A break is splitting a phrase that belongs together.", `Join the captions after "${shown(step.after)}", then break at a natural pause instead.`], demo: async ({ cursor }) => cursor.click(gapBtn(step.after)) };
        case "fast": {
            const filler = fillerIn(state, step.caption);
            return {
                id,
                hints: ["A caption goes by faster than it can be read.", "Cut words that add nothing, like filler, or split the caption so each part has more time."],
                demo: async ({ cursor }) => {
                    if (filler !== null) await cursor.click(wordBtn(filler));
                    else await cursor.click(gapBtn(middleBreak(step.caption)));
                }
            };
        }
        default:
            return { id: "check", hints: ["Everything looks right. Time to check.", "Press Check my captions."], demo: async ({ cursor }) => cursor.click($("#check-btn")) };
    }
}

render();
createCoach($("#coach"), coachStep);
