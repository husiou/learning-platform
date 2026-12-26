// Basics, unit 1, lesson 3: getting footage into a project and keeping it safe and findable. The numbers (storage
// sizes, trim lengths) are checked in tests/content-creation-unit1-facts.test.js. The bitrates are examples: real
// phone and camera bitrates vary with the device and its settings.
export const importingAndOrganizingFootage = {
    slug: "importing-and-organizing-footage",
    title: "Importing and organizing footage",
    summary: "How footage gets into a project, why files must stay where the project expects them, and how to name, sort and back them up.",
    minutes: 30,
    sections: [
        {
            heading: "What importing really does",
            blocks: [
                {
                    type: "choice", id: "pretest-moved-file", pretest: true,
                    question: "Before we explain it: you import a clip into a desktop editor, edit for an hour, quit, and then move the clip's folder somewhere else on your computer. What do you most likely see when you reopen the project?",
                    choices: [
                        "A warning that the clip is missing",
                        "Everything opens exactly as you left it",
                        "The clip, but at lower quality"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Only if the editor copied the clip into its own storage. Many desktop editors link to the original file by default instead.",
                        "Quality does not change. The clip is either found or it is not."
                    ],
                    explanation: "Many editors link to your files instead of copying them. If the files move, the link breaks and the clip shows as missing or offline until you point the project at the new place."
                },
                "Importing sounds like copying, but in many desktop editors it only adds a link: the project remembers where the file is. That keeps projects small, and it means the project depends on the files staying where they were. If you rename a file, move its folder or unplug the drive, the clip shows as missing. Fixing that is called relinking, and it is much easier when the footage lives in one place. Phone editors may copy the clip into their own storage instead, so find out which kind your editor is.",
                "The habit that follows is simple. Put the footage in its final folder before you import it, and leave it there until the video is finished.",
                {
                    type: "fill", id: "relink-word",
                    question: "When a project loses its clips because the files moved, pointing the project back at them is called what? (one word)",
                    answers: ["relinking", "relink"],
                    hint: "It starts with re, because you are linking again.",
                    explanation: "Relinking reconnects the project to the files. It is easy when the files are all in one folder."
                }
            ]
        },
        {
            heading: "A folder and a name you can find",
            blocks: [
                "One project, one folder, with a few sub-folders: footage, audio, graphics and exports. Everything the video needs sits inside it, so the whole project can be moved or backed up as one piece.",
                "Names matter more than they seem, because your list of files is sorted by name. A date written year first, then month, then day, sorts in true time order: 2026-03-09 comes before 2027-01-15 in a name sort. A date written month first does not, because the year comes last: 01-15-2027 sorts before 03-09-2026. Add a short word for what is in the clip and a number, for example 2026-12-26_beach_wide_01.mp4.",
                {
                    type: "choice", id: "sort-names",
                    question: "Clips were filmed on 9 March 2026, 2 November 2026 and 15 January 2027, in that order. Which set of file names sorts into that order when the list is sorted by name?",
                    choices: [
                        "2026-03-09_a, 2026-11-02_b, 2027-01-15_c",
                        "03-09-2026_a, 11-02-2026_b, 01-15-2027_c",
                        "Mar9_a, Nov2_b, Jan15_c"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The year comes last here, so 01-15-2027 sorts before 03-09-2026 and the order is wrong.",
                        "Month names sort alphabetically, so Jan comes before Mar and Nov."
                    ],
                    explanation: "Year, month, day with leading zeros sorts alphabetically in exactly the order of time."
                }
            ]
        },
        {
            heading: "Selects: watch before you cut",
            blocks: [
                "Before cutting, watch your clips once and mark the parts worth keeping. Most editors let you set an in point and an out point on a clip in the source viewer, and then add only that part to the timeline. These marked parts are called selects. The rest of the clip stays in the project, unused but safe.",
                "Marking first is faster than it feels. You decide what is good while the footage is fresh and you are not worried about order, and then you assemble only the good parts. It also makes the first version of the edit short from the start.",
                {
                    type: "fill", id: "select-length",
                    question: "A clip is 60 seconds long. You set an in point at 12 seconds and an out point at 20 seconds. How many seconds of it go on the timeline?",
                    answers: ["8"],
                    hint: "Out point minus in point.",
                    explanation: "20 minus 12 is 8 seconds. The other 52 seconds are still in the clip, and the 8 seconds you marked are all that plays."
                }
            ]
        },
        {
            heading: "How much space footage needs",
            blocks: [
                "Video files are large because they hold a lot of data every second. How much is called the bitrate, measured in megabits per second (Mbit/s). A file's size is its bitrate times its length, divided by 8 to turn bits into bytes. The bitrates below are examples. Real ones vary with the camera, the resolution and the settings, and you can read yours in the file's details.",
                {
                    type: "trace", id: "size-trace",
                    question: "File sizes for footage recorded at 100 Mbit/s. Size in megabytes is bitrate x seconds / 8. Use 1 GB = 1000 MB. The first row is done.",
                    columns: ["Length", "Seconds", "Size (MB)"],
                    rowLabels: ["1", "2", "3"],
                    rows: [
                        ["1 minute", "60", "750"],
                        ["10 minutes", { answer: "600" }, { answer: "7500" }],
                        ["2 hours", { answer: "7200" }, { answer: "90000" }]
                    ],
                    hint: "Multiply 100 by the seconds, then divide by 8.",
                    explanation: "10 minutes is 600 s, and 100 x 600 / 8 = 7500 MB. Two hours is 7200 s, and 100 x 7200 / 8 = 90,000 MB, which is 90 GB."
                },
                "Add the backups and the exports, and a single shoot can need several times that. It is worth checking the free space on a drive before a shoot day, not after."
            ]
        },
        {
            heading: "Keep it safe: the 3-2-1 rule",
            blocks: [
                "Drives fail, phones get lost and files get overwritten. A well-known rule for backing up is called 3-2-1: keep three copies of your data, on two different devices or kinds of storage, with one copy somewhere else, such as cloud storage or a drive kept in another place. The original counts as one of the three. The copy elsewhere is what saves you from a fire or a theft.",
                {
                    type: "fill", id: "copies-size",
                    question: "A shoot produces 90 GB of footage. You follow the 3-2-1 rule and keep three copies in total. How many GB of storage do the three copies need altogether?",
                    answers: ["270"],
                    hint: "Three copies of 90 GB.",
                    explanation: "3 x 90 = 270 GB. A backup only protects you once it exists and opens, so open one after you copy it."
                },
                {
                    type: "choice", id: "backup-which",
                    question: "Your footage is on your laptop, and you copy it to an external drive that stays in the same bag. What does the 3-2-1 rule say is still missing?",
                    choices: [
                        "A third copy, kept somewhere else",
                        "A second laptop to edit on",
                        "A higher resolution for the backup"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The rule is about copies of the data, not about the machines you work on.",
                        "Backups are exact copies. Changing their quality is not part of the rule."
                    ],
                    explanation: "You have two copies, both in the same bag. A third copy in another place covers loss of the whole bag."
                }
            ]
        },
        {
            heading: "Phone footage and frame rate",
            blocks: [
                "Phone cameras sometimes record a variable frame rate, where the rate drifts up and down depending on the scene, instead of holding steady. Some editors do not cope well with it, and the usual symptom is sound that slowly drifts out of step with the picture over a long clip. Cases like this are common enough that guides suggest converting such clips to a constant frame rate before editing, and a tool like MediaInfo can tell you which kind a file is.",
                {
                    type: "choice", id: "vfr-symptom",
                    question: "A phone clip looks fine at the start, but by the end the speaker's lips and voice no longer line up. Which cause is worth checking first?",
                    choices: [
                        "The clip has a variable frame rate",
                        "The project is set to 9:16",
                        "The file name contains a date"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "The shape of the frame does not affect timing.",
                        "Names do not change how a file plays."
                    ],
                    explanation: "Drift that grows over a long clip is a classic sign. Convert the clip to a constant frame rate and check again."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Importing from the camera card and editing straight off it, with no backup. Moving or renaming the footage folder during a project. Naming files by month and day only, so that they sort wrongly across years. Deleting the unused parts of clips to save space before the video is finished. Keeping all your copies in the same place, so one accident takes them all."
                }
            ]
        }
    ],
    recap: [
        "Many editors link to files instead of copying them, so move nothing once a project starts. If a clip goes missing, relink it.",
        "One project folder with sub-folders, and names that start with the date as year-month-day, keep everything findable and in time order.",
        "Mark in and out points first and assemble only the selects. The unused parts of each clip are still there.",
        "File size is bitrate x seconds / 8. At 100 Mbit/s, one minute is 750 MB and two hours is 90 GB.",
        "Follow 3-2-1: three copies, two kinds of storage, one somewhere else. If a phone clip drifts out of sync, check its frame rate."
    ],
    quiz: [
        {
            question: "What does a project usually store when you import a clip into a desktop editor?",
            choices: ["A link to where the file is", "A smaller copy of the file", "Only the clip's audio"],
            answer: 0,
            explanation: "Many editors link rather than copy, which is why moving files can break a project."
        },
        {
            question: "What is relinking?",
            choices: ["Pointing a project at files that moved", "Making a backup of the project", "Joining two clips into one"],
            answer: 0,
            explanation: "It reconnects missing clips to the files."
        },
        {
            question: "Which naming style keeps files in time order across several years?",
            choices: ["Year-month-day, like 2026-05-14_park_01", "Day-month-year, like 14-05-2026_park_01", "Month name and day, like May14_park_01"],
            answer: 0,
            explanation: "Year first, then month, then day, sorts in time order."
        },
        {
            question: "What are selects?",
            choices: ["The marked parts of clips worth using", "The effects you add to clips", "The clips you delete from a project"],
            answer: 0,
            explanation: "You set in and out points on the good parts before assembling."
        },
        {
            question: "A 90-second clip has an in point at 30 s and an out point at 41 s. How long is the select?",
            choices: ["11 seconds", "71 seconds", "41 seconds"],
            answer: 0,
            explanation: "41 minus 30 is 11 seconds."
        },
        {
            question: "How big is 60 seconds of footage at 80 Mbit/s?",
            choices: ["600 MB", "4800 MB", "60 MB"],
            answer: 0,
            explanation: "80 x 60 / 8 = 600 MB."
        },
        {
            question: "How big is 30 minutes of footage at 50 Mbit/s?",
            choices: ["11,250 MB", "1,500 MB", "90,000 MB"],
            answer: 0,
            explanation: "30 minutes is 1800 s, and 50 x 1800 / 8 = 11,250 MB, about 11 GB."
        },
        {
            question: "What does the 3-2-1 rule ask for?",
            choices: ["Three copies, two kinds of storage, one offsite", "Three drives, two clouds, one laptop", "One copy, two folders, three names"],
            answer: 0,
            explanation: "The original counts as one copy, and one copy lives somewhere else."
        },
        {
            question: "Sound slowly drifts out of step with a long phone clip. What should you suspect?",
            choices: ["A variable frame rate", "Too many folders", "A name that is too long"],
            answer: 0,
            explanation: "Convert to a constant frame rate, then check the sync again."
        }
    ]
};
