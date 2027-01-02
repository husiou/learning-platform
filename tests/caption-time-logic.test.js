import { describe, expect, it } from "vitest";
import { CLIP_END, WORDS, captions, check, firstProblem, initialState, nextStep, setWord, toggleBreak, toggleCut } from "../src/lessons/caption-time-logic.js";

const idx = (text) => WORDS.findIndex((w) => w.text === text);
const fixWords = (s) => setWord(setWord(setWord(s, idx("Priya,"), "Priya,"), idx("fifteen"), "fifteen"), idx("flour"), "flour");
const cutFillers = (s) => ["Honestly", "like,", "basically,", "really", "super"].reduce((st, t) => toggleCut(st, idx(t)), s);
const withBreaks = (s, breaks) => ({ ...s, breaks });
const solved = () => withBreaks(cutFillers(fixWords(initialState())), [2, 7, 11, 18, 23]);

describe("caption timing rules", () => {
    it("word times run in order and the clip has three sentences", () => {
        for (let i = 1; i < WORDS.length; i++) expect(WORDS[i].start).toBeGreaterThan(WORDS[i - 1].end);
        expect(WORDS.filter((w) => w.sentenceEnd)).toHaveLength(3);
        expect(CLIP_END).toBeGreaterThan(WORDS.at(-1).end);
    });

    it("starts with wrong words, and reports them first", () => {
        const p = firstProblem(initialState());
        expect(p.type).toBe("word");
        expect(WORDS[p.word].text).toBe("Priya,");
    });

    it("accepts a fix that differs only in case or punctuation", () => {
        const s = fixWords(setWord(initialState(), idx("Priya,"), "priya"));
        expect(firstProblem(s)?.type).not.toBe("word");
    });

    it("complains about a key word being cut, and lets it be restored", () => {
        const s = toggleCut(fixWords(initialState()), idx("easy."));
        expect(firstProblem(s)).toMatchObject({ type: "restore" });
        expect(firstProblem(toggleCut(s, idx("easy.")))?.type).not.toBe("restore");
    });

    it("after the words are right, a caption across two sentences is flagged", () => {
        expect(firstProblem(fixWords(initialState())).type).toBe("sentence");
    });

    it("flags a caption that is too long, then a break that splits a phrase", () => {
        let s = toggleBreak(fixWords(initialState()), idx("sourdough."));
        expect(firstProblem(s).type).toBe("long");
        s = toggleBreak(toggleBreak(s, idx("of")), idx("loaves"));
        expect(["long", "phrase", "fast"]).toContain(firstProblem(s).type);
        expect(firstProblem(withBreaks(cutFillers(fixWords(initialState())), [2, 7, 10, 11, 18, 23]))).toMatchObject({ type: "phrase", after: 10 });
    });

    it("flags the fast stretch until it is split or trimmed", () => {
        const untrimmed = withBreaks(fixWords(initialState()), [2, 7, 11, 14, 18, 23]);
        expect(captions(untrimmed).some((c) => c.tooFast)).toBe(true);
        expect(firstProblem(untrimmed).type).toBe("fast");
        expect(firstProblem(cutFillers(untrimmed))).toBeNull();
    });

    it("passes a properly fixed, trimmed and broken caption track", () => {
        const s = solved();
        expect(firstProblem(s)).toBeNull();
        expect(check(s).passed).toBe(true);
        expect(nextStep(s)).toEqual({ type: "check" });
    });

    it("every caption in the solution is readable and within two short lines", () => {
        for (const c of captions(solved())) {
            expect(c.chars).toBeLessThanOrEqual(40);
            expect(c.tooFast).toBe(false);
        }
    });

    it("a caption never shows before the previous one has left", () => {
        const list = captions(solved());
        for (let i = 1; i < list.length; i++) expect(list[i].show).toBeGreaterThanOrEqual(list[i - 1].hide - 1e-9);
    });
});
