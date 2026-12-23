// DOM wiring for the "Make a basic cut" lesson. The rules live in video-cut-logic.js.
// Times are whole tenths of a second; formatTime is the only place they become text.

const state = {
    clips: VideoCutLogic.initialClips(),
    selectedId: null,
    playhead: 0
};

const trackEl = document.querySelector("#track");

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

renderTrack();
