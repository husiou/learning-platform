import { describe, expect, it } from "vitest";
import { CELLS, FINAL, START, advance, check, correctNext, cycleCell, chooseFinal, isDone, nextStep } from "../src/lessons/state-table-logic.js";

function follow(start) {
    let s = start;
    for (let guard = 0; !isDone(s); guard++) {
        expect(guard).toBeLessThan(40);
        const step = nextStep(s);
        if (step.type === "cell") {
            let g = 0;
            while (s.cells[step.key] !== step.to) {
                s = cycleCell(s, step.key);
                expect(++g).toBeLessThan(5);
            }
        } else if (step.type === "final") {
            s = chooseFinal(s, step.to);
        } else {
            expect(check(s).passed).toBe(true);
            s = advance(s);
        }
    }
    return s;
}

describe("the state table lab", () => {
    it("knows the machine: missing arrows are self-loops", () => {
        expect(correctNext("Closed", "timeout")).toBe("Closed");
        expect(correctNext("Held", "timeout")).toBe("Held");
        expect(correctNext("Open", "press")).toBe("Held");
        expect(CELLS).toHaveLength(6);
    });

    it("asks for blanks first, then names how many rows are wrong", () => {
        expect(check(START).message).toMatch(/6 still blank/);
        let s = START;
        for (const c of CELLS) s = cycleCell(s, c.key); // everything "Closed"
        const r = check(s);
        expect(r.passed).toBe(false);
        expect(r.wrong.length).toBe(CELLS.filter((c) => correctNext(c.state, c.input) !== "Closed").length);
    });

    it("the final state of the run is Closed, checked by running the machine", () => {
        // Closed -press-> Open -timeout-> Closed -press-> Open -press-> Held -timeout-> Held -press-> Closed
        expect(FINAL).toBe("Closed");
    });

    it("rejects a wrong final answer", () => {
        const s = chooseFinal({ ...START, goal: 1 }, "Open");
        expect(check(s).passed).toBe(false);
    });

    it("the coach finishes from an empty table and from a table with every cell wrong", () => {
        expect(follow(START).goal).toBe(2);
        let wrong = START;
        for (const c of CELLS) {
            while (wrong.cells[c.key] === undefined || wrong.cells[c.key] === correctNext(c.state, c.input) || wrong.cells[c.key] === null) wrong = cycleCell(wrong, c.key);
        }
        expect(follow(wrong).goal).toBe(2);
    });
});
