// Lesson progress, saved in this browser only (localStorage). No account, no server.
// A lesson is complete when its quiz is passed (all correct) and, if it has one,
// its interactive lesson is passed. Entries look like { quiz: true, interactive: true }.

const KEY = "learning-progress";
// When each lesson's entry last changed (milliseconds). Used only by sync, to decide which device's
// list of missed questions is newer. It lives apart from the progress itself, so entries stay as they were.
const TIME_KEY = "learning-progress-time";

export function createProgress(storage) {
    const listeners = new Set();
    function read() {
        try {
            const parsed = JSON.parse(storage.getItem(KEY));
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch (error) {
            return {};
        }
    }

    function write(data, changed) {
        try {
            storage.setItem(KEY, JSON.stringify(data));
            if (changed) {
                const times = readTimes();
                times[changed] = Date.now();
                storage.setItem(TIME_KEY, JSON.stringify(times));
            }
        } catch (error) {
            // Private mode or full storage: progress just isn't saved.
        }
        if (changed) for (const fn of listeners) fn();
    }

    function readTimes() {
        try {
            const parsed = JSON.parse(storage.getItem(TIME_KEY));
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch (error) {
            return {};
        }
    }

    return {
        get(lessonKey) {
            return read()[lessonKey] || {};
        },
        mark(lessonKey, part) {
            const data = read();
            data[lessonKey] = { ...data[lessonKey], [part]: true };
            write(data, lessonKey);
        },
        // Remember that one check inside a lesson was answered correctly.
        markCheck(lessonKey, checkId) {
            const data = read();
            const entry = data[lessonKey] || {};
            data[lessonKey] = { ...entry, checks: { ...entry.checks, [checkId]: true } };
            write(data, lessonKey);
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
            write(data, lessonKey);
        },
        missedQuestions(lessonKey) {
            return Object.keys((read()[lessonKey] || {}).missed || {});
        },
        checksDone(lessonKey) {
            return Object.keys((read()[lessonKey] || {}).checks || {});
        },
        // Called after each change made on this device (not after a restore from sync). Returns a stop function.
        onChange(fn) {
            listeners.add(fn);
            return () => listeners.delete(fn);
        },
        // Everything, for sync: the progress and when each lesson last changed.
        snapshot() {
            return { data: read(), times: readTimes() };
        },
        // Replaces everything with a merged result from sync.
        restore(data, times) {
            try {
                storage.setItem(KEY, JSON.stringify(data));
                storage.setItem(TIME_KEY, JSON.stringify(times));
            } catch (error) {
                // storage is full or blocked: keep what is there
            }
        },
        reset() {
            try {
                storage.removeItem(TIME_KEY);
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
        tellParent(null);
    }
}

// When this page is shown inside a lesson (embed mode), say so, so the lesson can show the task as done.
function tellParent(extra) {
    if (window.parent !== window) {
        window.parent.postMessage({ type: "task-done", extra }, location.origin);
    } else {
        showContinue();
    }
}

// On its own page, a finished task offers one clear way on: back to the lesson it belongs to.
function showContinue() {
    const main = document.querySelector("[data-lesson]");
    if (!main || document.querySelector(".continue-bar")) return;
    const bar = document.createElement("div");
    bar.className = "continue-bar";
    bar.setAttribute("role", "status");
    const text = document.createElement("span");
    text.textContent = "Task complete.";
    const link = document.createElement("a");
    link.className = "start-btn";
    link.href = `/courses/${main.dataset.lesson}`;
    link.textContent = "Continue to the lesson \u2192";
    bar.append(text, link);
    main.append(bar);
    link.focus({ preventScroll: false });
}

// Practice labs beyond a lesson's main interactive. They are saved separately and never count toward
// finishing the lesson: `<main data-lesson="...">` says which lesson, and `id` names the lab.
export function markExtraDone(id) {
    const main = document.querySelector("[data-lesson]");
    if (main) {
        progress.mark(main.dataset.lesson, `extra-${id}`);
        tellParent(id);
    }
}
