// Links and buttons must show they can be pressed, without the page getting busy. Plain text links get a thicker
// underline on hover (they are already underlined), the logo, cards and rows keep their own styling, and keyboard focus
// gets an outline everywhere. The baseline lives at the end of style.css at the lowest priority (:where).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/style.css", "utf8");
const rule = (selectorStart) => {
    const m = css.match(new RegExp(`${selectorStart}[^{]*\\{([^}]*)\\}`));
    return m ? m[0] : null;
};

describe("link and button highlighting", () => {
    it("gives plain text links a thicker underline on hover", () => {
        const hover = css.match(/:where\(([^)]*)\):hover\s*\{([^}]*)\}/);
        expect(hover, "text link hover missing").not.toBeNull();
        expect(hover[2]).toMatch(/text-decoration-thickness/);
    });

    it("keeps the logo, cards, rows and lists out of the baseline, and never tints or underlines every link", () => {
        const hover = css.match(/:where\(([^)]*)\):hover\s*\{[^}]*text-decoration-thickness/);
        const scope = hover[1];
        for (const left of [".brand", "topbar", "card", "course-row", "lesson-title", "lessons", "start-btn"]) {
            expect(scope, `${left} must not get the text-link hover`).not.toContain(left);
        }
        expect(scope).not.toMatch(/a\[href\]/);
        expect(css).not.toMatch(/:where\(a\[href\][^)]*\):hover/);
    });

    it("draws a visible outline on keyboard focus", () => {
        const focus = css.match(/:where\(a\[href\]\):focus-visible\s*\{([^}]*)\}/);
        expect(focus, "focus baseline missing").not.toBeNull();
        expect(focus[1]).toMatch(/outline:\s*2px solid/);
    });

    it("lifts the buttons that had no hover cue, and respects reduced motion", () => {
        expect(rule("\\.quiz-check:hover,")).toMatch(/translateY\(-1px\)/);
        expect(css).toMatch(/prefers-reduced-motion: reduce\)\s*\{\s*\.quiz-check:hover/);
    });
});
