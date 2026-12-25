// Sinusoidal steady state: RMS, reactance, series impedance, first-order filters and series resonance.
export const rmsOfPeak = (peak) => peak / Math.SQRT2;
export const peakOfRms = (rms) => rms * Math.SQRT2;
export const period = (hz) => 1 / hz;
export const omega = (hz) => 2 * Math.PI * hz;
export const reactanceC = (hz, farads) => 1 / (omega(hz) * farads);
export const reactanceL = (hz, henries) => omega(hz) * henries;
// Series R with a reactance X (positive for an inductor, negative for a capacitor).
export const magnitude = (r, x) => Math.hypot(r, x);
export const phaseDeg = (r, x) => (Math.atan2(x, r) * 180) / Math.PI;
export const cutoff = (ohms, farads) => 1 / (2 * Math.PI * ohms * farads);
// Gain of an RC low-pass (output across C).
export const lowpassGain = (hz, ohms, farads) => 1 / Math.sqrt(1 + (hz / cutoff(ohms, farads)) ** 2);
export const resonance = (henries, farads) => 1 / (2 * Math.PI * Math.sqrt(henries * farads));
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
