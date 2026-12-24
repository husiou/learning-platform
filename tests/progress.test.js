import { describe, expect, it } from "vitest";
import { createProgress } from "../src/progress.js";

function memoryStorage() {
    const data = new Map();
    return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: (k) => data.delete(k) };
}

const topic = {
    id: "demo",
    subtopics: [
        { slug: "a", lesson: "/lessons/a.html" }, // has an interactive part
        { slug: "b" } // reading only
    ]
};

describe("progress", () => {
    it("starts empty", () => {
        const p = createProgress(memoryStorage());
        expect(p.get("demo/a")).toEqual({});
        expect(p.summarize(topic)).toEqual({ done: 0, total: 2 });
    });

    it("needs the quiz, and the interactive part when the lesson has one", () => {
        const p = createProgress(memoryStorage());
        p.mark("demo/a", "quiz");
        expect(p.isComplete("demo/a", topic.subtopics[0])).toBe(false);
        p.mark("demo/a", "interactive");
        expect(p.isComplete("demo/a", topic.subtopics[0])).toBe(true);
    });

    it("counts a reading-only lesson as complete after its quiz", () => {
        const p = createProgress(memoryStorage());
        p.mark("demo/b", "quiz");
        expect(p.summarize(topic)).toEqual({ done: 1, total: 2 });
    });

    it("keeps earlier parts when another part is marked, and can reset", () => {
        const p = createProgress(memoryStorage());
        p.mark("demo/a", "quiz");
        p.mark("demo/a", "interactive");
        expect(p.get("demo/a")).toEqual({ quiz: true, interactive: true });
        p.reset();
        expect(p.get("demo/a")).toEqual({});
    });

    it("survives broken stored data and a storage that throws", () => {
        const broken = memoryStorage();
        broken.setItem("learning-progress", "{not json");
        expect(createProgress(broken).get("demo/a")).toEqual({});
        const throwing = {
            getItem() { throw new Error("blocked"); },
            setItem() { throw new Error("blocked"); },
            removeItem() { throw new Error("blocked"); }
        };
        const p = createProgress(throwing);
        expect(() => p.mark("demo/a", "quiz")).not.toThrow();
        expect(p.get("demo/a")).toEqual({});
        expect(() => p.reset()).not.toThrow();
    });
});

describe("checks inside a lesson", () => {
    it("remembers which checks were answered correctly, without touching quiz progress", () => {
        const store = new Map();
        const progress = createProgress({ getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) });
        progress.mark("c/l", "quiz");
        progress.markCheck("c/l", "a");
        progress.markCheck("c/l", "b");
        progress.markCheck("c/l", "a");
        expect(progress.checksDone("c/l").sort()).toEqual(["a", "b"]);
        expect(progress.get("c/l").quiz).toBe(true);
        expect(progress.checksDone("other")).toEqual([]);
    });
});
