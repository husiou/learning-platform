// The coach's small adaptive model: it learns, on the learner's own device, how much help they usually need.
//
// The lesson still writes every hint (see coach.js). This model only decides how strong the FIRST hint
// should be: a gentle nudge, or straight to the specific one. It is a tiny neural network (src/sim/nn.js)
// that starts from a built-in prior, then keeps learning from each step the learner finishes:
// after a step is solved we know the smallest hint that was enough, and we train on that.
// Nothing leaves the browser. The learner can reset it at any time.

import { createNetwork, predict, train, trainEpoch } from "../sim/nn.js";

export const STORAGE_KEY = "tlt-coach-model-v1";
export const MAX_HISTORY = 30;

const clamp01 = (x) => Math.min(1, Math.max(0, Number.isFinite(x) ? x : 0));
const rate = (history, level) => {
    const tries = history.filter((h) => h.needed >= level);
    return (tries.filter((h) => h.needed === level).length + 1) / (tries.length + 2); // smoothed, so one step cannot swing it
};

// Five inputs, all scaled to 0..1. history is a list of { needed: 1 | 2 | 3 }, one per finished step.
export function features({ hintsSoFar = 0, activity = 0, seconds = 0 }, history) {
    return [
        clamp01(hintsSoFar / 10), // how many hints this lab has needed so far
        rate(history, 1), // how often a nudge was enough
        rate(history, 2), // how often the specific hint was enough, when the nudge was not
        clamp01(activity / 20), // clicks and edits since the step began
        clamp01(seconds / 120) // time spent on this step
    ];
};

// What the model is asked to predict: [P(a nudge is enough), P(a specific hint is enough)].
const target = (needed) => [needed <= 1 ? 1 : 0, needed <= 2 ? 1 : 0];

// A starting point that works before the learner has any history: people who have needed more help so far,
// who have found nudges unhelpful, or who have been stuck for longer, are less likely to be fine with a nudge.
let trainedPrior = null;
const prior = () => {
    trainedPrior ??= buildPrior(); // trained once, then copied for each learner
    return structuredClone(trainedPrior);
};

function buildPrior() {
    const net = createNetwork([5, 4, 2], { seed: 42 });
    const data = [];
    for (let a = 0; a <= 1; a += 0.5) {
        for (let n = 0; n <= 1; n += 0.5) {
            for (let s = 0; s <= 1; s += 0.5) {
                for (let t = 0; t <= 1; t += 0.5) {
                    const need = 0.55 * (1 - n) + 0.2 * a + 0.1 * s + 0.15 * t; // 0 = easy, 1 = needs a lot
                    data.push({ x: [a, n, 0.5 + 0.5 * (1 - n), s, t], y: [need < 0.5 ? 0.85 : 0.15, need < 0.85 ? 0.85 : 0.15] }); // soft targets: the prior is a hunch, not a rule
                }
            }
        }
    }
    train(net, data, { epochs: 400, learningRate: 0.3 });
    return net;
}

const validNet = (net) =>
    net && Array.isArray(net.sizes) && net.sizes.join() === "5,4,2" && Array.isArray(net.layers) && net.layers.length === 2 &&
    net.layers.every((l) => Array.isArray(l.w) && Array.isArray(l.b) && l.w.flat().every(Number.isFinite) && l.b.every(Number.isFinite));

export function createAdaptive(storage) {
    let net = prior();
    let history = [];

    try {
        const saved = JSON.parse(storage?.getItem(STORAGE_KEY) ?? "null");
        if (saved && validNet(saved.net) && Array.isArray(saved.history)) {
            net = saved.net;
            history = saved.history.filter((h) => [1, 2, 3].includes(h?.needed)).slice(-MAX_HISTORY);
        }
    } catch {
        // damaged or blocked storage: start from the prior
    }

    const save = () => {
        try {
            storage?.setItem(STORAGE_KEY, JSON.stringify({ net, history }));
        } catch {
            // storage full or blocked: keep learning for this visit only
        }
    };

    return {
        // The level (1 = nudge, 2 = specific) the first hint should start at.
        startLevel(context = {}) {
            const [nudgeEnough] = predict(net, features(context, history));
            return nudgeEnough >= 0.5 ? 1 : 2;
        },
        probabilities(context = {}) {
            return predict(net, features(context, history));
        },
        // A step is finished: `needed` is the smallest hint level that was enough (3 means "show me").
        record(context, needed) {
            if (![1, 2, 3].includes(needed)) return;
            const x = features(context, history); // features as they were before this step counted
            for (let i = 0; i < 3; i++) trainEpoch(net, [{ x, y: target(needed) }], 0.3);
            history = [...history, { needed }].slice(-MAX_HISTORY);
            save();
        },
        reset() {
            net = prior();
            history = [];
            try {
                storage?.removeItem(STORAGE_KEY);
            } catch {
                // nothing to remove
            }
        },
        get history() {
            return history;
        }
    };
}
