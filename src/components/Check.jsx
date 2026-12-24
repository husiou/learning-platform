import { useState } from "react";
import { gradeCheck } from "../quiz/check-logic.js";
import { progress } from "../progress.js";

// One check inside a lesson. The learner answers, presses Check, and gets feedback straight away.
// A wrong answer can be changed and checked again; a right one is remembered.
export default function Check({ check, lessonKey, number, done, onCorrect }) {
    const [response, setResponse] = useState(check.type === "fill" ? "" : undefined);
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

    return (
        <form className="check" onSubmit={submit} aria-labelledby={`${fieldId}-q`}>
            <p className="check-label">
                Check {number}
                {done && <span className="check-done"> · Answered</span>}
            </p>
            <p className="check-question" id={`${fieldId}-q`}>{check.question}</p>
            {check.code && <pre className="code-block"><code>{check.code}</code></pre>}

            {check.type === "choice" ? (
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
            <p className={result && result.correct ? "check-feedback is-correct" : "check-feedback"} role="status">
                {result && (
                    <>
                        <strong>{result.answered ? (result.correct ? "Correct. " : "Not quite. ") : ""}</strong>
                        {result.feedback}
                    </>
                )}
            </p>
        </form>
    );
}
