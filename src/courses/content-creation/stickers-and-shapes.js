// Basics, unit 5, lesson 3: stickers and shapes as overlays. Transparency (alpha) in PNG images; scale and sharpness.
// Numbers checked in tests/content-creation-unit5-facts.test.js.
export const stickersAndShapes = {
    slug: "stickers-and-shapes",
    title: "Stickers and shapes",
    summary: "How to use transparent stickers and simple shapes well: sharpness when scaling, shapes as backing, and restraint.",
    minutes: 26,
    sections: [
        {
            heading: "Stickers carry their own transparency",
            blocks: [
                {
                    type: "choice", id: "pretest-sticker", pretest: true,
                    question: "Before we explain it: you add a logo image to your video and it comes with a white rectangle around it. Which kind of file avoids that?",
                    choices: [
                        "A JPEG saved at higher quality",
                        "The same image at a larger size",
                        "A PNG with a transparent background"
                    ],
                    answer: 2,
                    feedback: [
                        "JPEG has no transparency, so the background is always filled with a colour.",
                        "A larger image still has the same white background.",
                        ""
                    ],
                    explanation: "PNG can store an alpha channel, which marks each pixel as visible, partly visible or fully see-through."
                },
                "A sticker is a small image you place over the video: an arrow, an emoji, a logo, a shape. Most stickers are PNG images, a format that can keep transparency, so only the artwork shows and the rest of the rectangle lets the video through. JPEG cannot do that, because every pixel has a colour.",
                "Because the sticker is just another layer, it has the same transform controls as any clip: scale, position, rotation and opacity. Many apps also let you animate it in and out with a short pop or fade.",
                {
                    type: "choice", id: "format-pick",
                    question: "You need a sticker whose edges are soft, such as a drop shadow, over any footage. Which is best?",
                    choices: [
                        "A JPEG with a white edge",
                        "A PNG with partial transparency",
                        "A GIF with a solid background"
                    ],
                    answer: 1,
                    feedback: [
                        "The white edge would show as a halo over anything that is not white.",
                        "",
                        "A solid background shows as a box, and GIF transparency is on or off only."
                    ],
                    explanation: "PNG supports partial transparency, so soft edges blend with whatever is behind."
                }
            ]
        },
        {
            heading: "Do not blow a sticker up",
            blocks: [
                "A sticker image has a fixed number of pixels. If you show it larger than its own size, the editor has to invent the missing pixels, and the sticker goes soft or blocky. The scale factor is the size you show divided by the size of the file: a 250-pixel sticker shown 500 pixels wide is at 2.0 times.",
                "Because the sticker grows in both directions, the number of pixels you display grows with the square of the factor. At 2 times, only 1 in 4 of the displayed pixels is real detail. As a guide, try to keep stickers at 1 times or less, and use a bigger file if you need a bigger sticker.",
                {
                    type: "trace", id: "sticker-trace",
                    question: "For each sticker, work out the scale factor and the share of displayed pixels that are original detail. The first row is done.",
                    columns: ["File width (px)", "Shown width (px)", "Scale factor", "Real detail (%)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["500", "500", "1", "100"],
                        ["250", "500", { answer: "2" }, { answer: "25" }],
                        ["200", "600", { answer: "3" }, { answer: "11.1" }],
                        ["600", "300", { answer: "0.5" }, { answer: "100" }]
                    ],
                    hint: "Scale factor = shown / file. Real detail = 100 / factor squared, up to 100 percent.",
                    explanation: "250 to 500 is 2 times, so 1 / 4 = 25 percent. 200 to 600 is 3 times, so 1 / 9 = 11.1 percent. Shrinking never invents pixels, so it stays at 100 percent."
                },
                {
                    type: "fill", id: "scale-fill",
                    question: "A 400-pixel-wide sticker is shown 1000 pixels wide. What is the scale factor?",
                    answers: ["2.5"],
                    hint: "1000 divided by 400.",
                    explanation: "1000 / 400 = 2.5. Only 1 / 6.25 = 16 percent of the shown pixels would be original detail, so the sticker will look soft."
                }
            ]
        },
        {
            heading: "Shapes, and using them with restraint",
            blocks: [
                "Shapes, such as rectangles, circles and lines, are the simplest overlays. They have no resolution to run out of, because the editor draws them. Use them as a backing box behind text to guarantee contrast, an underline to draw the eye, or a circle or arrow to point at something.",
                "Stickers and shapes should help the viewer, not decorate every second. A few well-placed ones are better than many. Keep them consistent in style, so the video looks designed, align them to the same margins, and keep them away from the subject's face and from the app's buttons. Remove each one when it has done its job.",
                {
                    type: "choice", id: "shape-job",
                    question: "A shape is placed behind some white text to keep it readable on a bright shot. What is it doing?",
                    choices: [
                        "Making the text larger",
                        "Controlling the background so contrast stays high",
                        "Increasing the video's resolution"
                    ],
                    answer: 1,
                    feedback: [
                        "The text size is unchanged. Only the surroundings change.",
                        "",
                        "A shape has no effect on the video's resolution."
                    ],
                    explanation: "A backing shape gives the text a known background, whatever the footage does."
                },
                {
                    type: "choice", id: "too-many",
                    question: "A 20-second clip has 12 stickers popping in, so something is on screen almost the whole time. What is the likely effect?",
                    choices: [
                        "The viewer finds it busy and the key point gets lost",
                        "The video loads faster",
                        "Viewers pay closer attention to every sticker"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Stickers do not change loading speed in a way viewers notice.",
                        "Too many competing things split attention, so each one gets less."
                    ],
                    explanation: "A few stickers placed on purpose do more than a constant flurry."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Using a JPEG that brings a white box. Enlarging a small sticker until it goes soft. Putting a sticker over a face. Mixing many styles of sticker in one video. Leaving a sticker up long after its moment. Covering the app's buttons."
                }
            ]
        }
    ],
    recap: [
        "PNG images can keep transparency, so only the artwork shows. JPEG cannot.",
        "Scale factor = shown size / file size. Above 1 times, the editor invents pixels and the sticker goes soft.",
        "Real detail falls with the square of the factor: 2 times leaves 25 percent, and 3 times leaves about 11 percent.",
        "Shapes are drawn by the editor, so they stay sharp. Use them as backing boxes, underlines and pointers.",
        "Use stickers sparingly and consistently, and remove them when they have done their job."
    ],
    quiz: [
        {
            question: "Which image format can keep a transparent background?",
            choices: ["JPEG", "A low-quality photo", "PNG"],
            answer: 2,
            explanation: "JPEG fills every pixel with a colour."
        },
        {
            question: "A 300-pixel sticker is shown 600 pixels wide. What is the scale factor?",
            choices: ["0.5", "300", "2"],
            answer: 2,
            explanation: "600 / 300 = 2."
        },
        {
            question: "At a scale factor of 2, what share of displayed pixels is original detail?",
            choices: ["50 percent", "25 percent", "75 percent"],
            answer: 1,
            explanation: "Both width and height double, so 1 in 4 pixels is original."
        },
        {
            question: "A 100-pixel sticker is shown 400 pixels wide. How much of what is shown is original detail?",
            choices: ["6.25 percent", "25 percent", "12.5 percent"],
            answer: 0,
            explanation: "The factor is 4, so 1 / 16 = 6.25 percent."
        },
        {
            question: "Which sticker size shows no loss of sharpness?",
            choices: ["Shown smaller than the file", "Shown at three times the file size", "Shown at twice the file size"],
            answer: 0,
            explanation: "Shrinking does not invent any pixels."
        },
        {
            question: "Why do shapes stay sharp at any size?",
            choices: ["They are always very large files", "They use JPEG compression", "The editor draws them, so they have no fixed pixels"],
            answer: 2,
            explanation: "Drawn shapes are recalculated at each size."
        },
        {
            question: "What is a good use of a rectangle shape behind text?",
            choices: ["To make the video longer", "To keep contrast high on any background", "To reduce the frame rate"],
            answer: 1,
            explanation: "A known background gives a known contrast."
        },
        {
            question: "Why avoid covering a speaker's face with a sticker?",
            choices: ["Faces cannot have layers over them", "Viewers want to see the face and the expression", "Stickers disappear over faces"],
            answer: 1,
            explanation: "Place stickers where they do not hide key information."
        },
        {
            question: "What is the best way to use stickers?",
            choices: ["A few, in a consistent style, only when needed", "As many as will fit in the frame", "A different style for each one"],
            answer: 0,
            explanation: "Restraint keeps attention on the key point."
        }
    ]
};
