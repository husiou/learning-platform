import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Guards the course colors: each must be readable (WCAG AA, 4.5:1) on the page and card backgrounds.
const css = readFileSync(new URL("../src/style.css", import.meta.url), "utf8");

function block(startMarker) {
    const start = css.indexOf(startMarker);
    const open = css.indexOf("{", start);
    return css.slice(open + 1, css.indexOf("}", open));
}

function vars(text) {
    return Object.fromEntries([...text.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]));
}

function luminance(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

const themes = {
    light: vars(block(":root {")),
    "dark (toggle)": vars(block(':root[data-theme="dark"]')),
    "dark (OS setting)": vars(block(":root:not([data-theme])"))
};

describe("course colors", () => {
    for (const [name, v] of Object.entries(themes)) {
        it(`are readable on the background and cards in ${name}`, () => {
            const courses = Object.keys(v).filter((key) => key.startsWith("c-"));
            expect(courses.length).toBe(4);
            for (const key of courses) {
                expect(contrast(v[key], v.bg), `${key} on bg`).toBeGreaterThanOrEqual(4.5);
                expect(contrast(v[key], v.surface), `${key} on surface`).toBeGreaterThanOrEqual(4.5);
            }
        });
    }

    it("has a data-course rule for every course in the data", async () => {
        const { TOPICS } = await import("../src/topics.js");
        for (const topic of TOPICS) {
            expect(css, topic.id).toContain(`[data-course="${topic.id}"]`);
        }
    });
});
