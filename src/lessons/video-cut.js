import { mountTimelineEditor } from "./timeline-editor.js";
import { generate } from "./video-cut-logic.js";

mountTimelineEditor({ id: "video-cut", generate });
