import { useMemo, useState } from "react";
import { gradeCheck, traceBlanks } from "../quiz/check-logic.js";
import { shuffleChoices } from "../quiz/shuffle.js";
import { progress } from "../progress.js";

// One check inside a lesson. The learner answers, presses Check, and gets feedback straight away.
// A wrong answer can be changed and checked again; a right one is remembered.
export default function Check({ check: written, lessonKey, number, done, onCorrect }) {
    const check = useMemo(() => shuffleChoices(written, lessonKey), [written, lessonKey]);
    const [response, setResponse] = useState(check.type === "fill" ? "" : check.type === "trace" ? {} : undefined);
    const [result, setResult] = useState(null);
    const fieldId = `${lessonKey}-${check.id}`.replace(/[^a-z0-9-]/gi, "-");

    function submit(event) {
        event.preventDefault();
        const graded = gradeCheck(check, response);
        setResult(graded);
        if (graded.correct) {
            progress.markCheck(lessonKey, check.id);
            onCorrect();
        }
    }

    function change(value) {
        setResponse(value);
        setResult(null); // a changed answer means the old feedback no longer applies
    }

    function changeCell(key, value) {
        change({ ...response, [key]: value });
    }

    const wrong = new Set(result && result.wrong ? result.wrong : []);

    return (
        <form className="check" onSubmit={submit} aria-labelledby={`${fieldId}-q`}>
            <p className="check-label">
                {check.pretest ? "Predict first" : check.finish ? `Finish the example ${check.finish.step} of ${check.finish.of}` : `Check ${number}`}
                {check.pretest && <span className="check-note"> · A guess is fine. Trying first helps you learn the answer.</span>}
                {check.finish && <span className="check-note"> · {check.finish.step === check.finish.of ? "You do most of the steps now." : "Some steps are filled in for you. Fill in the rest."}</span>}
                {done && <span className="check-done"> · Answered</span>}
            </p>
            <p className="check-question" id={`${fieldId}-q`}>{check.question}</p>
            {check.code && <pre className="code-block"><code>{check.code}</code></pre>}

            {check.type === "trace" ? (
                <div className="trace-scroll">
                    <table className="trace">
                        <thead>
                            <tr>
                                {check.rowLabels && <th scope="col"><span className="sr-only">Step</span></th>}
                                {check.columns.map((column) => <th key={column} scope="col">{column}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {check.rows.map((row, r) => (
                                <tr key={r}>
                                    {check.rowLabels && <th scope="row">{check.rowLabels[r]}</th>}
                                    {row.map((cell, c) => {
                                        const key = `${r},${c}`;
                                        if (cell && typeof cell === "object") {
                                            return (
                                                <td key={c}>
                                                    <input
                                                        className={wrong.has(key) ? "trace-input is-wrong" : "trace-input"}
                                                        type="text"
                                                        value={response[key] ?? ""}
                                                        maxLength={12}
                                                        onChange={(event) => changeCell(key, event.target.value)}
                                                        aria-label={`${check.rowLabels ? check.rowLabels[r] : `row ${r + 1}`}, ${check.columns[c]}`}
                                                        aria-invalid={wrong.has(key) ? "true" : undefined}
                                                        autoComplete="off"
                                                        spellCheck="false"
                                                    />
                                                </td>
                                            );
                                        }
                                        return <td key={c}>{cell}</td>;
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : check.type === "choice" ? (
                <fieldset className="check-choices">
                    <legend className="sr-only">{check.question}</legend>
                    {check.choices.map((choice, index) => (
                        <label key={choice} className="quiz-choice">
                            <input
                                type="radio"
                                name={fieldId}
                                checked={response === index}
                                onChange={() => change(index)}
                            />
                            <span>{choice}</span>
                        </label>
                    ))}
                </fieldset>
            ) : (
                <input
                    className="check-input"
                    type="text"
                    value={response}
                    onChange={(event) => change(event.target.value)}
                    aria-labelledby={`${fieldId}-q`}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck="false"
                />
            )}

            <div className="check-actions">
                <button type="submit" className="quiz-check">Check</button>
            </div>
            <p className={!result || !result.answered ? "check-feedback" : result.correct ? "check-feedback is-correct" : "check-feedback is-wrong"} role="status">
                {result && (
                    <>
                        {result.answered && <span className="feedback-mark" aria-hidden="true">{result.correct ? "✓ " : "✗ "}</span>}
                        <strong>{result.answered ? (result.correct ? "Correct. " : "Not quite. ") : ""}</strong>
                        {result.feedback}
                    </>
                )}
            </p>
        </form>
    );
}
