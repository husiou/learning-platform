// Multiple-choice questions are written with the right answer first. Shuffle at render time so position gives nothing away.
// The order depends only on the question (never on chance), so it is the same on every visit and in every test.

function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function random(seed) {
    let a = seed;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Choices that point at other choices ("All of the above") only make sense in the written order.
const POSITIONAL = /\b(all|none|both|neither) of (the|these)\b|\babove\b|\bbelow\b/i;

export function shuffleChoices(item, key) {
    if (!item || !Array.isArray(item.choices) || !Number.isInteger(item.answer)) return item;
    if (item.choices.some((choice) => POSITIONAL.test(String(choice)))) return item;
    const order = item.choices.map((_, i) => i);
    const next = random(hash(`${key}|${item.question}`));
    for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    const out = { ...item, choices: order.map((i) => item.choices[i]), answer: order.indexOf(item.answer) };
    if (Array.isArray(item.feedback)) out.feedback = order.map((i) => item.feedback[i]);
    return out;
}
