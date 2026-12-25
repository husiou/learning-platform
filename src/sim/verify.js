// Evidence helpers for the worked example (a bicycle speed display with a 1 ms timer tick and a 2.1 m wheel).
export const WHEEL = 2.1;
export const TICK = 0.001;
export const TIMEOUT_S = 3;
export const periodS = (kmh) => WHEEL / (kmh / 3.6);
// What the display shows: the period is measured in whole ticks, and no pulse within the timeout reads as zero.
export const displayed = (kmh) => {
    const period = periodS(kmh);
    if (period > TIMEOUT_S) return 0;
    const ticks = Math.round(period / TICK);
    return (WHEEL / (ticks * TICK)) * 3.6;
};
export const errorPct = (kmh) => ((displayed(kmh) - kmh) / kmh) * 100;
export const withinCriterion = (kmh, limitPct = 1) => Math.abs(errorPct(kmh)) <= limitPct;
// The slowest speed that still produces a reading before the timeout.
export const minReadable = () => (WHEEL / TIMEOUT_S) * 3.6;
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
