// The "Fix and time the captions" lesson: an auto-caption of a short talking clip with real-looking mistakes.
// The learner fixes wrong words, cuts words that add nothing, and sets where each caption breaks. The rules live here so
// they can be tested without a page. Times are in seconds. Nothing here is shown to the learner as a number:
// the page says "too fast" or "too long", never characters per second.

export const MAX_CHARS = 40; // two short lines at most
export const MAX_RATE = 17; // characters a viewer can comfortably read each second
export const LEAD = 0.1; // a caption may appear this long before its first word
export const LINGER = 0.5; // and stay this long after its last word, if the next caption is not due

// text: what was said. heard: what the auto-caption wrote (only where it got it wrong).
// dur: how long the word takes to say. gap: the silence after it. role: "filler" words add nothing, "key" words carry the meaning.
const RAW = [
    { text: "Hi,", dur: 0.3 },
    { text: "I'm", dur: 0.25 },
    { text: "Priya,", heard: "Pre a,", dur: 0.5 },
    { text: "and", dur: 0.2 },
    { text: "this", dur: 0.3 },
    { text: "week", dur: 0.4 },
    { text: "I", dur: 0.15 },
    { text: "made", dur: 0.3 },
    { text: "fifteen", heard: "fifty", dur: 0.5 },
    { text: "loaves", dur: 0.45 },
    { text: "of", dur: 0.15 },
    { text: "sourdough.", dur: 0.6, gap: 0.7 },
    { text: "Honestly", dur: 0.3, role: "filler" },
    { text: "it's", dur: 0.15, role: "key" },
    { text: "like,", dur: 0.15, role: "filler" },
    { text: "basically,", dur: 0.25, role: "filler" },
    { text: "really", dur: 0.17, role: "filler" },
    { text: "super", dur: 0.17, role: "filler" },
    { text: "easy.", dur: 0.35, role: "key", gap: 0.6 },
    { text: "You", dur: 0.2 },
    { text: "just", dur: 0.25 },
    { text: "mix", dur: 0.3 },
    { text: "the", dur: 0.15 },
    { text: "flour", heard: "flower", dur: 0.4 },
    { text: "and", dur: 0.2 },
    { text: "the", dur: 0.15 },
    { text: "water", dur: 0.4 },
    { text: "and", dur: 0.2 },
    { text: "wait.", dur: 0.55 }
];

let clock = 0;
export const WORDS = RAW.map((w, i) => {
    const start = clock;
    const end = start + w.dur;
    clock = end + (w.gap ?? 0.05);
    return { index: i, text: w.text, heard: w.heard ?? w.text, start, end, role: w.role ?? "plain", sentenceEnd: /[.!?]$/.test(w.text) };
});
export const CLIP_END = WORDS.at(-1).end + LINGER;

// Words that belong together: a caption should not break between them.
export const GLUE = [[1, 2], [4, 5], [6, 7], [8, 9], [9, 10], [10, 11], [22, 23], [25, 26], [13, 14]];

const plain = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");

// The auto-caption as the learner first sees it: every word as heard, and one break in the wrong place.
export function initialState() {
    return { text: WORDS.map((w) => w.heard), cut: [], breaks: [18] };
}

export function setWord(state, index, text) {
    const next = [...state.text];
    next[index] = text.trim() === "" ? WORDS[index].heard : text.trim();
    return { ...state, text: next };
}

export function toggleCut(state, index) {
    const cut = state.cut.includes(index) ? state.cut.filter((i) => i !== index) : [...state.cut, index];
    return { ...state, cut };
}

// A break after word `index` means a new caption starts with the next word.
export function toggleBreak(state, index) {
    if (index < 0 || index >= WORDS.length - 1) return state;
    const breaks = state.breaks.includes(index) ? state.breaks.filter((i) => i !== index) : [...state.breaks, index].sort((a, b) => a - b);
    return { ...state, breaks };
}

// The captions the viewer would see: words grouped by the breaks, with cut words left out and a show and hide time each.
export function captions(state) {
    const groups = [];
    let current = [];
    WORDS.forEach((w, i) => {
        if (!state.cut.includes(i)) current.push(i);
        if (state.breaks.includes(i) && current.length) {
            groups.push(current);
            current = [];
        }
    });
    if (current.length) groups.push(current);
    const out = groups.map((indexes) => {
        const text = indexes.map((i) => state.text[i]).join(" ");
        return { indexes, text, chars: text.length, show: Math.max(0, WORDS[indexes[0]].start - LEAD), lastEnd: WORDS[indexes.at(-1)].end };
    });
    out.forEach((c, i) => {
        c.hide = Math.min(c.lastEnd + LINGER, i + 1 < out.length ? out[i + 1].show : Infinity);
        c.rate = c.chars / Math.max(0.2, c.hide - c.show);
        c.tooFast = c.rate > MAX_RATE;
    });
    return out;
}

const spokenIndexes = (caption) => caption.indexes;

// The first thing still wrong, in the order a person would fix it, or null when the captions are good.
export function firstProblem(state) {
    const wrong = WORDS.find((w) => !state.cut.includes(w.index) && plain(state.text[w.index]) !== plain(w.text));
    if (wrong) {
        return { type: "word", word: wrong.index, message: `"${state.text[wrong.index]}" does not match what was said. Listen again and fix it.` };
    }
    const lost = WORDS.find((w) => w.role === "key" && state.cut.includes(w.index));
    if (lost) {
        return { type: "restore", word: lost.index, message: `You cut "${lost.text.replace(/[.,]$/, "")}", and the viewer needs it. Bring it back.` };
    }
    const list = captions(state);
    const crossing = list.findIndex((c) => spokenIndexes(c).slice(0, -1).some((i) => WORDS[i].sentenceEnd));
    if (crossing >= 0) {
        const at = spokenIndexes(list[crossing]).find((i, k, all) => WORDS[i].sentenceEnd && k < all.length - 1);
        return { type: "sentence", caption: crossing, after: at, message: `Caption ${crossing + 1} runs across two sentences. Break it where the first one ends.` };
    }
    const long = list.findIndex((c) => c.chars > MAX_CHARS);
    if (long >= 0) {
        return { type: "long", caption: long, message: `Caption ${long + 1} is too long for two short lines. Break it at a natural pause.` };
    }
    for (const [a, b] of GLUE) {
        if (state.breaks.includes(a) && !state.cut.includes(a) && !state.cut.includes(b)) {
            return { type: "phrase", after: a, message: `The break after "${state.text[a]}" splits a phrase. Move it to a natural pause.` };
        }
    }
    const fast = list.findIndex((c) => c.tooFast);
    if (fast >= 0) {
        return { type: "fast", caption: fast, message: `Caption ${fast + 1} goes by too fast to read. Split it, or cut words that add nothing.` };
    }
    return null;
}

export function check(state) {
    const problem = firstProblem(state);
    return problem ? { passed: false, ...problem } : { passed: true, message: "Every caption is accurate, broken at a natural pause, and slow enough to read. That is a caption track you could post." };
}

// What the coach should point at next: the problem, or the check button when nothing is left.
export function nextStep(state) {
    const problem = firstProblem(state);
    return problem ?? { type: "check" };
}

// The first filler word still in a caption that is too fast, for the coach to point at.
export function fillerIn(state, caption) {
    const list = captions(state);
    return list[caption]?.indexes.find((i) => WORDS[i].role === "filler") ?? null;
}
