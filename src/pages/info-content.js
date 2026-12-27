// The words on the privacy, terms, guidelines and contact pages. Kept in one place so they are easy to review
// and update. These are plain-language summaries of how the site works today; if the site changes (for example
// ads or paid features are added), update them first.

export const BUG_URL = "https://github.com/husiou/learning-platform/issues/new";
export const ISSUES_URL = "https://github.com/husiou/learning-platform/issues";

export const INFO_PAGES = {
    privacy: {
        title: "Privacy",
        intro: "What this site stores about you, and what it does not. Short version: you can use every course without an account, and nothing is sold.",
        sections: [
            {
                heading: "Without an account",
                paragraphs: [
                    "Your progress, quiz answers, theme choice and coach history are saved only in your own browser (local storage). They are not sent to us. Clearing your browser data removes them."
                ]
            },
            {
                heading: "With an account",
                paragraphs: ["If you create an account, these are stored with our database provider, Supabase:"],
                items: [
                    "Your email address and a protected form of your password (we never see or store the password itself).",
                    "Your username, which is public. It is shown next to your comments, so do not use your real name or email unless you want that.",
                    "Your saved progress, so it follows you between devices. Only you can read it.",
                    "Your comments, votes and reports. Comments are public. Votes and reports are private."
                ]
            },
            {
                heading: "Deleting your data",
                paragraphs: [
                    "You can delete your account any time from Account, then Edit account. That removes your email, username, saved progress, votes and reports. Your comments are kept but no longer linked to you: they show as [deleted account]. Progress on your own device stays on your device.",
                    "You can also delete or edit any single comment you wrote."
                ]
            },
            {
                heading: "Other services",
                paragraphs: [
                    "The site loads its fonts from Google Fonts, so Google can see that your browser visited a page here (your IP address and browser details), as with any site that uses them.",
                    "If the site owner turns on privacy-friendly page-view counting (GoatCounter or Plausible), it counts visits without cookies or accounts. It is off unless switched on.",
                    "We show no ads and do not sell or share your data."
                ]
            },
            {
                heading: "Security",
                paragraphs: [
                    "Passwords are handled by Supabase Auth. The database enforces who can read and change what, so one learner cannot read another's progress or edit another's comments. No service can promise perfect security, so use a password you do not use anywhere else."
                ]
            }
        ]
    },
    terms: {
        title: "Terms of use",
        intro: "The simple rules for using TheLearningTank. By using the site you agree to them.",
        sections: [
            {
                heading: "Using the site",
                paragraphs: [
                    "The courses are free to read and use for learning. Do not copy the whole site, try to break it, or overload it.",
                    "The material is for education. It is written with care and checked, but it may contain mistakes, and it is not professional, safety or legal advice. Be careful with real electronics and mains power, and follow the safety notes in the lessons."
                ]
            },
            {
                heading: "Your account and comments",
                paragraphs: [
                    "You are responsible for what you post and for keeping your password private. Follow the community guidelines. Comments can be hidden or removed, and accounts suspended, if they break the guidelines or abuse the site.",
                    "You keep ownership of what you write. By posting a comment you let the site show it to other visitors."
                ]
            },
            {
                heading: "No guarantees",
                paragraphs: [
                    "The site is provided as it is, without promises that it will always be available or free of errors. Features and courses may change. To the extent the law allows, the site owner is not liable for losses from using it."
                ]
            },
            {
                heading: "Changes",
                paragraphs: ["These terms may be updated as the site grows. Continuing to use the site means you accept the current version."]
            }
        ]
    },
    guidelines: {
        title: "Community guidelines",
        intro: "Comments are here to help people learn. Be kind, be patient, and assume good intent.",
        sections: [
            {
                heading: "Do",
                paragraphs: [],
                items: [
                    "Ask questions, including basic ones. Everyone started somewhere.",
                    "Say what you tried and what happened, so others can help.",
                    "Share what helped you, and correct mistakes politely."
                ]
            },
            {
                heading: "Do not",
                paragraphs: [],
                items: [
                    "Harass, insult or target anyone, or share anyone's private information.",
                    "Post spam, advertising, links to scams, or the same message again and again.",
                    "Post hateful, sexual, or unsafe content, or encourage dangerous experiments.",
                    "Pretend to be the site's staff, or use a name meant to mislead."
                ]
            },
            {
                heading: "Reporting and enforcement",
                paragraphs: [
                    "Use Report on any comment that breaks these rules. When three different people report a comment, it is hidden until it has been reviewed. Repeated or serious breaking of the rules can lead to an account being suspended, which stops commenting, voting and reporting straight away.",
                    "You cannot vote for or report your own comments, and there are limits on how fast you can post."
                ]
            }
        ]
    },
    about: {
        title: "About and contact",
        intro: "TheLearningTank is a free site of short courses with quizzes and hands-on interactive lessons.",
        sections: [
            {
                heading: "Report a bug or ask for help",
                paragraphs: [
                    "Found something broken, a mistake in a lesson, or something that is hard to use? Open an issue on GitHub. Say which page you were on, what you expected, and what happened. Please do not put passwords or private details in a public issue."
                ]
            }
        ]
    }
};
