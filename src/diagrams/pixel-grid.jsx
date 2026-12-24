// PC basics, GPUs: every pixel can be worked out independently, so a screen is a job that splits well.
function PixelGrid() {
    const cells = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) cells.push([c, r]);
    const shade = (c, r) => ((c * 7 + r * 13) % 5);
    return (
        <svg className="dg" viewBox="0 0 560 230" aria-hidden="true" style={{ maxWidth: "36rem" }}>
            <text className="muted" x="30" y="22" style={{ fontSize: "11px" }}>A tiny 10 by 6 screen: 60 pixels, each worked out by itself</text>
            {cells.map(([c, r]) => (
                <rect key={`${c}-${r}`} className={shade(c, r) < 2 ? "hl" : shade(c, r) < 4 ? "soft" : "box"} x={30 + c * 26} y={34 + r * 26} width="24" height="24" />
            ))}
            <path className="line" d="M300 94 H350" />
            <text className="mid" x="440" y="82">1920 x 1080 =</text>
            <text className="mid mono accent" x="440" y="106" style={{ fontSize: "16px" }}>2,073,600</text>
            <text className="mid muted" x="440" y="126" style={{ fontSize: "11px" }}>pixels in one frame</text>
            <text className="mid muted" x="440" y="146" style={{ fontSize: "11px" }}>and a new frame 60 times a second</text>
        </svg>
    );
}

export default {
    id: "pixel-grid",
    title: "A small grid of ten by six pixels, each one a separate square worked out on its own. Next to it, a full HD screen of 1920 by 1080 has 2,073,600 pixels in every frame, and a new frame is drawn 60 times a second.",
    Component: PixelGrid
};
