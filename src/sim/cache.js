// A tiny direct-mapped cache, to count hits and misses for an access pattern.
// Addresses here are word numbers (0, 1, 2, ...). A cache line holds `lineWords` neighbouring words and
// there are `lines` lines. Word a lives in block floor(a / lineWords); a block can only go in line block % lines.
export function simulate({ lines, lineWords }, addresses) {
    const tags = new Array(lines).fill(null);
    return addresses.map((a) => {
        const block = Math.floor(a / lineWords);
        const line = block % lines;
        const hit = tags[line] === block;
        tags[line] = block;
        return { address: a, line, hit };
    });
}

export const hits = (results) => results.filter((r) => r.hit).length;
export const missRate = (results) => 1 - hits(results) / results.length;

// Average memory access time: the hit time, plus how often we miss times the extra cost of a miss.
export function amat(hitNs, missRate, penaltyNs) {
    return hitNs + missRate * penaltyNs;
}

export const CACHE = { lines: 4, lineWords: 4 };
export const SEQUENTIAL = Array.from({ length: 16 }, (_, i) => i);
export const STRIDED = [0, 4, 8, 12, 0, 4, 8, 12];
export const CLASH = [0, 16, 0, 16];

// A set-associative cache with least-recently-used replacement. `ways` lines make up one set, and a block may go in
// any line of its set. With ways = 1 this is the direct-mapped cache above; with ways = lines, any block can go anywhere.
export function simulateSets({ lines, lineWords, ways }, addresses) {
    const sets = lines / ways;
    const table = Array.from({ length: sets }, () => []); // each set lists blocks, least recently used first
    return addresses.map((a) => {
        const block = Math.floor(a / lineWords);
        const set = block % sets;
        const row = table[set];
        const at = row.indexOf(block);
        const hit = at !== -1;
        if (hit) row.splice(at, 1);
        else if (row.length === ways) row.shift();
        row.push(block);
        return { address: a, set, hit };
    });
}
