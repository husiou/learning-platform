// Advanced, unit 2, lesson 1 (practice last): J-cuts and L-cuts, where the sound and the picture change at different moments.
export const jCutsAndLCuts = {
    slug: "j-cuts-and-l-cuts",
    title: "J-cuts and L-cuts",
    summary: "Let the sound and the picture change at different moments, so a conversation or a scene change flows instead of snapping.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Split the sound from the picture",
            blocks: [
                "In a plain cut, the picture and the sound of the next shot begin together. That is fine, but it can feel abrupt, like every change is a hard stop. Editors often split the two: the sound changes at one moment, and the picture at another.",
                "In a J-cut, the sound of the next shot starts before its picture. You hear the next scene or the next speaker a moment before you see them. In an L-cut, the sound of the current shot carries on over the next picture. You keep hearing someone talk while the picture has already moved to what they are talking about, or to the person listening. The names come from the shape the clips make on a timeline: the audio of one sticks out like the tail of a J or an L.",
                {
                    type: "choice", id: "which-cut",
                    question: "You hear the next speaker's voice a moment before you see them. What is this?",
                    choices: [
                        "A J-cut",
                        "An L-cut",
                        "A jump cut"
                    ],
                    answer: 0,
                    feedback: ["", "In an L-cut the earlier sound carries on, and the next sound does not lead.", "A jump cut is a cut between two similar shots of the same subject, and it does not split sound and picture."],
                    explanation: "The next sound arrives before the next picture, which is a J-cut."
                },
                "These cuts make a conversation feel natural, because in real life you hear someone start speaking before you look at them, and you watch a listener's face while someone else talks. They also smooth a scene change: a sound from the next place, such as traffic or music, arrives first and prepares the viewer for where they are going.",
                "To make one, trim the picture and the audio of a clip separately. Most editors let you unlink the audio, or drag the edge of just the audio or just the video. Add a short audio fade or a quick crossfade where the sound changes, so the change does not click.",
                {
                    type: "choice", id: "why-split",
                    question: "You are cutting a conversation between two people. What does an L-cut let you do?",
                    choices: [
                        "Show the listener's reaction while the speaker continues",
                        "Make the speaker louder than the listener",
                        "Remove the need for audio"
                    ],
                    answer: 0,
                    feedback: ["", "Volume is a different setting from where the cuts fall.", "The audio is still there, it just carries on over the next picture."],
                    explanation: "The speaker's sound carries on, so the picture can show the reaction."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-j-l-cut", title: "A conversation with J-cuts and L-cuts",
                    brief: "Film or find a short two-person conversation, or a scene with a change of place. Edit it first with plain cuts, then again using at least two J-cuts and two L-cuts, and compare how they feel.",
                    rules: [
                        "Make a plain-cut version first, then a version with split sound and picture",
                        "At least two J-cuts and two L-cuts in the second version",
                        "A short audio fade or crossfade at each sound change so nothing clicks",
                        "Keep each version under 40 seconds"
                    ],
                    lookFor: ["Does the second version flow more naturally when you play it without looking at the timeline?", "Is there any place where the sound change clicks or feels abrupt?"],
                    push: "Use a J-cut to bring in a sound from the next scene, like traffic or music, a moment before the picture changes.",
                    reflect: {
                        question: "How did the J-cuts and L-cuts change the edit?",
                        options: [
                            { label: "It felt smoother", next: "That is the usual result. Try making every scene change in your next video a J-cut, and see how many you can make without it feeling forced." },
                            { label: "I could show reactions", next: "L-cuts are the reaction-shot tool. Try cutting to the listener just before the speaker's key point, so their face arrives with it." },
                            { label: "I could not tell the difference", next: "Make the overlap longer, so the sound leads or trails by a clear moment. A tiny overlap is easy to miss." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A J-cut lets the next shot's sound start before its picture. An L-cut lets the current sound carry on over the next picture.",
        "They make conversations feel natural and scene changes smoother, and they let you show a reaction while someone is still speaking.",
        "Unlink the audio or trim it on its own, and add a short fade where the sound changes."
    ],
    quiz: [
        {
            question: "You want to show a listener's face while a speaker finishes their sentence. What do you use?",
            choices: ["An L-cut", "A J-cut", "A dissolve"],
            answer: 0,
            explanation: "The speaker's audio carries on while the picture moves to the listener."
        },
        {
            question: "A scene change feels abrupt. You have the next scene's ambient sound. What helps?",
            choices: ["Start it a moment early", "Turn the audio down low", "Make the picture change faster"],
            answer: 0,
            explanation: "A J-cut lets the sound of the next place arrive first and prepares the viewer."
        },
        {
            question: "You trim a clip's audio, but the video moves with it. What do you need to do?",
            choices: ["Unlink the audio from the video", "Delete the video", "Export first"],
            answer: 0,
            explanation: "You have to unlink them, or trim their edges separately, to change them at different moments."
        },
        {
            question: "Why are they called J-cuts and L-cuts?",
            choices: ["They are named after editors", "They are the only cuts allowed", "The clips form those shapes on a timeline"],
            answer: 2,
            explanation: "The audio sticks out from the picture, like the tail of a J or an L."
        }
    ]
};
