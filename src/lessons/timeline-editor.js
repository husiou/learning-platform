// DOM for the timeline lessons (video cut, pacing). The rules come from a config
// (see timeline-logic.js); this file draws the clips and wires the buttons.
// Times are whole tenths of a second; the format functions are the only place they become text.

import * as timeline from "./timeline-logic.js";
import { createCoach } from "./coach.js";
import { markExtraDone, markInteractiveDone } from "../progress.js";
import { envelope, kindOf, slice, wavePath } from "./waveform.js";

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

// `task` is { id, generate(seed) } for a task that builds a slightly different clip each time (see clip-generator.js),
// or a plain fixed config. A generated clip stays the same until it is solved, then the next visit (or the
// "Try another clip" button) gives a new one.
const SEED_KEY = (id) => `tlt-clip-seed-${id}`;
const newSeed = () => 1 + Math.floor(Math.random() * 999_999);

function savedSeed(id) {
    try {
        const saved = JSON.parse(localStorage.getItem(SEED_KEY(id)) ?? "null");
        if (saved && Number.isInteger(saved.seed) && saved.seed > 0 && !saved.solved) {
            return saved.seed;
        }
    } catch {
        // blocked or damaged storage: just use a new clip
    }
    return null;
}

function saveSeed(id, seed, solved = false) {
    try {
        localStorage.setItem(SEED_KEY(id), JSON.stringify({ seed, solved }));
    } catch {
        // storage full or blocked: the clip just will not be remembered
    }
}

