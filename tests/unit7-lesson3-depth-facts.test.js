import { describe, expect, it } from "vitest";
import { uartI2cAndSpi as lesson } from "../src/courses/intro-electronics/lessons/uart-i2c-and-spi.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const ones = (n) => n.toString(2).split("").filter((b) => b === "1").length;

describe("Unit 7 lesson 3: the added protocol details", () => {
    it("even parity bit for 0x43 (and 0x41 as in the explanation)", () => {
        const even = (byte) => ones(byte) % 2;
        expect(even(0x43)).toBe(Number(find("uart-parity").answers[0]));
        expect(ones(0x43)).toBe(3);
        expect(even(0x41)).toBe(0);
        // the data plus parity bit always has an even number of ones
        for (let b = 0; b < 256; b++) expect((ones(b) + even(b)) % 2).toBe(0);
    });

    it("8E1 is 11 bits per byte", () => {
        expect(1 + 8 + 1 + 1).toBe(11);
    });

    it("the I2C address byte for 0x48 is 0x90 to write and 0x91 to read", () => {
        const byte = (addr, read) => (addr << 1) | read;
        expect(byte(0x48, 0)).toBe(0x90);
        expect(byte(0x48, 1)).toBe(0x91);
        expect(find("i2c-addr-byte").answers).toContain("0x90");
    });

    it("the pull-up current is 3.3 V over 4.7 kΩ, about 0.70 mA", () => {
        expect((3.3 / 4700 * 1000).toFixed(2)).toBe(find("i2c-pullup-current").answers[0]);
    });

    it("SPI mode number is 2 x CPOL + CPHA", () => {
        const mode = (cpol, cpha) => 2 * cpol + cpha;
        expect([mode(0, 0), mode(0, 1), mode(1, 0), mode(1, 1)]).toEqual([0, 1, 2, 3]);
        expect(mode(1, 1)).toBe(Number(find("spi-mode-number").answers[0]));
    });
});
