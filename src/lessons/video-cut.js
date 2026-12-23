// DOM wiring for the "Make a basic cut" lesson. The rules live in video-cut-logic.js.
// Times are whole tenths of a second; formatTime is the only place they become text.

const state = {
    clips: VideoCutLogic.initialClips(),
    selectedId: null,
    playhead: 0,
    history: [] // earlier clip lists, newest last, for Undo
};

const trackEl = document.querySelector("#track");
const playheadEl = document.querySelector("#playhead");
const playheadInput = document.querySelector("#playhead-input");
const monitorTime = document.querySelector("#monitor-time");
const monitorScene = document.querySelector("#monitor-scene");
const splitBtn = document.querySelector("#split-btn");
const deleteBtn = document.querySelector("#delete-btn");
const undoBtn = document.querySelector("#undo-btn");
const resetBtn = document.querySelector("#reset-btn");
const checkBtn = document.querySelector("#check-btn");
const feedbackEl = document.querySelector("#feedback");

function formatTime(tenths) {
    return `${Math.floor(tenths / 10)}.${tenths % 10}s`;
}

// Scene pieces covered by a clip, so labels stay attached to the footage after cuts.
function scenePieces(clip) {
    const pieces = [];
    for (const scene of VideoCutLogic.SCENES) {
        const start = Math.max(clip.start, scene.start);
        const end = Math.min(clip.end, scene.end);
        if (end > start) {
            pieces.push({ label: scene.label, length: end - start });
        }
    }
    return pieces;
}

function renderTrack() {
    trackEl.replaceChildren();
    for (const slot of VideoCutLogic.layout(state.clips)) {
        const clip = slot.clip;
        const pieces = scenePieces(clip);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "clip";
        button.dataset.id = String(clip.id);
        button.style.width = `${((clip.end - clip.start) / VideoCutLogic.SOURCE_LENGTH) * 100}%`;
        button.setAttribute("aria-pressed", String(clip.id === state.selectedId));
        button.setAttribute(
            "aria-label",
            `${pieces.map((piece) => piece.label).join(", ")}, ${formatTime(slot.from)} to ${formatTime(slot.to)} on the timeline`
        );

        for (const piece of pieces) {
            const part = document.createElement("span");
            part.className = "clip-scene";
            part.style.flexGrow = String(piece.length);
            part.textContent = piece.label;
            button.append(part);
        }
        trackEl.append(button);
    }
}

function renderPlayhead() {
    const total = VideoCutLogic.totalLength(state.clips);
    state.playhead = Math.min(state.playhead, total);

    playheadInput.max = String(total);
    playheadInput.value = String(state.playhead);
    playheadEl.style.left = `${(state.playhead / VideoCutLogic.SOURCE_LENGTH) * 100}%`;

    monitorTime.textContent = formatTime(state.playhead);
    const source = VideoCutLogic.sourceTimeAt(state.clips, state.playhead);
    const scene = VideoCutLogic.SCENES.find((s) => source !== null && source >= s.start && source < s.end);
    monitorScene.textContent = scene ? scene.label : "End of edit";
}

playheadInput.addEventListener("input", () => {
    state.playhead = Number(playheadInput.value);
    renderPlayhead();
});

function renderControls() {
    deleteBtn.disabled = state.selectedId === null;
    undoBtn.disabled = state.history.length === 0;
}

function render() {
    renderTrack();
    renderPlayhead();
    renderControls();
}

// Every edit goes through here so Undo can step back one change at a time.
function applyEdit(newClips) {
    state.history.push(state.clips);
    state.clips = newClips;
    state.selectedId = null;
    feedbackEl.textContent = "";
    render();
}

trackEl.addEventListener("click", (event) => {
    const button = event.target.closest(".clip");
    if (!button) {
        return;
    }
    const id = Number(button.dataset.id);
    state.selectedId = state.selectedId === id ? null : id;
    render();
});

splitBtn.addEventListener("click", () => {
    const newClips = VideoCutLogic.split(state.clips, state.playhead);
    if (newClips === state.clips) {
        feedbackEl.textContent = "Move the playhead to the inside of a clip to split it. It can't split at an existing cut or at the ends.";
        return;
    }
    applyEdit(newClips);
});

deleteBtn.addEventListener("click", () => {
    if (state.selectedId !== null) {
        applyEdit(VideoCutLogic.deleteClip(state.clips, state.selectedId));
    }
});

undoBtn.addEventListener("click", () => {
    if (state.history.length > 0) {
        state.clips = state.history.pop();
        state.selectedId = null;
        feedbackEl.textContent = "";
        render();
    }
});

checkBtn.addEventListener("click", () => {
    const result = VideoCutLogic.check(state.clips);
    feedbackEl.replaceChildren();
    if (result.passed) {
        feedbackEl.textContent = `Clean cut. The dead air and the flub are gone, both highlights are whole, and the edit runs ${formatTime(VideoCutLogic.totalLength(state.clips))}.`;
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

resetBtn.addEventListener("click", () => {
    state.clips = VideoCutLogic.initialClips();
    state.history = [];
    state.selectedId = null;
    state.playhead = 0;
    feedbackEl.textContent = "";
    render();
});

render();
