// Basics, unit 1, lesson 1: what an edit is, and the four moves that make most of it (split, trim, delete, ripple delete).
// The ideas apply to any editor. Where apps differ (does a plain delete close the gap?), the lesson says so.
export const videoEditingBasics = {
    slug: "video-editing-basics",
    title: "Video editing basics",
    summary: "What an edit really is, and the moves that build most of one: split, trim, delete and ripple delete.",
    minutes: 28,
    sections: [
        {
            heading: "An edit is a list of instructions",
            blocks: [
                {
                    type: "choice", id: "pretest-original", pretest: true,
                    question: "Before we explain it: you cut a 3-second piece out of the middle of a clip in your editor. What happens to the original video file on your phone or computer?",
                    choices: [
                        "Three seconds are deleted from the file",
                        "The file is renamed and moved to a new folder",
                        "It is unchanged; only your project changes"
                    ],
                    answer: 2,
                    feedback: [
                        "Not in most editors. The file is only read, never rewritten, which is why you can undo later.",
                        "The editor does not touch your files at all while you cut.",
                        ""
                    ],
                    explanation: "Editors keep your footage as it was and store a list of instructions instead. This is called non-destructive editing."
                },
                "Editing starts with footage you already have: clips from a camera or phone. The editor shows them on a timeline, which is a ruler of time that runs left to right. Each clip sits at a position on it, and the video plays in that order.",
                "What you build is not a new video file yet. It is a list of instructions: which clip, which part of it, where it goes on the timeline, and on which track. When you press play, the editor follows the list. When you export, it follows the list one more time and writes a finished video. This is why you can undo almost anything, and why a project file is tiny compared with the footage it uses.",
                {
                    type: "fill", id: "timeline-direction",
                    question: "On a timeline, the horizontal direction shows what? (one word)",
                    answers: ["time"],
                    hint: "The playhead moves along it as the video plays.",
                    explanation: "Left is earlier, right is later. The playhead is the marker that shows which moment you are looking at."
                }
            ]
        },
        {
            heading: "Split and trim",
            blocks: [
                "There are two ways to shorten a clip. Splitting cuts it in two at the playhead, so one clip becomes two pieces you can treat separately. Trimming drags one end of a clip inward, so the clip starts later or ends earlier without becoming two clips.",
                "Trimming hides the footage; it does not erase it. The part you trimmed away is still in the source file, and dragging the edge back out brings it back. Editors call that spare footage beyond the edge the handle.",
                {
                    type: "fill", id: "split-lengths",
                    question: "A 12-second clip is split at the 5-second mark. How many seconds long is the second piece?",
                    answers: ["7"],
                    hint: "12 minus 5.",
                    explanation: "The two pieces add back up to the original: 5 + 7 = 12 seconds. Nothing is lost by splitting."
                },
                {
                    type: "choice", id: "trim-back",
                    question: "You trim 2 seconds off the end of a clip, then change your mind. What can you do?",
                    choices: [
                        "Re-import the file, because the 2 seconds are gone",
                        "Drag the end back out; the footage is still there",
                        "Nothing, because trimming deletes that part for good"
                    ],
                    answer: 1,
                    feedback: [
                        "You do not need to. The editor never removed the footage from the file.",
                        "",
                        "Trimming only changes where the clip starts or ends in your project."
                    ],
                    explanation: "A trim moves the clip's edge. The footage beyond it is still in the source, waiting in the handle."
                }
            ]
        },
        {
            heading: "Delete, ripple delete and gaps",
            blocks: [
                "Once a clip is split, you often remove a piece. There are two ways to do it, and they differ in what happens to the empty space. A plain delete removes the piece and leaves a gap where it was. A ripple delete removes the piece and slides everything after it left to close the gap. Final Cut Pro, for example, describes this ripple behaviour for clips to the right of the removed one.",
                "Apps disagree about which one a plain Delete key does. Some leave the gap and offer a separate ripple delete command, and some close it for you. Check what yours does with a short test clip before you rely on it. A gap you did not mean to leave plays back as a moment of black, which looks like a mistake.",
                {
                    type: "trace", id: "ripple-trace",
                    question: "Three clips sit back to back: A is 8 seconds, B is 5 seconds and C is 12 seconds, so C ends at 25 seconds. Remove clip B. Fill in where clip C starts and ends, and the total length, for each way of deleting. The first row is done.",
                    columns: ["C starts at (s)", "C ends at (s)", "Total length (s)"],
                    rowLabels: ["Nothing removed", "Plain delete of B", "Ripple delete of B"],
                    rows: [
                        ["13", "25", "25"],
                        [{ answer: "13" }, { answer: "25" }, { answer: "25" }],
                        [{ answer: "8" }, { answer: "20" }, { answer: "20" }]
                    ],
                    hint: "A plain delete changes nothing else. A ripple delete moves C earlier by the length of B, which is 5 seconds.",
                    explanation: "Plain delete leaves a 5-second gap, so C stays where it was and the video is still 25 seconds. Ripple delete moves C 5 seconds earlier, so it starts at 8, ends at 20, and the video is 20 seconds."
                },
                {
                    type: "choice", id: "which-delete",
                    question: "You are removing a stumble in the middle of a talking video and want the rest to flow straight on. Which do you use?",
                    choices: [
                        "Plain delete, so everything stays in place",
                        "Ripple delete, so the gap closes",
                        "Trim the clip's end, so only the edge moves"
                    ],
                    answer: 1,
                    feedback: [
                        "That leaves a gap of dead air or black where the stumble was.",
                        "",
                        "A trim only moves an edge. It cannot remove something from the middle of a clip."
                    ],
                    explanation: "Close the gap so the speaker's next words follow the last good ones. Plain delete is for when something else is going to fill the space."
                }
            ]
        },
        {
            heading: "Tracks and layers",
            blocks: [
                "A timeline has more than one row. Each row is a track, and tracks stack like sheets of paper. Where two video tracks overlap in time, the higher one covers the lower one, so text and stickers go above the footage they sit on. Audio tracks do not cover each other. They are mixed, which means voice, music and sound effects play together.",
                "Most editors link a video clip to the audio recorded with it, so that a cut changes both. Be careful with ripple delete when several tracks have content. Depending on your editor and its lock settings, closing a gap may move the clips on every track or only on the one you cut. If sound drifts away from the picture after a ripple, a track that did not move with the others is a common reason, so check which tracks are locked.",
                {
                    type: "choice", id: "stack-order",
                    question: "A caption sits on a video track below your main footage. What does the viewer see?",
                    choices: [
                        "The footage, with the caption hidden behind it",
                        "The caption, drawn over the footage",
                        "Both, blended half and half"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That would need the caption on a higher track than the footage.",
                        "Layers cover each other unless you change their opacity on purpose."
                    ],
                    explanation: "The higher layer wins. Put the caption on a track above the footage."
                }
            ]
        },
        {
            heading: "Frames and precision",
            blocks: [
                "Video is a run of still pictures called frames, shown fast enough to look like motion. At 30 frames per second, each frame lasts one thirtieth of a second, about 33 milliseconds. A cut can only land between frames, so a frame is the smallest step you can take.",
                "Most editors let you nudge by one frame and snap clip edges to the playhead and to each other. Keep snapping on while you build the rough cut, because it prevents the tiny gaps that come from dragging by eye. Turn it off only when you need to place something between two points it would snap to.",
                {
                    type: "fill", id: "frame-ms",
                    question: "At 30 frames per second, how many milliseconds does one frame last, to the nearest whole number?",
                    answers: ["33"],
                    hint: "1000 divided by 30.",
                    explanation: "1000 / 30 = 33.3, so a frame lasts about 33 ms. A cut that lands 3 frames late is about 100 ms off."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Watch for these",
                    text: "Cutting in the middle of a word, so the audio clicks or the sentence loses its end. Leaving a one-frame gap between two clips that shows as a flash of black. Using a plain delete when you meant a ripple delete, which leaves a hole. Closing a gap and forgetting that the music or voiceover track did not move with it. Moving or renaming the source files after you start editing, which can break the link between project and footage."
                }
            ]
        }
    ],
    recap: [
        "An edit is a list of instructions on a timeline, not a rewritten file. Your original footage is not changed, which is why you can undo.",
        "Splitting cuts a clip in two at the playhead. Trimming moves one edge, and the footage beyond it is still there in the handle.",
        "A plain delete leaves a gap and a ripple delete closes it. Apps differ in which one the Delete key does, so test yours.",
        "Higher tracks cover lower ones, and audio tracks mix. Whether a ripple moves every track depends on your editor, so check after one.",
        "A frame is the smallest step, 33 ms at 30 frames per second. Keep snapping on to avoid tiny gaps."
    ],
    quiz: [
        {
            question: "What does an editor save in your project file?",
            choices: ["A full copy of the finished video", "A smaller copy of each clip", "A list of instructions about your clips"],
            answer: 2,
            explanation: "The project describes the edit. The finished video is only written when you export."
        },
        {
            question: "What does the playhead show?",
            choices: ["The longest clip in the project", "The end point of the video", "The moment you are looking at"],
            answer: 2,
            explanation: "It is a marker that moves along the timeline as the video plays."
        },
        {
            question: "What is the difference between splitting and trimming?",
            choices: ["Splitting deletes footage, trimming copies it", "Splitting makes two clips, trimming moves an edge", "They are two names for the same move"],
            answer: 1,
            explanation: "A split divides a clip at the playhead. A trim changes where one clip starts or ends."
        },
        {
            question: "You trim 4 seconds off the start of a clip. Where is that footage?",
            choices: ["Still in the source file, in the handle", "Erased from the source file", "Moved to the end of the clip"],
            answer: 0,
            explanation: "Trimming hides footage without removing it, so you can drag the edge back."
        },
        {
            question: "What does a ripple delete do?",
            choices: ["Removes the piece and closes the gap", "Removes the piece and keeps the gap", "Removes every clip after the piece"],
            answer: 0,
            explanation: "The clips after it slide over to fill the space."
        },
        {
            question: "Clips of 6 s, 4 s and 10 s sit back to back. You ripple delete the middle one. How long is the video now?",
            choices: ["20 seconds", "10 seconds", "16 seconds"],
            answer: 2,
            explanation: "6 + 10 = 16. With a plain delete it would still be 20 seconds, with a 4-second gap."
        },
        {
            question: "A viewer sees a brief flash of black between two clips. What is the most likely cause?",
            choices: ["The export frame rate was too high", "A small gap left between them", "The two clips are on the same track"],
            answer: 1,
            explanation: "A gap plays as nothing. Ripple delete or snapping to the clip before it removes it."
        },
        {
            question: "Where should a sticker go so that it shows on top of your main footage?",
            choices: ["On a track below the footage", "On a track above the footage", "On the audio track"],
            answer: 1,
            explanation: "The higher track covers the lower one."
        },
        {
            question: "At 30 frames per second, a cut is 3 frames late. About how late is it?",
            choices: ["100 milliseconds", "10 milliseconds", "1 second"],
            answer: 0,
            explanation: "3 x 33 ms is about 100 ms."
        }
    ],
    lesson: "/lessons/video-cut.html"
};
