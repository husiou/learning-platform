// Diagrams for lessons. Each one is a small SVG drawn with the site's colors, so it works in
// light and dark. A lesson places one with a "figure": { after, diagram, caption }, where
// `after` is the number of the paragraph (starting at 0) it should appear below.
//
// Each diagram file exports { id, title, Component }. `title` is a plain-words description
// that screen readers read. To add a diagram, write the file and add it to the list below.
// Every other .jsx file in this folder is a diagram and registers itself: no list to edit.

const modules = import.meta.glob("./*.jsx", { eager: true });
const DIAGRAM_LIST = Object.entries(modules)
    .map(([, module]) => module.default)
    .filter((diagram) => diagram && diagram.id && diagram.Component);

export const DIAGRAMS = Object.fromEntries(DIAGRAM_LIST.map((diagram) => [diagram.id, diagram]));
