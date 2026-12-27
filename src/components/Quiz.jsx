import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { scoreQuiz } from "../quiz/quiz-logic.js";
import { shuffleChoices } from "../quiz/shuffle.js";
import { progress } from "../progress.js";

// A multiple-choice quiz for one lesson. The scoring lives in quiz-logic.js.
export default function Quiz({ id, title = "Check your understanding", intro, questions: written, lessonKey, courseId, onComplete, perfectNote, next }) {
    const questions = useMemo(() => written.map((q) => shuffleChoices(q, `${lessonKey || id}-quiz`)), [written, lessonKey, id]);
    const [answers, setAnswers] = useState({}); // question index -> chosen choice index
    const [checked, setChecked] = useState(false);
    const score = scoreQuiz(questions, answers);

    function choose(questionIndex, choiceIndex) {
        setAnswers({ ...answers, [questionIndex]: choiceIndex });
        setChecked(false); // changing an answer means the old result no longer applies
    }

    function tryAgain() {
        setAnswers({});
        setChecked(false);
    }

    function check(event) {
        event.preventDefault();
        setChecked(true);
        // Remember what was missed, so review brings it back until it is answered correctly.
        questions.forEach((q, i) => {
            const key = q.fromSlug && courseId ? `${courseId}/${q.fromSlug}` : lessonKey;
            const result = score.results[i];
            if (key && result.answered) progress.setMissed(key, q.question, !result.correct);
        });
        if (score.perfect && lessonKey) {
            progress.mark(lessonKey, "quiz");
            if (onComplete) {
                onComplete();
            }
        }
    }

    let summary = "";
    if (checked) {
        summary = score.allAnswered
            ? `${score.correct} of ${score.total} correct${score.perfect ? ". Nice work." : ". Change an answer and check again, or try again."}`
            : "Answer every question, then check again.";
    }

    return (
        <section className="quiz" aria-labelledby={`${id}-quiz-title`}>
            <h2 id={`${id}-quiz-title`}>{title}</h2>
            {intro && <p className="quiz-intro">{intro}</p>}
            <form onSubmit={check}>
                {questions.map((q, questionIndex) => {
                    const result = score.results[questionIndex];
                    return (
                        <fieldset key={q.question} className="quiz-question">
                            <legend>
                                {q.from && <span className="quiz-from">From "{q.from}"</span>}
                                {questionIndex + 1}. {q.question}
                            </legend>
                            {q.choices.map((choice, choiceIndex) => (
                                <label key={choice} className="quiz-choice">
                                    <input
                                        type="radio"
                                        name={`${id}-q${questionIndex}`}
                                        checked={answers[questionIndex] === choiceIndex}
                                        onChange={() => choose(questionIndex, choiceIndex)}
                                    />
                                    <span>{choice}</span>
                                </label>
                            ))}
                            {checked && result.answered && (
                                <p className={result.correct ? "quiz-feedback is-correct" : "quiz-feedback is-wrong"}>
                                    <span className="feedback-mark" aria-hidden="true">{result.correct ? "✓" : "✗"}</span> <strong>{result.correct ? "Correct." : "Not quite."}</strong> {q.explanation}
                                </p>
                            )}
                        </fieldset>
                    );
                })}
                <div className="quiz-actions">
                    <button type="submit" className="quiz-check">Check answers</button>
                    <button type="button" className="quiz-reset" onClick={tryAgain}>Try again</button>
                </div>
                <p className="quiz-summary" role="status">
                    {summary}
                    {checked && score.perfect && perfectNote ? ` ${perfectNote}` : ""}
                </p>
                {checked && score.perfect && next && (
                    <p className="quiz-next">
                        <Link className="start-btn" to={next.to}>{next.label} &rarr;</Link>
                    </p>
                )}
            </form>
        </section>
    );
}
