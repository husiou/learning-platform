import { describe, expect, it } from "vitest";
import { uartI2cAndSpi as lesson } from "../src/courses/intro-electronics/lessons/uart-i2c-and-spi.js";
import { spiSeconds, round, uartBytesPerSecond, uartFrame, uartSeconds } from "../src/sim/serial.js";

const blocks = lesson.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 7 lesson 5 (UART, I2C and SPI): every number checked", () => {
    it("the UART frame for A, and the byte rate", () => {
        expect(uartFrame(0x41).join("")).toBe("0100000101");
        expect(uartFrame(0x41).length).toBe(10);
        expect(uartBytesPerSecond(9600)).toBe(Number(find("uart-bytes").answers[0]));
    });

    it("uart-trace for the 6-byte message", () => {
        expect("hello\n".length).toBe(6);
        for (const row of find("uart-trace").rows) {
            const baud = Number(row[0]);
            expect(Number(answerOf(row[1])), `Bps ${baud}`).toBe(uartBytesPerSecond(baud));
            expect(Number(answerOf(row[2])), `ms ${baud}`).toBe(round(uartSeconds(baud, 6) * 1000, 2));
        }
    });

    it("spi-trace", () => {
        for (const row of find("spi-trace").rows) {
            const bytes = Number(row[0]);
            expect(Number(answerOf(row[1])), `1MHz ${bytes}`).toBeCloseTo(spiSeconds(1e6, bytes) * 1e6, 9);
            expect(Number(answerOf(row[2])), `8MHz ${bytes}`).toBeCloseTo(spiSeconds(8e6, bytes) * 1e6, 9);
        }
    });
});
