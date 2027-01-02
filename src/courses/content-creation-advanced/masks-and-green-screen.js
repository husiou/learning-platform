// Advanced, unit 3, lesson 3 (practice last): masks and keying. Showing part of a layer, and removing a colour background.
export const masksAndGreenScreen = {
    slug: "masks-and-green-screen",
    title: "Masks and green screen",
    summary: "Show only part of a layer with a mask, remove a single-colour background with a key, and film so it works.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Hide part of a layer",
            blocks: [
                "A mask is a shape that decides which part of a layer shows and which part is hidden. Draw a circle on a photo, and only the inside of the circle is visible. Masks let you reveal something in a shape, cut a person out of a scene, or apply an effect to just one part of the picture. Feathering softens the edge of a mask, so the edge blends in and does not look cut out.",
                "A key does a similar job, but by colour. Green screen, or keying, removes one colour, usually a bright green or blue backdrop, and shows another picture behind the person. The editor treats the chosen colour as see-through. Green and blue are used because they are far from skin tones, so the person is left behind.",
                {
                    type: "choice", id: "mask-or-key",
                    question: "You want to remove a plain green background behind a presenter. What do you use?",
                    choices: [
                        "A key on the green colour",
                        "A circular mask",
                        "A slow zoom"
                    ],
                    answer: 0,
                    feedback: ["", "A mask cuts a shape, and a background edge is awkward to draw by hand.", "A zoom does not remove anything."],
                    explanation: "A key makes one colour transparent, so it suits a plain coloured backdrop."
                },
                "Good keying starts when you film. Light the screen evenly, with no shadows or wrinkles, because uneven light makes a patchy key. Keep the person well away from the screen, so green light does not bounce onto their edges, which is called spill. Do not wear the colour of the backdrop, or holes appear in you. The cleaner the footage, the less you have to fix.",
                {
                    type: "choice", id: "key-problem",
                    question: "A keyed presenter has patches of background showing through. What caused it?",
                    choices: [
                        "Uneven lighting on the green screen",
                        "A microphone too close",
                        "A clip that was too short"
                    ],
                    answer: 0,
                    feedback: ["", "Audio does not change the picture.", "Length does not affect the key."],
                    explanation: "A screen lit unevenly has different shades of green, so the key misses some."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-key", title: "Key yourself onto a new background",
                    brief: "Film yourself in front of a plain green or blue backdrop, such as a sheet, with even light. Key yourself out and put yourself in front of a new background. Then use a feathered mask to reveal a second picture inside a shape.",
                    rules: [
                        "Film in front of a plain, evenly lit coloured backdrop",
                        "Stand well away from it, and wear something that is not the same colour",
                        "Key the backdrop out and place a new picture behind you",
                        "Use a feathered mask to reveal another picture in a shape"
                    ],
                    lookFor: ["Are there any patches, or a coloured fringe, around the edge of the person?", "Does the mask edge look soft, and not cut out?"],
                    push: "Film the same take with a badly lit screen and compare how much harder it is to key.",
                    reflect: {
                        question: "What was the hardest part of a clean key?",
                        options: [
                            { label: "Getting even light", next: "Light the screen separately from the person, with soft light from both sides, so the screen has no shadows. Most key problems start with the lighting." },
                            { label: "The edge around me", next: "Spill and hair cause fringes. Move further from the screen, and use your editor's edge or spill controls, then feather a little." },
                            { label: "Choosing the background", next: "A background should match the light direction on the person. A background lit from the right does not suit someone lit from the left." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A mask is a shape that shows part of a layer and hides the rest. Feathering softens its edge so it blends in.",
        "A key makes one colour, usually green or blue, transparent, so you can put the person in front of another picture.",
        "Good keying starts when filming: even light on the screen, distance from it, and no clothes in the backdrop colour."
    ],
    quiz: [
        {
            question: "You are about to film a green screen. What is the most important thing to get right?",
            choices: ["Even light with no shadows on the screen", "A very bright outfit", "A close position to the screen"],
            answer: 0,
            explanation: "Even light gives one consistent shade, which keys cleanly."
        },
        {
            question: "Your presenter has a green glow around their outline. What is this?",
            choices: ["Spill from the screen", "Too much volume in it", "A feathered edge"],
            answer: 0,
            explanation: "Standing further from the screen reduces it, and spill controls help fix the rest."
        },
        {
            question: "You wear a green shirt in front of a green screen. What happens?",
            choices: ["Holes appear where the shirt is", "You look brighter", "Nothing changes"],
            answer: 0,
            explanation: "The key removes every part of the picture that is the chosen colour."
        },
        {
            question: "A masked shape looks like a hard-edged cutout. What softens it?",
            choices: ["Feathering the mask edge", "Making the shape smaller", "Darkening the picture"],
            answer: 0,
            explanation: "Feathering blends the edge of a mask into what is behind it."
        }
    ]
};
