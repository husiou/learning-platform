import VideoCutLogic from "./video-cut-logic.js";

// DOM wiring for the "Make a basic cut" lesson. The rules live in video-cut-logic.js.
// Times are whole tenths of a second; the format functions are the only place they become text.

const state = {
    clips: VideoCutLogic.initialClips(),
    selectedId: null,
    playhead: 0,
    history: [], // earlier clip lists, newest last, for Undo
    timer: null  // set while playing
};

const trackEl = document.querySelector("#track");
const laneEl = document.querySelector("#lane-area");
const rulerEl = document.querySelector("#ruler");
const playheadEl = document.querySelector("#playhead");
const monitorTime = document.querySelector("#monitor-time");
const monitorTotal = document.querySelector("#monitor-total");
const monitorScene = document.querySelector("#monitor-scene");
const monitorSource = document.querySelector("#monitor-source");
const playBtn = document.querySelector("#play-btn");
const playIcon = document.querySelector("#play-icon");
const splitBtn = document.querySelector("#split-btn");
const deleteBtn = document.querySelector("#delete-btn");
const undoBtn = document.querySelector("#undo-btn");
const resetBtn = document.querySelector("#reset-btn");
const checkBtn = document.querySelector("#check-btn");
const feedbackEl = document.querySelector("#feedback");

const PLAY_PATH = "M7 4l13 8-13 8z";
const PAUSE_PATH = "M6 4h4v16H6zM14 4h4v16h-4z";

function formatTime(tenths) {
    return `${Math.floor(tenths / 10)}.${tenths % 10}s`;
}

function formatTimecode(tenths) {
    const seconds = Math.floor(tenths / 10);
    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    return `${minutes}:${String(seconds % 60).padStart(2, "0")}.${tenths % 10}`;
}

function totalLength() {
    return VideoCutLogic.totalLength(state.clips);
}

// ---- Ruler: a tick every second, a label every two ----

function buildRuler() {
    const seconds = VideoCutLogic.SOURCE_LENGTH / 10;
    for (let s = 0; s <= seconds; s++) {
        const left = `${(s / seconds) * 100}%`;
        const tick = document.createElement("span");
        tick.className = s % 2 === 0 ? "tick major" : "tick";
        tick.style.left = left;
        rulerEl.append(tick);
        if (s % 2 === 0 && s < seconds) {
            const label = document.createElement("span");
            label.className = "tick-label";
            label.style.left = left;
            label.textContent = `${s}s`;
            rulerEl.append(label);
        }
    }
}

// ---- Rendering ----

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

        const scenes = document.createElement("span");
        scenes.className = "clip-scenes";
        for (const piece of pieces) {
            const part = document.createElement("span");
            part.className = "clip-scene";
            part.style.flexGrow = String(piece.length);
            part.textContent = piece.label;
            scenes.append(part);
        }
        const length = document.createElement("span");
        length.className = "clip-length";
        length.textContent = formatTime(clip.end - clip.start);

        button.append(scenes, length);
        trackEl.append(button);
    }
}

function renderPlayhead() {
    const total = totalLength();
    state.playhead = Math.min(state.playhead, total);

    playheadEl.style.left = `${(state.playhead / VideoCutLogic.SOURCE_LENGTH) * 100}%`;

    rulerEl.setAttribute("aria-valuemax", String(total));
    rulerEl.setAttribute("aria-valuenow", String(state.playhead));
    rulerEl.setAttribute("aria-valuetext", formatTime(state.playhead));

    monitorTime.textContent = formatTimecode(state.playhead);
    monitorTotal.textContent = `/ ${formatTimecode(total)}`;

    const source = VideoCutLogic.sourceTimeAt(state.clips, state.playhead);
    const scene = VideoCutLogic.SCENES.find((s) => source !== null && source >= s.start && source < s.end);
    monitorScene.textContent = scene ? scene.label : "End of edit";
    monitorSource.textContent = source === null ? "" : `Source ${formatTimecode(source)}`;
}

function renderControls() {
    deleteBtn.disabled = state.selectedId === null;
    undoBtn.disabled = state.history.length === 0;
    const playing = state.timer !== null;
    playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
    playIcon.setAttribute("d", playing ? PAUSE_PATH : PLAY_PATH);
}

function render() {
    renderTrack();
    renderPlayhead();
    renderControls();
}

function clearFeedback() {
    feedbackEl.textContent = "";
}

// ---- Playback ----

function stopPlayback() {
    if (state.timer !== null) {
        clearInterval(state.timer);
        state.timer = null;
    }
}

