// Unit 4: where a running C program keeps its objects. Addresses go up the page.
function CMemoryRegions() {
    const rows = [
        { y: 20, h: 44, cls: "hl", name: "Stack", note: "local variables · grows down · gone when the function returns" },
        { y: 70, h: 34, cls: "soft", name: "(free space)", note: "" },
        { y: 110, h: 44, cls: "hl", name: "Heap", note: "malloc'd objects · grows up · kept until free" },
        { y: 160, h: 44, cls: "soft", name: "Static data", note: "globals and static variables · live for the whole run" },
        { y: 210, h: 34, cls: "soft", name: "Code", note: "the program's instructions and constants" }
    ];
    return (
        <svg className="dg" viewBox="0 0 640 262" aria-hidden="true" style={{ maxWidth: "42rem" }}>
            {rows.map((r) => (
                <g key={r.name}>
                    <rect className={r.cls} x="20" y={r.y} width="170" height={r.h} />
                    <text className="mid" x="105" y={r.y + r.h / 2 + 4} style={{ fontSize: "13px" }}>{r.name}</text>
                    {r.note && <text className="muted" x="205" y={r.y + r.h / 2 + 4} style={{ fontSize: "12px" }}>{r.note}</text>}
                </g>
            ))}
            <text className="muted" x="20" y="256" style={{ fontSize: "10px" }}>low addresses at the bottom, high addresses at the top</text>
        </svg>
    );
}

export default {
    id: "c-memory-regions",
    title: "A map of a running C program's memory. From high to low addresses: the stack, which holds local variables and grows down; free space; the heap, which holds malloc'd objects and grows up; static data, for globals and static variables that live the whole run; and the code. Stack objects are gone when the function returns, heap objects last until they are freed.",
    Component: CMemoryRegions
};
