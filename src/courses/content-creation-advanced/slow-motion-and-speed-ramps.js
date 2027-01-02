// Advanced, unit 2, lesson 3 (practice last): slow motion and speed ramps. Why frame rate at filming decides how smooth slow motion looks.
export const slowMotionAndSpeedRamps = {
    slug: "slow-motion-and-speed-ramps",
    title: "Slow motion and speed ramps",
    summary: "Why smooth slow motion has to be filmed for it, how to speed up and slow down inside one clip, and when it helps a shot and when it spoils it.",
    minutes: 9,
    format: "task",
    sections: [
        {
            heading: "Slow it down without spoiling it",
            blocks: [
                "Slow motion works by showing the pictures of a clip for longer. If the clip has only a few pictures each second, slowing it down shows each one for a long time, and the movement looks choppy, like a slideshow. Smooth slow motion needs many pictures each second to begin with.",
                "That means you decide at the time of filming. Many phones and cameras can film at a higher frame rate, in a slow-motion mode, which records far more pictures each second. When you play that clip back at a normal rate, the movement is smooth and slow. Footage filmed at a normal frame rate can be slowed by a small amount, or by software that makes up the missing pictures by blending neighbours or estimating movement. That can work on simple scenes but often leaves smears and ghosts on fast or complicated movement.",
                {
                    type: "choice", id: "smooth-slowmo",
                    question: "What gives the smoothest slow motion?",
                    choices: [
                        "Filming at a higher frame rate in the first place",
                        "Slowing a normal clip down as far as possible",
                        "Adding a blur to the slowed clip"
                    ],
                    answer: 0,
                    feedback: ["", "Slowing a normal clip a long way usually looks choppy or smeared.", "A blur hides detail without adding the missing pictures."],
                    explanation: "A higher frame rate records the extra pictures that smooth slow motion needs."
                },
                "A speed ramp changes the speed inside one clip: normal speed, then slow at the key moment, then back to normal, or the other way. It draws attention to one instant, such as a jump at its highest point, and it can add energy to a montage. Keep the change smooth, or the speed will jolt.",
                "Speed changes also affect sound. Sped-up or slowed-down speech changes pitch and sounds odd, so most creators mute the clip's sound and lay music or effects under it instead. Use slow motion sparingly, as it is a way of saying \"look at this\", and it loses its effect when everything is slow.",
                {
                    type: "choice", id: "slowmo-everywhere",
                    question: "You slow every clip in your video to half speed. What is the likely result?",
                    choices: [
                        "Nothing stands out, and the video drags",
                        "Every shot feels more important",
                        "The video feels faster"
                    ],
                    answer: 0,
                    feedback: ["", "When everything is slow, no single moment is emphasised.", "Slow clips make a video feel slower, not faster."],
                    explanation: "Slow motion works as emphasis. Used everywhere, it drags and stops pointing at anything."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-speed-ramp", title: "Slow the moment that matters",
                    brief: "Film a quick action, such as a jump, a splash, a throw or a door swinging, in your phone's slow-motion mode. Edit a short clip that plays at normal speed, slows for the key instant, and returns to normal speed.",
                    rules: [
                        "Film the action in a slow-motion or high frame rate mode",
                        "Use one speed ramp: normal, slow at the key instant, normal again",
                        "Keep the speed changes smooth, with no sudden jolt",
                        "Mute or replace the clip's own sound and add music or an effect"
                    ],
                    lookFor: ["Does the slow part land on the moment that matters, and not just before or after it?", "Does the speed change feel smooth and not jolting?"],
                    push: "Film the same action at a normal frame rate, slow it down in the editor, and compare the smoothness of the two.",
                    reflect: {
                        question: "What made the biggest difference to how it looked?",
                        options: [
                            { label: "Filming in slow-motion mode", next: "That is the big one. Next time, decide before you film which moments might be slowed, and shoot those at the higher frame rate." },
                            { label: "Where the ramp started", next: "A ramp should begin just before the key moment, so the viewer sees it coming. Try starting it slightly earlier and ending it slightly later." },
                            { label: "Adding sound under it", next: "Sound sells slow motion. Try a low whoosh into the slow part and a hit on the key instant, and see how much more it lands." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Smooth slow motion needs many pictures each second, so film it in a slow-motion or high frame rate mode.",
        "Slowing a normal clip a long way looks choppy or smeared. Software that makes up frames only helps on simple scenes.",
        "A speed ramp changes speed inside a clip to emphasise a moment. Use it sparingly and keep it smooth, and replace the clip's sound."
    ],
    quiz: [
        {
            question: "You want to slow a jump. You have not filmed it yet. What do you do?",
            choices: ["Film it in your camera's slow-motion mode", "Film normally and slow it a lot later", "Film it from further away"],
            answer: 0,
            explanation: "A higher frame rate records the extra pictures that make slow motion smooth."
        },
        {
            question: "Your slowed clip looks like a slideshow. What is the likely cause?",
            choices: ["Too few frames in the original", "The music is too loud", "The clip is too short"],
            answer: 0,
            explanation: "With few pictures each second, slowing down shows each one for a long time."
        },
        {
            question: "A slowed clip has the speaker's voice in it, and it sounds odd. What do you do?",
            choices: ["Turn the clip up louder", "Mute it and use music or a voiceover", "Make the clip even slower"],
            answer: 1,
            explanation: "Speed changes alter pitch, so most creators replace the sound."
        },
        {
            question: "Your video has one slow-motion shot of a dramatic moment. Why does it work?",
            choices: ["It is the only slow shot", "Slow motion is always good", "It makes the video longer"],
            answer: 0,
            explanation: "Emphasis works because the rest is normal speed."
        }
    ]
};
