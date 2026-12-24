import { describe, expect, it } from "vitest";
import { START, check, nextStep, sizeMB } from "../src/lessons/export-logic.js";

describe("export settings", () => {
    it("estimates file size from bitrate and duration", () => {
        expect(sizeMB({ bitrate: 8 })).toBe(30);
        expect(sizeMB({ bitrate: 40 })).toBe(150);
    });

    it("starts with every problem present", () => {
        expect(check(START).messages.length).toBe(4); // format, aspect, 4K, too big
    });

    it("passes MP4, 9:16, 1080p at a sensible bitrate", () => {
        expect(check({ format: "mp4", aspect: "9:16", resolution: "1080p", bitrate: 8 }).passed).toBe(true);
        expect(check({ format: "mp4", aspect: "9:16", resolution: "720p", bitrate: 4 }).passed).toBe(true);
    });

    it("rejects a file over the size limit and a bitrate that is too low", () => {
        const big = check({ format: "mp4", aspect: "9:16", resolution: "1080p", bitrate: 20 });
        expect(big.messages.join(" ")).toMatch(/over the 50 MB limit/);
        const low = check({ format: "mp4", aspect: "9:16", resolution: "1080p", bitrate: 2 });
        expect(low.messages.join(" ")).toMatch(/blocky/);
    });

    it("lets the coach lead several starting points to a pass", () => {
        const starts = [
            START,
            { format: "avi", aspect: "1:1", resolution: "480p", bitrate: 1 },
            { format: "mp4", aspect: "9:16", resolution: "720p", bitrate: 40 }
        ];
        for (const start of starts) {
            let settings = start;
            for (let i = 0; i < 8; i++) {
                const step = nextStep(settings);
                if (step.type === "check") {
                    break;
                }
                settings = { ...settings, [step.control]: step.value };
            }
            expect(check(settings).passed, JSON.stringify(start)).toBe(true);
        }
    });
});
