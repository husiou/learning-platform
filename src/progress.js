// Lesson progress, saved in this browser only (localStorage). No account, no server.
// A lesson is complete when its quiz is passed (all correct) and, if it has one,
// its interactive lesson is passed. Entries look like { quiz: true, interactive: true }.

const KEY = "learning-progress";

export function createProgress(storage) {
    function read() {
        try {
            return JSON.parse(storage.getItem(KEY)) || {};
        } catch (error) {
            return {};
        }
    }

    function write(data) {
        try {
            storage.setItem(KEY, JSON.stringify(data));
        } catch (error) {
            // Private mode or full storage: progress just isn't saved.
        }
    }

    return {
        get(lessonKey) {
            return read()[lessonKey] || {};
        },
        mark(lessonKey, part) {
            const data = read();
            data[lessonKey] = { ...data[lessonKey], [part]: true };
            write(data);
        },
        // Remember that one check inside a lesson was answered correctly.
        markCheck(lessonKey, checkId) {
            const data = read();
            const entry = data[lessonKey] || {};
            data[lessonKey] = { ...entry, checks: { ...entry.checks, [checkId]: true } };
            write(data);
        },
        // Remember that a quiz question was answered wrongly (or, once it is right, forget it).
        // Review puts missed questions first, so they come back until they are answered correctly.
        setMissed(lessonKey, question, missed) {
            const data = read();
            const entry = data[lessonKey] || {};
            const all = { ...entry.missed };
            if (missed) all[question] = true;
            else delete all[question];
            data[lessonKey] = { ...entry, missed: all };
            write(data);
        },
        missedQuestions(lessonKey) {
            return Object.keys((read()[lessonKey] || {}).missed || {});
        },
        checksDone(lessonKey) {
            return Object.keys((read()[lessonKey] || {}).checks || {});
        },
        reset() {
            try {
                storage.removeItem(KEY);
            } catch (error) {
                // ignore
            }
        },
        isComplete(lessonKey, lesson) {
            const entry = read()[lessonKey] || {};
            return Boolean(entry.quiz) && (!lesson.lesson || Boolean(entry.interactive));
        },
        // How many of a topic's lessons are complete: { done, total }.
        summarize(topic) {
            const done = topic.subtopics.filter((sub) => this.isComplete(`${topic.id}/${sub.slug}`, sub)).length;
            return { done, total: topic.subtopics.length };
        }
    };
}

// The real thing, used by the pages. Falls back to a throwaway store if localStorage is blocked.
function browserStorage() {
    try {
        return window.localStorage;
    } catch (error) {
        const memory = new Map();
        return { getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v), removeItem: (k) => memory.delete(k) };
    }
}

export const progress = createProgress(browserStorage());

// For the interactive lesson pages: `<main data-lesson="topic-id/slug">` says which lesson this is.
export function markInteractiveDone() {
    const main = document.querySelector("[data-lesson]");
    if (main) {
        progress.mark(main.dataset.lesson, "interactive");
    }
}

// Practice labs beyond a lesson's main interactive. They are saved separately and never count toward
// finishing the lesson: `<main data-lesson="...">` says which lesson, and `id` names the lab.
export function markExtraDone(id) {
    const main = document.querySelector("[data-lesson]");
    if (main) {
        progress.mark(main.dataset.lesson, `extra-${id}`);
    }
}
