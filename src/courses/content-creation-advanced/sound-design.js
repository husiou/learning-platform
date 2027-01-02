// Advanced, unit 4, lesson 3 (practice last): sound design. Layers of ambience, effects and emphasis that make the picture feel real.
export const soundDesign = {
    slug: "sound-design",
    title: "Sound design",
    summary: "Build a soundtrack in layers, ambience, small effects and emphasis, so the picture feels real and the moments hit harder.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Build it in layers",
            blocks: [
                "A picture on its own feels flat. The same picture with the right sounds feels real. Sound design is choosing and placing sounds so the video feels alive, and it is usually built in layers.",
                "The bottom layer is ambience, the sound of the place: room tone, wind, traffic, a crowd. It makes cuts feel continuous, because the background carries across them. Above that sit small effects for things you can see: footsteps, a door, a click, a cloth rustle. Then come emphasis sounds, a whoosh for a fast move, a hit for a title landing, a riser that builds toward a reveal. Music sits on top of all of it.",
                {
                    type: "choice", id: "ambience-why",
                    question: "Why lay a steady ambience under a series of cuts?",
                    choices: [
                        "It joins the cuts into one place",
                        "It covers up the voice a bit",
                        "It makes the video run longer"
                    ],
                    answer: 0,
                    feedback: ["", "Ambience sits underneath the voice and should not cover it.", "The length is unchanged."],
                    explanation: "A steady background carries across the cuts, so the scene feels connected."
                },
                "The skill is restraint and timing. A sound should land on the thing it belongs to, so place it on the exact frame of the action. Keep emphasis sounds for the moments that matter, because a whoosh on every move is noise. Keep levels balanced, so effects support the voice and do not compete with it. And use sounds you have the right to use, from a library with a licence that covers your use.",
                {
                    type: "choice", id: "sound-timing",
                    question: "A door slams in the picture, but the slam sound comes a moment late. What is the effect?",
                    choices: [
                        "It feels fake and distracting",
                        "It feels more dramatic",
                        "Nobody will notice a thing"
                    ],
                    answer: 0,
                    feedback: ["", "Late sound reads as an error, and does not add drama.", "People notice sound that does not match the picture, even if they cannot say why."],
                    explanation: "Sound must land on its action, or the picture feels fake."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-sound-design", title: "Give a silent clip a soundtrack",
                    brief: "Take a 20-second clip and mute its sound. Build a new soundtrack in layers: an ambience, at least four small sounds for things you can see, and two emphasis sounds for the key moments. Use sounds you have the right to use, or record your own.",
                    rules: [
                        "Start from a clip with its own sound removed",
                        "One ambience layer that runs under the whole clip",
                        "At least four small sounds placed on the frame of the action",
                        "Two emphasis sounds, kept for the key moments, and all sounds licensed or your own"
                    ],
                    lookFor: ["Does every sound land exactly on the action it belongs to?", "Can you hear the strongest moment clearly above the other layers?"],
                    push: "Record the small sounds yourself with your phone, and compare them with library sounds.",
                    reflect: {
                        question: "What made the clip feel most real?",
                        options: [
                            { label: "The ambience", next: "A steady background does most of the work. Try a different ambience on the same clip and notice how the place changes." },
                            { label: "Small sounds on the action", next: "Small, exact sounds sell a picture. Try adding a quiet one you would not expect, like cloth movement, and see if it adds life." },
                            { label: "The emphasis sounds", next: "Emphasis sounds add drama, but use them sparingly. Try removing half and see if the remaining ones hit harder." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Build a soundtrack in layers: ambience, small effects for visible things, emphasis sounds, then music.",
        "A steady ambience carries across cuts and makes a place feel continuous.",
        "Land each sound on the frame of its action, keep emphasis for key moments, balance levels so the voice stays clear, and use licensed sounds."
    ],
    quiz: [
        {
            question: "Your cuts between two shots in the same room feel choppy. What can smooth them?",
            choices: ["A steady room ambience", "A much louder song", "A whoosh on every cut"],
            answer: 0,
            explanation: "A continuous background makes the cuts feel like one place."
        },
        {
            question: "You add a whoosh to every movement in your video. What is the likely result?",
            choices: ["It becomes noise, with no impact", "It feels more professional", "The video feels a lot shorter"],
            answer: 0,
            explanation: "Emphasis works because it is rare."
        },
        {
            question: "A footstep sound is a few frames after the foot lands. What do you do?",
            choices: ["Move it to the landing frame", "Make the sound louder", "Delete the whole picture"],
            answer: 0,
            explanation: "Sound must land on its action, or it looks and feels fake."
        },
        {
            question: "Where can you get sounds for your video?",
            choices: ["A licensed library, or record your own", "Any website, because sounds are free", "Copy them from films"],
            answer: 0,
            explanation: "Sounds are copyrighted too, so use licensed ones or your own recordings."
        }
    ]
};
