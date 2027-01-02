// Growth, unit 1, lesson 3 (practice last): packaging. Titles and covers that promise honestly and get the right people to click.
export const titlesAndThumbnails = {
    slug: "titles-and-thumbnails",
    title: "Titles and covers",
    summary: "Package a video with a title and a cover frame that promise what it delivers, and make sure they work together.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "The package decides who watches",
            blocks: [
                "Before anyone sees your editing, they see the package: the title, and the thumbnail or cover frame. If the package does not make someone curious, the best video in the world is not watched. Packaging is part of making the video, and worth as much thought as the hook.",
                "A strong title does three things: it says what the video is about, it gives a reason to watch, and it is clear at a glance. Use plain words your audience would use, put the important words first because titles get cut off, and keep it short. A good cover adds something the title does not, such as a face with an expression, the result, or a single strong image. It should be readable when small, with very few words.",
                {
                    type: "choice", id: "title-clear",
                    question: "Which title works best?",
                    choices: [
                        "I fixed my bike brakes in five minutes",
                        "Video number 47",
                        "You will not believe what happened"
                    ],
                    answer: 0,
                    feedback: ["", "It says nothing about what is in the video.", "It is vague, and it promises a surprise that the video may not deliver."],
                    explanation: "A clear title says what it is and gives a reason to watch."
                },
                "Packaging must be honest. The title and the cover make a promise, and the video has to keep it. Exaggerated packaging may get clicks, but viewers who feel tricked leave quickly, and that hurts how the platform judges your video. The goal is not the most clicks, it is the right people clicking and staying.",
                {
                    type: "choice", id: "package-honest",
                    question: "Your cover shows a dramatic moment that is not in the video. What is the likely result?",
                    choices: [
                        "Viewers leave quickly, and trust drops",
                        "More people stay to the end",
                        "Nothing changes"
                    ],
                    answer: 0,
                    feedback: ["", "People who feel tricked leave, and they do not stay.", "Packaging that does not match the video costs watch time and trust."],
                    explanation: "A package that over-promises gets clicks but loses viewers."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-package", title: "Five titles, three covers",
                    brief: "Take a video you have made. Write five different titles for it, and design three covers. Choose the best title and cover pair, check it at the size it will be seen on a phone, and ask three people which they would click.",
                    rules: [
                        "Five different titles, each clear, with the important words first",
                        "Three cover designs with very few words, readable when small",
                        "Every title and cover must be something the video delivers",
                        "Test your favourite pair with three people at phone size"
                    ],
                    lookFor: ["Can you read the cover text at the size it appears on a phone?", "Does the title say something the cover does not, instead of repeating it?"],
                    push: "Show people only the title, then only the cover, and ask what they expect. See whether the two agree.",
                    reflect: {
                        question: "What made the biggest difference?",
                        options: [
                            { label: "A clearer title", next: "Clear beats clever. Try writing the title as if answering the question a viewer would type to find it." },
                            { label: "A simpler cover", next: "Fewer elements are read faster. Try removing everything from the cover except the one thing that makes someone curious." },
                            { label: "Testing at phone size", next: "Most viewers see a small image. Make checking at phone size your last step every time." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "People see the title and cover before your editing, so packaging is part of making the video.",
        "A strong title is clear and says what the video is about and why to watch, with the important words first. A cover adds one strong image, with few words, readable small.",
        "Packaging must be honest. A promise the video does not keep loses viewers and trust."
    ],
    quiz: [
        {
            question: "Your title is long and the end is cut off on a phone. What do you do?",
            choices: ["Put the key words first", "Make the font much smaller", "Remove the title completely"],
            answer: 0,
            explanation: "Titles get cut off, so the key words should come first."
        },
        {
            question: "Your cover has a paragraph of text. What is the problem?",
            choices: ["Nobody can read it at a small size", "It is too colourful", "It uses too few words"],
            answer: 0,
            explanation: "A cover is seen small, so it needs very few words."
        },
        {
            question: "A dramatic title gets many clicks, but most people leave in seconds. What does that tell you?",
            choices: ["The package over-promised", "The video is simply too long", "The cover image is too small"],
            answer: 0,
            explanation: "Clicks without staying usually mean the promise was not kept."
        },
        {
            question: "You cannot decide between two covers. What is a good way to choose?",
            choices: ["Show both to a few people at phone size", "Pick the one you made last", "Flip a coin"],
            answer: 0,
            explanation: "Fresh eyes at the real size tell you more than your own opinion."
        }
    ]
};
