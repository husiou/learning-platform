import { readdirSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { seoPlugin } from "./seo/plugin.js";

const labs = readdirSync("lessons").filter((name) => name.endsWith(".html")).map((name) => name.replace(/\.html$/, ""));

// HTML pages: the home page (React) and the interactive lessons.
export default defineConfig({
    plugins: [react(), seoPlugin({ labs })],
    build: {
        rollupOptions: {
            // The home page, plus every page in lessons/ (new labs are picked up without editing this file).
            input: {
                main: "index.html",
                ...Object.fromEntries(
                    readdirSync("lessons")
                        .filter((name) => name.endsWith(".html"))
                        .map((name) => [name.replace(/\.html$/, ""), `lessons/${name}`])
                )
            }
        }
    }
});
