export const shootingGoodFootage = {
    slug: "shooting-good-footage",
    title: "Shooting footage that edits well",
    summary: "Light, steadiness, sound and extra footage: the few things that make your edit easier before you ever open the editor.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Fix it in the shoot",
            blocks: [
                "Most of what makes an edit look good is decided when you film. Bad light, shaky shots and muffled sound are hard to repair afterwards, and easy to avoid while shooting.",
                "Light first. Face the light, with a window or the sun in front of your subject, not behind them. A subject with a bright window behind them turns into a dark shape, called a backlight. Soft, even light, like a shaded spot or a window on a cloudy day, flatters faces better than hard direct sun or a single overhead lamp.",
                "Hold still. Brace your elbows against your body, lean on a wall or a table, or prop the phone up. A steady shot looks deliberate, and a shaky one looks accidental. Film each shot a few seconds longer at the start and end than you think you need, so you have room to cut.",
                {
                    type: "choice", id: "shoot-light",
                    question: "You are filming a person sitting in front of a bright window. What happens?",
                    choices: [
                        "They look perfectly lit",
                        "The video gets sharper",
                        "They turn dark and hard to see"
                    ],
                    answer: 2,
                    feedback: [
                        "The bright window makes the camera expose for the light, leaving them dark.",
                        "Light behind a subject does not add sharpness.",
                        ""
                    ],
                    explanation: "Turn them to face the window instead, so the light falls on them."
                },
                "Sound is half the video. Get close to whoever is speaking, and choose a quiet place, away from fans, traffic and echo. A phone held close picks up a voice far better than one across a room. Then record a few extra shots to cut away to: hands, the place, the object. Those are your B-roll, and you cannot add them later if you did not film them.",
                {
                    type: "choice", id: "shoot-extra",
                    question: "You are about to stop filming a talking shot. What else do you film?",
                    choices: [
                        "The same shot again, from further away",
                        "A few close-ups of the place and hands to cut away to",
                        "Nothing, you can add it later"
                    ],
                    answer: 1,
                    feedback: [
                        "That gives you the same view, not a cutaway.",
                        "",
                        "You cannot add footage you did not film."
                    ],
                    explanation: "Cutaways hide cuts, and you need to shoot them while you are there."
                }
            ]
        },
        {
            heading: "Try it",
            blocks: [
                {
                    type: "make", id: "make-bad-then-good", title: "Same scene, bad then good",
                    brief: "Pick one simple subject, like a friend, a mug or your own face. Film it once the easy way: standing back, with a window behind it, and handheld. Then film it again with the light in front, close up, and braced or propped. Put them side by side and watch both with sound.",
                    rules: [
                        "Same subject, same place, two takes",
                        "Take one: light behind, far away, handheld",
                        "Take two: light in front, close, braced or propped",
                        "Film at least two extra cutaway shots for take two"
                    ],
                    lookFor: ["Can you clearly see the difference in the picture?", "Can you hear the difference in the sound?"],
                    push: "Try a third take in the shade, or by a window on the other side, and compare all three.",
                    reflect: {
                        question: "What made the biggest difference?",
                        options: [
                            { label: "The light", next: "Light is usually the biggest change. Next time, check where the light falls before you press record." },
                            { label: "The sound", next: "Sound is easy to forget and hard to fix. Next time, listen with headphones for a moment before you start." },
                            { label: "Holding steady", next: "A steady shot looks intentional. A prop or a table is often better than your hands." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Face the light. A bright window behind your subject turns them into a dark shape.",
        "Hold the camera steady, shoot a little longer than you need, and get close for clean sound.",
        "Film cutaways while you are there, since you cannot add them later."
    ],
    quiz: [
        {
            question: "A shot is dark and the subject is hard to see, with a window behind them. What is the fix?",
            choices: ["Turn the brightness up in the edit", "Turn them to face the window", "Add music"],
            answer: 1,
            explanation: "Moving the light is much better than repairing it afterwards."
        },
        {
            question: "Your recording of a voice is muffled and echoey. What helps most next time?",
            choices: ["Get closer, somewhere quieter", "Film from further away", "Use a filter"],
            answer: 0,
            explanation: "Fix sound at the source, since editing cannot remove echo well."
        },
        {
            question: "You have a talking shot and need to hide a cut later. What should you have filmed?",
            choices: ["A longer talking shot", "A second copy of the file", "Cutaway shots of hands or the place"],
            answer: 2,
            explanation: "Cutaways are B-roll, and they have to be filmed on the day."
        }
    ]
};
