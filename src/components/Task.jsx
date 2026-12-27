import { useEffect, useRef, useState } from "react";
import { progress } from "../progress.js";

// A hands-on task inside a lesson: an interactive page shown in a frame, with the goal above it.
// The page tells this one when it is finished (see markInteractiveDone in progress.js), and the
// task is also remembered, so it still shows as done on the next visit.
export default function Task({ block, lessonKey }) {
    const frame = useRef(null);
    const entry = progress.get(lessonKey);
    const [done, setDone] = useState(Boolean(block.extra ? entry[`extra-${block.extra}`] : entry.interactive));
    const [height, setHeight] = useState(block.height ?? 720);
    const wasDone = useRef(done); // only a task finished just now steals focus, not one already done on an earlier visit
    const continueBtn = useRef(null);

    useEffect(() => {
        if (done && !wasDone.current) {
            continueBtn.current?.focus({ preventScroll: true });
        }
        wasDone.current = done;
    }, [done]);

    // Moves on: to the next section of the lesson, or to the quiz if this was the last one.
    function moveOn() {
        const section = frame.current?.closest(".lesson-section");
        const target = section?.nextElementSibling ?? document.querySelector(".quiz");
        if (!target) return;
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
        const heading = target.querySelector("h2");
        if (heading) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        }
    }

    useEffect(() => {
        function onMessage(event) {
            if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
            if (event.data?.type === "embed-height" && Number.isFinite(event.data.height)) {
                setHeight(Math.min(1400, Math.max(300, event.data.height)));
            } else if (event.data?.type === "task-done" && (event.data.extra ?? null) === (block.extra ?? null)) {
                setDone(true);
            }
        }
        window.addEventListener("message", onMessage);
        return () => window.removeEventListener("message", onMessage);
    }, [block.extra]);

    return (
        <section className={done ? "task is-done" : "task"} aria-labelledby={`${block.id}-title`}>
            <div className="task-head">
                <span className="task-label">Try it</span>
                <h3 id={`${block.id}-title`}>{block.title}</h3>
                <span className="task-status" role="status">{done ? "Done" : "Not done yet"}</span>
            </div>
            <p className="task-goal">{block.goal}</p>
            <iframe
                ref={frame}
                className="task-frame"
                title={block.title}
                src={`${block.page}?embed=1`}
                style={{ height }}
                loading="lazy"
            />
            {done && (
                <p className="task-continue">
                    <button type="button" className="start-btn" ref={continueBtn} onClick={moveOn}>Continue &darr;</button>
                </p>
            )}
            <p className="task-open"><a className="start-btn is-secondary btn-small" href={block.page}>Open on its own page ↗</a></p>
        </section>
    );
}
