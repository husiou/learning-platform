import { hooksAndTheFirstSeconds } from "./content-creation-advanced/hooks-and-the-first-seconds.js";
import { storyShapeForShortVideo } from "./content-creation-advanced/story-shape-for-short-video.js";
import { retentionAndPatternInterrupts } from "./content-creation-advanced/retention-and-pattern-interrupts.js";
import { planTheEditBeforeYouFilm } from "./content-creation-advanced/plan-the-edit-before-you-film.js";
import { jCutsAndLCuts } from "./content-creation-advanced/j-cuts-and-l-cuts.js";
import { matchCutsAndMotion } from "./content-creation-advanced/match-cuts-and-motion.js";
import { slowMotionAndSpeedRamps } from "./content-creation-advanced/slow-motion-and-speed-ramps.js";
import { multicamAndSyncing } from "./content-creation-advanced/multicam-and-syncing.js";
import { keyframesAndEasing } from "./content-creation-advanced/keyframes-and-easing.js";
import { animatedTextAndMotionGraphics } from "./content-creation-advanced/animated-text-and-motion-graphics.js";
import { masksAndGreenScreen } from "./content-creation-advanced/masks-and-green-screen.js";
import { trackingAndStabilization } from "./content-creation-advanced/tracking-and-stabilization.js";
import { colorGradingAndScopes } from "./content-creation-advanced/color-grading-and-scopes.js";
import { lutsAndColorSpaces } from "./content-creation-advanced/luts-and-color-spaces.js";
import { soundDesign } from "./content-creation-advanced/sound-design.js";
import { mixingForPhonesAndLoudness } from "./content-creation-advanced/mixing-for-phones-and-loudness.js";
import { proxiesAndSmoothEditing } from "./content-creation-advanced/proxies-and-smooth-editing.js";
import { templatesAndRepeatableWorkflow } from "./content-creation-advanced/templates-and-repeatable-workflow.js";
import { feedbackAndRevisions } from "./content-creation-advanced/feedback-and-revisions.js";
import { deliveringForManyPlatforms } from "./content-creation-advanced/delivering-for-many-platforms.js";
import { advancedProject } from "./content-creation-advanced/advanced-project.js";

