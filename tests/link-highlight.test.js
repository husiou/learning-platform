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

    it("gives every button the same states: hover shadow, pressed, focus ring, disabled, busy, reduced motion", () => {
        expect(css).toMatch(/box-shadow: 0 4px 12px/);
        expect(css).toMatch(/:active:not\(:disabled[^{]*\{[^}]*translateY\(1px\)/);
        expect(css).toMatch(/:focus-visible \{[^}]*outline: 2px solid/);
        expect(css).toMatch(/:is\(:disabled, \[aria-disabled="true"\]\) \{[^}]*cursor: not-allowed/);
        expect(css).toMatch(/\[aria-busy="true"\]::after/);
        expect(css).toMatch(/prefers-reduced-motion: reduce\)\s*\{\s*:is\(/);
    });

    it("never underlines a button on hover (underlines are for text links only)", () => {
        const buttonHover = css.match(/:is\(\.start-btn[^{]*\):hover[^{]*\{[^}]*\}/g) || [];
        for (const rule of buttonHover) expect(rule).not.toMatch(/text-decoration/);
    });
});
