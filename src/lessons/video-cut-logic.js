// Pure logic for the "Make a basic cut" lesson. No DOM, so it can be tested later (Vitest, Phase 4).
// All times are whole tenths of a second (200 = 20.0s) to avoid floating point errors.
// A clip is { id, start, end } where start/end are positions in the SOURCE footage.
// Clips sit back to back on the timeline, so deleting one closes the gap (ripple).

const VideoCutLogic = (() => {
    const SOURCE_LENGTH = 200;
    const TOLERANCE = 2;

    const SCENES = [
        { label: "Dead air", start: 0, end: 30 },
        { label: "Intro", start: 30, end: 70 },
        { label: "Highlight 1", start: 70, end: 130 },
        { label: "Flub", start: 130, end: 150 },
        { label: "Highlight 2", start: 150, end: 200 }
    ];

    const DEAD_AIR = SCENES[0];
    const FLUB = SCENES[3];
    const HIGHLIGHTS = [SCENES[2], SCENES[4]];

    function initialClips() {
        return [{ id: 1, start: 0, end: SOURCE_LENGTH }];
    }

    function nextId(clips) {
        return clips.reduce((max, clip) => Math.max(max, clip.id), 0) + 1;
    }

    function totalLength(clips) {
        return clips.reduce((sum, clip) => sum + (clip.end - clip.start), 0);
    }

    // Where each clip sits on the timeline: [{ clip, from, to }].
    function layout(clips) {
        let position = 0;
        return clips.map((clip) => {
            const from = position;
            position += clip.end - clip.start;
            return { clip, from, to: position };
        });
    }

    // The source position shown at timeline `time`, or null past the end.
    function sourceTimeAt(clips, time) {
        const hit = layout(clips).find((slot) => time >= slot.from && time < slot.to);
        return hit ? hit.clip.start + (time - hit.from) : null;
    }

    // Cuts the clip under `time` (timeline tenths) in two. Returns a new array;
    // returns the same array if `time` is not strictly inside a clip.
    function split(clips, time) {
        const hit = layout(clips).find((slot) => time > slot.from && time < slot.to);
        if (!hit) {
            return clips;
        }
        const sourceCut = hit.clip.start + (time - hit.from);
        const id = nextId(clips);
        const result = [];
        for (const clip of clips) {
            if (clip.id === hit.clip.id) {
                result.push({ id: clip.id, start: clip.start, end: sourceCut });
                result.push({ id, start: sourceCut, end: clip.end });
            } else {
                result.push(clip);
            }
        }
        return result;
    }

    function deleteClip(clips, id) {
        return clips.filter((clip) => clip.id !== id);
    }

    // How many tenths of the source range [from, to] are covered by kept clips.
    function keptWithin(clips, range) {
        return clips.reduce((sum, clip) => {
            const overlap = Math.min(clip.end, range.end) - Math.max(clip.start, range.start);
            return sum + Math.max(0, overlap);
        }, 0);
    }

    // Returns { passed, messages }. Each failing rule adds its own message.
    function check(clips) {
        const messages = [];

        const deadAirLeft = keptWithin(clips, DEAD_AIR);
        if (deadAirLeft > TOLERANCE) {
            messages.push("There is still dead air at the start. Cut away the silent first 3 seconds.");
        }

        const flubLeft = keptWithin(clips, FLUB);
        if (flubLeft > TOLERANCE) {
            messages.push("The flub (13s to 15s of the source) is still in your edit. Cut it out.");
        }

        HIGHLIGHTS.forEach((scene, index) => {
            const lost = (scene.end - scene.start) - keptWithin(clips, scene);
            if (lost > TOLERANCE) {
                messages.push(`You cut into highlight ${index + 1}. Keep all of it.`);
            }
        });

        return { passed: messages.length === 0, messages };
    }

    return { SOURCE_LENGTH, TOLERANCE, SCENES, initialClips, totalLength, layout, sourceTimeAt, split, deleteClip, check };
})();

// Lets Vitest import it later without changing how the browser loads it.
if (typeof module !== "undefined") {
    module.exports = VideoCutLogic;
}
