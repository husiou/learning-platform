// The "Cut to the beat" lesson: press Cut as the playhead reaches each beat mark, and see whether you were early,
// late or on it. The rules live here (no page, no audio) so they can be tested. Times are in seconds from the
// first beat of the first bar, which comes after a four-beat count-in. Nothing here is shown as a number to the learner.

export const ON = 0.15; // within this of the beat counts as on the beat
export const CLOSE = 0.3; // within this it still counts as aimed at that beat, just early or late
export const COUNT_IN = 4; // beats of count-in before the first bar

// Targets are beat numbers counted from 0, four to a bar, so 0 is the first beat of bar 1 and 4 is the first beat of bar 2.
export const GOALS = [
    {
        id: "calm",
        bpm: 70,
        bars: 4,
        targets: [0, 4, 8, 12],
        title: "Slow and steady",
        prompt: "Cut on the first beat of every bar, the tall marks. The music is slow, so you have time to listen."
    },
    {
        id: "quicker",
        bpm: 100,
        bars: 4,
        targets: [0, 4, 8, 12],
        title: "A little faster",
        prompt: "Same job, faster song. Cut on the first beat of every bar."
    },
    {
        id: "build",
        bpm: 90,
        bars: 4,
        targets: [0, 4, 8, 9, 10, 11, 12],
        title: "Build to the drop",
        prompt: "Stay calm for two bars: cut on the first beat of bars 1 and 2. In bar 3 cut on every beat, then land on the first beat of bar 4 for the drop."
    }
];

export const beatLength = (bpm) => 60 / bpm;

// Everything the page needs to draw a round: where every beat is, which ones are targets, and when it ends.
export function roundTimes(goal) {
    const length = beatLength(goal.bpm);
    const total = goal.bars * 4;
    const beats = Array.from({ length: total + 1 }, (_, i) => ({ index: i, time: i * length, downbeat: i % 4 === 0 }));
    const targets = goal.targets.map((i) => i * length);
    const last = targets[targets.length - 1];
    return { length, beats, targets, countIn: COUNT_IN * length, end: last + length + 0.2 };
}

// Marks each target on the beat, early, late or missed, and counts cuts that were aimed at no beat at all.
// A cut is matched to the nearest target that has not been used, and only if it is within CLOSE of it.
export function score(cuts, goal) {
    const { targets } = roundTimes(goal);
    const used = new Set();
    const results = targets.map((time) => ({ time, cut: null, offset: null, status: "missed" }));
    const strays = [];
    for (const cut of [...cuts].sort((a, b) => a - b)) {
        let best = -1;
        let bestGap = Infinity;
        targets.forEach((time, i) => {
            const gap = Math.abs(cut - time);
            if (!used.has(i) && gap < bestGap) {
                best = i;
                bestGap = gap;
            }
        });
        if (best >= 0 && bestGap <= CLOSE) {
            used.add(best);
            const offset = cut - targets[best];
            results[best] = { time: targets[best], cut, offset, status: bestGap <= ON ? "on" : offset < 0 ? "early" : "late" };
        } else {
            strays.push(cut);
        }
    }
    const hits = results.filter((r) => r.status === "on").length;
    const offsets = results.filter((r) => r.offset !== null).map((r) => r.offset);
    const mean = offsets.length ? offsets.reduce((a, b) => a + b, 0) / offsets.length : 0;
    const bias = offsets.length >= 2 && mean < -0.05 ? "early" : offsets.length >= 2 && mean > 0.05 ? "late" : "even";
    return { results, strays, hits, total: targets.length, bias, passed: hits === targets.length && strays.length === 0 };
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

// What to tell the learner after a round, in words.
export function summary(result) {
    if (result.passed) {
        return { headline: `All ${result.total} cuts landed on the beat.`, notes: [] };
    }
    const notes = [];
    const missed = result.results.filter((r) => r.status === "missed").length;
    const off = result.results.filter((r) => r.status === "early" || r.status === "late").length;
    if (missed) notes.push(`${plural(missed, "mark")} got no cut.`);
    if (off) notes.push(`${plural(off, "cut")} landed near a mark but not on it.`);
    if (result.strays.length) notes.push(`${plural(result.strays.length, "extra cut")} landed between beats.`);
    if (result.bias === "early") notes.push("Most of your cuts came early. Wait until the line reaches the mark, then cut.");
    if (result.bias === "late") notes.push("Most of your cuts came late. Press a touch sooner, as the line reaches the mark and not after it.");
    return { headline: `${result.hits} of ${result.total} cuts landed on the beat.`, notes };
}

// The coach's next step, from where the learner is: a goal not started, a goal just missed, or everything done.
// state: { goal, attempts, last }, where last is the result of the latest round of this goal (or null).
export function nextStep(state) {
    if (state.goal >= GOALS.length) {
        return { type: "done" };
    }
    if (!state.last) {
        return { type: "start", first: state.attempts === 0 };
    }
    return { type: "retry", bias: state.last.bias, strays: state.last.strays.length, missed: state.last.results.filter((r) => r.status === "missed").length };
}
