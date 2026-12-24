import { describe, expect, it } from "vitest";
import { START, brightness, check, contrast, filterFor, nextStep } from "../src/lessons/photo-logic.js";

describe("photo edit", () => {
    it("starts dark and flat, so both rules fail", () => {
        expect(brightness(START)).toBe(0.6);
        expect(contrast(START)).toBe(0.8);
        expect(check(START).messages).toHaveLength(2);
    });

    it("passes with balanced exposure and contrast", () => {
        expect(check({ exposure: 67, contrast: 50 }).passed).toBe(true);
    });

    it("warns about blown out highlights and crushed shadows at the extremes", () => {
        const result = check({ exposure: 100, contrast: 100 });
        expect(result.messages.join(" ")).toMatch(/blown out/);
        expect(result.messages.join(" ")).toMatch(/solid black/);
    });

    it("builds the CSS filter string", () => {
        expect(filterFor(START)).toBe("brightness(0.6) contrast(0.8)");
    });

    it("lets the coach lead any starting point to a pass", () => {
        const starts = [START, { exposure: 100, contrast: 100 }, { exposure: -100, contrast: -100 }, { exposure: 60, contrast: 0 }];
        for (const start of starts) {
            let edit = start;
            for (let i = 0; i < 4; i++) {
                const step = nextStep(edit);
                if (step.type === "check") {
                    break;
                }
                edit = { ...edit, [step.control]: step.value };
            }
            expect(check(edit).passed, JSON.stringify(start)).toBe(true);
        }
    });
});
