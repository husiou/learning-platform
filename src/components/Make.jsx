import { useState } from "react";
import { progress } from "../progress.js";

// An open-ended making challenge. It is structured (a brief, a few rules to work inside, one way to push it further)
// but there is no right answer and nothing is marked, because nobody can mark creativity. The learner ticks what is
// true of their result, then "I made it" is their own word and is remembered. Afterwards they pick what they noticed, and each pick gives a next idea.
export default function Make({ block, lessonKey }) {
    const key = `make-${block.id}`;
    const [done, setDone] = useState(Boolean(progress.get(lessonKey)[key]));
    const [noticed, setNoticed] = useState(null);
    const looks = block.lookFor || [];
    const [ticked, setTicked] = useState(() => new Set());
    const ready = looks.length === 0 || looks.every((_, i) => ticked.has(i));

    function toggle(i) {
        setTicked((previous) => {
            const next = new Set(previous);
            if (next.has(i)) next.delete(i);
            else next.add(i);
            return next;
        });
    }

    function finish() {
        progress.mark(lessonKey, key);
        setDone(true);
    }

    return (
        <section className={done ? "make is-done" : "make"} aria-labelledby={`${block.id}-title`}>
            <div className="task-head">
                <span className="task-label make-label">Make it</span>
                <h3 id={`${block.id}-title`}>{block.title}</h3>
                <span className="task-status" role="status">{done ? "Made" : "Your turn"}</span>
            </div>
            <p className="task-goal">{block.brief}</p>
            <p className="make-rules-title"><strong>Your rules</strong> <span>(inside these, anything goes)</span></p>
            <ul className="make-rules">
                {block.rules.map((rule) => <li key={rule}>{rule}</li>)}
            </ul>
            {block.push && <p className="make-push"><strong>Push it:</strong> {block.push}</p>}
            {!done && looks.length > 0 && (
                <fieldset className="make-look">
                    <legend><strong>Look at what you made</strong> <span>(tick each when it is true, or go back and fix it)</span></legend>
                    {looks.map((text, i) => (
                        <label className="choice-option" key={text}>
                            <input type="checkbox" checked={ticked.has(i)} onChange={() => toggle(i)} />
                            <span>{text}</span>
                        </label>
                    ))}
                </fieldset>
            )}
            {!done && (
                <p><button type="button" className="start-btn" onClick={finish} disabled={!ready}>I made it</button></p>
            )}
            {done && block.reflect && (
                <fieldset className="make-reflect">
                    <legend>{block.reflect.question} <span>(no wrong answer)</span></legend>
                    {block.reflect.options.map((option, i) => (
                        <label className="choice-option" key={option.label}>
                            <input type="radio" name={`${block.id}-noticed`} checked={noticed === i} onChange={() => setNoticed(i)} />
                            <span>{option.label}</span>
                        </label>
                    ))}
                    {noticed !== null && <p className="make-next" role="status">{block.reflect.options[noticed].next}</p>}
                </fieldset>
            )}
        </section>
    );
}
