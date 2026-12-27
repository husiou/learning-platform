import { mountTimelineEditor } from "./timeline-editor.js";
import { generate } from "./pacing-logic.js";

mountTimelineEditor({ id: "pacing", generate });
