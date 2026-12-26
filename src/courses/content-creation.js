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
        { title: "Photo and audio", summary: "Fixing images and cleaning up sound.", lessons: ["photo-editing", "audio-cleanup"] },
        { title: "Publishing", summary: "Exporting your work and understanding how feeds decide who sees it.", lessons: ["exporting-and-uploading", "how-feed-algorithms-work"] }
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
        {
            slug: "photo-editing",
            title: "Photo editing",
            summary: "Cropping, exposure and color correction, and why editing in layers keeps your original safe.",
            body: [
                "Most photo fixes come from three controls. Cropping changes what is in the frame. Exposure sets how light or dark the image is. Color correction makes whites look white and skin look natural.",
                "Edit in layers, or with non-destructive tools, so each change sits on top of the original instead of replacing it. You can then switch a change off or adjust it later.",
                "Make small changes. Heavy filters hide detail and are hard to undo."
            ],
            takeaway: "Keep your original safe and edit on top of it.",
            quiz: [
                {
                    question: "Why edit in layers?",
                    choices: ["The original stays safe and changes can be adjusted later", "It makes the file smaller", "It removes the need to crop"],
                    answer: 0,
                    explanation: "Each change sits on top of the original, so you can switch it off or adjust it."
                },
                {
                    question: "What does exposure control?",
                    choices: ["What is in the frame", "The file format", "How light or dark the image is"],
                    answer: 2,
                    explanation: "Cropping changes the frame; exposure sets the brightness."
                }
            ],
            lesson: "/lessons/photo-exposure.html"
        },
        {
            slug: "audio-cleanup",
            title: "Audio cleanup",
            summary: "Levels, noise removal and EQ, and why bad audio loses viewers faster than bad video.",
            body: [
                "Viewers forgive rough video much sooner than rough sound. If they can't hear or understand the speaker, they leave.",
                "Three basics cover most problems. Set levels so speech is clear but not distorted (distortion from too much volume is called clipping). Remove steady background noise like a fan or hiss. Use EQ to cut low rumble and bring out the voice.",
                "Always listen on headphones and on a phone speaker, because that is where most people will hear it."
            ],
            takeaway: "Clear, even sound keeps viewers watching.",
            quiz: [
                {
                    question: "Which loses viewers faster?",
                    choices: ["Slightly shaky video", "Hard-to-hear audio", "A short intro"],
                    answer: 1,
                    explanation: "People forgive rough video sooner than rough sound."
                },
                {
                    question: "What is clipping?",
                    choices: ["Distortion from audio that is too loud", "Cutting a video clip in two", "Removing background noise"],
                    answer: 0,
                    explanation: "When the signal is louder than the system can hold, it distorts. Lower the level."
                }
            ],
            lesson: "/lessons/audio-levels.html"
        },
        {
            slug: "exporting-and-uploading",
            title: "Exporting and uploading",
            summary: "Formats, resolution and bitrate, and how each platform's upload limits change what you export.",
            body: [
                "Exporting turns your timeline into a single video file. Three choices matter: the format (MP4 with H.264 plays almost everywhere), the resolution (1080p is a safe default) and the bitrate, which is how much data each second of video uses and sets both quality and file size.",
                "Each platform has its own limits and recommended settings, such as maximum file size, length and aspect ratio. Vertical 9:16 suits short-form apps; widescreen 16:9 suits most other places.",
                "Export a short section first as a test, so you can check quality before waiting for the whole video."
            ],
            takeaway: "Match your export to where it will be watched.",
            quiz: [
                {
                    question: "What does bitrate describe?",
                    choices: ["How much data each second of video uses", "How many pixels wide the video is", "Which app made the file"],
                    answer: 0,
                    explanation: "Bitrate sets quality and file size together."
                },
                {
                    question: "Which aspect ratio suits vertical short-form apps?",
                    choices: ["16:9", "9:16", "4:3"],
                    answer: 1,
                    explanation: "9:16 is tall and narrow, like a phone held upright."
                }
            ],
            lesson: "/lessons/export-settings.html"
        },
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
        }
    ]
};
