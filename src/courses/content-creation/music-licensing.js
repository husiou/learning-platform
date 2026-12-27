// Basics, unit 3, lesson 4 (practice last): music licensing and platform claims. General information, not legal advice.
// Claim vs strike follows YouTube's help pages. "Royalty-free" meaning is from licensing guides.
export const musicLicensing = {
    slug: "music-licensing",
    title: "Music licensing",
    summary: "Why you cannot just use any song, what royalty-free really means, and the difference between a claim and a strike, then build a music kit you can trust.",
    minutes: 8,
    format: "task",
    sections: [
        {
            heading: "Songs have owners",
            blocks: [
                "A song is usually owned twice: the composition (the notes and words) and the recording (that particular performance). Using it in a video means copying it, so you need permission, normally through a license. Credit alone does not replace permission, and neither does a disclaimer like \"no copyright intended\". Fair use exists in some countries, such as the United States, but it is a defense judged case by case, not a rule you can count on for background music. This is general information, not legal advice.",
                {
                    type: "choice", id: "credit-enough",
                    question: "You credit the artist in your video description. Does that make using their song allowed?",
                    choices: [
                        "Yes, credit is the only requirement",
                        "Yes, but only for monetized videos",
                        "No, credit does not replace permission"
                    ],
                    answer: 2,
                    feedback: [
                        "Credit is sometimes a condition of a license, but it is not a license by itself.",
                        "Monetization makes a problem more likely. It does not create permission.",
                        ""
                    ],
                    explanation: "Permission comes from a license, not from crediting."
                },
                "Royalty-free usually means you pay once, or subscribe, and do not owe a fee each time the video is viewed. It does not mean free of rules. Each library has its own terms: what platforms, commercial or personal use, how long, and whether you must credit. Free music can have conditions too, and many Creative Commons tracks require credit while some forbid commercial use. Keep proof of your license, because a video can still get an automatic claim if the system does not know about it.",
                {
                    type: "choice", id: "royalty-free",
                    question: "A track is labeled royalty-free. What can you safely conclude?",
                    choices: [
                        "It costs nothing, and no rules apply to its use",
                        "No fee per view, but the license terms still apply",
                        "You own the song outright after downloading it"
                    ],
                    answer: 1,
                    feedback: [
                        "Royalty-free is about fees per use. It does not remove the license terms.",
                        "",
                        "You have a license to use it, not ownership of the song."
                    ],
                    explanation: "Read the terms for what you plan to do."
                }
            ]
        },
        {
            heading: "Claims and strikes",
            blocks: [
                "On YouTube, a Content ID claim is automatic: the system matches your video to a registered song, and the owner chooses what happens, such as blocking the video, putting ads on it, or just tracking it. A claim does not give your channel a strike. A copyright strike comes from a takedown request and applies to the whole channel, not just that video. Other platforms have their own systems, so check each place you publish.",
                "Disputing a claim without a good reason can lead the owner to file a takedown, which can then cause a strike. Dispute only when you actually hold the rights, for example through a license.",
                {
                    type: "choice", id: "claim-vs-strike",
                    question: "Your video gets an automatic Content ID claim. Does your channel get a strike?",
                    choices: [
                        "Yes, every claim is a strike",
                        "No, a claim is not a strike",
                        "Only if the video is public"
                    ],
                    answer: 1,
                    feedback: [
                        "A strike comes from a takedown request, which is different.",
                        "",
                        "Visibility does not decide it. The type of action does."
                    ],
                    explanation: "A claim lets the owner decide what happens to that video. A strike comes from a takedown request."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-music-kit", title: "Build a music kit you can trust",
                    brief: "Find three tracks you are allowed to use in videos, such as from a royalty-free library or a Creative Commons source. For each, write down where it came from, what the license allows, whether you must credit, and save a copy of the license or its page.",
                    rules: [
                        "Three tracks that fit three different moods",
                        "For each: the source, what the license allows, and whether credit is required",
                        "Save proof (a screenshot or the license text) next to each track",
                        "Only keep a track if you can say what you are allowed to do with it"
                    ],
                    lookFor: ["Could you say, for each track, exactly what you are allowed to do with it?", "Is the proof saved somewhere you can find it later?"],
                    push: "Add a one-line note to each track about what kind of edit it suits, like fast cuts or a slow montage.",
                    reflect: {
                        question: "What was hardest to find?",
                        options: [
                            { label: "A license I could actually understand", next: "That is common. Pick sources with plain-language summaries, and when in doubt keep to what the terms clearly say." },
                            { label: "Music that sounded good", next: "A small library with good taste is worth more than a huge one. Save the ones you love so you do not search again." },
                            { label: "Knowing if credit was needed", next: "Make a habit of saving the credit line next to the track, so it is ready to paste." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A song has owners, and permission comes from a license. Credit and disclaimers do not replace it.",
        "Royalty-free means no fee per view, not free of rules. Read the terms and keep proof.",
        "A claim is automatic and lets the owner decide. A strike comes from a takedown, so dispute only when you hold the rights."
    ],
    quiz: [
        {
            question: "A friend sends you a song they love. Can you use it in your video?",
            choices: ["Only with a license", "Yes, they gave it to you", "Yes, if you credit them"],
            answer: 0,
            explanation: "Permission comes from a license."
        },
        {
            question: "A library says royalty-free. What should you still read?",
            choices: ["Nothing", "Only the price", "Its terms for your use"],
            answer: 2,
            explanation: "The terms of the license still apply."
        },
        {
            question: "You get a claim on a track you hold a license for. What do you do?",
            choices: ["Delete the video", "Ignore it forever", "Dispute it with your proof"],
            answer: 2,
            explanation: "Dispute only when you hold the rights, with proof."
        },
        {
            question: "Your channel gets a copyright strike. Where did it come from?",
            choices: ["An automatic claim", "A takedown request", "A blocked ad"],
            answer: 1,
            explanation: "A weak dispute can lead to a takedown and a strike."
        }
    ]
};
