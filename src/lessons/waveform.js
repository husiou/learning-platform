// A drawn waveform for the editing lessons. There is no real audio: each scene says what kind of sound it holds,
// and this makes a repeatable loudness shape from that, so the learner can SEE silence and speech on the timeline.
// Pure: no DOM. Time is whole tenths of a second, so there is one column per tenth.

// How loud each kind of sound is, 0 to 1. Silence is a low noise floor, never perfectly flat.
export const LEVELS = { silent: 0.05, speech: 0.7, stumble: 0.5 };
export const kindOf = (scene) => (scene.sound in LEVELS ? scene.sound : "speech");

// A small repeatable hash, so the same column always gets the same value.
function noise(n) {
    let x = (n * 374761393 + 668265263) >>> 0;
    x = Math.imul(x ^ (x >>> 13), 1274126177) >>> 0;
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}

// One amplitude (0 to 1) per tenth of a second of the source.
export function envelope(scenes, length) {
    const out = new Array(length).fill(0);
    for (const scene of scenes) {
        const kind = kindOf(scene);
        const level = LEVELS[kind];
        for (let t = Math.max(0, scene.start); t < Math.min(length, scene.end); t++) {
            const jitter = 0.65 + 0.35 * noise(t);
            let value = level * jitter;
            if (kind === "speech") {
                value *= 0.55 + 0.45 * Math.abs(Math.sin(t * 1.7)); // words and the gaps between them
            } else if (kind === "stumble") {
                value *= noise(t + 977) < 0.35 ? 0.25 : 1; // broken, uneven
            }
            out[t] = Math.min(1, Math.max(0, value));
        }
    }
    return out;
}

// The part of the envelope a clip covers (source tenths start..end).
export const slice = (values, start, end) => values.slice(Math.max(0, start), Math.max(0, end));

// A closed SVG path that draws the slice as a mirrored shape around the middle of a 0..100 tall box.
// Each column is `step` units wide. Louder columns reach further from the middle.
export function wavePath(values, step = 4) {
    if (values.length === 0) return "";
    const top = values.map((v, i) => `${i === 0 ? "M" : "L"}${i * step},${(50 - v * 48).toFixed(1)}L${(i + 1) * step},${(50 - v * 48).toFixed(1)}`).join("");
    const bottom = [...values].reverse().map((v, i) => {
        const x = (values.length - i) * step;
        return `L${x},${(50 + v * 48).toFixed(1)}L${x - step},${(50 + v * 48).toFixed(1)}`;
    }).join("");
    return `${top}${bottom}Z`;
}
