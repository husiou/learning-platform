// Basics, unit 1, lesson 2: the shape, size and speed of a video (aspect ratio, resolution, frame rate), and the
// difference between project settings and export settings. The arithmetic is checked in
// tests/content-creation-unit1-facts.test.js. Platform sizes are guidance, not rules, and are labelled as such.
export const projectsFormatsAndAspectRatios = {
    slug: "projects-formats-and-aspect-ratios",
    title: "Projects, formats and aspect ratios",
    summary: "The shape, size and speed of a video: aspect ratio, resolution and frame rate, and how to set up a project before you cut.",
    minutes: 30,
    sections: [
        {
            heading: "The shape of the frame",
            blocks: [
                {
                    type: "choice", id: "pretest-pixels", pretest: true,
                    question: "Before we explain it: a landscape video is 1920 pixels wide and 1080 tall. A vertical video is 1080 wide and 1920 tall. Which has more pixels in each frame?",
                    choices: [
                        "The landscape one has more",
                        "The vertical one has more",
                        "They have exactly the same number"
                    ],
                    answer: 2,
                    feedback: [
                        "Multiply width by height for each one and compare.",
                        "Multiply width by height for each one and compare.",
                        ""
                    ],
                    explanation: "1920 x 1080 and 1080 x 1920 are the same two numbers multiplied, 2,073,600 pixels either way. Only the shape differs."
                },
                "A frame has a shape, written as width to height. That is its aspect ratio. A widescreen frame of 1920 by 1080 pixels is 16:9. Turn it on its side and you get the vertical 9:16 used by phone-first apps. A square frame is 1:1, and a slightly tall one is 4:5. The ratio says nothing about how sharp the picture is. It only says how wide it is compared with how tall.",
                {
                    type: "fill", id: "ratio-of-1080p",
                    question: "A frame is 1920 pixels wide and 1080 tall. What is its aspect ratio, in the form 16:9? Divide both numbers by 120.",
                    answers: ["16:9", "16/9"],
                    hint: "1920 / 120 = 16 and 1080 / 120 = 9.",
                    explanation: "Dividing both sides by the same number keeps the shape, and 16:9 is the simplest form."
                },
                {
                    type: "fill", id: "four-five-height",
                    question: "A 4:5 frame is 1080 pixels wide. How many pixels tall is it?",
                    answers: ["1350"],
                    hint: "Height is width x 5 / 4.",
                    explanation: "1080 / 4 = 270, and 270 x 5 = 1350, so the frame is 1080 by 1350."
                }
            ]
        },
        {
            heading: "Resolution: how many pixels",
            blocks: [
                "Resolution is the number of pixels in the frame, written width by height. More pixels can hold more detail, but they also make bigger files and slower editing. Two names to know: Full HD (often called 1080p) is 1920 by 1080, and 4K, as used by consumer cameras and phones, is 3840 by 2160.",
                "It is tempting to think 4K is twice as big as 1080p, because 2160 is double 1080. But it doubles in both directions, so it has four times as many pixels. Exporting a video at a higher resolution than you shot it does not add detail. It only makes a bigger file with the same picture, stretched.",
                {
                    type: "choice", id: "four-k-pixels",
                    question: "How many times more pixels does a 3840 x 2160 frame have than a 1920 x 1080 frame?",
                    choices: ["2 times", "8 times", "4 times"],
                    answer: 2,
                    feedback: [
                        "Both the width and the height double, and the two doublings multiply.",
                        "Doubling each side gives 2 x 2, not 2 x 2 x 2.",
                        ""
                    ],
                    explanation: "3840 x 2160 is 8,294,400 pixels and 1920 x 1080 is 2,073,600, so the ratio is exactly 4."
                }
            ]
        },
        {
            heading: "Frame rate: how many pictures per second",
            blocks: [
                "Frame rate is how many frames play each second, written as fps. Common rates are 24, 25, 30, 50 and 60. A higher rate looks smoother, and also makes bigger files. The rule that matters most when you edit is to keep the rate you shot. YouTube's own upload guidance says to upload at the same frame rate the video was recorded in.",
                "Mixing rates in one project makes the editor invent or drop frames. A 24 fps clip in a 30 fps project needs 5 frames for every 4 it has, so some frames are repeated, and that can look slightly uneven. If your clips differ, pick the rate most of them share and let the editor convert the rest.",
                "Frame rate also decides how good slow motion can look. Slowing a clip to half speed means each second of footage must fill two seconds of playback. A 60 fps clip in a 30 fps project has enough frames to do that smoothly. A 30 fps clip does not, so the editor shows each frame twice, and it looks steppy unless it blends the frames.",
                {
                    type: "fill", id: "slowmo-length",
                    question: "A 3-second clip shot at 60 fps is slowed to 50% speed in a 30 fps project. How many seconds long does it become?",
                    answers: ["6"],
                    hint: "Half speed takes twice as long.",
                    explanation: "3 seconds at half speed is 6 seconds, which is 180 frames at 30 per second. The clip has exactly 180 frames, so every playback frame is a real one."
                },
                {
                    type: "choice", id: "slowmo-smooth",
                    question: "You want smooth half-speed slow motion in a 30 fps project. Which clip works best?",
                    choices: [
                        "One shot at 30 fps",
                        "One shot at 60 fps",
                        "One shot at 24 fps"
                    ],
                    answer: 1,
                    feedback: [
                        "Half speed would show each of its frames twice, which looks steppy.",
                        "",
                        "It has even fewer frames than 30 fps, so slowing it needs more invented frames."
                    ],
                    explanation: "Slow motion needs spare frames. Shoot at a higher frame rate than you will play back."
                }
            ]
        },
        {
            heading: "Project settings and export settings",
            blocks: [
                "A project has settings for the canvas it is built on: aspect ratio, resolution and frame rate. Export settings are separate. They describe the file the editor writes at the end. Set the project to match where the video is going, before you start cutting, because changing it later can shift how every clip sits in the frame.",
                "Where the video is going decides the shape. Guides widely recommend 9:16 at 1080 by 1920 for vertical short-form video such as Reels, TikTok and YouTube Shorts. YouTube says 16:9 is the standard shape for its player on a computer, and recommends at least 1280 by 720 for 16:9 uploads. These are guidance, and platforms change them, so check the platform's own help page before you publish.",
                {
                    type: "choice", id: "project-first",
                    question: "You are about to edit a video for vertical phone viewing. When should you set the project to 9:16?",
                    choices: [
                        "After the last cut, at export",
                        "Before you start cutting",
                        "Only when the platform rejects it"
                    ],
                    answer: 1,
                    feedback: [
                        "By then every clip, caption and zoom has been placed for the wrong shape.",
                        "",
                        "Most platforms accept the file and then crop or add bars, with no warning."
                    ],
                    explanation: "The project's shape is the canvas. Build on the right one from the start, and use export settings only for how the file is written."
                }
            ]
        },
        {
            heading: "Wide footage in a tall frame",
            blocks: [
                "Sooner or later you will put a landscape clip in a vertical project. The editor offers two choices. Fit scales the clip down until all of it is visible, and the rest of the frame is empty bars. Fill scales it up until it covers the frame, and the parts that hang over the edges are cut off.",
                "The numbers are blunt. A 1920 by 1080 clip fitted into a 1080 by 1920 frame has to shrink to 1080 wide, which makes it about 608 pixels tall. Only about 32% of the frame's height shows picture, and the other 68% is bars. Filled instead, the clip must be about 3413 pixels wide to cover the frame's height, and only the 1080 pixels in the middle show. That is again about 32%, so about 68% of the picture is lost.",
                {
                    type: "fill", id: "fit-height",
                    question: "A 1920 x 1080 clip is scaled to fit a 1080 x 1920 frame, touching both side edges. How many pixels tall is the clip, to the nearest whole number?",
                    answers: ["608", "607.5", "607"],
                    hint: "The scale factor is 1080 / 1920 = 0.5625. Multiply the height by it.",
                    explanation: "1080 x 0.5625 = 607.5, so about 608 pixels. The remaining 1312 or so pixels of the frame's height are empty bars."
                },
                {
                    type: "fill", id: "fill-share",
                    question: "The same clip is scaled to fill the vertical frame. About what percent of the clip's width stays visible, to the nearest whole percent?",
                    answers: ["32"],
                    hint: "The clip is scaled by 1920 / 1080, so it becomes about 3413 pixels wide. Divide 1080 by 3413.",
                    explanation: "1080 / 3413 is about 0.316, so 32% of the width shows. Landscape footage in a vertical frame wastes about two thirds either way, so it is best to shoot vertical for vertical."
                },
                {
                    type: "choice", id: "safe-area",
                    question: "Phone apps draw buttons and captions over the edges of a vertical video. Where should your own text go?",
                    choices: [
                        "Well inside the frame, away from the edges",
                        "Right at the bottom, where people look",
                        "Exactly on the edge, so it never moves"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That is often where the app places its own captions and buttons, so the two collide.",
                        "Anything near an edge can be cut off or covered, depending on the phone and the app."
                    ],
                    explanation: "Keep important text inside a safe area with generous margins, and preview in the app's own guides if it has them."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Stretching a clip to fill a frame, which squashes everyone in it. Exporting at a higher resolution than you shot and expecting it to look sharper. Mixing frame rates without noticing, and then finding that some clips stutter. Shooting landscape for a vertical video, so that two thirds of the frame is thrown away. Setting the project shape after editing, so that every caption has to be moved."
                }
            ]
        }
    ],
    recap: [
        "Aspect ratio is the shape of the frame: 16:9 widescreen, 9:16 vertical, 1:1 square, 4:5 slightly tall. It says nothing about sharpness.",
        "Resolution is the pixel count. 4K has four times the pixels of 1080p, and exporting above your source resolution adds no detail.",
        "Keep the frame rate you shot. Slow motion needs spare frames, so shoot at a higher rate than you play back.",
        "Set the project's shape, size and frame rate before cutting, to match where the video will be shown. Export settings are separate.",
        "Wide footage in a vertical frame loses about 68% either way, to bars or to cropping, so shoot in the final shape and keep text away from the edges."
    ],
    quiz: [
        {
            question: "What is an aspect ratio?",
            choices: ["The number of frames shown each second", "The width of a frame compared with its height", "The amount of detail in each picture"],
            answer: 1,
            explanation: "It describes shape only, like 16:9 or 9:16."
        },
        {
            question: "Which shape is the usual widescreen frame?",
            choices: ["16:9", "9:16", "1:1"],
            answer: 0,
            explanation: "9:16 is the same shape turned on its side, and 1:1 is square."
        },
        {
            question: "How many pixels is a 1920 x 1080 frame?",
            choices: ["2,073,600", "3,000,000", "1,000,080"],
            answer: 0,
            explanation: "1920 x 1080 = 2,073,600."
        },
        {
            question: "A 4K frame compared with a 1080p frame has how many times as many pixels?",
            choices: ["2 times", "16 times", "4 times"],
            answer: 2,
            explanation: "Both sides double, so the pixel count multiplies by 2 x 2."
        },
        {
            question: "You export a 1080p recording as 4K. What changes?",
            choices: ["The picture gains real detail", "The file is bigger but no sharper", "The frame rate doubles"],
            answer: 1,
            explanation: "Resolution above the source only stretches the same pixels."
        },
        {
            question: "Why does slow motion look smoothest when you shoot at a higher frame rate than you play back?",
            choices: ["Higher frame rates are always brighter", "There are spare real frames to fill the extra time", "The editor skips the slow parts"],
            answer: 1,
            explanation: "Half speed needs twice as many frames per second of playback."
        },
        {
            question: "A 30 fps clip is slowed to half speed in a 30 fps project, with no frame blending. What does the viewer see?",
            choices: ["Each frame shown twice, which looks steppy", "A perfectly smooth slow motion", "The clip plays at normal speed"],
            answer: 0,
            explanation: "There are not enough real frames, so each one is repeated."
        },
        {
            question: "What do project settings control?",
            choices: ["Only the format of the finished file", "Which clips you imported", "The canvas: shape, size and frame rate"],
            answer: 2,
            explanation: "Export settings are separate and describe the file written at the end."
        },
        {
            question: "A landscape clip is filled into a vertical frame. What happens to about two thirds of its width?",
            choices: ["It turns into bars above and below", "It is squeezed into the middle", "It is cropped off the sides"],
            answer: 2,
            explanation: "Fill covers the frame, so the overhang is cut off. Fit would leave bars instead."
        }
    ]
};
