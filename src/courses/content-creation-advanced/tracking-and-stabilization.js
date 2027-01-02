// Advanced, unit 3, lesson 4 (practice last): stabilising shaky footage and tracking graphics to moving things.
export const trackingAndStabilization = {
    slug: "tracking-and-stabilization",
    title: "Tracking and stabilization",
    summary: "Steady shaky footage, stick a graphic to something that moves, and know what each costs you.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Steady it, or follow it",
            blocks: [
                "Stabilization reduces camera shake in a clip. The editor measures how the picture wobbles from frame to frame and moves and crops the picture to cancel it out. It works best on small, steady wobble, such as a handheld walk. It cannot rescue footage that is violently shaking, and it has a cost: the picture is cropped and sometimes warped, so you lose some of the frame and may see a wobbly, rubbery look on fast movement.",
                "The better fix is at the time of filming. Hold the camera with both hands, tuck your elbows in, walk with bent knees, or use a tripod or a small gimbal. Stabilization in the editor is a repair, and steady footage is always better than repaired footage.",
                {
                    type: "choice", id: "stabilize-cost",
                    question: "What is a cost of stabilizing a clip in the editor?",
                    choices: [
                        "The picture is cropped in",
                        "The sound gets quieter",
                        "The clip gets longer"
                    ],
                    answer: 0,
                    feedback: ["", "Stabilization changes the picture, not the sound.", "The length stays the same."],
                    explanation: "The editor moves and crops the picture to cancel the shake."
                },
                "Tracking is the opposite job. Instead of cancelling movement, it measures the movement of something in the shot, such as a person's face, a moving car or a sign, and applies the same movement to something you add. Tracked text then sticks to the object as it moves. It is how a label follows a product, or how you blur a face or a licence plate on moving footage.",
                {
                    type: "choice", id: "tracking-use",
                    question: "You want a blur to follow a moving car's licence plate. What do you use?",
                    choices: [
                        "Tracking the blur",
                        "Stabilizing the whole clip",
                        "A slow zoom on the car"
                    ],
                    answer: 0,
                    feedback: ["", "Stabilization steadies the whole clip, and does not make an added effect follow an object.", "A zoom changes the frame, not where the blur sits."],
                    explanation: "Tracking copies the object's movement onto the effect, so it stays on the plate."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-tracking", title: "Steady it, then make a label follow",
                    brief: "Film a short clip while walking, with and without holding the camera carefully. Stabilize the worse one and compare. Then film something that moves, and attach a text label or a blur to it with tracking.",
                    rules: [
                        "Film one walking clip carelessly and one with a careful hold",
                        "Stabilize the careless one, and compare it with the careful one",
                        "Film a moving subject, such as a person walking or a ball rolling",
                        "Track a label or a blur to the subject so it sticks while it moves"
                    ],
                    lookFor: ["Does the stabilized clip show any rubbery warping, or a lost edge?", "Does the tracked label stay on the subject the whole way?"],
                    push: "Film something that passes behind an obstacle, and see what happens to the track when the subject is hidden.",
                    reflect: {
                        question: "What did you notice?",
                        options: [
                            { label: "Careful filming beat stabilizing", next: "That is the lesson. Make a habit of holding the camera steadily, because stabilization only reduces the damage." },
                            { label: "The track drifted", next: "Tracks drift when the subject turns, moves fast or is hidden. Track in shorter sections, and fix the drift by hand where it slips." },
                            { label: "Stabilizing cropped my shot", next: "Cropping is the price. Film slightly wider than you need, so the crop still leaves the shot you wanted." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Stabilization cancels shake by moving and cropping the picture. It costs some of the frame and can warp fast movement.",
        "The best fix is steady filming: two hands, elbows in, bent knees, or a tripod or gimbal.",
        "Tracking does the opposite: it copies a moving object's movement onto something you add, such as a label or a blur."
    ],
    quiz: [
        {
            question: "You are filming on the move and know you will stabilize later. What do you do?",
            choices: ["Film a little wider than you need", "Film as close as you can", "Film in the dark"],
            answer: 0,
            explanation: "Stabilizing crops the frame, so extra room keeps your intended shot."
        },
        {
            question: "You need a name tag to follow a person walking. What do you use?",
            choices: ["Tracking", "Stabilization", "A mask"],
            answer: 0,
            explanation: "Tracking applies the person's movement to the tag."
        },
        {
            question: "Stabilized footage looks wobbly, like jelly. What is the likely cause?",
            choices: ["The shake was too strong", "The clip is too long", "The music is wrong"],
            answer: 0,
            explanation: "Stabilization struggles with strong shake, and can warp the picture."
        },
        {
            question: "Which is the best way to have steady footage?",
            choices: ["Film steadily in the first place", "Stabilize everything in the editor", "Film in slow motion"],
            answer: 0,
            explanation: "Stabilization is a repair, and steady footage is always better."
        }
    ]
};
