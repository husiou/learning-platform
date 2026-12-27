import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUG_URL, INFO_PAGES } from "../src/pages/info-content.js";

describe("privacy, terms, guidelines and contact pages", () => {
    const text = (page) => JSON.stringify(INFO_PAGES[page]);

    it("all four exist, are routed, and linked from the footer", () => {
        const app = readFileSync("src/App.jsx", "utf8");
        const layout = readFileSync("src/components/Layout.jsx", "utf8");
        for (const [page, path] of [["privacy", "/privacy"], ["terms", "/terms"], ["guidelines", "/guidelines"], ["about", "/about"]]) {
            expect(INFO_PAGES[page].title.length).toBeGreaterThan(3);
            expect(INFO_PAGES[page].sections.length).toBeGreaterThan(0);
            expect(app).toContain(`path="${path}"`);
            expect(layout).toContain(`to="${path}"`);
        }
    });

    it("has no placeholder text and never contains a personal email address", () => {
        for (const page of Object.keys(INFO_PAGES)) {
            expect(text(page), page).not.toMatch(/lorem|todo|tbd|example\.com|@[a-z0-9-]+\.(com|edu|org|net)/i);
        }
        expect(BUG_URL).toMatch(/^https:\/\/github\.com\/husiou\/learning-platform\/issues\/new$/);
    });

    it("the privacy page matches what the code really does", () => {
        const privacy = text("privacy");
        // data the account feature stores
        for (const word of ["email", "username", "progress", "comments", "votes", "reports", "Supabase", "delete"]) expect(privacy).toContain(word);
        // disclosures that are true of this site: fonts load from Google, analytics is optional, comments of a deleted account stay
        expect(privacy).toContain("Google Fonts");
        expect(privacy).toMatch(/GoatCounter or Plausible/);
        expect(privacy).toContain("[deleted account]");
        expect(readFileSync("index.html", "utf8")).toContain("fonts.googleapis.com");
        // it promises no ads, and the code has none
        expect(privacy).toMatch(/no ads/);
        expect(readFileSync("index.html", "utf8")).not.toMatch(/adsbygoogle|doubleclick/);
    });

    it("the guidelines describe the limits the database actually enforces", () => {
        const guidelines = text("guidelines");
        expect(guidelines).toMatch(/three different people/);
        expect(guidelines).toMatch(/suspended/);
        const schema = readFileSync("supabase/schema.sql", "utf8");
        expect(schema).toMatch(/>= 3 then\s+update public\.comments set hidden = true/);
    });
});

describe("site basics", () => {
    it("has a favicon on the app and on every interactive lesson, and one description", () => {
        expect(readFileSync("public/favicon.svg", "utf8")).toContain("<svg");
        const home = readFileSync("index.html", "utf8");
        expect(home).toContain('rel="icon"');
        expect(home.match(/name="description"/g)).toHaveLength(1);
        
        for (const name of readdirSync("lessons").filter((n) => n.endsWith(".html"))) {
            expect(readFileSync(`lessons/${name}`, "utf8"), name).toContain('rel="icon"');
        }
    });
});
