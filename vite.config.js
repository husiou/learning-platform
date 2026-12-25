import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// HTML pages: the home page (React) and the interactive lessons.
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            input: {
                main: "index.html",
                videoCut: "lessons/video-cut.html",
                tightenPacing: "lessons/tighten-pacing.html",
                audioLevels: "lessons/audio-levels.html",
                photoExposure: "lessons/photo-exposure.html",
                exportSettings: "lessons/export-settings.html",
                phishing: "lessons/phishing.html",
                bitFlipper: "lessons/bit-flipper.html",
                overflowLab: "lessons/overflow-lab.html",
                rcLab: "lessons/rc-lab.html",
                debounceLab: "lessons/debounce-lab.html",
                truthTables: "lessons/truth-tables.html",
                rippleAdd: "lessons/ripple-add.html",
                runAlu: "lessons/run-alu.html",
                latchLab: "lessons/latch-lab.html",
                findTheFault: "lessons/find-the-fault.html",
                counterBench: "lessons/counter-bench.html",
                stateTable: "lessons/state-table.html",
                timingBudget: "lessons/timing-budget.html",
                coreLab: "lessons/core-lab.html",
                processorSorter: "lessons/processor-sorter.html",
                buildAPc: "lessons/build-a-pc.html"
            }
        }
    }
});
