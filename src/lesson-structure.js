// Turns a lesson into a list of sections of blocks, whichever format it was written in.
//
// New format: lesson.sections = [{ heading, blocks: [...] }]. A block is one of
//   "text"                                    a paragraph
//   { type: "code", text }                    a code or bit-pattern listing
//   { type: "list", items: [...] }            a bulleted list
//   { type: "note", title?, text }            a callout (use for warnings and common mistakes)
//   { type: "example", title, steps: [...] }  a worked example, one step per line
//   { type: "figure", diagram, caption }      a diagram from src/diagrams
//   { type: "choice" | "fill" | "trace", id, ... }   a check (see quiz/check-logic.js)
// Old format: lesson.body (paragraphs) and lesson.figures ({ after, diagram, caption }).

export function lessonSections(lesson) {
    if (lesson.sections) {
        return lesson.sections;
    }
    const blocks = [];
    lesson.body.forEach((paragraph, index) => {
        blocks.push(paragraph);
        for (const figure of lesson.figures || []) {
            if (figure.after === index) {
                blocks.push({ type: "figure", diagram: figure.diagram, caption: figure.caption });
            }
        }
    });
    return [{ blocks }];
}

export function blocksOf(lesson) {
    return lessonSections(lesson).flatMap((section) => section.blocks);
}

export const isCheck = (block) => typeof block === "object" && (block.type === "choice" || block.type === "fill" || block.type === "trace");

export function lessonChecks(lesson) {
    return blocksOf(lesson).filter(isCheck);
}

export function lessonFigures(lesson) {
    return blocksOf(lesson).filter((block) => typeof block === "object" && block.type === "figure");
}

// Rough count of words a learner reads, used to sanity-check the time estimate.
export function wordCount(lesson) {
    const words = (text) => (text ? String(text).split(/\s+/).filter(Boolean).length : 0);
    return blocksOf(lesson).reduce((sum, block) => {
        if (typeof block === "string") {
            return sum + words(block);
        }
        if (block.type === "list") {
            return sum + block.items.reduce((n, item) => n + words(item), 0);
        }
        if (block.type === "example") {
            return sum + block.steps.reduce((n, step) => n + words(step), 0);
        }
        if (block.type === "note") {
            return sum + words(block.text);
        }
        return sum;
    }, 0);
}

// A practice block is something to do (a task or a make challenge), as opposed to reading or a check.
export const isPractice = (block) => typeof block === "object" && (block.type === "task" || block.type === "make");

// Index of the first section that holds practice, or -1. Task-first lessons put practice after the reading.
export function firstPracticeSection(lesson) {
    return lessonSections(lesson).findIndex((section) => section.blocks.some(isPractice));
}
