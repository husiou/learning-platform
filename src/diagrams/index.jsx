// Diagrams for lessons. Each one is a small SVG drawn with the site's colors, so it works in
// light and dark. A lesson places one with a "figure": { after, diagram, caption }, where
// `after` is the number of the paragraph (starting at 0) it should appear below.
//
// Each diagram file exports { id, title, Component }. `title` is a plain-words description
// that screen readers read. To add a diagram, write the file and add it to the list below.
import placeValue from "./place-value.jsx";
import hexNibbles from "./hex-nibbles.jsx";
import twosWeights from "./twos-weights.jsx";
import numberRing from "./number-ring.jsx";
import gates from "./gates.jsx";
import kmap from "./kmap.jsx";
import mux from "./mux.jsx";
import decoder from "./decoder.jsx";
import halfAdder from "./half-adder.jsx";
import fullAdder from "./full-adder.jsx";
import rippleAdder from "./ripple-adder.jsx";
import aluBlock from "./alu-block.jsx";
import aluInside from "./alu-inside.jsx";
import srLatch from "./sr-latch.jsx";
import dffTiming from "./dff-timing.jsx";
import latchVsFf from "./latch-vs-ff.jsx";
import shiftRegister from "./shift-register.jsx";
import counterTiming from "./counter-timing.jsx";
import fsmTurnstile from "./fsm-turnstile.jsx";
import setupHold from "./setup-hold.jsx";
import coreScaling from "./core-scaling.jsx";
import cpuChip from "./cpu-chip.jsx";
import cpuVsGpu from "./cpu-vs-gpu.jsx";
import pixelGrid from "./pixel-grid.jsx";
import fetchDecodeExecute from "./fetch-decode-execute.jsx";
import memoryPyramid from "./memory-pyramid.jsx";
import cacheLines from "./cache-lines.jsx";
import memoryWords from "./memory-words.jsx";
import datapath from "./datapath.jsx";
import cMemoryRegions from "./c-memory-regions.jsx";

const DIAGRAM_LIST = [placeValue, hexNibbles, twosWeights, numberRing, gates, kmap, mux, decoder, halfAdder, fullAdder, rippleAdder, aluBlock, aluInside, srLatch, dffTiming, latchVsFf, shiftRegister, counterTiming, fsmTurnstile, setupHold, coreScaling, cpuChip, cpuVsGpu, pixelGrid, memoryPyramid, fetchDecodeExecute, cacheLines, memoryWords, datapath, cMemoryRegions];

export const DIAGRAMS = Object.fromEntries(DIAGRAM_LIST.map((diagram) => [diagram.id, diagram]));
