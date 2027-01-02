// Unit 8, step 2 of Intro Electronics: time budgets, MoSCoW priorities, risk exposure and a reserve, in the short task-first shape.
export const budgetsPrioritiesAndRisk = {
    unit: 8,
    order: 2,
    slug: "budgets-priorities-and-risk",
    format: "task",
    title: "Budgets, priorities and risk",
    summary: "Split the hours so the plan holds up, sort features into must, should, could and won't, and keep a reserve for the risks.",
    minutes: 13,
    sections: [
        {
            heading: "A time budget that holds up",
            blocks: [
                "Twenty hours is a hard limit, so split it before you start: 2 hours for requirements, 3 for design, 8 for building, 4 for testing and 3 for writing up. People are consistently too optimistic. In a classic study, students predicted when they would finish their senior theses, and only about 30% finished within their own prediction. A remedy is to base an estimate on how long similar tasks actually took you, not on how the task feels.",
                { type: "figure", diagram: "time-budget", caption: "The budget splits 20 hours. An honest first guess of 11.5 hours, scaled by a past overrun of 1.6 times, becomes 18.4 hours." },
                {
                    type: "fill", id: "scaled-estimate",
                    question: "Your first guesses are 1, 2, 5, 2 and 1.5 hours (11.5 in all). Similar past work took 1.6 times its estimate. What is the realistic total, in hours, to one decimal place? (A number.)",
                    answers: ["18.4"],
                    hint: "11.5 × 1.6.",
                    explanation: "18.4 hours. It fits in 20 with about 1.6 hours of room, so the plan is tight but credible."
                },
                {
                    type: "choice", id: "cut-scope",
                    question: "The scaled estimate comes to 26 hours against a 20-hour budget. What is the sound response?",
                    choices: [
                        "Cut scope, keeping a minimum working version",
                        "Work faster and hope it fits",
                        "Drop the testing time"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Hoping is how the overrun happens again.",
                        "Testing is what proves the criteria, so it is the last thing to cut."
                    ],
                    explanation: "Time is fixed, so scope is the thing that gives. Keep a minimum working version and drop the extras first."
                }
            ]
        },
        {
            heading: "Priorities: must, should, could, won't",
            blocks: [
                "There are always more goals than hours. Sort every feature into four groups. Must have: without it the project fails its purpose. Should have: important, but the project works without it. Could have: nice if time is left. Won't have (this time): written down on purpose, so nobody expects it. Only the Musts are guaranteed. This is MoSCoW prioritising.",
                {
                    type: "trace", id: "moscow-trace",
                    question: "Sort each feature of the bicycle speed display into Must, Should, Could or Won't, given the criteria above.",
                    columns: ["Feature", "Group"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Show the speed to within 1%", { answer: "Must" }],
                        ["Show the trip distance", { answer: "Should" }],
                        ["Backlight for night riding", { answer: "Could" }],
                        ["Upload rides to a phone over Bluetooth", { answer: "Won't" }]
                    ],
                    hint: "The Must is the purpose. Bluetooth is a project of its own.",
                    explanation: "The speed is the purpose, so it is a Must. Trip distance and the backlight are useful extras, in that order. Bluetooth is out of scope for 20 hours."
                },
                {
                    type: "choice", id: "moscow-purpose",
                    question: "Why write down the Won't-have list instead of just leaving those items off?",
                    choices: [
                        "A written list can be pointed to when the request returns",
                        "It guarantees those features get built later",
                        "It makes the project look bigger"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "It does not promise anything. It says not this time.",
                        "The aim is to protect the schedule, not to impress."
                    ],
                    explanation: "An item that is not written anywhere gets suggested again and again. Written as out of scope, it can be pointed to."
                }
            ]
        },
        {
            heading: "Risks and a reserve",
            blocks: [
                "A risk list names each uncertain item, the chance it goes wrong (0 to 1) and the extra hours it would cost. The risk exposure is probability times hours. Sort from largest to smallest and attack the top item first, for instance by building a small test of the riskiest part before designing around it. Hold a reserve of 15 to 25 percent of the total. In a 20-hour project a 20 percent reserve is 4 hours, which leaves 16 of planned work, so every part shrinks by 0.8: 2, 3, 8, 4 and 3 hours become 1.6, 2.4, 6.4, 3.2 and 2.4. If the work will not fit, shrink the scope, not the reserve.",
                {
                    type: "trace", id: "risk-trace",
                    question: "Calculate the risk exposure of each item, in hours, to one decimal place, then the total.",
                    columns: ["Risk", "Chance of trouble", "Extra hours if it happens", "Exposure (hours)"],
                    rowLabels: ["1", "2", "3", "4"],
                    rows: [
                        ["Sensor signal is noisy", "0.5", "4", { answer: "2.0" }],
                        ["Battery life falls short", "0.2", "6", { answer: "1.2" }],
                        ["Display driver is hard to use", "0.3", "3", { answer: "0.9" }],
                        ["Total", "", "", { answer: "4.1" }]
                    ],
                    hint: "Chance times hours for each, then add.",
                    explanation: "0.5 × 4 = 2.0, 0.2 × 6 = 1.2 and 0.3 × 3 = 0.9, totalling 4.1 hours. The noisy sensor is the biggest, so test it first."
                },
                {
                    type: "fill", id: "scaled-build",
                    question: "The original plan gave 8 hours to building. After the 20% reserve is taken out, the plan is scaled by 0.8. How many hours does building get? (A number.)",
                    answers: ["6.4"],
                    hint: "8 × 0.8.",
                    explanation: "8 × 0.8 = 6.4 hours. If the build cannot be done in 6.4 hours, move a Should or Could feature out rather than eat the reserve."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-plan", title: "Plan your project's hours and risks",
                    brief: "Using the project you scoped in the last lesson, write a plan that fits your hours. Split the hours across requirements, design, building, testing and write-up, and adjust your guesses with an honest correction factor from past work. Sort your features into Must, Should, Could and Won't. Write a risk list of at least four items with chance and extra hours, rank them by exposure, and say how you will test the top one first. Keep a reserve of about 20 percent and scale your plan to fit what is left.",
                    rules: [
                        "Split the hours across the five phases, and apply a correction factor from past work",
                        "Sort every feature into Must, Should, Could or Won't",
                        "Write four or more risks with chance and extra hours, and rank them by exposure",
                        "Keep a reserve of about 20 percent, and show the scaled plan that fits what is left"
                    ],
                    lookFor: ["Does the scaled plan fit in the hours you have, with the reserve intact?", "Is your first piece of work a small test of the top risk?"],
                    push: "Decide what you would cut first if the build took twice as long as planned.",
                    reflect: {
                        question: "What changed most when you used honest numbers?",
                        options: [
                            { label: "The total went up", next: "That is normal. Honest estimates are usually larger, and it is better to learn it on day one than day ten." },
                            { label: "The scope went down", next: "Cutting scope early is cheap. Cutting it at the deadline is painful. Keep the Musts safe." },
                            { label: "The riskiest item moved", next: "Risk is a guess that improves with testing. Re-rank after your first small test." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "Split the hours across phases, and base estimates on how long similar work actually took you, not on how it feels.",
        "MoSCoW: Must is the purpose, Should and Could are extras, and Won't is written down on purpose to protect the schedule.",
        "Risk exposure is probability times hours. Test the biggest first, keep a 15 to 25 percent reserve, and shrink scope and not the reserve."
    ],
    quiz: [
        {
            question: "Your honest estimate is 26 hours against a 20-hour budget. What do you do?",
            choices: ["Cut Should and Could features", "Spend the reserve", "Skip testing"],
            answer: 0,
            explanation: "Time is fixed, so scope gives."
        },
        {
            question: "Your riskiest item has the largest exposure. When do you deal with it?",
            choices: ["First, with a small test", "Last", "Only if it goes wrong"],
            answer: 0,
            explanation: "Learn the bad news early, when you can still change the plan."
        },
        {
            question: "A 20-hour project has a 20 percent reserve. How many hours are for planned work?",
            choices: ["16", "20", "4"],
            answer: 0,
            explanation: "20 − 4 = 16."
        },
        {
            question: "A risk has a 0.3 chance of costing 6 hours. What is its exposure?",
            choices: ["1.8 hours", "6 hours", "0.3 hours"],
            answer: 0,
            explanation: "0.3 × 6 = 1.8."
        }
    ]
};