export function mountTimelineEditor(task) {
    const generate = typeof task.generate === "function" ? task.generate : null;
    let seed = generate ? (savedSeed(task.id) ?? newSeed()) : 0;
    let config = generate ? generate(seed) : task;
    if (generate) {
        saveSeed(task.id, seed);
    }
    const $ = (selector) => document.querySelector(selector);
    const trackEl = $("#track");
    const audioEl = $("#audio-track"); // optional: a page without it just has no waveform lane
    let wave = envelope(config.scenes, config.length);
    const laneEl = $("#lane-area");
    const rulerEl = $("#ruler");
    const playheadEl = $("#playhead");
    const previewEl = $("#preview");
    const monitorTime = $("#monitor-time");
    const monitorTotal = $("#monitor-total");
    const monitorScene = $("#monitor-scene");
    const monitorSource = $("#monitor-source");
    const playBtn = $("#play-btn");
    const playIcon = $("#play-icon");
    const splitBtn = $("#split-btn");
    const deleteBtn = $("#delete-btn");
    const undoBtn = $("#undo-btn");
    const resetBtn = $("#reset-btn");
    const checkBtn = $("#check-btn");
    const feedbackEl = $("#feedback");

    const state = {
        clips: timeline.initialClips(config.length),
        selectedId: null,
        playhead: 0,
        history: [], // earlier clip lists, newest last, for Undo
        timer: null // set while playing
    };

    const totalLength = () => timeline.totalLength(state.clips);

    // ---- Ruler: a tick every second, a label every two ----

    function buildRuler() {
        const seconds = config.length / 10;
        for (let s = 0; s <= seconds; s++) {
            const left = `${(s / seconds) * 100}%`;
            const tick = document.createElement("span");
            tick.className = s % 2 === 0 ? "tick major" : "tick";
            tick.style.left = left;
            rulerEl.append(tick);
            if (s % 2 === 0 && s < seconds) {
                const label = document.createElement("span");
                label.className = s % 4 === 0 ? "tick-label" : "tick-label alt"; // "alt" labels hide on narrow screens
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
        for (const scene of config.scenes) {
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
        for (const slot of timeline.layout(state.clips)) {
            const clip = slot.clip;
            const pieces = scenePieces(clip);

            const button = document.createElement("button");
            button.type = "button";
            button.className = "clip";
            button.dataset.id = String(clip.id);
            button.style.width = `${((clip.end - clip.start) / config.length) * 100}%`;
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

            // Select a clip to get handles on its two edges. They are for the pointer; the keyboard uses Alt+arrows.
            if (clip.id === state.selectedId) {
                for (const edge of ["start", "end"]) {
                    const handle = document.createElement("span");
                    handle.className = "trim-handle";
                    handle.dataset.edge = edge;
                    handle.setAttribute("aria-hidden", "true");
                    handle.style.left = `${((edge === "start" ? slot.from : slot.to) / config.length) * 100}%`;
                    trackEl.append(handle);
                }
            }
        }
    }

    // The audio lane: the same clips, each showing the stretch of waveform it covers.
    // It is a picture only (the video clips carry the labels), so it is hidden from screen readers.
    function renderAudio() {
        if (!audioEl) {
            return;
        }
        audioEl.replaceChildren();
        for (const slot of timeline.layout(state.clips)) {
            const clip = slot.clip;
            const part = document.createElement("div");
            part.className = clip.id === state.selectedId ? "audio-clip is-selected" : "audio-clip";
            part.style.width = `${((clip.end - clip.start) / config.length) * 100}%`;
            const columns = slice(wave, clip.start, clip.end);
            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("viewBox", `0 0 ${columns.length * 4} 100`);
            svg.setAttribute("preserveAspectRatio", "none");
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", wavePath(columns, 4));
            svg.append(path);
            part.append(svg);
            audioEl.append(part);
        }
    }

    function renderPlayhead() {
        const total = totalLength();
        state.playhead = Math.min(state.playhead, total);

        playheadEl.style.left = `${(state.playhead / config.length) * 100}%`;

        rulerEl.setAttribute("aria-valuemax", String(total));
        rulerEl.setAttribute("aria-valuenow", String(state.playhead));
        rulerEl.setAttribute("aria-valuetext", formatTime(state.playhead));

        monitorTime.textContent = formatTimecode(state.playhead);
        monitorTotal.textContent = `/ ${formatTimecode(total)}`;

        const source = timeline.sourceTimeAt(state.clips, state.playhead);
        const scene = config.scenes.find((s) => source !== null && source >= s.start && source < s.end);
        monitorScene.textContent = scene ? scene.label : "End of edit";
        previewEl.dataset.kind = scene ? kindOf(scene) : "end"; // the picture changes with what is on screen
        monitorSource.textContent = source === null ? "" : `Source ${formatTimecode(source)}`;
    }

    function renderControls() {
        deleteBtn.disabled = state.selectedId === null;
        undoBtn.disabled = state.history.length === 0;
        const playing = state.timer !== null;
        previewEl.dataset.playing = String(playing);
        playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
        playIcon.setAttribute("d", playing ? PAUSE_PATH : PLAY_PATH);
    }

    function render() {
        renderTrack();
        renderAudio();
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
        return Math.round(((event.clientX - rect.left) / rect.width) * config.length);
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
        // Clicks on a clip select it, and an edge handle trims it; only the ruler and empty track move the playhead.
        const handle = event.target.closest(".trim-handle");
        if (handle) {
            startTrim(event, handle.dataset.edge);
        } else if (!event.target.closest(".clip")) {
            startScrub(event);
        }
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

    // ---- Trimming: drag an edge of the selected clip. One drag is one undo step. ----

    // While the pointer is down, the dragged edge follows it, snapping to the playhead's footage when it is close.
    function startTrim(event, edge) {
        stopPlayback();
        renderControls();
        const id = state.selectedId;
        const base = state.clips;
        const slot = timeline.layout(base).find((entry) => entry.clip.id === id);
        if (!slot) {
            return;
        }
        const playheadSource = timeline.sourceTimeAt(base, state.playhead);
        const targets = playheadSource === null ? [] : [playheadSource];
        laneEl.setPointerCapture(event.pointerId);
        const move = (e) => {
            const time = timeFromPointer(e);
            const source = edge === "start" ? slot.clip.start + (time - slot.from) : slot.clip.end + (time - slot.to);
            state.clips = timeline.trim(base, id, edge, timeline.snapTo(source, targets), config.length);
            clearFeedback();
            render();
        };
        const end = () => {
            laneEl.removeEventListener("pointermove", move);
            laneEl.removeEventListener("pointerup", end);
            laneEl.removeEventListener("pointercancel", end);
            if (state.clips !== base) {
                state.history.push(base);
            }
            render();
        };
        laneEl.addEventListener("pointermove", move);
        laneEl.addEventListener("pointerup", end);
        laneEl.addEventListener("pointercancel", end);
    }

    // The keyboard way: Alt+Left/Right moves the end of the selected clip by a tenth, with Shift the start.
    function nudgeTrim(edge, delta) {
        const clip = state.clips.find((c) => c.id === state.selectedId);
        if (!clip) {
            return;
        }
        const trimmed = timeline.trim(state.clips, clip.id, edge, (edge === "start" ? clip.start : clip.end) + delta, config.length);
        if (trimmed !== state.clips) {
            stopPlayback();
            state.history.push(state.clips);
            state.clips = trimmed;
            clearFeedback();
            render();
        }
    }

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
        const newClips = timeline.split(state.clips, state.playhead);
        if (newClips === state.clips) {
            feedbackEl.textContent = "Move the playhead to the inside of a clip to split it. It can't split at an existing cut or at the ends.";
            return;
        }
        applyEdit(newClips);
    }

    function doDelete() {
        if (state.selectedId !== null) {
            applyEdit(timeline.deleteClip(state.clips, state.selectedId));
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
        state.clips = timeline.initialClips(config.length);
        state.history = [];
        state.selectedId = null;
        state.playhead = 0;
        clearFeedback();
        render();
    }

    // Starts a new clip: fresh footage, a clean timeline.
    function loadClip(next) {
        stopPlayback();
        config = next;
        wave = envelope(config.scenes, config.length);
        state.clips = timeline.initialClips(config.length);
        state.history = [];
        state.selectedId = null;
        state.playhead = 0;
        clearFeedback();
        render();
    }

    function tryAnother() {
        seed = newSeed();
        saveSeed(task.id, seed);
        loadClip(generate(seed));
        splitBtn.focus();
    }

    function doCheck() {
        const result = timeline.check(state.clips, config);
        feedbackEl.replaceChildren();
        if (result.passed) {
            feedbackEl.textContent = config.success(totalLength());
            if (generate) {
                saveSeed(task.id, seed, true); // solved: the next visit gets a new clip
                const again = document.createElement("button");
                again.type = "button";
                again.className = "start-btn try-another";
                again.textContent = "Try another clip";
                again.addEventListener("click", tryAnother);
                feedbackEl.append(" ", again);
            }
            // A config with `extra` is a practice task: saved on its own, it never decides if the lesson is complete.
            if (config.extra) {
                markExtraDone(config.extra);
            } else {
                markInteractiveDone();
            }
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
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                nudgeTrim(event.shiftKey ? "start" : "end", event.key === "ArrowLeft" ? -1 : 1);
            }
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

    // ---- Coach: turns the planner's advice into hints and a demo ----

    function rulerPoint(tenths) {
        const lane = laneEl.getBoundingClientRect();
        const ruler = rulerEl.getBoundingClientRect();
        return { x: lane.left + (lane.width * tenths) / config.length, y: ruler.top + ruler.height / 2 };
    }

    function coachStep() {
        const step = timeline.nextStep(state.clips, config);
        if (step.type === "split") {
            const at = formatTime(step.time);
            return {
                id: `split-${step.time}-${step.name}`,
                hints: [
                    `Part of ${step.name} is still joined to footage you want to keep. Where could you cut to separate them?`,
                    `Move the playhead to ${at} (drag on the ruler, or click it and use the arrow keys), then press Split.`
                ],
                demo: async ({ cursor, sleep }) => {
                    const point = rulerPoint(step.time);
                    await cursor.moveToPoint(point.x, point.y);
                    setPlayhead(step.time);
                    await sleep(400);
                    await cursor.click(splitBtn);
                }
            };
        }
        if (step.type === "delete") {
            return {
                id: `delete-${step.clipId}`,
                hints: [
                    `One piece of the timeline is nothing but ${step.name}. Which one is it?`,
                    `Click the clip that holds only ${step.name} to select it, then press Delete.`
                ],
                demo: async ({ cursor }) => {
                    await cursor.click(trackEl.querySelector(`.clip[data-id="${step.clipId}"]`));
                    await cursor.click(deleteBtn);
                }
            };
        }
        if (step.type === "undo") {
            return {
                id: `undo-${step.name}`,
                hints: [
                    `Your last cut went into ${step.name}, which you need to keep.`,
                    "Press Undo to step back, then cut again a little further away."
                ],
                demo: async ({ cursor }) => {
                    await cursor.click(undoBtn);
                }
            };
        }
        return {
            id: "check",
            hints: ["Everything looks right to me. Time to see what the check says.", "Press Check my edit."],
            demo: async ({ cursor }) => {
                await cursor.click(checkBtn);
            }
        };
    }

    buildRuler();
    render();
    createCoach(document.querySelector("#coach"), coachStep);

    return { state, setPlayhead };
}
