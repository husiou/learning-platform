// DOM and sound for the "Cut to the beat" lesson. The rules live in beat-cut-logic.js.
// Sound is made in the browser (no audio files). The same clock drives the sweeping line, the pulse and the scoring,
// so what the learner sees is what gets scored. Sound is optional: the pulse and the line carry the beat on their own.
import { CLOSE, COUNT_IN, GOALS, nextStep, roundTimes, score, summary } from "./beat-cut-logic.js";
import { createCoach } from "./coach.js";
import { markInteractiveDone } from "../progress.js";

const $ = (selector) => document.querySelector(selector);
const lane = $("#beat-lane");
const line = $("#beat-line");
const startBtn = $("#start-btn");
const cutBtn = $("#cut-btn");
const feedbackEl = $("#feedback");
const previewEl = $("#beat-preview");

let goalIndex = 0;
let attempts = 0; // rounds played on the current goal
let last = null; // the latest round's result on the current goal
let round = null; // the round being played: { goal, times, startedAt, cuts, frame, lastBeat }
let audio = null;
let lastKeyCut = 0;
let shot = 0;
let finished = false; // every goal done; pressing Start again just practises the last one

const goal = () => GOALS[goalIndex];

function audioContext() {
    if (audio === null) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        audio = Ctor ? new Ctor() : false;
    }
    if (audio && audio.state === "suspended") {
        audio.resume().catch(() => {});
    }
    return audio || null;
}

function tick(ctx, when, accent, quiet) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = accent ? 880 : 520;
    gain.gain.setValueAtTime(quiet ? 0.12 : accent ? 0.5 : 0.3, when);
    gain.gain.exponentialRampToValueAtTime(0.001, when + 0.09);
    osc.connect(gain).connect(ctx.destination);
    osc.start(when);
    osc.stop(when + 0.1);
}

function scheduleSound(times, delay) {
    const ctx = $("#sound-toggle").checked ? audioContext() : null;
    if (!ctx) return;
    const base = ctx.currentTime + delay;
    for (let i = 0; i < COUNT_IN; i++) {
        tick(ctx, base + i * times.length, i === 0, true);
    }
    for (const beat of times.beats) {
        tick(ctx, base + times.countIn + beat.time, beat.downbeat, false);
    }
}

// Where a moment sits along the lane, as a percentage. The lane starts a little before the first beat so an early cut is still visible.
function span(times) {
    return { min: -0.4 * times.length, max: times.end };
}
function percent(t, times) {
    const { min, max } = span(times);
    return `${Math.min(100, Math.max(0, ((t - min) / (max - min)) * 100))}%`;
}

function buildLane() {
    const times = roundTimes(goal());
    lane.querySelectorAll(".beat-tick, .beat-flag").forEach((el) => el.remove());
    const targetBeats = new Set(goal().targets);
    for (const beat of times.beats) {
        const tickEl = document.createElement("div");
        tickEl.className = `beat-tick${beat.downbeat ? " is-down" : ""}${targetBeats.has(beat.index) ? " is-target" : ""}`;
        tickEl.style.left = percent(beat.time, times);
        if (beat.downbeat) {
            tickEl.dataset.label = `Bar ${beat.index / 4 + 1}`;
        }
        lane.append(tickEl);
    }
    line.style.left = percent(-0.4 * times.length, times);
    $("#goal-prompt").textContent = goal().prompt;
    $("#goal-count").textContent = `Goal ${goalIndex + 1} of ${GOALS.length}: ${goal().title}`;
}

function addFlag(time, times, status, text) {
    const flag = document.createElement("div");
    flag.className = `beat-flag is-${status}`;
    flag.style.left = percent(time, times);
    flag.textContent = text;
    lane.append(flag);
}

function setShot(n) {
    shot = n;
    previewEl.dataset.shot = String(n % 6);
    $("#beat-shot").textContent = `Shot ${n + 1}`;
}

function pulse() {
    previewEl.classList.add("is-pulse");
    setTimeout(() => previewEl.classList.remove("is-pulse"), 110);
}

function frame() {
    if (!round) return;
    const { times } = round;
    const t = (performance.now() - round.startedAt) / 1000 - times.countIn;
    const beatNow = Math.floor((t + 1e-6) / times.length);
    if (beatNow !== round.lastBeat && beatNow >= -COUNT_IN) {
        round.lastBeat = beatNow;
        pulse();
        $("#beat-count").textContent = beatNow < 0 ? `Count in: ${COUNT_IN + beatNow + 1}` : `Bar ${Math.floor(beatNow / 4) + 1}, beat ${(beatNow % 4) + 1}`;
    }
    line.style.left = percent(t, times);
    cutBtn.disabled = t < -CLOSE;
    if (t >= times.end) {
        finish();
        return;
    }
    round.frame = requestAnimationFrame(frame);
}