function togglePlayback() {
    if (state.timer !== null) {
        stopPlayback();
    } else {
        if (state.playhead >= totalLength()) {
            state.playhead = 0;
        }
        state.timer = setInterval(() => {
            if (state.playhead >= totalLength()) {
                stopPlayback();
            } else {
                state.playhead += 1;
            }
            renderPlayhead();
            renderControls();
        }, 100);
    }
    renderPlayhead();
    renderControls();
}

// ---- Playhead scrubbing: drag on the ruler or empty track, or use the keyboard on the ruler ----

function setPlayhead(tenths) {
    state.playhead = Math.max(0, Math.min(tenths, totalLength()));
    renderPlayhead();
}

function timeFromPointer(event) {
    const rect = laneEl.getBoundingClientRect();
    const fraction = (event.clientX - rect.left) / rect.width;
    return Math.round(fraction * VideoCutLogic.SOURCE_LENGTH);
}

function startScrub(event) {
    stopPlayback();
    renderControls();
    laneEl.setPointerCapture(event.pointerId);
    setPlayhead(timeFromPointer(event));
    const move = (e) => setPlayhead(timeFromPointer(e));
    const end = () => {
        laneEl.removeEventListener("pointermove", move);
        laneEl.removeEventListener("pointerup", end);
        laneEl.removeEventListener("pointercancel", end);
    };
    laneEl.addEventListener("pointermove", move);
    laneEl.addEventListener("pointerup", end);
    laneEl.addEventListener("pointercancel", end);
}

laneEl.addEventListener("pointerdown", (event) => {
    // Clicks on a clip select it; only the ruler and empty track move the playhead.
    if (event.target.closest(".clip")) {
        return;
    }
    startScrub(event);
});

rulerEl.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 10 : 1;
    const moves = {
        ArrowLeft: state.playhead - step,
        ArrowRight: state.playhead + step,
        Home: 0,
        End: totalLength()
    };
    if (event.key in moves) {
        event.preventDefault();
        stopPlayback();
        setPlayhead(moves[event.key]);
        renderControls();
    }
});

// ---- Editing ----

// Every edit goes through here so Undo can step back one change at a time.
function applyEdit(newClips) {
    stopPlayback();
    state.history.push(state.clips);
    state.clips = newClips;
    state.selectedId = null;
    clearFeedback();
    render();
}

function doSplit() {
    const newClips = VideoCutLogic.split(state.clips, state.playhead);
    if (newClips === state.clips) {
        feedbackEl.textContent = "Move the playhead to the inside of a clip to split it. It can't split at an existing cut or at the ends.";
        return;
    }
    applyEdit(newClips);
}

function doDelete() {
    if (state.selectedId !== null) {
        applyEdit(VideoCutLogic.deleteClip(state.clips, state.selectedId));
    }
}

function doUndo() {
    if (state.history.length > 0) {
        stopPlayback();
        state.clips = state.history.pop();
        state.selectedId = null;
        clearFeedback();
        render();
    }
}

function doReset() {
    stopPlayback();
    state.clips = VideoCutLogic.initialClips();
    state.history = [];
    state.selectedId = null;
    state.playhead = 0;
    clearFeedback();
    render();
}

function doCheck() {
    const result = VideoCutLogic.check(state.clips);
    feedbackEl.replaceChildren();
    if (result.passed) {
        feedbackEl.textContent = `Clean cut. The dead air and the flub are gone, both highlights are whole, and the edit runs ${formatTime(totalLength())}.`;
        return;
    }
    const list = document.createElement("ul");
    for (const message of result.messages) {
        const item = document.createElement("li");
        item.textContent = message;
        list.append(item);
    }
    feedbackEl.append(list);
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

playBtn.addEventListener("click", togglePlayback);
splitBtn.addEventListener("click", doSplit);
deleteBtn.addEventListener("click", doDelete);
undoBtn.addEventListener("click", doUndo);
resetBtn.addEventListener("click", doReset);
checkBtn.addEventListener("click", doCheck);

// Editor-style shortcuts. Space is left alone on buttons so it still presses them.
document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey) {
        if (event.key.toLowerCase() === "z") {
            event.preventDefault();
            doUndo();
        }
        return;
    }
    if (event.altKey) {
        return;
    }
    const onButton = event.target.closest("button");
    if (event.key === " " && !onButton) {
        event.preventDefault();
        togglePlayback();
    } else if (event.key.toLowerCase() === "s" && !onButton) {
        doSplit();
    } else if (event.key === "Delete" || event.key === "Backspace") {
        doDelete();
    }
});

buildRuler();
render();
