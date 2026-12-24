// "Which processor?" lesson: pure logic. For each job the learner picks CPU or GPU, and has to get
// every one right. A wrong pick explains why, and the learner tries again.

export const JOBS = [
    { text: "Work out the color of every pixel in a frame of a 3D game.", answer: "GPU", why: "Every pixel is the same recipe on separate data, so thousands of small workers help." },
    { text: "Run the operating system and decide which program gets the next turn.", answer: "CPU", why: "This is a stream of varied decisions, not the same simple job repeated millions of times." },
    { text: "Apply a blur filter to every pixel of a photo.", answer: "GPU", why: "The same filter on millions of separate pixels is a data-parallel job." },
    { text: "Follow a calculation where each step needs the result of the step before it.", answer: "CPU", why: "Only one worker can be busy at a time, and a CPU core is faster than a GPU core." },
    { text: "Train an AI model, which is mostly huge amounts of multiplication and addition.", answer: "GPU", why: "The same arithmetic repeated across enormous amounts of data splits across thousands of cores." },
    { text: "Open a menu when the user clicks the mouse.", answer: "CPU", why: "It is a single task with a decision in it. A GPU would not be faster for one item." },
    { text: "Apply an effect to every frame of a video you are exporting.", answer: "GPU", why: "Each frame, and each pixel in it, can be worked on separately." },
    { text: "Check whether a typed password matches the stored one.", answer: "CPU", why: "It is one small job, so there is nothing to spread across thousands of workers." }
];

export const OPTIONS = ["CPU", "GPU"];

export const START = { index: 0, picked: null, wrong: 0, message: "" };

export const isDone = (state) => state.index >= JOBS.length;

export function pick(state, option) {
    return { ...state, picked: option, message: "" };
}

export function check(state) {
    if (state.picked === null) {
        return { state: { ...state, message: "Choose CPU or GPU first." }, passed: false };
    }
    const job = JOBS[state.index];
    if (state.picked === job.answer) {
        return { state: { ...state, index: state.index + 1, picked: null, message: `Right: ${job.why}` }, passed: true };
    }
    return { state: { ...state, picked: null, wrong: state.wrong + 1, message: `Not quite. Think about whether the job is the same simple recipe on lots of separate data. ${state.wrong >= 1 ? job.why : ""}`.trim() }, passed: false };
}

export function nextStep(state) {
    if (isDone(state)) return { type: "done" };
    const job = JOBS[state.index];
    if (state.picked !== job.answer) return { type: "pick", option: job.answer };
    return { type: "check" };
}
