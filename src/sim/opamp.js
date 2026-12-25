// Op-amp amplifier helpers with negative feedback.
export const invertingGain = (rf, rin) => -rf / rin;
export const nonInvertingGain = (rf, rg) => 1 + rf / rg;
// Output clips when it would go past the supply rails minus the swing loss.
export const clip = (volts, rail = 10.5) => Math.max(-rail, Math.min(rail, volts));
export const output = (vin, gain, rail = 10.5) => clip(vin * gain, rail);
// Closed-loop bandwidth of a voltage-feedback amp: gain-bandwidth product divided by the gain magnitude.
export const bandwidth = (gbwHz, gain) => gbwHz / Math.abs(gain);
export const inputCurrent = (vin, rin) => vin / rin;
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
