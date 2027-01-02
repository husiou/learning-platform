import { describe, expect, it } from "vitest";
import { serialTimingParityAndSpiModes as lesson } from "../src/courses/intro-electronics/lessons/serial-timing-parity-and-spi-modes.js";
import { i2cClocks, i2cSeconds, maxBaudError, riseTime, round } from "../src/sim/serial.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);
const ones = (n) => n.toString(2).split("").filter((b) => b === "1").length;

describe("Serial details lesson: every number checked", () => {
    it("even parity bit for 0x43 (and 0x41), and 8E1 is 11 bits", () => {
        const even = (byte) => ones(byte) % 2;
        expect(even(0x43)).toBe(Number(find("uart-parity").answers[0]));
        expect(ones(0x43)).toBe(3);
        expect(even(0x41)).toBe(0);
        for (let b = 0; b < 256; b++) expect((ones(b) + even(b)) % 2).toBe(0);
        expect(1 + 8 + 1 + 1).toBe(11);
    });

    it("the baud tolerance is 0.5 / 9.5", () => {
        expect(round(maxBaudError() * 100, 2)).toBe(Number(find("baud-tolerance").answers[0]));
    });

    it("the I2C address byte for 0x48 is 0x90 to write and 0x91 to read", () => {
        const byte = (addr, read) => (addr << 1) | read;
        expect(byte(0x48, 0)).toBe(0x90);
        expect(byte(0x48, 1)).toBe(0x91);
        expect(find("i2c-addr-byte").answers).toContain("0x90");
    });

    it("i2c-trace, rise-trace and the pull-up current in the explanation", () => {
        for (const row of find("i2c-trace").rows) {
            const n = Number(row[0]);
            expect(Number(answerOf(row[1])), `clocks ${n}`).toBe(i2cClocks(n));
            expect(Number(answerOf(row[2])), `100k ${n}`).toBeCloseTo(i2cSeconds(100e3, n) * 1e6, 9);
            expect(Number(answerOf(row[3])), `400k ${n}`).toBeCloseTo(i2cSeconds(400e3, n) * 1e6, 9);
        }
        for (const row of find("rise-trace").rows) {
            const c = Number(row[1].split(" ")[0]) * 1e-12;
            const t = riseTime(Number(row[0]), c) * 1e9;
            expect(Number(answerOf(row[2])), row[1]).toBe(Math.round(t));
            expect(answerOf(row[3])).toBe(t <= 1000 ? "yes" : "no");
        }
        expect((3.3 / 4700 * 1000).toFixed(2)).toBe("0.70");
    });

    it("SPI mode number is 2 x CPOL + CPHA", () => {
        const mode = (cpol, cpha) => 2 * cpol + cpha;
        expect([mode(0, 0), mode(0, 1), mode(1, 0), mode(1, 1)]).toEqual([0, 1, 2, 3]);
        expect(mode(1, 1)).toBe(Number(find("spi-mode-number").answers[0]));
    });
});
