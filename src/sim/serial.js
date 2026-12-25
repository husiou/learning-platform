// Serial interface arithmetic: UART frames, I2C transaction length and SPI transfer time.
// UART 8N1 frame: one start bit (low), eight data bits least significant first, one stop bit (high).
export const uartFrame = (byte) => {
    const bits = [0];
    for (let i = 0; i < 8; i++) bits.push((byte >> i) & 1);
    bits.push(1);
    return bits;
};
export const FRAME_BITS = 10;
export const uartBytesPerSecond = (baud, frameBits = FRAME_BITS) => baud / frameBits;
export const uartSeconds = (baud, bytes, frameBits = FRAME_BITS) => (bytes * frameBits) / baud;
// The receiver samples mid-bit, so it reaches the middle of the stop bit after 9.5 bit times.
export const maxBaudError = (frameBits = FRAME_BITS) => 0.5 / (frameBits - 0.5);
// I2C: the address byte and every data byte are each 8 bits plus an acknowledge bit, so 9 clocks each.
export const i2cClocks = (dataBytes) => 9 * (1 + dataBytes);
export const i2cSeconds = (clockHz, dataBytes) => i2cClocks(dataBytes) / clockHz;
// Rise time of an I2C line pulled up by a resistor to the supply, 30% to 70%.
export const riseTime = (ohms, farads) => 0.8473 * ohms * farads;
export const spiSeconds = (clockHz, bytes) => (bytes * 8) / clockHz;
export const round = (x, places = 1) => Math.round(x * 10 ** places) / 10 ** places;
