// DC circuit helpers: Ohm's law, power, series and parallel resistance, and the voltage divider.
// Units: volts, amps, ohms, watts.
export const current = (volts, ohms) => volts / ohms;
export const voltage = (amps, ohms) => amps * ohms;
export const resistance = (volts, amps) => volts / amps;
export const power = (volts, amps) => volts * amps;

export const series = (...rs) => rs.reduce((a, b) => a + b, 0);
export const parallel = (...rs) => 1 / rs.reduce((a, r) => a + 1 / r, 0);

// Two resistors in series across vin; the output is taken across r2.
export const divider = (vin, r1, r2) => (vin * r2) / (r1 + r2);

// A resistor in series with an LED: the resistor drops what the LED does not.
export const ledResistor = (supply, ledDrop, amps) => (supply - ledDrop) / amps;

export const round = (x, places = 3) => Math.round(x * 10 ** places) / 10 ** places;
