// Scoping arithmetic for the worked example project: a bicycle speed display that times one pulse per wheel turn.
export const periodForSpeed = (circumferenceM, kmh) => circumferenceM / (kmh / 3.6);
export const speedKmh = (circumferenceM, periodS) => (circumferenceM / periodS) * 3.6;
// Worst-case timing error of a timer that ticks every tickS seconds, as a percentage of the period measured.
export const errorPercent = (tickS, periodS) => (tickS / periodS) * 100;
export const maxTick = (periodS, errPercent) => (periodS * errPercent) / 100;
export const sum = (xs) => xs.reduce((a, b) => a + b, 0);
// Scale estimates by how much past similar work overran its estimate.
export const scaled = (hours, factor) => sum(hours) * factor;
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
