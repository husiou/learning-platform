import { basename } from "node:path";
import { LAB_SEO } from "./labs.js";

export const SITE_NAME = "TheLearningTank";

const escapeAttr = (text) => String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const trimSlash = (url) => (url || "").replace(/\/+$/, "");

// The tags to add to one lab page. `site` is the public web address (for example from Netlify's URL variable);
// without it we leave out everything that needs an absolute address instead of guessing one.
export function labHead(slug, site) {
    const meta = LAB_SEO[slug];
    if (!meta) return "";
    const url = site ? `${site}/lessons/${slug}.html` : "";
    const fullTitle = `${meta.title} | ${SITE_NAME}`;
    const ld = {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: meta.title,
        description: meta.description,
        learningResourceType: "interactive resource",
        interactivityType: "active",
        educationalLevel: "Beginner",
        isAccessibleForFree: true,
        inLanguage: "en",
        provider: { "@type": "Organization", name: SITE_NAME, ...(site ? { url: site } : {}) },
        ...(url ? { url } : {})
    };
    return [
        url && `<link rel="canonical" href="${escapeAttr(url)}">`,
        `<meta property="og:type" content="website">`,
        `<meta property="og:site_name" content="${SITE_NAME}">`,
        `<meta property="og:title" content="${escapeAttr(fullTitle)}">`,
        `<meta property="og:description" content="${escapeAttr(meta.description)}">`,
        url && `<meta property="og:url" content="${escapeAttr(url)}">`,
        `<meta name="twitter:card" content="summary">`,
        `<meta name="twitter:title" content="${escapeAttr(fullTitle)}">`,
        `<meta name="twitter:description" content="${escapeAttr(meta.description)}">`,
        `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`
    ].filter(Boolean).join("\n        ");
}

// Replaces the page's <title> and description and adds the tags above.
export function applyLabSeo(html, slug, site) {
    const meta = LAB_SEO[slug];
    if (!meta) return html;
    const fullTitle = `${meta.title} | ${SITE_NAME}`;
    let out = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(fullTitle)}</title>`);
    out = out.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeAttr(meta.description)}">`);
    return out.replace("</head>", `        ${labHead(slug, site)}\n    </head>`);
}

// Optional, privacy-friendly page-view counting. Off unless you set one of these variables in the host's
// build settings: ANALYTICS_GOATCOUNTER (your GoatCounter code) or ANALYTICS_PLAUSIBLE (your domain).
// Both count page views without cookies, accounts or personal data. Nothing is added when neither is set.
const SAFE = /^[a-z0-9.-]+$/i;
export function analyticsTag(env = {}) {
    const goat = (env.ANALYTICS_GOATCOUNTER || "").trim();
    const plausible = (env.ANALYTICS_PLAUSIBLE || "").trim();
    if (goat && SAFE.test(goat)) {
        return `<script data-goatcounter="https://${goat}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`;
    }
    if (plausible && SAFE.test(plausible)) {
        return `<script defer data-domain="${plausible}" src="https://plausible.io/js/script.js"></script>`;
    }
    return "";
}

// sitemap.xml: the home page, every lab, and every course and lesson page.
export function buildSitemap(site, { labs, courses }) {
    const paths = ["/", ...labs.map((slug) => `/lessons/${slug}.html`)];
    for (const course of courses) {
        paths.push(`/courses/${course.id}`);
        for (const sub of course.subtopics) paths.push(`/courses/${course.id}/${sub.slug}`);
    }
    const urls = paths.map((p) => `    <url><loc>${escapeAttr(site + p)}</loc></url>`).join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobots(site) {
    return `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`;
}

// The course data uses import.meta.glob, which plain Node cannot run, so load it through a throwaway
// Vite server (the same way the app itself loads it).
async function loadCourses() {
    const { createServer } = await import("vite");
    const server = await createServer({ configFile: false, appType: "custom", logLevel: "silent", server: { middlewareMode: true, hmr: false, watch: null } });
    try {
        return (await server.ssrLoadModule("/src/topics.js")).COURSES;
    } finally {
        await server.close();
    }
}

export function seoPlugin({ site = process.env.SITE_URL || process.env.URL || "", labs }) {
    const base = trimSlash(site);
    let courses = [];
    return {
        name: "tlt-seo",
        async buildStart() {
            if (base) courses = await loadCourses();
        },
        transformIndexHtml: {
            order: "pre",
            handler(html, ctx) {
                const file = basename(ctx.path || ctx.filename || "");
                let out = file.endsWith(".html") ? applyLabSeo(html, file.replace(/\.html$/, ""), base) : html;
                const tag = analyticsTag(process.env);
                return tag ? out.replace("</head>", `        ${tag}\n    </head>`) : out;
            }
        },
        generateBundle() {
            if (!base) return; // no public address known: a sitemap would need one
            this.emitFile({ type: "asset", fileName: "sitemap.xml", source: buildSitemap(base, { labs, courses }) });
            this.emitFile({ type: "asset", fileName: "robots.txt", source: buildRobots(base) });
        }
    };
}
