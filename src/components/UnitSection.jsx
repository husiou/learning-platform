import { useState } from "react";
import { Link } from "react-router-dom";
import LessonList from "./LessonList.jsx";
import { plural } from "../topics.js";

// One unit of a course: a heading you press to open or close, with its lessons inside. The lessons live in the
// same always-rendered wrapper the home cards use, so opening and closing animate, and closed lessons leave the
// tab order. The whole heading is the button's hit area.
export default function UnitSection({ course, unit, start, done, defaultOpen }) {
    const [open, setOpen] = useState(defaultOpen);
    const id = `${course.id}-unit-${unit.number}`;
    const finished = done === unit.lessons.length;

    return (
        <section className={open ? "unit is-open" : "unit"}>
            <div className={finished ? "unit-head is-finished" : "unit-head"}>
                <span className="unit-label">Unit {unit.number}</span>
                <h2>
                    <button type="button" className="unit-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
                        {unit.title}
                    </button>
                </h2>
                <span className="unit-summary">{unit.summary}</span>
                <span className="unit-progress">
                    {finished ? "Complete · " : ""}{done} of {plural(unit.lessons.length, "lesson")} complete
                </span>
                <span className="unit-bar" aria-hidden="true"><span style={{ width: `${(done / unit.lessons.length) * 100}%` }} /></span>
            </div>
            <div className="collapse" id={id} inert={!open}>
                <div className="collapse-inner">
                    <LessonList course={course} lessons={unit.lessons} start={start} visible />
                    <p className="unit-review-link">
                        <Link className="start-btn is-secondary" to={`/courses/${course.id}/unit/${unit.number}`}>Review this unit &rarr;</Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
