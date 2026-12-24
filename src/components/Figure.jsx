import { DIAGRAMS } from "../diagrams/index.jsx";

// A diagram with a caption, placed in a lesson. Unknown ids render nothing (the tests catch them).
export default function Figure({ figure }) {
    const diagram = DIAGRAMS[figure.diagram];
    if (!diagram) {
        return null;
    }
    const { Component, title } = diagram;
    return (
        <figure className="figure">
            <div className="figure-art" role="img" aria-label={title}>
                <Component />
            </div>
            <figcaption>{figure.caption}</figcaption>
        </figure>
    );
}
