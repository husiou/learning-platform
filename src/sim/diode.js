// Diode helpers. The constant-drop model treats a conducting silicon diode as a fixed forward drop (about 0.7 V).
export const VF = 0.7;
export const seriesCurrent = (supply, ohms, drop = VF) => Math.max(0, (supply - drop) / ohms);
export const resistorPower = (amps, ohms) => amps * amps * ohms;
export const diodePower = (amps, drop = VF) => amps * drop;
export const peakOfRms = (rms) => rms * Math.SQRT2;
// Peak output of a rectifier after `drops` diode drops in the conducting path (1 for half-wave, 2 for a bridge).
export const rectifiedPeak = (rmsIn, drops) => peakOfRms(rmsIn) - drops * VF;
// Smallest series resistor that keeps the current at or under a limit.
export const minResistor = (supply, amps, drop = VF) => (supply - drop) / amps;
// Shockley equation, used only to draw the curve.
export const shockley = (v, is = 1e-12, n = 1.5, vt = 0.02585) => is * (Math.exp(v / (n * vt)) - 1);
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
