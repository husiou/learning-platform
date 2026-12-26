import { Link } from "react-router-dom";
import { progress } from "../progress.js";

// The main course as a path: each unit is a stop, each lesson a step that is done, next, or open.
export default function PathMap({ course, nextSlug }) {
    const bySlug = Object.fromEntries(course.subtopics.map((sub) => [sub.slug, sub]));
    const done = (sub) => progress.isComplete(`${course.id}/${sub.slug}`, sub);

    return (
        <ol className="path" data-course={course.id}>
            {course.units.map((unit, i) => {
                const lessons = unit.lessons.map((slug) => bySlug[slug]).filter(Boolean);
                const finished = lessons.filter(done).length;
                return (
                    <li key={unit.title} className="path-unit">
                        <div className="path-head">
                            <span className="path-num" aria-hidden="true">{i + 1}</span>
                            <div>
                                <h3>{unit.title}</h3>
                                <p>{unit.summary}</p>
                            </div>
                            <span className="path-count">{finished}/{lessons.length}</span>
                        </div>
                        <ul className="path-steps">
                            {lessons.map((sub) => {
                                const state = done(sub) ? "done" : sub.slug === nextSlug ? "next" : "open";
                                return (
                                    <li key={sub.slug}>
                                        <Link className={`path-step is-${state}`} to={`/courses/${course.id}/${sub.slug}`}>
                                            <span className="path-dot" aria-hidden="true">{state === "done" ? "✓" : ""}</span>
                                            <span className="path-title">{sub.title}</span>
                                            <span className="path-meta">
                                                {[state === "done" ? "Done" : state === "next" ? "Up next" : "", sub.lesson ? "Interactive" : ""].filter(Boolean).join(" · ")}
                                            </span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </li>
                );
            })}
        </ol>
    );
}
