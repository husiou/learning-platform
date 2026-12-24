import { describe, expect, it } from "vitest";
import { registersAndCounters } from "../src/courses/intro-electronics/registers-and-counters.js";
import { counterStep, registerStep, shiftStep } from "../src/sim/sequential.js";

const blocks = registersAndCounters.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

describe("Unit 2 lesson 2: every worked answer checked against the simulator", () => {
    it("register-trace", () => {
        let state = { value: 0 };
        for (const row of find("register-trace").rows) {
            state = registerStep(state, { reset: Number(row[1]), enable: Number(row[2]), d: Number(row[3]) });
            expect(Number(answerOf(row[4])), `edge ${row[0]}`).toBe(state.value);
        }
    });

    it("shift-trace", () => {
        let bits = [0, 0, 0, 0];
        for (const row of find("shift-trace").rows) {
            bits = shiftStep(bits, Number(row[1]));
            expect(answerOf(row[2]), `edge ${row[0]}`).toBe(bits.join(""));
        }
    });

    it("counter-trace", () => {
        let state = { value: 0 };
        for (const row of find("counter-trace").rows) {
            state = counterStep(state, { reset: Number(row[1]), enable: Number(row[2]) }, 2);
            expect(Number(answerOf(row[3])), `edge ${row[0]}`).toBe(state.value);
        }
    });

    it("the typed answers: states, rollover, maximum, divider, delay", () => {
        expect(2 ** 3).toBe(Number(find("counter-states").answers[0]));
        expect(counterStep({ value: 7 }, {}, 3).value).toBe(Number(find("counter-rollover").answers[0]));
        expect(2 ** 2 - 1).toBe(Number(find("mistake-max").answers[0]));
        expect(8 / 2 ** 2).toBe(Number(find("divider").answers[0]));
        expect(Number(find("shift-delay").answers[0])).toBe(5);
    });

    it("shifting right divides by 2: 1101 (13) becomes 0110 (6)", () => {
        const value = (b) => parseInt(b.join(""), 2);
        const shifted = shiftStep([1, 1, 0, 1], 0);
        expect(value([1, 1, 0, 1])).toBe(13);
        expect(value(shifted)).toBe(6);
        for (let n = 0; n < 16; n++) {
            const bits = [8, 4, 2, 1].map((w) => (n & w ? 1 : 0));
            expect(value(shiftStep(bits, 0))).toBe(Math.floor(n / 2));
        }
    });

    it("a counter bit toggles exactly when all the bits below it are 1", () => {
        for (let n = 3; n <= 4; n++) {
            let state = { value: 0 };
            for (let i = 0; i < 2 ** n * 2; i++) {
                const before = state.value;
                state = counterStep(state, {}, n);
                for (let k = 0; k < n; k++) {
                    const lowerAllOnes = (before & (2 ** k - 1)) === 2 ** k - 1;
                    const toggled = ((before >> k) & 1) !== ((state.value >> k) & 1);
                    expect(toggled, `${n} bits, ${before}->${state.value}, bit ${k}`).toBe(lowerAllOnes);
                }
            }
        }
    });

    it("bit k of an n-bit counter rises once every 2^(k+1) edges, so its frequency is the clock divided by 2^(k+1)", () => {
        const bits = 4;
        const edges = 2 ** bits * 4;
        for (let k = 0; k < bits; k++) {
            let state = { value: 0 };
            let rises = 0;
            for (let i = 0; i < edges; i++) {
                const before = (state.value >> k) & 1;
                state = counterStep(state, {}, bits);
                if (before === 0 && ((state.value >> k) & 1) === 1) {
                    rises++;
                }
            }
            expect(rises, `bit ${k}`).toBe(edges / 2 ** (k + 1));
        }
        expect(16 / 2 ** (3 + 1)).toBe(1); // Q3 of a 16 MHz-clocked counter is 1 MHz
    });
});
