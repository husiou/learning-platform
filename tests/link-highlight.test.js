// Every link that goes somewhere must show it on hover and on keyboard focus. The baseline lives at the end of
// style.css at the lowest priority (:where), so links with their own styles keep them. This stops it being removed.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/style.css", "utf8");

describe("link highlighting baseline", () => {
    it("changes the look of a link on hover (not only an underline, since links already have one)", () => {
        const rule = css.match(/:where\(a\[href\]:not\(\.start-btn\)\):hover\s*\{([^}]*)\}/);
        expect(rule, "hover baseline missing").not.toBeNull();
        expect(rule[1]).toMatch(/background/);
        expect(rule[1]).toMatch(/text-decoration-thickness/);
    });

    it("draws a visible outline on keyboard focus", () => {
        const rule = css.match(/:where\(a\[href\]\):focus-visible\s*\{([^}]*)\}/);
        expect(rule, "focus baseline missing").not.toBeNull();
        expect(rule[1]).toMatch(/outline:\s*2px solid/);
    });
});
