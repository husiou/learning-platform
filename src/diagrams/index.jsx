// Diagrams for lessons. Each one is a small SVG drawn with the site's colors, so it works in
// light and dark. A lesson places one with a "figure": { after, diagram, caption }, where
// `after` is the number of the paragraph (starting at 0) it should appear below.
//
// Every diagram has a `title` (a plain-words description, read by screen readers).
export const DIAGRAMS = {};

export function registerDiagram(id, title, Component) {
    DIAGRAMS[id] = { title, Component };
}
