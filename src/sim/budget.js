// Design budgets for the worked example (a coin-cell bicycle speed display).
// Average current of something that is active for a short time each period and asleep the rest.
export const averageMilliamps = (activeMa, activeMs, sleepMa, periodMs) => (activeMa * activeMs + sleepMa * (periodMs - activeMs)) / periodMs;
export const batteryHours = (capacityMah, loadMa) => capacityMah / loadMa;
export const days = (hours) => hours / 24;
// Share of the processor's time used when each event costs `workMs` and events arrive every `periodMs`.
export const loadPercent = (workMs, periodMs) => (workMs / periodMs) * 100;
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
