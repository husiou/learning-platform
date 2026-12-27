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
        { title: "How editing works", summary: "What an edit is, how to set up a project, and how to bring in and organize your footage.", lessons: ["video-editing-basics", "projects-formats-and-aspect-ratios", "importing-and-organizing-footage"], terms: [{ term: "Timeline", definition: "The strip in an editor where clips are laid out in order and stacked on tracks; it is the list of instructions for the finished video." }, { term: "Trim", definition: "Shortening a clip by moving its start or end, so only the part you want plays." }, { term: "Ripple delete", definition: "Removing a clip and closing the gap it leaves, so everything after it moves earlier." }, { term: "Frame rate", definition: "How many pictures are shown each second, measured in frames per second (fps)." }, { term: "Aspect ratio", definition: "The shape of the frame as width to height, such as 16:9 for wide or 9:16 for tall." }, { term: "Resolution", definition: "The number of pixels across and down a frame, such as 1920 x 1080." }, { term: "Selects", definition: "The best takes chosen after watching all the footage, so you cut from a short list instead of everything." }, { term: "3-2-1 rule", definition: "Keep three copies of your files, on two kinds of storage, with one copy kept somewhere else." }] },
        { title: "Cutting and pacing", summary: "Where to cut, how to hide a cut, how fast to go, and when a transition is worth using.", lessons: ["storytelling-and-pacing", "where-to-cut", "jump-cuts-and-b-roll", "transitions-and-when-to-skip-them"], terms: [{ term: "Pacing", definition: "How fast new information arrives to the viewer, shaped by how long shots last and what happens in them." }, { term: "Average shot length", definition: "The running time divided by the number of shots; a quick way to measure the pace of an edit." }, { term: "Cut on action", definition: "Switching shots in the middle of a movement, so the motion carries the viewer across the cut." }, { term: "Jump cut", definition: "A cut between two similar shots of the same subject, which makes the subject seem to skip ahead in time." }, { term: "B-roll", definition: "Extra footage that covers or supports the main shot, often used to hide a cut." }, { term: "Dissolve", definition: "A transition where one shot fades into the next, which needs spare footage beyond each cut point." }] },
        { title: "Cutting to music", summary: "Beats and tempo as time, landing cuts on the beat, reading a waveform, and using music legally.", lessons: ["beats-tempo-and-markers", "getting-clips-on-the-beat", "reading-a-waveform", "music-licensing"], terms: [{ term: "Tempo", definition: "The speed of music, measured in beats per minute (BPM)." }, { term: "Beat", definition: "One steady pulse of the music; its length in seconds is 60 divided by the tempo." }, { term: "Bar", definition: "A group of beats, usually four, that the music counts together." }, { term: "Marker", definition: "A flag placed on the timeline at a chosen time, such as a beat, to cut or place things against." }, { term: "Waveform", definition: "A picture of how loud the sound is over time, used to find where a sound starts." }, { term: "Royalty-free", definition: "Music you can use without paying a fee each time, but still under the terms of its licence." }] },
        { title: "Text and captions", summary: "Readable text, safe zones, and captions that people can read and use.", lessons: ["text-styling-and-legibility", "safe-zones-for-vertical-video", "captions-auto-fixing-and-timing", "captions-and-accessibility"], terms: [{ term: "Contrast", definition: "The difference in brightness between text and its background, which can be measured as a ratio." }, { term: "Safe area", definition: "The part of a vertical frame that apps do not cover with their own buttons and text." }, { term: "Auto-captions", definition: "Captions made by speech recognition; a first draft that needs reading and fixing." }, { term: "Subtitles", definition: "Text of the spoken words, usually for people who can hear but do not speak the language." }, { term: "Closed captions", definition: "Captions the viewer can switch on or off, as opposed to ones burned into the picture." }, { term: "Open captions", definition: "Captions burned into the picture, so they always show and cannot be turned off." }, { term: "Transcript", definition: "A text version of the spoken words that is separate from the video and is not timed to it." }] },
        { title: "Overlays and graphics", summary: "Layers and picture-in-picture, opacity and blend modes, stickers and shapes, lower thirds and watermarks.", lessons: ["layers-and-picture-in-picture", "opacity-and-blend-modes", "stickers-and-shapes", "lower-thirds-and-watermarks"], terms: [{ term: "Layer", definition: "One track of picture stacked above another, so the upper one covers or blends with the lower one." }, { term: "Picture-in-picture", definition: "A smaller video placed over a larger one, made by scaling and positioning the upper layer." }, { term: "Opacity", definition: "How solid a layer is, from 0 percent (invisible) to 100 percent (fully solid)." }, { term: "Blend mode", definition: "A rule for how a layer's colours combine with the layers beneath it." }, { term: "Lower third", definition: "A name or title placed in the lower part of the frame to identify who or what is on screen." }, { term: "Watermark", definition: "A small, faint logo or mark placed on a video to show who made it." }] },
        { title: "Look", summary: "Filters and presets, basic colour correction, matching shots, and editing photos safely.", lessons: ["filters-and-presets", "basic-color-correction", "color-consistency", "photo-editing"], terms: [{ term: "Preset", definition: "A saved set of adjustments that you can apply to a clip in one click." }, { term: "Colour correction", definition: "Fixing exposure, contrast and white balance so the footage looks natural, before adding a style." }, { term: "White balance", definition: "Setting which colour counts as neutral, so whites are not tinted warm or cool." }, { term: "Saturation", definition: "How strong or vivid the colours are." }, { term: "Black point", definition: "The darkest value in the picture; setting it makes shadows properly dark." }, { term: "Stop", definition: "A doubling or halving of the light in a photo; each stop of exposure changes brightness by a factor of 2." }] },
        { title: "Sound", summary: "Clipping and noise, levels and ducking, and recording a clean voiceover.", lessons: ["audio-cleanup", "levels-and-ducking", "voiceover"], terms: [{ term: "Clipping", definition: "Distortion that happens when a signal goes past the loudest level the system can hold, 0 dBFS in digital audio." }, { term: "Headroom", definition: "The gap between your loudest peak and the clipping point." }, { term: "Decibel", definition: "A unit that compares levels on a log scale; a change of 6 dB is about a doubling or halving of the amplitude." }, { term: "Signal-to-noise ratio", definition: "How much louder the wanted sound is than the background noise, in decibels." }, { term: "Ducking", definition: "Automatically lowering the music while someone speaks, and raising it again afterwards." }, { term: "LUFS", definition: "A measure of perceived loudness over time, used by platforms to set a target such as about -14 LUFS." }, { term: "Room tone", definition: "A recording of a space with no one speaking, used to fill gaps and match the background." }] },
        { title: "Finish", summary: "Exporting your video, a final checklist, how feeds decide who sees it, and a capstone project that uses the whole course.", lessons: ["exporting-and-uploading", "final-checklist", "how-feed-algorithms-work", "basics-project"], terms: [{ term: "Container", definition: "The file wrapper, such as MP4, that holds the video, audio and details about them." }, { term: "Codec", definition: "The method used to compress video or audio, such as H.264 for video and AAC for audio." }, { term: "Bitrate", definition: "How much data each second of video uses, in megabits per second; it sets quality and file size." }, { term: "Export", definition: "Rendering your timeline into one video file that plays without the editor." }, { term: "Pixel", definition: "The smallest dot of a picture; resolution is the number of them across and down, and the pixel count is width times height." }, { term: "Algorithm", definition: "The rules a feed uses to decide which videos to show to whom, which tend to reward what people watch and respond to." }] }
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
