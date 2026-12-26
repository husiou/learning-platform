import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LAB_SEO } from "../seo/labs.js";
import { SITE_NAME, analyticsTag, applyLabSeo, buildRobots, buildSitemap, labHead } from "../seo/plugin.js";

const labs = readdirSync("lessons").filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, ""));
const page = (slug) => readFileSync(`lessons/${slug}.html`, "utf8");

describe("lab search metadata", () => {
    it("every lab page has an entry, and there are no entries for labs that do not exist", () => {
        expect(Object.keys(LAB_SEO).sort()).toEqual([...labs].sort());
    });

    it("titles are short enough to show in search results, and descriptions are the right length", () => {
        for (const [slug, m] of Object.entries(LAB_SEO)) {
            expect(`${m.title} | ${SITE_NAME}`.length, `${slug} title`).toBeLessThanOrEqual(70);
            expect(m.description.length, `${slug} description`).toBeGreaterThanOrEqual(70);
            expect(m.description.length, `${slug} description`).toBeLessThanOrEqual(160);
        }
    });

    it("titles and descriptions are unique, so no two labs compete for the same search", () => {
        const titles = Object.values(LAB_SEO).map((m) => m.title);
        const descriptions = Object.values(LAB_SEO).map((m) => m.description);
        expect(new Set(titles).size).toBe(titles.length);
        expect(new Set(descriptions).size).toBe(descriptions.length);
    });

    it("applying it replaces the title and description, once, and keeps the page otherwise intact", () => {
        for (const slug of labs) {
            const out = applyLabSeo(page(slug), slug, "https://example.test");
            expect(out.match(/<title>/g)).toHaveLength(1);
            expect(out).toContain(`<title>${LAB_SEO[slug].title.replace(/&/g, "&amp;")} | ${SITE_NAME}</title>`);
            expect(out.match(/name="description"/g)).toHaveLength(1);
            expect(out).toContain(`<link rel="canonical" href="https://example.test/lessons/${slug}.html">`);
            expect(out).toContain("</head>");
            expect(out).toContain('<main class="lesson"'.slice(0, 5));
        }
    });

    it("without a public address, no absolute addresses are invented", () => {
        const head = labHead("rc-lab", "");
        expect(head).not.toContain("canonical");
        expect(head).not.toContain("og:url");
        expect(head).not.toMatch(/https?:\/\/(?!schema\.org)/);
    });

    it("the structured data is valid JSON, and cannot break out of its script tag", () => {
        for (const slug of labs) {
            const head = labHead(slug, "https://example.test");
            const json = head.match(/<script type="application\/ld\+json">(.*)<\/script>/s)[1];
            const data = JSON.parse(json);
            expect(data["@type"]).toBe("LearningResource");
            expect(data.isAccessibleForFree).toBe(true);
            expect(json).not.toContain("</");
        }
    });

    it("text is escaped in attributes", () => {
        const out = applyLabSeo('<head><title>x</title><meta name="description" content="y"></head>', "overflow-lab", "");
        expect(out).toContain("Two's Complement"); // an apostrophe is fine in a double-quoted attribute
        expect(out).not.toMatch(/content="[^"]*"[^>]*"[^>]*>\s*<meta property="og:site_name/);
    });
});

describe("sitemap and robots", () => {
    const courses = [{ id: "c1", subtopics: [{ slug: "a" }, { slug: "b" }] }, { id: "c2", subtopics: [{ slug: "z" }] }];
    it("lists the home page, every lab, and every course and lesson exactly once", () => {
        const xml = buildSitemap("https://example.test", { labs: ["rc-lab", "pwm-lab"], courses });
        const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
        expect(locs).toEqual([
            "https://example.test/", "https://example.test/lessons/rc-lab.html", "https://example.test/lessons/pwm-lab.html",
            "https://example.test/courses/c1", "https://example.test/courses/c1/a", "https://example.test/courses/c1/b",
            "https://example.test/courses/c2", "https://example.test/courses/c2/z"
        ]);
        expect(new Set(locs).size).toBe(locs.length);
    });

    it("robots.txt only points at a sitemap when the public address is known", () => {
        expect(buildRobots("")).not.toContain("Sitemap");
        expect(buildRobots("https://example.test")).toContain("Sitemap: https://example.test/sitemap.xml");
        expect(buildRobots("")).toContain("Allow: /");
    });
});

describe("optional analytics", () => {
    it("adds nothing unless a variable is set", () => {
        expect(analyticsTag({})).toBe("");
        expect(analyticsTag({ ANALYTICS_GOATCOUNTER: "  " })).toBe("");
    });

    it("builds a GoatCounter or Plausible tag, and refuses values that could inject markup", () => {
        expect(analyticsTag({ ANALYTICS_GOATCOUNTER: "mysite" })).toContain('data-goatcounter="https://mysite.goatcounter.com/count"');
        expect(analyticsTag({ ANALYTICS_PLAUSIBLE: "example.com" })).toContain('data-domain="example.com"');
        for (const bad of ['x"><script>alert(1)</script>', "a b", "a/b", "<b>"]) {
            expect(analyticsTag({ ANALYTICS_GOATCOUNTER: bad })).toBe("");
            expect(analyticsTag({ ANALYTICS_PLAUSIBLE: bad })).toBe("");
        }
    });
});
