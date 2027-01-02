// Advanced, unit 5, lesson 4 (practice last): one master and several deliverables, without repeated quality loss.
export const deliveringForManyPlatforms = {
    slug: "delivering-for-many-platforms",
    title: "Delivering for many platforms",
    summary: "Export one high-quality master, then make each platform's version from it, and avoid losing quality with every copy.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "One master, many versions",
            blocks: [
                "Most creators post the same video in more than one place: a tall version for short-form feeds, a wide one for a video site, sometimes a square one. The mistake is to export each one separately from scratch, or worse, to re-upload and download a finished video and process it again.",
                "Every time a video is compressed, it loses a little quality, and the loss adds up. The safer approach is to export a master once, at high quality, straight from your project, and keep it. Then make each delivery version from the project or from that master, never from a version that was already compressed for a platform.",
                {
                    type: "choice", id: "master-source",
                    question: "You need a tall version and a wide version. Where do you make them from?",
                    choices: [
                        "Your project, or a high-quality master",
                        "A copy downloaded from a platform",
                        "A screen recording of the video"
                    ],
                    answer: 0,
                    feedback: ["", "A downloaded copy has already been compressed, so it loses quality again.", "A screen recording compresses it again and lowers the quality further."],
                    explanation: "Starting from the best source each time avoids stacking quality loss."
                },
                "Each platform has its own shape and limits, so make the version to fit. A tall version needs its own framing and text inside the safe area, not just a crop of the wide one, because a crop can cut off your subject and your captions. Check each platform's current length, size and format limits before you export, because they change. Keep captions as a separate file where a platform supports it, and export a clean copy with no captions for other languages.",
                {
                    type: "choice", id: "crop-tall",
                    question: "You crop a wide video to make a tall one. What is the likely problem?",
                    choices: [
                        "The subject or text may be cut off",
                        "The file gets bigger",
                        "The sound changes"
                    ],
                    answer: 0,
                    feedback: ["", "The file size is not the main issue with cropping.", "Cropping the picture does not change the audio."],
                    explanation: "A tall frame shows less width, so reframe the shot and place text in the safe area."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-deliver", title: "One master, three deliveries",
                    brief: "Take a finished video. Export one high-quality master, then make a tall version and a wide version from it or from the project. Reframe the tall one instead of just cropping, and check each on the platform it is for.",
                    rules: [
                        "Export a master at high quality, and keep it",
                        "Make a tall and a wide version, each fitted to its shape",
                        "Reframe the tall version and keep text inside the safe area",
                        "Check each version on its platform or a phone before posting"
                    ],
                    lookFor: ["Is the subject fully in frame in every version?", "Is any text or caption covered by an app button in the tall version?"],
                    push: "Compare a version made from the master with one made from a copy already downloaded from a platform, and look for lost quality.",
                    reflect: {
                        question: "What took the most care?",
                        options: [
                            { label: "Reframing the tall version", next: "Reframing is where most of the work is. Try filming with both shapes in mind, so you leave room around the subject for both." },
                            { label: "Checking limits and formats", next: "Limits change, so keep a short note of the current ones for each platform you use, with the date you checked." },
                            { label: "Keeping the master", next: "A good master is your safety net. Store it in a known place and name it with a version, so you can always make a new delivery from it." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Every compression loses a little quality, and it adds up. Export one high-quality master and make deliveries from it or from the project.",
        "Never make a delivery from a copy that was already compressed, such as a downloaded video or a screen recording.",
        "Reframe for each shape, keep text in the safe area, and check each platform's current limits before exporting."
    ],
    quiz: [
        {
            question: "You lose your project file but still have the master. What can you do?",
            choices: ["Make new versions from the master", "Do nothing at all", "Re-film the whole video"],
            answer: 0,
            explanation: "A high-quality master is a good source for new versions."
        },
        {
            question: "A downloaded copy of your video looks soft compared with the original. Why?",
            choices: ["It was compressed again", "It is too long", "The sound is quiet"],
            answer: 0,
            explanation: "Each compression removes detail."
        },
        {
            question: "Your tall version hides your caption under an app button. What do you do?",
            choices: ["Move the text into the safe area", "Make the text smaller", "Remove the caption"],
            answer: 0,
            explanation: "The safe area keeps text clear of the buttons apps put on top."
        },
        {
            question: "You are about to post. What should you check first?",
            choices: ["The platform's current limits and format", "Last year's rules", "Nothing, they never change"],
            answer: 0,
            explanation: "Platforms change their limits, so check the current ones."
        }
    ]
};
