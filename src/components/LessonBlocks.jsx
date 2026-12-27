import { useState } from "react";
import Check from "./Check.jsx";
import Figure from "./Figure.jsx";
import Make from "./Make.jsx";
import Task from "./Task.jsx";
import { progress } from "../progress.js";
import { firstPracticeSection, lessonChecks, lessonSections } from "../lesson-structure.js";

// The body of a lesson: its sections, and in them paragraphs, code, notes, worked examples,
// diagrams and checks. Counts the checks answered so far.
export default function LessonBlocks({ lesson, lessonKey }) {
    const [, setVersion] = useState(0);
    const checks = lessonChecks(lesson);
    const firstPractice = firstPracticeSection(lesson);
    const done = new Set(progress.checksDone(lessonKey));
    let checkNumber = 0;

    return (
        <>
            {checks.length > 0 && (
                <p className="check-count" role="status">
                    {checks.filter((c) => done.has(c.id)).length} of {checks.length} checks answered
                </p>
            )}
            {lessonSections(lesson).map((section, sectionIndex) => (
                <section className="lesson-section" key={section.heading || sectionIndex} id={sectionIndex === firstPractice ? "practice" : undefined}>
                    {section.heading && <h2>{section.heading}</h2>}
                    {section.blocks.map((block, blockIndex) => {
                        const key = `${sectionIndex}-${blockIndex}`;
                        if (typeof block === "string") {
                            return <p key={key}>{block}</p>;
                        }
                        switch (block.type) {
                            case "code":
                                return <pre className="code-block" key={key}><code>{block.text}</code></pre>;
                            case "list":
                                return (
                                    <ul className="lesson-list-block" key={key}>
                                        {block.items.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                );
                            case "note":
                                return (
                                    <aside className="lesson-note" key={key}>
                                        {block.title && <strong>{block.title}</strong>}
                                        <p>{block.text}</p>
                                    </aside>
                                );
                            case "example":
                                return (
                                    <div className="worked-example" key={key}>
                                        <strong>{block.title}</strong>
                                        <ol>{block.steps.map((step) => <li key={step}>{step}</li>)}</ol>
                                    </div>
                                );
                            case "task":
                                return <Task key={block.id} block={block} lessonKey={lessonKey} />;
                            case "make":
                                return <Make key={block.id} block={block} lessonKey={lessonKey} />;
                            case "figure":
                                return <Figure key={key} figure={block} />;
                            case "choice":
                            case "fill":
                            case "trace":
                                checkNumber += 1;
                                return (
                                    <Check
                                        key={block.id}
                                        check={block}
                                        lessonKey={lessonKey}
                                        number={checkNumber}
                                        done={done.has(block.id)}
                                        onCorrect={() => setVersion((v) => v + 1)}
                                    />
                                );
                            default:
                                return null;
                        }
                    })}
                </section>
            ))}
        </>
    );
}
