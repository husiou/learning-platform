// Basics, unit 5, lesson 1 (practice last): layers and picture-in-picture. The idea of stacking, and a feel for scale; no area arithmetic.
export const layersAndPictureInPicture = {
    slug: "layers-and-picture-in-picture",
    title: "Layers and picture-in-picture",
    summary: "How stacked tracks decide what you see, how scale, position and opacity work, then build a small picture-in-picture yourself.",
    minutes: 11,
    format: "task",
    sections: [
        {
            heading: "Tracks are layers",
            blocks: [
                "A timeline can have many video tracks. Think of them as sheets of glass stacked in a pile. The lowest track is the bottom sheet, and each higher track sits in front of it. The preview shows the whole stack seen from the front, so a full-frame clip on a high track hides everything below it. This is what makes overlays possible: main footage low, and smaller or see-through things above it, like a logo, a sticker or a second video.",
                "Every clip has transform controls. Scale makes it bigger or smaller, position moves it, and opacity makes it more or less see-through. Scale is a percentage of the clip's own size, so 100 percent is full size and 50 percent is half the width and half the height.",
                {
                    type: "choice", id: "layer-order",
                    question: "You want a logo to show over your main video. Which track does the logo go on?",
                    choices: [
                        "A track below the main video",
                        "The same track, after it",
                        "A track above the main video"
                    ],
                    answer: 2,
                    feedback: [
                        "A track below is behind the main video and gets hidden.",
                        "After it means it plays after, not on top of it.",
                        ""
                    ],
                    explanation: "Higher tracks sit in front, so overlays go above."
                },
                "Picture-in-picture, or PiP, is a small video over a bigger one: a reaction in the corner, a face next to a screen recording, a second angle. Put the main clip on the lower track, the second clip on a higher one, scale it down and move it to a corner. Leave a margin so it does not touch the edge, and keep it off the main subject and where captions go.",
                {
                    type: "choice", id: "pip-size",
                    question: "A picture-in-picture is far too large and blocks the main picture. What do you change?",
                    choices: [
                        "Raise its opacity",
                        "Scale it down and move it to a corner",
                        "Move it to a lower track"
                    ],
                    answer: 1,
                    feedback: [
                        "Opacity makes it more solid, not smaller.",
                        "",
                        "A lower track would hide it behind the main clip."
                    ],
                    explanation: "Scale and position control size and place. A PiP is usually about a quarter to a third of the width."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-flip-stack", title: "Flip the stack",
                    brief: "Put two clips on two tracks. Swap which one is on top and watch what the preview does, then scale the top one to about half size.",
                    rules: ["Two clips on two tracks", "Swap the order at least once", "Scale the top clip down"],
                    lookFor: ["Can you say which clip is in front, and why?", "Did the preview change when you swapped them?"]
                },
                {
                    type: "make", id: "make-pip", title: "A picture-in-picture that earns its corner",
                    brief: "Take a main clip, like a screen recording or a scene, and a second clip, like your face reacting to it. Build a picture-in-picture so the small clip adds something to the big one.",
                    rules: [
                        "Main clip on the lower track, second clip above it",
                        "Scale the small clip down and put it in a corner with a margin",
                        "Keep it off the main subject and away from where captions would go",
                        "10 to 20 seconds, and the small clip must add something"
                    ],
                    lookFor: ["Does the small picture add something the big one does not show?", "Is it clear of the main subject and the caption area?"],
                    push: "Try each corner and keep the one that blocks the least.",
                    reflect: {
                        question: "Where did the small picture work best?",
                        options: [
                            { label: "The corner away from the action", next: "Right. Look at where your main clip's action happens, and put the small picture on the opposite side." },
                            { label: "Larger than I expected", next: "A bigger PiP reads better for a face. Check it still does not block the main picture." },
                            { label: "Smaller than I expected", next: "A small one keeps focus on the main video. Check you can still see the expression." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Tracks stack like sheets of glass. A higher track is in front of a lower one.",
        "Scale, position and opacity control how big, where and how see-through a clip is.",
        "For a picture-in-picture, put it above, scale it down, and place it in a corner with a margin."
    ],
    quiz: [
        {
            question: "You put a logo on the lower track. What happens?",
            choices: ["It shows on top", "It is hidden behind the main video", "It gets louder"],
            answer: 1,
            explanation: "Higher tracks sit in front of lower ones."
        },
        {
            question: "You want to see the lower clip through the top one. What do you change?",
            choices: ["Opacity", "Volume", "Length"],
            answer: 0,
            explanation: "Lower opacity lets the layer below show through."
        },
        {
            question: "You want a reaction in the corner over the main video. What is that called?",
            choices: ["A split screen", "A freeze frame", "Picture-in-picture"],
            answer: 2,
            explanation: "A reaction in the corner is a common use."
        }
    ]
};
