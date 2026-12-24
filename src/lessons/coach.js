// The lesson coach: a hint panel plus a guide cursor that can demonstrate a step.
// It is scripted, not a live AI: each lesson supplies getStep(), which looks at the
// learner's current work and returns the next thing to do with two hints and a demo.
//
//   getStep() -> null (nothing to do) or
//     { id, hints: [nudge, specific], demo: async ({ cursor, sleep }) => {...} }

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

class Cancelled extends Error {}

function center(el) {
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

// A cursor drawn on top of the page. It is only a picture: it never moves the real mouse.
function createCursor(shouldStop) {
    const el = document.createElement("div");
    el.className = "coach-cursor";
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z"></path></svg>';
    document.body.append(el);

    let x = 0;
    let y = 0;
    const duration = () => (reduceMotion.matches ? 0 : 600);

    function wait(ms) {
        return new Promise((resolve, reject) => {
            setTimeout(() => (shouldStop() ? reject(new Cancelled()) : resolve()), ms);
        });
    }

    function place(nx, ny) {
        x = nx;
        y = ny;
        el.style.transform = `translate(${x}px, ${y}px)`;
    }

    return {
        wait,
        show(from) {
            el.hidden = false;
            el.style.transition = "none";
            const start = center(from);
            place(start.x, start.y);
            void el.offsetWidth; // apply the jump before turning the transition back on
            el.style.transition = "";
        },
        hide() {
            el.hidden = true;
        },
        async moveToPoint(px, py) {
            el.style.transitionDuration = `${duration()}ms`;
            place(px, py);
            await wait(duration() + 100);
        },
        async moveTo(target) {
            target.scrollIntoView({ block: "center", inline: "nearest" });
            await wait(50);
            const point = center(target);
            await this.moveToPoint(point.x, point.y);
        },
        // Moves to the element, presses it, and really clicks it.
        async click(target) {
            await this.moveTo(target);
            el.classList.add("is-pressed");
            await wait(reduceMotion.matches ? 0 : 160);
            el.classList.remove("is-pressed");
            // SVG elements have no click() method, so send them a real click event instead.
            if (typeof target.click === "function") {
                target.click();
            } else {
                target.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
            }
            await wait(reduceMotion.matches ? 0 : 200);
        },
        // Drags a range slider's thumb to `value`, firing real input events along the way.
        async dragRange(input, value) {
            await this.moveTo(input);
            const min = Number(input.min || 0);
            const max = Number(input.max || 100);
            const rect = input.getBoundingClientRect();
            const target = Number(value);
            const steps = reduceMotion.matches ? 1 : 18;
            const from = Number(input.value);
            el.classList.add("is-pressed");
            for (let i = 1; i <= steps; i++) {
                const v = Math.round(from + ((target - from) * i) / steps);
                input.value = String(v);
                input.dispatchEvent(new Event("input", { bubbles: true }));
                const fraction = (v - min) / (max - min);
                el.style.transitionDuration = "40ms";
                place(rect.left + 8 + fraction * (rect.width - 16), rect.top + rect.height / 2);
                await wait(reduceMotion.matches ? 0 : 35);
            }
            el.classList.remove("is-pressed");
            await wait(200);
        }
    };
}

export function createCoach(container, getStep) {
    container.classList.add("coach");
    container.innerHTML = `
        <h2 class="coach-title">Coach</h2>
        <div class="coach-log" role="log" aria-live="polite"></div>
        <div class="coach-actions">
            <button type="button" class="coach-hint">Give me a hint</button>
            <button type="button" class="coach-show" hidden>Show me this step</button>
            <button type="button" class="coach-stop" hidden>Stop</button>
        </div>
        <p class="coach-note">Hints come from this lesson's own rules, not a live AI. The cursor you see during a demo is only a picture; it never moves your real mouse.</p>
    `;
    const log = container.querySelector(".coach-log");
    const hintBtn = container.querySelector(".coach-hint");
    const showBtn = container.querySelector(".coach-show");
    const stopBtn = container.querySelector(".coach-stop");

    let level = 0;
    let lastId = null;
    let running = false;
    let cancelled = false;
    let shield = null;

    const cursor = createCursor(() => cancelled);

    function say(who, text) {
        const line = document.createElement("p");
        line.className = who === "coach" ? "coach-msg" : "coach-msg is-you";
        const name = document.createElement("strong");
        name.textContent = who === "coach" ? "Coach" : "You";
        line.append(name, " ", text);
        log.append(line);
        log.scrollTop = log.scrollHeight;
    }

    say("coach", "Stuck? Ask for a hint. I start with a nudge, then get more specific, and I can show you the step.");

    hintBtn.addEventListener("click", () => {
        if (running) {
            return;
        }
        say("you", "Give me a hint");
        const step = getStep();
        if (!step) {
            say("coach", "Nothing left to fix. Press the check button when you're ready.");
            return;
        }
        if (step.id !== lastId) {
            lastId = step.id;
            level = 0;
        }
        level += 1;
        if (level === 1) {
            say("coach", step.hints[0]);
        } else if (level === 2) {
            say("coach", step.hints[1]);
            showBtn.hidden = false;
        } else {
            say("coach", "Press \"Show me this step\" and I'll do it for you, then you can carry on.");
            showBtn.hidden = false;
        }
    });

    showBtn.addEventListener("click", async () => {
        const step = getStep();
        if (running || !step) {
            return;
        }
        running = true;
        cancelled = false;
        say("you", "Show me this step");
        say("coach", "Watch the cursor.");
        hintBtn.disabled = true;
        showBtn.hidden = true;
        stopBtn.hidden = false;
        shield = document.createElement("div");
        shield.className = "coach-shield";
        document.body.append(shield);
        cursor.show(showBtn);
        try {
            await step.demo({ cursor, sleep: cursor.wait });
            say("coach", "That's the step. Ask for another hint for what comes next.");
        } catch (error) {
            if (!(error instanceof Cancelled)) {
                throw error;
            }
            say("coach", "Stopped. It's your edit again.");
        } finally {
            cursor.hide();
            shield.remove();
            running = false;
            hintBtn.disabled = false;
            stopBtn.hidden = true;
            level = 0;
            lastId = null;
        }
    });

    stopBtn.addEventListener("click", () => {
        cancelled = true;
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && running) {
            cancelled = true;
        }
    });
}
