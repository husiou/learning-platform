// Bit operations on unsigned values of a chosen width (up to 32 bits), as C does them on unsigned types.
const mask = (bits) => (bits >= 32 ? 0xffffffff : 2 ** bits - 1);

export const and = (a, b) => (a & b) >>> 0;
export const or = (a, b) => (a | b) >>> 0;
export const xor = (a, b) => (a ^ b) >>> 0;
export const not = (a, bits) => (~a & mask(bits)) >>> 0;
export const shl = (a, n, bits) => ((a << n) & mask(bits)) >>> 0; // bits shifted past the top are lost
export const shr = (a, n) => a >>> n; // unsigned: zeros come in at the top

export const setBit = (x, i) => or(x, 1 << i);
export const clearBit = (x, bits, i) => and(x, not(1 << i, bits));
export const toggleBit = (x, i) => xor(x, 1 << i);
export const testBit = (x, i) => (x >>> i) & 1;

// Take `width` bits starting at bit `low`: shift down, then mask.
export const field = (x, low, width) => ((x >>> low) & mask(width)) >>> 0;

export const binary = (x, bits) => x.toString(2).padStart(bits, "0");

// Pack four octets into one 32-bit number, first octet on top.
export const packIp = (a, b, c, d) => ((a << 24) | (b << 16) | (c << 8) | d) >>> 0;
export const unpackIp = (n) => [field(n, 24, 8), field(n, 16, 8), field(n, 8, 8), field(n, 0, 8)];
