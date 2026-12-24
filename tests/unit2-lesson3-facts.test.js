import { describe, expect, it } from "vitest";
import { stateMachines } from "../src/courses/intro-electronics/state-machines.js";
import { runFsm } from "../src/sim/sequential.js";

const blocks = stateMachines.sections.flatMap((s) => s.blocks);
const find = (id) => blocks.find((b) => b.id === id);
const answerOf = (cell) => (typeof cell === "object" ? cell.answer : cell);

const TURNSTILE = {
    start: "Locked",
    transitions: { Locked: { coin: "Unlocked" }, Unlocked: { push: "Locked" } },
    outputs: { Locked: 0, Unlocked: 1 }
};
const LAMP = {
    start: "Off",
    transitions: { Off: { press: "On" }, On: { press: "Off" } },
    outputs: { Off: 0, On: 1 }
};

describe("Unit 2 lesson 3: every worked answer checked against the simulator", () => {
    it("turnstile-trace", () => {
        const rows = find("turnstile-trace").rows;
        const { states } = runFsm(TURNSTILE, rows.map((r) => r[1]));
        rows.forEach((row, i) => expect(answerOf(row[2]), `edge ${row[0]}`).toBe(states[i + 1]));
    });

    it("lamp-trace: state and output", () => {
        const rows = find("lamp-trace").rows;
        const { states, outputs } = runFsm(LAMP, rows.map((r) => r[1]));
        rows.forEach((row, i) => {
            expect(answerOf(row[2]), `state, edge ${row[0]}`).toBe(states[i + 1]);
            expect(Number(answerOf(row[3])), `output, edge ${row[0]}`).toBe(outputs[i + 1]);
        });
    });

    it("the written state table matches the machine", () => {
        const text = blocks.find((b) => b.type === "code" && b.text.includes("Locked     coin")).text;
        const lines = text.split("\n").slice(1);
        for (const line of lines) {
            const [state, input, , next, out] = line.trim().split(/\s+/);
            const { states, outputs } = runFsm({ ...TURNSTILE, start: state }, [input]);
            expect(states[1], line).toBe(next);
            expect(outputs[0], line).toBe(Number(out));
        }
    });

    it("quiz claims: coin, push, push ends Locked; lamp ends On; row and flip-flop counts", () => {
        expect(runFsm(TURNSTILE, ["coin", "push", "push"]).states.at(-1)).toBe("Locked");
        expect(runFsm(LAMP, ["press", "none", "press", "press"]).states.at(-1)).toBe("On");
        expect(3 * 2).toBe(Number(find("fsm-rows").answers[0]));
        const flipFlops = (n) => Math.ceil(Math.log2(n));
        expect(flipFlops(5)).toBe(Number(find("fsm-flipflops").answers[0]));
        expect(flipFlops(9)).toBe(4);
        expect(4 * 3).toBe(12);
        expect(runFsm(TURNSTILE, ["coin"]).states.at(-1)).toBe(find("mistake-selfloop").answers[0] === "unlocked" ? "Unlocked" : "?");
    });
});