// The second Content Creation course: editing with intent. It assumes the Basics course and moves from
// "how the tools work" to "why a video holds attention", then to craft, motion, sound and a professional workflow.
// Lessons are task-first, like Basics (see CLAUDE.md). Units are added one at a time.
export const contentCreationAdvanced = {
    id: "content-creation-advanced",
    title: "Advanced",
    description: "Editing with intent: hooks and story, sharper cutting, motion and effects, sound design, and a workflow that scales.",
    units: [
        { title: "Story and retention", summary: "Why people stay: the hook, the shape of a short video, keeping attention, and planning the edit before you film.", lessons: ["hooks-and-the-first-seconds", "story-shape-for-short-video", "retention-and-pattern-interrupts", "plan-the-edit-before-you-film"], terms: [{ term: "Hook", definition: "Whatever in the first seconds gives a viewer a reason to keep watching." }, { term: "Payoff", definition: "The result, answer or feeling a video builds to." }, { term: "Pattern interrupt", definition: "A change, such as a new angle, b-roll or a sound, that gives a viewer a fresh reason to look." }, { term: "Open loop", definition: "A question or promise set up early in a video and answered later." }, { term: "Retention graph", definition: "A chart of how many viewers are still watching at each point in a video." }, { term: "Shot list", definition: "A list of the shots you need, in order, with what each shows and what it is for." }] },
        { title: "Sharper cutting", summary: "Cuts that flow: splitting sound from picture, matching on action and shape, slow motion and speed ramps, and editing several cameras.", lessons: ["j-cuts-and-l-cuts", "match-cuts-and-motion", "slow-motion-and-speed-ramps", "multicam-and-syncing"], terms: [{ term: "J-cut", definition: "A cut where the next shot's sound starts before its picture." }, { term: "L-cut", definition: "A cut where the current shot's sound carries on over the next picture." }, { term: "Match cut", definition: "A cut that links two shots by a shared action, shape or idea, so the eye follows across it." }, { term: "Screen direction", definition: "The direction a subject moves across the frame, which should stay the same between shots." }, { term: "Speed ramp", definition: "A change of speed inside one clip, such as normal speed slowing down at the key moment." }, { term: "Multicam", definition: "Editing together several cameras that filmed the same moment, after syncing them." }] },
        { title: "Motion and effects", summary: "Animating with keyframes and easing, moving text and graphics with restraint, masks and green screen, and stabilizing and tracking.", lessons: ["keyframes-and-easing", "animated-text-and-motion-graphics", "masks-and-green-screen", "tracking-and-stabilization"], terms: [{ term: "Keyframe", definition: "A setting stored at one moment in time; two keyframes make a movement." }, { term: "Easing", definition: "Making a movement speed up or slow down gently, so it feels natural and not mechanical." }, { term: "Mask", definition: "A shape that decides which part of a layer shows and which part is hidden." }, { term: "Feathering", definition: "Softening the edge of a mask so it blends in." }, { term: "Keying", definition: "Making one colour, often green or blue, transparent so another picture shows behind." }, { term: "Spill", definition: "Light from a coloured backdrop bouncing onto the subject and tinting their edges." }, { term: "Tracking", definition: "Copying the movement of something in a shot onto a graphic or effect so it sticks to it." }] },
        { title: "Color and sound design", summary: "Grading with scopes, LUTs and log footage, building a soundtrack in layers, and mixing so it works on a phone.", lessons: ["color-grading-and-scopes", "luts-and-color-spaces", "sound-design", "mixing-for-phones-and-loudness"], terms: [{ term: "Color grading", definition: "Giving footage a look on purpose, after it has been corrected to look natural." }, { term: "Waveform", definition: "A graph of the picture's brightness from dark to bright, which does not change with your screen." }, { term: "LUT", definition: "A look-up table: a saved rule that maps the colours in a picture to new colours, like a one-click look." }, { term: "Log footage", definition: "Deliberately flat footage that keeps extra detail for grading, and looks dull until it is graded." }, { term: "Ambience", definition: "The steady background sound of a place, which makes cuts feel continuous." }, { term: "Headroom", definition: "Spare room below the loudest level, so a mix can breathe and never clips." }] },
        { title: "Workflow and delivery", summary: "Editing heavy footage smoothly, templates and a repeatable workflow, feedback and revisions, delivering one master to many platforms, and a capstone project.", lessons: ["proxies-and-smooth-editing", "templates-and-repeatable-workflow", "feedback-and-revisions", "delivering-for-many-platforms", "advanced-project"], terms: [{ term: "Proxy", definition: "A small, light copy of a clip used while editing, with the export going back to the original." }, { term: "Template", definition: "A saved project with the repeating setup already done, which you copy to start each new video." }, { term: "Rough cut", definition: "An early version with the shots in order and the story clear, but no polish." }, { term: "Fine cut", definition: "A version with the timing tightened, before the sound, colour and text are finished." }, { term: "Master", definition: "One high-quality export, kept so that each platform version can be made from it." }] }
    ],
    subtopics: [
        hooksAndTheFirstSeconds,
        storyShapeForShortVideo,
        retentionAndPatternInterrupts,
        planTheEditBeforeYouFilm,
        jCutsAndLCuts,
        matchCutsAndMotion,
        slowMotionAndSpeedRamps,
        multicamAndSyncing,
        keyframesAndEasing,
        animatedTextAndMotionGraphics,
        masksAndGreenScreen,
        trackingAndStabilization,
        colorGradingAndScopes,
        lutsAndColorSpaces,
        soundDesign,
        mixingForPhonesAndLoudness,
        proxiesAndSmoothEditing,
        templatesAndRepeatableWorkflow,
        feedbackAndRevisions,
        deliveringForManyPlatforms,
        advancedProject
    ]
};
