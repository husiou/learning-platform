// Address arithmetic and struct layout, as C does it on most computers.

// Pointer arithmetic: adding n to a pointer moves it n ELEMENTS, so the address changes by n * element size.
export function addressOf(base, elementSize, index) {
    return base + index * elementSize;
}

const alignUp = (n, to) => Math.ceil(n / to) * to;

// Lays out a struct: each field goes at the next offset that is a multiple of its alignment,
// and the whole struct is padded to a multiple of its largest alignment.
// Fields look like { name, size, align }.
export function layout(fields) {
    let offset = 0;
    let widest = 1;
    const placed = fields.map((f) => {
        offset = alignUp(offset, f.align);
        const at = offset;
        offset += f.size;
        widest = Math.max(widest, f.align);
        return { ...f, offset: at };
    });
    return { fields: placed, size: alignUp(offset, widest), padding: alignUp(offset, widest) - fields.reduce((s, f) => s + f.size, 0) };
}

export const CHAR = (name) => ({ name, size: 1, align: 1 });
export const INT = (name) => ({ name, size: 4, align: 4 });
export const DOUBLE = (name) => ({ name, size: 8, align: 8 });
