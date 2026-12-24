import { describe, expect, it } from "vitest";
import { ITEMS, START, check, itemById, nextStep, suspiciousIds, toggle } from "../src/lessons/phishing-logic.js";

describe("spot the phishing", () => {
    it("fails when nothing is flagged and says how many were missed", () => {
        const result = check(START);
        expect(result.passed).toBe(false);
        expect(result.messages[0]).toMatch(/missed 5/);
    });

    it("passes when exactly the suspicious parts are flagged", () => {
        expect(check(suspiciousIds).passed).toBe(true);
    });

    it("explains why a harmless part is fine", () => {
        const result = check([...suspiciousIds, "footer"]);
        expect(result.passed).toBe(false);
        expect(result.messages.join(" ")).toMatch(/is fine/);
    });

    it("toggles a flag on and off", () => {
        expect(toggle([], "sender")).toEqual(["sender"]);
        expect(toggle(["sender"], "sender")).toEqual([]);
    });

    it("gives every suspicious part a reason", () => {
        for (const item of ITEMS) {
            expect(item.why.length).toBeGreaterThan(10);
            expect(itemById(item.id)).toBe(item);
        }
    });

    it("lets the coach lead any starting point to a pass", () => {
        const starts = [START, ["order", "footer"], suspiciousIds, ["sender", "footer"], ITEMS.map((i) => i.id)];
        for (const start of starts) {
            let flagged = start;
            for (let i = 0; i < 12; i++) {
                const step = nextStep(flagged);
                if (step.type === "check") {
                    break;
                }
                flagged = toggle(flagged, step.id);
            }
            expect(check(flagged).passed, JSON.stringify(start)).toBe(true);
        }
    });
});
