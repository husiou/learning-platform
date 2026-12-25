// N-channel enhancement MOSFET used as a switch.
export const vds = (amps, rdsOn) => amps * rdsOn;
export const conductionLoss = (amps, rdsOn) => amps * amps * rdsOn;
// Fully on and acting like a resistor (ohmic region) when Vds is below Vgs - Vth.
export const isOhmic = (vdsVolts, vgs, vth) => vgs > vth && vdsVolts < vgs - vth;
export const overdrive = (vgs, vth) => Math.max(0, vgs - vth);
export const gateTau = (rg, cg) => rg * cg;
export const gateSettle = (rg, cg) => 5 * gateTau(rg, cg);
export const pulldownCurrent = (volts, ohms) => volts / ohms;
export const periodSeconds = (hz) => 1 / hz;
export const round = (x, places = 2) => Math.round(x * 10 ** places) / 10 ** places;
