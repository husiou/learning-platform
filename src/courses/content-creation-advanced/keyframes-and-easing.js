// Advanced, unit 3, lesson 1 (practice last): keyframes and easing. Animating position, size or opacity by setting values at two moments.
export const keyframesAndEasing = {
    slug: "keyframes-and-easing",
    title: "Keyframes and easing",
    summary: "Make anything move, grow or fade by setting it at two moments, and why easing makes the movement feel natural.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Set two moments, and the editor fills in the rest",
            blocks: [
                "A keyframe records a setting at one moment in time. Set a layer's position on the left at one second, and on the right at three seconds, and the editor works out everything in between. The same works for size, rotation, opacity and many effects. Two keyframes give you a movement. More give you a path.",
                "To animate something, move the playhead to the start, turn on keyframes for the setting you want to change, and set its starting value. Move the playhead to the end, and change the value. The editor adds the second keyframe for you. A slow zoom on a photo, a logo sliding in, and a caption fading up are all two keyframes.",
                {
                    type: "choice", id: "two-keyframes",
                    question: "You want a title to fade in over one second. What do you set?",
                    choices: [
                        "Opacity at zero, then full",
                        "Position at zero at the start",
                        "Size at full, with no other change"
                    ],
                    answer: 0,
                    feedback: ["", "Position is where it is, not how solid it looks, so it will not fade.", "A single value does not change over time. You need two moments."],
                    explanation: "Two keyframes on opacity make the title fade, with the editor filling in between."
                },
                "By default, many editors move at a constant speed between keyframes, which looks mechanical, like a machine. Real things speed up and slow down. Easing adjusts this. Ease out makes a movement start fast and settle gently, which suits something arriving on screen. Ease in makes it start gently and speed up, which suits something leaving. Ease in and out does both, and it is the natural choice for most moves.",
                {
                    type: "choice", id: "easing-feel",
                    question: "A logo slides in and stops dead at a constant speed. It feels stiff. What helps?",
                    choices: [
                        "Ease it out, so it settles gently at the end",
                        "Make it slide faster",
                        "Make it slide in from further away"
                    ],
                    answer: 0,
                    feedback: ["", "Speed does not fix the stiff stop, because it would still arrive at a constant speed.", "A longer path does not change how it stops."],
                    explanation: "Easing out slows the move down as it arrives, which looks natural."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-keyframes", title: "Animate it three ways",
                    brief: "Take a photo or a clip and animate it with keyframes three ways: a slow zoom, a slide in with easing, and a fade. Then combine two of them in one move, and compare how each feels with and without easing.",
                    rules: [
                        "Three animations: a slow zoom, a slide in, and a fade",
                        "Use easing on the slide, and compare it with a constant-speed version",
                        "Combine two animations in one move, such as a slide and a fade",
                        "Keep every move short and smooth, under three seconds"
                    ],
                    lookFor: ["Does the eased version feel more natural than the constant-speed one?", "Does any move draw attention to itself more than to what it shows?"],
                    push: "Animate a path with three keyframes, so the layer arcs across the screen instead of moving in a straight line.",
                    reflect: {
                        question: "Which move felt most natural?",
                        options: [
                            { label: "The slow zoom", next: "A slow zoom is the simplest way to add life to a still. Try zooming toward the part you want the viewer to look at." },
                            { label: "The slide in with easing", next: "Easing is what makes slides feel designed and not mechanical. Try the same move with ease in and out and see how it changes." },
                            { label: "The fade", next: "Fades are quiet and safe. Try timing a fade to land on a beat or a word, so it feels deliberate." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A keyframe stores a setting at one moment. Two keyframes make a movement, and the editor fills in between.",
        "Position, size, rotation and opacity can all be animated. A fade is opacity going from zero to full.",
        "Easing makes movement feel natural: ease out for arriving, ease in for leaving, and ease in and out for most moves."
    ],
    quiz: [
        {
            question: "You want a caption to slide in and settle. Which easing do you use?",
            choices: ["Ease out", "Ease in", "No easing at all"],
            answer: 0,
            explanation: "Ease out starts fast and settles gently, which suits something arriving."
        },
        {
            question: "You set one keyframe on a layer's position and nothing moves. Why?",
            choices: ["Add a second keyframe later", "The layer is far too large", "The clip is a little short"],
            answer: 0,
            explanation: "A movement needs two values at two different times."
        },
        {
            question: "A slow zoom on a photo looks jerky. What is a likely fix?",
            choices: ["Ease it and slow it down", "Make the photo much bigger", "Swap in a different photo"],
            answer: 0,
            explanation: "Easing and a gentler speed smooth out a zoom that starts or stops abruptly."
        },
        {
            question: "A title leaves the screen. Which easing feels most natural?",
            choices: ["Ease in, starting gently", "Ease out, stopping dead", "A sudden hard jump"],
            answer: 0,
            explanation: "Things that leave tend to start slowly and pick up speed."
        }
    ]
};
