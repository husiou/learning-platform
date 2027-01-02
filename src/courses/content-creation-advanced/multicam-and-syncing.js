// Advanced, unit 2, lesson 4 (practice last): multicamera editing. Syncing angles, choosing the master audio, and when to switch.
export const multicamAndSyncing = {
    slug: "multicam-and-syncing",
    title: "Multi-camera editing and syncing",
    summary: "Line up several angles of the same moment by sound, keep one clean audio track, and switch angles for a reason.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Line them up, then choose",
            blocks: [
                "When two or more cameras film the same moment, such as an interview, a performance or an event, you get choices: a wide shot, a close-up, a reaction. The first job in the edit is to sync them, so the same moment lines up across every angle.",
                "The easiest sync is by sound. Every camera records audio, even a poor one, and the editor matches the waveforms. You can also clap once at the start, so there is a sharp spike on every recording to line up. Phones and cameras can drift over a long recording, so check a few minutes in, and after a long take, and resync if they have moved apart.",
                {
                    type: "choice", id: "sync-how",
                    question: "You filmed an event on two phones, without a clap. How can you sync them?",
                    choices: [
                        "Match the sound waveforms",
                        "Match the file names",
                        "Make both the same length"
                    ],
                    answer: 0,
                    feedback: ["", "File names do not show when the recording started.", "Clips of the same length can still start at different moments."],
                    explanation: "The sound is the same in both, so matching the waveforms lines up the moment."
                },
                "Pick one clean audio source and use only that, such as a microphone close to the speaker, and mute the others. Mixing the sound from several cameras creates echoes and a thin, hollow sound, because the same voice reaches them at slightly different moments.",
                "Then switch angles for a reason. Cut to the speaker when they begin, to a reaction when it matters, and to a wide shot to show where everyone is. Do not switch just because you can. A cut with no reason looks restless, and a shot held a little longer is better than a flurry of short ones. The wide shot is your safety: if you are unsure, it is usually a good place to go.",
                {
                    type: "choice", id: "switch-reason",
                    question: "When is the best moment to cut to a different angle in a conversation?",
                    choices: [
                        "When someone new speaks",
                        "Every few seconds, to keep moving",
                        "Whenever the sound gets quiet"
                    ],
                    answer: 0,
                    feedback: ["", "Regular cuts with no reason look restless and distract from what is said.", "Quiet has nothing to do with which angle is right."],
                    explanation: "Switch when something changes that the new angle shows better."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-multicam", title: "Cut a two-angle scene",
                    brief: "Film a short conversation, a demonstration or a performance with two cameras or two phones at once. Sync the angles, choose one clean audio source, and cut between them for about a minute.",
                    rules: [
                        "Two angles of the same moment, filmed at the same time",
                        "Sync them by sound, and check the sync again near the end",
                        "Use one clean audio source and mute the others",
                        "Every switch between angles has a reason you could explain"
                    ],
                    lookFor: ["Do the angles stay in sync, including near the end?", "Could you give a reason for each switch, and does the voice sound clean and not echoing?"],
                    push: "Try a version where you never cut away from the wide shot except for one key moment, and compare the feeling.",
                    reflect: {
                        question: "What did you find hardest?",
                        options: [
                            { label: "Keeping the sync", next: "Long recordings drift. Next time, clap at the start and again at the end, so you can check and correct the sync at both ends." },
                            { label: "Knowing when to switch", next: "Try marking each moment where something changes on screen, such as a new speaker or a gesture, and only switch there. Fewer, better cuts usually feel better." },
                            { label: "Getting clean audio", next: "Put one microphone close to the speaker, even a phone. A close voice on one track beats two distant ones mixed together." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Sync angles by sound, or with a clap at the start. Recheck after long recordings, because cameras drift.",
        "Use one clean audio source and mute the rest, or the voice will echo and sound hollow.",
        "Switch angles for a reason: a new speaker, a reaction, or to show where everyone is. A wide shot is a safe default."
    ],
    quiz: [
        {
            question: "Your two angles are in sync at the start but drift apart by the end. What do you do?",
            choices: ["Resync them near the drift", "Delete one of the angles", "Mute the quieter one"],
            answer: 0,
            explanation: "Clocks drift over long recordings, so sync again where it matters."
        },
        {
            question: "You mix the sound from both cameras, and the voice sounds hollow. What is the cause?",
            choices: ["Two copies of the voice clash", "Too much bass in the mix", "The wrong export format"],
            answer: 0,
            explanation: "The two copies of the voice are slightly apart, which makes an echo."
        },
        {
            question: "You are unsure which angle to cut to next. What is a safe choice?",
            choices: ["A tight close-up of the hands", "The wide shot", "A black screen"],
            answer: 1,
            explanation: "A wide shot shows where everyone is, and it is rarely wrong."
        },
        {
            question: "Why clap once at the start of a multi-camera recording?",
            choices: ["It makes a clear spike you can line up", "It sets the frame rate", "It starts the recording"],
            answer: 0,
            explanation: "A sharp sound shows clearly on every waveform, so the angles are easy to align."
        }
    ]
};
