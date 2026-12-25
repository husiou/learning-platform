// Timer, PWM and ADC arithmetic for a generic microcontroller.
export const tickHz = (clockHz, prescaler) => clockHz / prescaler;
// A timer that counts 0..top and wraps has top + 1 counts per period.
export const periodSeconds = (clockHz, prescaler, top) => (top + 1) / tickHz(clockHz, prescaler);
export const pwmHz = (clockHz, prescaler, top) => 1 / periodSeconds(clockHz, prescaler, top);
export const duty = (compare, top) => compare / (top + 1);
export const average = (dutyFraction, vcc) => dutyFraction * vcc;
// The PWM pin is high while the counter is below the compare value.
export const waveform = (compare, top, periods = 2) => {
    const out = [];
    for (let p = 0; p < periods; p++) for (let c = 0; c <= top; c++) out.push(c < compare ? 1 : 0);
    return out;
};
export const adcSteps = (bits) => 2 ** bits;
export const lsb = (vref, bits) => vref / adcSteps(bits);
export const adcCode = (volts, vref, bits) => Math.min(adcSteps(bits) - 1, Math.max(0, Math.floor(volts / lsb(vref, bits))));
export const codeToVolts = (code, vref, bits) => code * lsb(vref, bits);
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
