import { mountTimelineEditor } from "./timeline-editor.js";
import { generate } from "./recipe-logic.js";

mountTimelineEditor({ id: "recipe", generate });
