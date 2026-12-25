// GPIO input helpers: active-low buttons with pull-ups, and counting presses from a sampled signal.
// A signal is a string of samples, one per millisecond: "1" is high (not pressed with a pull-up), "0" is low (pressed).
export const pullupCurrent = (volts, ohms) => volts / ohms;
export const ledCurrent = (supply, ledDrop, ohms) => (supply - ledDrop) / ohms;

// A single press with contact bounce: it settles low after bouncing, then releases with a little bounce.
export const BOUNCY_PRESS = "1111" + "0101001" + "0".repeat(40) + "10110" + "1".repeat(20);

export const fallingEdges = (signal) => {
    let n = 0;
    for (let i = 1; i < signal.length; i++) if (signal[i - 1] === "1" && signal[i] === "0") n++;
    return n;
};

// Debounce by sample counting: the accepted state changes only after `needed` equal samples in a row.
export function debounce(signal, needed) {
    let accepted = signal[0];
    let run = 1;
    let last = signal[0];
    let presses = 0;
    const log = [];
    for (let i = 1; i < signal.length; i++) {
        run = signal[i] === last ? run + 1 : 1;
        last = signal[i];
        if (run >= needed && signal[i] !== accepted) {
            accepted = signal[i];
            if (accepted === "0") presses++;
            log.push({ t: i, state: accepted });
        }
    }
    return { presses, log };
}

export const bounceCount = (signal) => fallingEdges(signal);
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
