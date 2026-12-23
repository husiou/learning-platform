import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Two HTML pages: the home page (React) and the video cut lesson.
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            input: {
                main: "index.html",
                videoCut: "lessons/video-cut.html"
            }
        }
    }
});
