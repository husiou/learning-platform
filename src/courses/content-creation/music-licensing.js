// Basics, unit 3, lesson 4: music licensing and platform claims. General information, not legal advice.
// Claim vs strike follows YouTube's help pages. "Royalty-free" meaning is from licensing guides.
export const musicLicensing = {
    slug: "music-licensing",
    title: "Music licensing",
    summary: "Why you cannot just use any song, what royalty-free really means, and the difference between a claim and a strike.",
    minutes: 26,
    sections: [
        {
            heading: "Songs have owners",
            blocks: [
                {
                    type: "choice", id: "pretest-license", pretest: true,
                    question: "Before we explain it: you add a popular song to your video and write \"no copyright intended\" in the description. Does that give you permission?",
                    choices: [
                        "No, the owner still controls the song",
                        "Yes, saying so is enough",
                        "Yes, if the clip is under 30 seconds"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A disclaimer does not grant permission. Only a license or an exception in law does.",
                        "There is no safe length. People often believe this, but it is a myth."
                    ],
                    explanation: "A song is owned by someone. You need a license, or another legal basis, whatever the description says."
                },
                "A song is usually owned twice: the composition (the notes and words) and the recording (that particular performance). Using it in a video means copying it, so you need permission, normally through a license. Credit alone does not replace permission, and neither does a disclaimer. Fair use exists in some countries, such as the United States, but it is a defense judged case by case, not a rule you can count on for background music. This is general information, not legal advice.",
                {
                    type: "choice", id: "credit-enough",
                    question: "You credit the artist in your video description. Does that make using their song allowed?",
                    choices: [
                        "No, credit does not replace permission",
                        "Yes, credit is the only requirement",
                        "Yes, but only for monetized videos"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Credit is sometimes a condition of a license, but it is not a license by itself.",
                        "Monetization makes a problem more likely, it does not create permission."
                    ],
                    explanation: "Permission comes from a license, not from crediting."
                }
            ]
        },
        {
            heading: "What royalty-free means",
            blocks: [
                "Royalty-free usually means you pay once, or subscribe, and do not owe a fee each time the video is viewed. It does not mean the music costs nothing. Each library has its own license terms: what platforms, commercial or personal use, how long, and whether you must credit. Read them for what you plan to do.",
                "Free music can come with conditions too. Many Creative Commons tracks require credit, and some forbid commercial use. Even when you hold a license, a video can still receive an automatic claim if the system does not know about your license, so keep proof of it.",
                {
                    type: "choice", id: "royalty-free",
                    question: "A track is labeled royalty-free. What can you safely conclude?",
                    choices: [
                        "No fee per view, but the license terms still apply",
                        "It costs nothing, and no rules apply to its use",
                        "You own the song outright after downloading it"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Many royalty-free tracks are paid, and every license has terms.",
                        "A license lets you use the track. It does not transfer ownership."
                    ],
                    explanation: "Royalty-free is about how you pay, not about whether rules exist."
                }
            ]
        },
        {
            heading: "Claims and strikes on YouTube",
            blocks: [
                "On YouTube, a Content ID claim is automatic: the system matches your video to a registered song. The owner then chooses what happens, such as blocking the video, putting ads on it, or just tracking it. A claim does not give your channel a strike. A copyright strike comes from a takedown request, and it applies to the whole channel, not just that one video. Other platforms have their own systems, so check the rules of each place you publish.",
                {
                    type: "fill", id: "claim-strike",
                    question: "Which one counts against the whole channel, a claim or a strike? (one word)",
                    answers: ["strike"],
                    hint: "One comes from a takedown request.",
                    explanation: "A strike applies to the channel. A Content ID claim, by itself, does not."
                },
                {
                    type: "choice", id: "claim-effect",
                    question: "A Content ID claim arrives on your video. What decides what happens to it?",
                    choices: [
                        "The owner's settings, such as block or monetize",
                        "A random penalty that YouTube picks each time",
                        "How many views the video has already gained"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The outcome follows what the rights owner set up.",
                        "Views do not decide the outcome."
                    ],
                    explanation: "The owner picks the action for matches to their music."
                },
                "Disputing a claim without a good reason can lead the owner to file a takedown, which can then cause a strike. So dispute only when you actually hold the rights, such as through a license.",
                {
                    type: "choice", id: "dispute",
                    question: "You get a claim, but you do not have a license for the song. What is the safest step?",
                    choices: [
                        "Replace the song or accept the claim's outcome",
                        "Dispute it anyway and hope it is dropped",
                        "Delete the video and re-upload it unchanged"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A baseless dispute can lead to a takedown request, and then a strike.",
                        "Re-uploading the same audio will usually be matched again."
                    ],
                    explanation: "Without rights, replacing the music avoids escalating the problem."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Believing a short clip, a disclaimer or credit makes it allowed. Assuming royalty-free means free of rules. Not saving the license for the tracks you use. Disputing a claim you have no basis for. Using one license for a platform or purpose it does not cover."
                }
            ]
        }
    ],
    recap: [
        "A song is owned, usually as a composition and as a recording. You need a license, and credit or a disclaimer does not replace one.",
        "Fair use is a case-by-case defense, not a plan. This is general information, not legal advice.",
        "Royalty-free means no fee per view. It does not mean free of cost or free of rules.",
        "A Content ID claim is automatic and does not give a strike. A strike comes from a takedown request and applies to the whole channel.",
        "Keep your licenses, and dispute only when you hold the rights."
    ],
    quiz: [
        {
            question: "Does crediting an artist give you permission to use their song?",
            choices: ["No", "Yes", "Only for 30 seconds"],
            answer: 0,
            explanation: "Permission comes from a license."
        },
        {
            question: "What does royalty-free usually mean?",
            choices: ["No fee for each view", "The music costs nothing", "You own the track"],
            answer: 0,
            explanation: "You pay once or subscribe, and each license has terms."
        },
        {
            question: "What is a Content ID claim?",
            choices: ["An automatic match to a registered song", "A channel-wide penalty", "A request to delete your account"],
            answer: 0,
            explanation: "The owner then chooses to block, monetize or track."
        },
        {
            question: "What does a copyright strike apply to?",
            choices: ["The whole channel", "Only that one video", "Only the song"],
            answer: 0,
            explanation: "Deleting the video does not remove it."
        },
        {
            question: "What can cause a strike after a claim?",
            choices: ["A baseless dispute leading to a takedown", "Accepting the claim as it stands", "Replacing the music in the video"],
            answer: 0,
            explanation: "A dispute without a reason can lead the owner to file a takedown request."
        },
        {
            question: "Why keep proof of your music license?",
            choices: ["A claim can still arrive, and proof backs you", "Licenses expire as soon as you upload", "It makes the video load noticeably faster"],
            answer: 0,
            explanation: "Automatic systems may not know about your license."
        },
        {
            question: "Is fair use a safe plan for background music?",
            choices: ["No, it is judged case by case", "Yes, always", "Yes, under 30 seconds"],
            answer: 0,
            explanation: "It is a defense, not a rule you can count on."
        },
        {
            question: "A Creative Commons track says it needs credit. What should you do?",
            choices: ["Give credit as the license says", "Ignore it, because it is free", "Remove the credit to keep it short"],
            answer: 0,
            explanation: "Free music can still have conditions."
        },
        {
            question: "What does a song's composition mean?",
            choices: ["The notes and words", "One particular recorded performance", "The video using it"],
            answer: 0,
            explanation: "The recording is the performance. Both can have owners."
        }
    ]
};
