// Helpers for how C stores whole numbers: fixed widths that wrap, and the bytes they occupy in memory.
export const range = (bits, signed) => (signed ? { min: -(2 ** (bits - 1)), max: 2 ** (bits - 1) - 1 } : { min: 0, max: 2 ** bits - 1 });

export function wrapUnsigned(value, bits) {
    const size = 2 ** bits;
    return ((value % size) + size) % size;
}

// The result of squeezing a number into a signed type of this width, as two's complement hardware does it.
export function wrapSigned(value, bits) {
    const u = wrapUnsigned(value, bits);
    return u >= 2 ** (bits - 1) ? u - 2 ** bits : u;
}

// The bytes of a value of this width, as two-digit hex, in the order they sit at increasing addresses.
export function bytesOf(value, bits, littleEndian = true) {
    let u = wrapUnsigned(value, bits);
    const out = [];
    for (let i = 0; i < bits / 8; i++) {
        out.push((u % 256).toString(16).padStart(2, "0"));
        u = Math.floor(u / 256);
    }
    return littleEndian ? out : out.reverse();
}

// Storage durations: where an object lives and how long.
export const STORAGE = {
    static: { where: "static data", lifetime: "the whole run of the program" },
    stack: { where: "the stack", lifetime: "until the function returns" },
    heap: { where: "the heap", lifetime: "until it is freed" }
};
