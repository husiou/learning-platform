// Growth, unit 2, lesson 4 (practice last): helping the right people find a video: words in the title, description and captions, and restrained tags.
export const discoveryDescriptionsAndHashtags = {
    slug: "discovery-descriptions-and-hashtags",
    title: "Being found: words, descriptions and tags",
    summary: "Help the right people find a video by using the words they would search for, in the title, description, captions and a few honest tags.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Use the words they use",
            blocks: [
                "Platforms cannot watch a video the way a person does. They read the words you give them, and they watch what viewers do. The words they read are the title, the description, the captions, and any tags or hashtags, and together they help decide who is shown your video and when it appears in a search.",
                "Write for people first. Use the plain words a viewer would type, and put the main one in the title and early in the description. If your audience searches for \"beginner sourdough\", do not call it \"a baking journey\". Describe what the video covers in a sentence or two, and add anything useful, such as steps or links. Captions help too, because they put the spoken words in writing, and they help viewers who cannot listen.",
                {
                    type: "choice", id: "search-words",
                    question: "Your audience searches for \"quick desk stretches\". Which title helps them find you?",
                    choices: [
                        "Quick desk stretches at work",
                        "My morning thoughts today",
                        "A little video to watch"
                    ],
                    answer: 0,
                    feedback: ["", "It says nothing about the content, so no one searching would match it.", "It has no words a viewer would search for."],
                    explanation: "Use the words your audience would type, and put them in the title."
                },
                "Tags and hashtags are a small help, not a trick. Use a few that describe the video honestly. Adding many unrelated ones to catch attention usually does not help, and some platforms treat it as spam. Never tag something that the video is not about. Relevance, not volume, is what both viewers and platforms reward.",
                {
                    type: "choice", id: "tag-stuffing",
                    question: "You add twenty popular hashtags that have nothing to do with your video. What is likely?",
                    choices: [
                        "It looks like spam and may hurt you",
                        "It reaches far more of the right people",
                        "It makes no difference"
                    ],
                    answer: 0,
                    feedback: ["", "Irrelevant tags bring the wrong viewers, who leave quickly.", "It can be treated as spam, so it may do harm."],
                    explanation: "A few honest, relevant tags help, and piles of unrelated ones can hurt."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-discovery", title: "Write the words for a video",
                    brief: "Take a video, and write its title, description and a few tags using the words your audience would really search for. Find those words by checking search suggestions and real questions. Compare your draft with what you would have written without research.",
                    rules: [
                        "Find at least five real phrases from search suggestions or questions",
                        "A title with the main phrase in it, clear at a glance",
                        "A description of a sentence or two that starts with what the video covers",
                        "Three to five tags that honestly describe the video"
                    ],
                    lookFor: ["Would someone searching for this topic find your title a match?", "Is every tag something the video is really about?"],
                    push: "Ask three people what they would type to find a video like yours, and compare their words with yours.",
                    reflect: {
                        question: "What did the research change?",
                        options: [
                            { label: "My title words", next: "People often use plainer words than creators do. Try using the phrase you found in the title, and keep your style in the rest." },
                            { label: "My description", next: "Starting the description with what the video covers helps both people and platforms. Put extra links and credits after it." },
                            { label: "Nothing much", next: "Then your instincts match your audience, which is good. Check again in a month, because what people search for changes." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Platforms read the title, description, captions and tags, and watch what viewers do, to decide who sees a video.",
        "Use the plain words your audience would type, with the main one in the title and early in the description.",
        "Use a few honest, relevant tags. Piles of unrelated ones look like spam."
    ],
    quiz: [
        {
            question: "You want to know what your audience searches for. Where do you look?",
            choices: ["Search suggestions and real questions", "Your own favourite words", "What you posted last year"],
            answer: 0,
            explanation: "Real searches show the words people use."
        },
        {
            question: "A video has no description at all. What is missed?",
            choices: ["A chance to say what it covers", "Nothing at all is missed", "A required copyright notice"],
            answer: 0,
            explanation: "A description tells people and platforms what the video is about."
        },
        {
            question: "You tag a video with a famous name that it does not mention. What is the likely result?",
            choices: ["Viewers leave, and it looks misleading", "More loyal viewers stay on", "A higher quality score for it"],
            answer: 0,
            explanation: "Tags that do not match the video bring the wrong audience."
        },
        {
            question: "Why do captions help discovery as well as access?",
            choices: ["They put the spoken words in writing", "They make the video shorter", "They replace the title"],
            answer: 0,
            explanation: "Written words can be read by platforms and people who cannot listen."
        }
    ]
};
