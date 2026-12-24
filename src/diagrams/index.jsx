// Diagrams for lessons. Each one is a small SVG drawn with the site's colors, so it works in
// light and dark. A lesson places one with a "figure": { after, diagram, caption }, where
// `after` is the number of the paragraph (starting at 0) it should appear below.
//
// Each diagram file exports { id, title, Component }. `title` is a plain-words description
// that screen readers read. To add a diagram, write the file and add it to the list below.
import placeValue from "./place-value.jsx";
import hexNibbles from "./hex-nibbles.jsx";

const DIAGRAM_LIST = [placeValue, hexNibbles];

export const DIAGRAMS = Object.fromEntries(DIAGRAM_LIST.map((diagram) => [diagram.id, diagram]));
