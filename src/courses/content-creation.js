import { videoEditingBasics } from "./content-creation/video-editing-basics.js";
import { projectsFormatsAndAspectRatios } from "./content-creation/projects-formats-and-aspect-ratios.js";
import { importingAndOrganizingFootage } from "./content-creation/importing-and-organizing-footage.js";
import { storytellingAndPacing } from "./content-creation/storytelling-and-pacing.js";
import { whereToCut } from "./content-creation/where-to-cut.js";
import { jumpCutsAndBRoll } from "./content-creation/jump-cuts-and-b-roll.js";
import { transitionsAndWhenToSkipThem } from "./content-creation/transitions-and-when-to-skip-them.js";
import { beatsTempoAndMarkers } from "./content-creation/beats-tempo-and-markers.js";
import { gettingClipsOnTheBeat } from "./content-creation/getting-clips-on-the-beat.js";
import { readingAWaveform } from "./content-creation/reading-a-waveform.js";
import { musicLicensing } from "./content-creation/music-licensing.js";
import { textStylingAndLegibility } from "./content-creation/text-styling-and-legibility.js";
import { safeZonesForVerticalVideo } from "./content-creation/safe-zones-for-vertical-video.js";
import { captionsAutoFixingAndTiming } from "./content-creation/captions-auto-fixing-and-timing.js";
import { captionsAndAccessibility } from "./content-creation/captions-and-accessibility.js";
import { layersAndPictureInPicture } from "./content-creation/layers-and-picture-in-picture.js";
import { opacityAndBlendModes } from "./content-creation/opacity-and-blend-modes.js";
import { stickersAndShapes } from "./content-creation/stickers-and-shapes.js";
import { lowerThirdsAndWatermarks } from "./content-creation/lower-thirds-and-watermarks.js";
import { filtersAndPresets } from "./content-creation/filters-and-presets.js";
import { basicColorCorrection } from "./content-creation/basic-color-correction.js";
import { colorConsistency } from "./content-creation/color-consistency.js";
import { photoEditing } from "./content-creation/photo-editing.js";
import { audioCleanup } from "./content-creation/audio-cleanup.js";
import { levelsAndDucking } from "./content-creation/levels-and-ducking.js";
import { voiceover } from "./content-creation/voiceover.js";
import { exportingAndUploading } from "./content-creation/exporting-and-uploading.js";
import { finalChecklist } from "./content-creation/final-checklist.js";
import { basicsProject } from "./content-creation/basics-project.js";

// The first Content Creation course: the basics, start to finish. Each subtopic is one lesson page: `body` is a list of paragraphs,
// `takeaway` is the one-line key idea, and `lesson` (optional) is an interactive page.
export const contentCreation = {
    id: "content-creation",
    title: "Basics",
    description: "Editing video, fixing photos and audio, exporting, and how feeds decide who sees your work.",
    units: [
        { title: "How editing works", summary: "What an edit is, how to set up a project, and how to bring in and organize your footage.", lessons: ["video-editing-basics", "projects-formats-and-aspect-ratios", "importing-and-organizing-footage"] },
        { title: "Cutting and pacing", summary: "Where to cut, how to hide a cut, how fast to go, and when a transition is worth using.", lessons: ["storytelling-and-pacing", "where-to-cut", "jump-cuts-and-b-roll", "transitions-and-when-to-skip-them"] },
        { title: "Cutting to music", summary: "Beats and tempo as time, landing cuts on the beat, reading a waveform, and using music legally.", lessons: ["beats-tempo-and-markers", "getting-clips-on-the-beat", "reading-a-waveform", "music-licensing"] },
        { title: "Text and captions", summary: "Readable text, safe zones, and captions that people can read and use.", lessons: ["text-styling-and-legibility", "safe-zones-for-vertical-video", "captions-auto-fixing-and-timing", "captions-and-accessibility"] },
        { title: "Overlays and graphics", summary: "Layers and picture-in-picture, opacity and blend modes, stickers and shapes, lower thirds and watermarks.", lessons: ["layers-and-picture-in-picture", "opacity-and-blend-modes", "stickers-and-shapes", "lower-thirds-and-watermarks"] },
        { title: "Look", summary: "Filters and presets, basic colour correction, matching shots, and editing photos safely.", lessons: ["filters-and-presets", "basic-color-correction", "color-consistency", "photo-editing"] },
        { title: "Sound", summary: "Clipping and noise, levels and ducking, and recording a clean voiceover.", lessons: ["audio-cleanup", "levels-and-ducking", "voiceover"] },
        { title: "Finish", summary: "Exporting your video, a final checklist, how feeds decide who sees it, and a capstone project that uses the whole course.", lessons: ["exporting-and-uploading", "final-checklist", "how-feed-algorithms-work", "basics-project"] }
    ],
    subtopics: [
        videoEditingBasics,
        projectsFormatsAndAspectRatios,
        importingAndOrganizingFootage,
        storytellingAndPacing,
        whereToCut,
        jumpCutsAndBRoll,
        transitionsAndWhenToSkipThem,
        beatsTempoAndMarkers,
        gettingClipsOnTheBeat,
        readingAWaveform,
        musicLicensing,
        textStylingAndLegibility,
        safeZonesForVerticalVideo,
        captionsAutoFixingAndTiming,
        captionsAndAccessibility,
        layersAndPictureInPicture,
        opacityAndBlendModes,
        stickersAndShapes,
        lowerThirdsAndWatermarks,
        filtersAndPresets,
        basicColorCorrection,
        colorConsistency,
        photoEditing,
        audioCleanup,
        levelsAndDucking,
        voiceover,
        exportingAndUploading,
        finalChecklist,
        {
            slug: "how-feed-algorithms-work",
            title: "How feed algorithms work",
            summary: "What recommendation systems measure, and how that shapes what creators make.",
            body: [
                "A feed algorithm is a recommendation system. It predicts which videos you are likely to watch and shows you those.",
                "It learns from signals such as how long people watch, whether they finish, and whether they like, share, comment or skip. Content that keeps people watching tends to be shown to more people.",
                "This shapes what creators make: strong openings, clear topics and good pacing all help. It can also nudge everyone toward the same kinds of videos, so it's worth thinking about what you actually want to see."
            ],
            takeaway: "Algorithms reward what people respond to, so watch time and clarity matter.",
            quiz: [
                {
                    question: "Which of these is a signal a feed algorithm can learn from?",
                    choices: ["Whether people finish the video", "The weather outside", "The font on the title card"],
                    answer: 0,
                    explanation: "Watch time and finishing are strong signals of whether people liked a video."
                },
                {
                    question: "Why can feeds nudge many creators toward similar videos?",
                    choices: ["Creators are required to copy each other", "Content that keeps people watching tends to be shown to more people", "Videos are picked at random"],
                    answer: 1,
                    explanation: "Creators notice what gets shown and make more of it."
                }
            ]
        },
        basicsProject
    ]
};
