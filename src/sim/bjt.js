// BJT switch helpers. A saturated switch is designed with a "forced beta": the base gets IC / forcedBeta,
// much more than the datasheet gain would need, so the transistor is driven hard on.
export const VBE = 0.7;
export const VCE_SAT = 0.2;
export const baseCurrent = (ic, forcedBeta) => ic / forcedBeta;
export const baseResistor = (vin, ib, vbe = VBE) => (vin - vbe) / ib;
export const loadCurrent = (supply, rload, vce = VCE_SAT) => (supply - vce) / rload;
export const power = (volts, amps) => volts * amps;
// Collector current if the transistor is left half on, dropping `vce` volts.
export const partlyOn = (supply, rload, vce) => ({ ic: (supply - vce) / rload, watts: ((supply - vce) / rload) * vce });
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
