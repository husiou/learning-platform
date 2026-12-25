// "PWM lab" lesson: pure logic. The learner sets the prescaler, the top value and the duty cycle of a timer on a 16 MHz clock
// and reads off the PWM frequency and the average voltage. The numbers come from the lesson's own sim/pwm.js.
import { average, duty, pwmHz, tickHz } from "../sim/pwm.js";

export const CLOCK_HZ = 16_000_000;
export const VCC = 5;
export const PRESCALERS = [8, 64, 256, 1024];
export const TOPS = [9, 49, 99, 249, 499, 999]; // top + 1 is 10, 50, 100, 250, 500, 1000, so every duty step is a whole number of counts
export const DUTIES = [10, 20, 30, 40, 50, 60, 70, 80, 90];
export const START = { p: 2, t: 2, d: 4, goal: 0 }; // prescaler 256, top 99, duty 50%

const LISTS = { p: PRESCALERS, t: TOPS, d: DUTIES };
export const prescaler = (s) => PRESCALERS[s.p];
export const top = (s) => TOPS[s.t];
export const dutyPercent = (s) => DUTIES[s.d];
export const compare = (s) => (DUTIES[s.d] * (TOPS[s.t] + 1)) / 100;
export const tick = (s) => tickHz(CLOCK_HZ, prescaler(s));
export const frequency = (s) => pwmHz(CLOCK_HZ, prescaler(s), top(s));
export const volts = (s) => average(duty(compare(s), top(s)), VCC);

export const GOALS = [
    { id: "khz", prompt: "Make the PWM run at exactly 1 kHz.", test: (s) => Math.abs(frequency(s) - 1000) < 1e-6 },
    { id: "dim", prompt: "Dim the LED so its average voltage is 1.5 V on the 5 V supply.", test: (s) => Math.abs(volts(s) - 1.5) < 1e-9 },
    { id: "fast", prompt: "Make a PWM of 20 kHz or more (above hearing) at 50% duty.", test: (s) => frequency(s) >= 20000 && dutyPercent(s) === 50 },
    { id: "slow", prompt: "Find the slowest PWM this timer can make (under 16 Hz).", test: (s) => frequency(s) < 16 }
];

export const isDone = (s) => s.goal >= GOALS.length;
export const meets = (s) => GOALS[s.goal].test(s);

export function step(state, which, direction) {
    const next = Math.min(LISTS[which].length - 1, Math.max(0, state[which] + direction));
    return { ...state, [which]: next };
}

export function check(state) {
    const goal = GOALS[state.goal];
    if (!goal.test(state)) {
        const f = frequency(state);
        const hz = f >= 1000 ? `${Number((f / 1000).toFixed(2))} kHz` : `${Number(f.toFixed(1))} Hz`;
        const hints = {
            khz: `Yours runs at ${hz}. The period is (top + 1) ticks, and a tick lasts prescaler / 16 MHz. For 1 ms you need (top + 1) x prescaler = 16,000.`,
            dim: `The average is duty x supply. Yours is ${Number(volts(state).toFixed(2))} V (${dutyPercent(state)}% of 5 V). What duty gives 1.5 V?`,
            fast: `Yours is ${hz} at ${dutyPercent(state)}%. A high frequency needs a small prescaler and a small top value, and the duty must be 50%.`,
            slow: `Yours is ${hz}. The slowest timer has the biggest prescaler and the biggest top value.`
        };
        return { passed: false, message: hints[goal.id] };
    }
    const messages = {
        khz: "Yes: 16 MHz / 64 = 250 kHz ticks, 250 ticks per period gives 1 ms. Only prescaler 64 with top 249 makes exactly 1 kHz here.",
        dim: "Yes: the average voltage is the duty cycle times the supply, 30% x 5 V = 1.5 V. Changing the duty never changes the frequency.",
        fast: "Yes: a smaller prescaler and a smaller top make the timer wrap faster. Above 20 kHz you cannot hear it, but each period has fewer counts, so the duty has coarser steps.",
        slow: "Yes: prescaler 1024 and top 999 give 15.6 Hz, the slowest here. A slower timer needs a longer counter or a slower clock."
    };
    return { passed: true, message: messages[goal.id] };
}

export const advance = (state) => ({ ...state, goal: state.goal + 1 });

export function nextStep(state) {
    if (isDone(state)) return { type: "done" };
    if (meets(state)) return { type: "check" };
    const key = (s) => `${s.p},${s.t},${s.d}`;
    const seen = new Set([key(state)]);
    const queue = [{ s: state, first: null }];
    while (queue.length) {
        const { s, first } = queue.shift();
        for (const which of ["p", "t", "d"]) {
            for (const direction of [1, -1]) {
                const n = step(s, which, direction);
                if (seen.has(key(n))) continue;
                seen.add(key(n));
                const f = first || { type: "press", which, direction };
                if (GOALS[state.goal].test(n)) return f;
                queue.push({ s: n, first: f });
            }
        }
    }
    return { type: "check" };
}

export const hzLabel = (f) => (f >= 1000 ? `${Number((f / 1000).toFixed(2))} kHz` : `${Number(f.toFixed(1))} Hz`);
