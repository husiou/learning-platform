// Basics, unit 5, lesson 3 (practice last): stickers and shapes. The idea of sharpness and restraint, with no scale-factor arithmetic.
export const stickersAndShapes = {
    slug: "stickers-and-shapes",
    title: "Stickers and shapes",
    summary: "Use transparent stickers and simple shapes well: keep them sharp, use shapes as backing, and show restraint, then place a few yourself.",
    minutes: 11,
    format: "task",
    sections: [
        {
            heading: "Stickers and shapes",
            blocks: [
                "A sticker is a small image placed over the video: an arrow, an emoji, a logo. Most are PNG images, a format that keeps transparency, so only the artwork shows and the video shows through the rest. JPEG cannot do that, because every pixel has a colour, so it brings a white box. A sticker is just another layer, so it has scale, position, rotation and opacity, and many apps can animate it in and out with a pop or a fade.",
                {
                    type: "choice", id: "png-vs-jpeg",
                    question: "You add a sticker and it comes with an ugly white box around it. What is the likely cause?",
                    choices: [
                        "It is a PNG",
                        "The track is too high",
                        "It is a JPEG, which cannot keep transparency"
                    ],
                    answer: 2,
                    feedback: [
                        "PNG keeps transparency, so it would not bring a box.",
                        "Track height does not add a box.",
                        ""
                    ],
                    explanation: "JPEG has no transparency, so the background shows as a white box."
                },
                "A sticker image has a fixed number of pixels. Show it larger than its own size and the editor has to invent the missing detail, so it goes soft or blocky. Keep stickers at their own size or smaller, and use a bigger file if you need a bigger sticker.",
                "Shapes, such as rectangles, circles and lines, are the simplest overlays. They have no resolution to run out of, because the editor draws them. Use one as a backing box behind text to guarantee contrast, an underline to draw the eye, or a circle or arrow to point at something.",
                "Stickers and shapes should help the viewer, not decorate every second. A few well-placed ones beat many. Keep a consistent style, align them to the same margins, keep them away from faces and the app's buttons, and remove each one when it has done its job.",
                {
                    type: "choice", id: "sticker-restraint",
                    question: "Your video has a sticker on almost every shot. What is the usual fix?",
                    choices: [
                        "Make every sticker bigger",
                        "Keep only the few that help the viewer",
                        "Add more variety of style"
                    ],
                    answer: 1,
                    feedback: [
                        "Bigger ones cover more of the picture.",
                        "",
                        "A mix of styles makes it look less designed."
                    ],
                    explanation: "Restraint makes each one count."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-sticker-sharp", title: "Find where it goes soft",
                    brief: "Place a small PNG sticker at its own size. Then make it bigger a little at a time and stop at the first point you notice it going soft.",
                    rules: ["A PNG with a transparent background", "Enlarge a little at a time", "Note the size where you first see softness"],
                    lookFor: ["Did you find the size where it first looked soft?", "Would you keep the sticker at or below that size?"]
                },
                {
                    type: "make", id: "make-point-at-it", title: "Point at the thing",
                    brief: "Take a short clip where there is something the viewer should notice, like a button, an object or a detail. Use a shape or sticker to point at it, with a backing box behind any text. Remove each overlay as soon as it has done its job.",
                    rules: [
                        "No more than three overlays in the whole clip",
                        "At least one shape, and one transparent PNG sticker if you can find one",
                        "Keep everything off faces and the app's buttons",
                        "Each overlay leaves the screen once it has done its job"
                    ],
                    lookFor: ["Is every overlay there because it helps the viewer?", "Does each overlay leave once it has done its job?"],
                    push: "Animate one overlay in and out with a short pop or fade, and see if it reads better.",
                    reflect: {
                        question: "What made the biggest difference?",
                        options: [
                            { label: "Using fewer overlays", next: "Restraint is the skill. Try removing one more and see if the video is clearer." },
                            { label: "Removing each one at the right moment", next: "Timing is half of it. Try ending each overlay just as the viewer has seen it." },
                            { label: "A backing box behind text", next: "A box guarantees contrast. Try making it semi-transparent so the picture still shows." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Use a PNG for a transparent sticker. A JPEG brings a white box.",
        "Do not enlarge a sticker much past its own size, or it goes soft. Shapes never run out of detail.",
        "Use a few overlays that help the viewer, and remove each one when it has done its job."
    ],
    quiz: [
        {
            question: "You have a PNG and a JPEG of the same arrow. Which lets the video show around it?",
            choices: ["The JPEG", "The PNG", "Neither"],
            answer: 1,
            explanation: "A JPEG gives every pixel a colour."
        },
        {
            question: "A sticker looks fine small and soft when big. What is happening?",
            choices: ["The editor invents the missing detail", "The colours fade", "The file gets smaller"],
            answer: 0,
            explanation: "A fixed number of pixels stretches over a bigger area."
        },
        {
            question: "White text is hard to read over a busy shot. What helps?",
            choices: ["A bigger sticker", "A thicker font", "A backing box behind it"],
            answer: 2,
            explanation: "A box controls the background behind the text."
        }
    ]
};
