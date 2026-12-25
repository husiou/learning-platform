// First-order transients. A capacitor or inductor changes its value smoothly toward a final value:
//   v(t) = final + (start - final) * e^(-t / tau)
// tau = R * C for an RC circuit and L / R for an RL circuit.
export const tauRC = (ohms, farads) => ohms * farads;
export const tauRL = (henries, ohms) => henries / ohms;

export const response = (start, final, tau, t) => final + (start - final) * Math.exp(-t / tau);

// Fraction of the way to the final value after t.
export const fractionDone = (tau, t) => 1 - Math.exp(-t / tau);

// How long to get a given fraction of the way (0 to 1).
export const timeToFraction = (tau, fraction) => -tau * Math.log(1 - fraction);

export const round = (x, places = 2) => Math.round(x * 10 ** places) / 10 ** places;