function start() {
    if (round) return;
    if (goalIndex >= GOALS.length) return;
    buildLane();
    setShot(0);
    feedbackEl.textContent = "";
    const times = roundTimes(goal());
    const delay = 0.08;
    scheduleSound(times, delay);
    round = { goal: goal(), times, startedAt: performance.now() + delay * 1000, cuts: [], frame: 0, lastBeat: -COUNT_IN - 1 };
    startBtn.disabled = true;
    cutBtn.disabled = true;
    cutBtn.focus({ preventScroll: true });
    round.frame = requestAnimationFrame(frame);
}

function cut() {
    if (!round) return;
    const t = (performance.now() - round.startedAt) / 1000 - round.times.countIn;
    if (t < -CLOSE) return; // too early to be aimed at the first beat
    round.cuts.push(t);
    setShot(shot + 1);
    addFlag(t, round.times, "cut", "");
}

function finish() {
    const { times } = round;
    const result = score(round.cuts, round.goal);
    round = null;
    lane.querySelectorAll(".beat-flag").forEach((el) => el.remove());
    for (const r of result.results) {
        if (r.status === "missed") {
            addFlag(r.time, times, "missed", "missed");
        } else {
            addFlag(r.cut, times, r.status, r.status === "on" ? "on" : r.status);
        }
    }
    for (const stray of result.strays) {
        addFlag(stray, times, "stray", "extra");
    }
    attempts += 1;
    last = result;
    const said = summary(result);
    startBtn.disabled = false;
    cutBtn.disabled = true;
    $("#beat-count").textContent = "Done";
    if (result.passed) {
        goalIndex += 1;
        attempts = 0;
        last = null;
        if (goalIndex >= GOALS.length) {
            feedbackEl.textContent = `${said.headline} That is every goal. Cutting on the beat, and choosing which beats to cut on, is what makes an edit feel tied to the music.`;
            $("#goal-prompt").textContent = "All goals done.";
            $("#goal-count").textContent = `${GOALS.length} of ${GOALS.length} goals done`;
            $("#start-label").textContent = "Play again";
            goalIndex = GOALS.length - 1; // keep the last goal playable for practice, done stays recorded
            markInteractiveDone();
            finished = true;
        } else {
            feedbackEl.textContent = `${said.headline} Next goal: ${GOALS[goalIndex].title}. Press Start when you are ready.`;
            $("#start-label").textContent = "Start next goal";
            $("#goal-prompt").textContent = goal().prompt;
            $("#goal-count").textContent = `Goal ${goalIndex + 1} of ${GOALS.length}: ${goal().title}`;
        }
    } else {
        feedbackEl.textContent = [said.headline, ...said.notes, "Press Start to try again."].join(" ");
        $("#start-label").textContent = "Try again";
    }
    startBtn.focus({ preventScroll: true });
}

startBtn.addEventListener("click", () => {
    if (finished) {
        finished = false;
        attempts = 0;
        last = null;
    }
    start();
});

// A press counts when the finger or mouse goes down, not when it comes back up, so the cut is not late.
cutBtn.addEventListener("pointerdown", (event) => {
    if (event.button === 0) cut();
});
cutBtn.addEventListener("click", (event) => {
    if (event.detail === 0 && performance.now() - lastKeyCut > 300) cut(); // keyboard or scripted press
});
document.addEventListener("keydown", (event) => {
    if (event.code === "Space" && !event.repeat && round && !cutBtn.disabled) {
        event.preventDefault();
        lastKeyCut = performance.now();
        cut();
    }
});

function coachStep() {
    const step = nextStep({ goal: finished ? GOALS.length : goalIndex, attempts, last });
    if (step.type === "done") {
        return { id: "done", hints: ["You finished every goal.", "Go back to the lesson and try the make challenge with your own clips."], demo: async () => {} };
    }
    const press = async ({ cursor }) => cursor.click(startBtn);
    if (step.type === "start") {
        return {
            id: `start-${goalIndex}`,
            hints: ["Press Start. You get four count-in beats before the first bar.", "Press Start, listen to the count-in, then press Cut as the line reaches each ringed mark."],
            demo: press
        };
    }
    const tips = {
        early: ["Your cuts came early.", "Wait until the line touches the ring, then cut. Counting \"one\" out loud on each ringed beat helps."],
        late: ["Your cuts came late.", "Press as the line reaches the ring, not after you see it pass. Get ready a moment before each one."],
        strays: ["You made extra cuts between the beats.", "Only cut at the ringed marks. Let the other beats go by."],
        missed: ["A ringed mark got no cut.", "Keep your eye on the next ring and be ready a moment before the line gets there."],
        plain: ["Close. Try once more.", "Listen to the count-in to feel the speed, then cut as the line reaches each ringed mark."]
    };
    const key = step.bias === "early" ? "early" : step.bias === "late" ? "late" : step.strays ? "strays" : step.missed ? "missed" : "plain";
    return { id: `retry-${goalIndex}-${attempts}`, hints: tips[key], demo: press };
}

buildLane();
createCoach($("#coach"), coachStep);
