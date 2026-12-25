// "Debounce lab" lesson: pure logic. The learner chooses how many equal samples must agree before the input is believed,
// and watches the same bouncy button press (sampled once a millisecond) get counted. Uses the lesson's own sim/gpio.js.
import { BOUNCY_PRESS, debounce } from "../sim/gpio.js";

export const SIGNAL = BOUNCY_PRESS;
export const N_VALUES = [1, 2, 3, 5, 10, 20, 30, 45];
export const START = { n: 3, goal: 0 }; // N = 5

export const waitOf = (state) => N_VALUES[state.n];

export function outcome(state) {
    const result = debounce(SIGNAL, waitOf(state));
    const log = result.log;
    const released = log.length > 0 && log.at(-1).state === "1" && log.some((e) => e.state === "0");
    return { presses: result.presses, released, log };
}

const smallestOne = (state) => {
    const ok = (n) => {
        const o = outcome({ ...state, n });
        return o.presses === 1 && o.released;
    };
    return ok(state.n) && (state.n === 0 || !ok(state.n - 1));
};

export const GOALS = [
    { id: "many", prompt: "Make the lab count more than one press, even though the button was pressed once.", test: (s) => outcome(s).presses > 1 },
    { id: "smallest", prompt: "Find the smallest wait that counts exactly one press and notices the release.", test: smallestOne },
    { id: "stuck", prompt: "Find a wait that counts the press but never notices the release, so the button looks stuck down.", test: (s) => { const o = outcome(s); return o.presses === 1 && !o.released; } },
    { id: "missed", prompt: "Find a wait so long that the press is missed completely.", test: (s) => outcome(s).presses === 0 }
];

export const isDone = (state) => state.goal >= GOALS.length;
export const meets = (state) => GOALS[state.goal].test(state);

export function step(state, direction) {
    return { ...state, n: Math.min(N_VALUES.length - 1, Math.max(0, state.n + direction)) };
}

export function check(state) {
    const goal = GOALS[state.goal];
    if (!goal.test(state)) {
        const o = outcome(state);
        const hints = {
            many: `With a wait of ${waitOf(state)} the lab counts ${o.presses}. Try waiting for fewer samples, so bounces get through.`,
            smallest: o.presses === 1 && o.released ? "That works, but a smaller wait works too. Go lower until it stops counting one press." : `With a wait of ${waitOf(state)} the lab counts ${o.presses} press${o.presses === 1 ? "" : "es"}. You want exactly one, and the release noticed.`,
            stuck: "The wait must be longer than the 20 samples the line stays high after release, but shorter than the press. Try the 30 sample wait.",
            missed: "The press only lasts about 40 samples once the bouncing stops. Wait for longer than that."
        };
        return { passed: false, message: hints[goal.id] };
    }
    const messages = {
        many: "Yes. The bounces each look like a press when nothing is waited out, so one press is counted several times.",
        smallest: "Right: just long enough to ride out the bounce. In real life, leave a margin (10 to 20 ms).",
        stuck: "Yes. The release also bounces, but the line only stays high for 20 samples, less than the wait, so the release is never believed.",
        missed: "Yes. A wait longer than the press itself throws the press away. The wait has to fit between the bounce and the shortest real press."
    };
    return { passed: true, message: messages[goal.id] };
}

export const advance = (state) => ({ ...state, goal: state.goal + 1 });

export function nextStep(state) {
    if (isDone(state)) return { type: "done" };
    if (meets(state)) return { type: "check" };
    const seen = new Set([state.n]);
    const queue = [{ s: state, first: null }];
    while (queue.length) {
        const { s, first } = queue.shift();
        for (const direction of [1, -1]) {
            const n = step(s, direction);
            if (seen.has(n.n)) continue;
            seen.add(n.n);
            const f = first || { type: "press", direction };
            if (GOALS[state.goal].test(n)) return f;
            queue.push({ s: n, first: f });
        }
    }
    return { type: "check" };
}
