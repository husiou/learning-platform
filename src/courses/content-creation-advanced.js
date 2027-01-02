import { hooksAndTheFirstSeconds } from "./content-creation-advanced/hooks-and-the-first-seconds.js";
import { storyShapeForShortVideo } from "./content-creation-advanced/story-shape-for-short-video.js";
import { retentionAndPatternInterrupts } from "./content-creation-advanced/retention-and-pattern-interrupts.js";
import { planTheEditBeforeYouFilm } from "./content-creation-advanced/plan-the-edit-before-you-film.js";

// The second Content Creation course: editing with intent. It assumes the Basics course and moves from
// "how the tools work" to "why a video holds attention", then to craft, motion, sound and a professional workflow.
// Lessons are task-first, like Basics (see CLAUDE.md). Units are added one at a time.
export const contentCreationAdvanced = {
    id: "content-creation-advanced",
    title: "Advanced",
    description: "Editing with intent: hooks and story, sharper cutting, motion and effects, sound design, and a workflow that scales.",
    units: [
        { title: "Story and retention", summary: "Why people stay: the hook, the shape of a short video, keeping attention, and planning the edit before you film.", lessons: ["hooks-and-the-first-seconds", "story-shape-for-short-video", "retention-and-pattern-interrupts", "plan-the-edit-before-you-film"], terms: [{ term: "Hook", definition: "Whatever in the first seconds gives a viewer a reason to keep watching." }, { term: "Payoff", definition: "The result, answer or feeling a video builds to." }, { term: "Pattern interrupt", definition: "A change, such as a new angle, b-roll or a sound, that gives a viewer a fresh reason to look." }, { term: "Open loop", definition: "A question or promise set up early in a video and answered later." }, { term: "Retention graph", definition: "A chart of how many viewers are still watching at each point in a video." }, { term: "Shot list", definition: "A list of the shots you need, in order, with what each shows and what it is for." }] }
    ],
    subtopics: [
        hooksAndTheFirstSeconds,
        storyShapeForShortVideo,
        retentionAndPatternInterrupts,
        planTheEditBeforeYouFilm
    ]
};
