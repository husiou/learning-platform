// Unit 7, step 5 of Intro Electronics: testbenches and waveform inspection. The design under test is a saturating
// counter with a planted bug; the learner's own testbenches for their own blocks are for the unit project.
export const testbenchesAndVerification = {
    unit: 7,
    order: 5,
    slug: "testbenches-and-verification",
    title: "Testbenches and verification",
    summary: "Writing tests from requirements, checking boundaries, reading waveforms, and why a passing simulation is not proof.",
    minutes: 50,
    sections: [
        {
            heading: "What a testbench is",
            blocks: [
                {
                    type: "choice", id: "pretest-tb", pretest: true,
                    question: "Before we explain it: you simulate a design for a short time, look at the waveform, and it looks fine. What does that tell you?",
                    choices: [
                        "It works for the inputs you tried, and nothing about the ones you did not",
                        "The design is correct",
                        "The design will work on real hardware"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "A simulation only shows the cases you applied. A bug can hide in the cases you did not.",
                        "Hardware adds timing, power and the real world, none of which a simple simulation covers."
                    ],
                    explanation: "Testing shows the presence of bugs, never their absence. The aim is to choose cases that would expose the bugs most likely to be there."
                },
                "A testbench is a Verilog module with no ports that wraps the design under test (DUT). It generates the clock, applies reset and inputs over time, and checks the outputs. The best testbenches are self-checking: they compare the output with an expected value and print a pass or fail message, so you do not have to squint at a waveform every time. The expected values must come from the requirement, not from running the design.",
                {
                    type: "code",
                    text: "module tb;\n    reg clk = 0, rst = 1, en = 0;\n    wire [3:0] count;\n    satcount dut (.clk(clk), .rst(rst), .en(en), .count(count));\n\n    always #5 clk = ~clk;          // half period 5 ns, so a 10 ns period (100 MHz)\n\n    initial begin\n        #12 rst = 0; en = 1;       // release reset away from a clock edge\n        #170;                      // 17 enabled edges\n        if (count !== 4'd15) $display(\"FAIL: expected 15, got %d\", count);\n        else                 $display(\"PASS\");\n        $finish;\n    end\nendmodule"
                },
                "Reading the testbench. reg and wire declare signals: a reg is one you drive from inside the testbench, and a wire is one the design drives. The line starting satcount dut connects the design under test, and .clk(clk) means \"the design's pin called clk is joined to my signal called clk\". #5 means wait 5 time units (here nanoseconds). always #5 clk = ~clk; flips the clock every 5 ns, forever. An initial block runs once from time zero, and its #12 and #170 lines are waits. $display prints a message, $finish ends the simulation, and !== compares two values and counts an unknown (x) as a mismatch, which a plain != would not.",
                {
                    type: "fill", id: "clock-mhz",
                    question: "The testbench toggles the clock every 5 ns. What is the clock frequency in MHz? (A number.)",
                    answers: ["100"],
                    hint: "The period is 2 x 5 ns = 10 ns.",
                    explanation: "1 / 10 ns = 100 MHz."
                },
                {
                    type: "choice", id: "expected-source",
                    question: "Where should the expected value in a self-checking test come from?",
                    choices: [
                        "The written requirement, worked out by hand",
                        "Running the design and copying what it printed",
                        "Whatever makes the test pass"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Then the test only proves the design agrees with itself, bugs included.",
                        "A test fitted to the design cannot catch its mistakes."
                    ],
                    explanation: "Expected results must be independent of the design. Otherwise a wrong design checks itself and passes."
                }
            ]
        },
        {
            heading: "Tests from requirements",
            blocks: [
                "The requirement for our design: a 4-bit counter that resets to 0, counts up by one each clock edge while enable is high, and saturates at 15 (it holds there instead of wrapping). Each sentence suggests tests. The interesting ones sit at boundaries: the first and last values, one step past the end, and the very start.",
                {
                    type: "trace", id: "tests-trace",
                    question: "A buggy copy of the counter wraps to 0 after 15 instead of holding. Each test starts with a reset, then enables counting for the given edges. Fill in the final count for the correct design and the buggy one, and whether the test catches the bug.",
                    columns: ["Test", "Required result", "Correct design", "Buggy design", "Catches the bug?"],
                    rowLabels: ["1", "2", "3", "4", "5"],
                    rows: [
                        ["reset to zero", "0", { answer: "0" }, { answer: "0" }, { answer: "no" }],
                        ["count five", "5", { answer: "5" }, { answer: "5" }, { answer: "no" }],
                        ["reach the top (15 counts)", "15", { answer: "15" }, { answer: "15" }, { answer: "no" }],
                        ["one past the top (16 counts)", "15", { answer: "15" }, { answer: "0" }, { answer: "yes" }],
                        ["seventeen counts", "15", { answer: "15" }, { answer: "1" }, { answer: "yes" }]
                    ],
                    hint: "The buggy counter reaches 15, then the next count wraps to 0.",
                    explanation: "The first three tests pass on both designs. Only the tests that go past 15 expose the wrap. A test suite of just the easy cases would have called the buggy design correct."
                },
                { type: "figure", diagram: "counter-waveform", caption: "The same 17 counts on both designs. The curves agree until the counter reaches 15." },
                {
                    type: "choice", id: "which-test",
                    question: "Which single extra test most efficiently exposes a counter that wraps instead of saturating?",
                    choices: [
                        "Count to 15 and then apply one more enabled edge",
                        "Count five times and check the result",
                        "Reset and check the output is 0"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Five counts never reach the limit, so both designs behave the same.",
                        "Both designs reset the same way."
                    ],
                    explanation: "Bugs cluster at the edges of the specified range. Test the last valid value and the first invalid one."
                }
            ]
        },
        {
            heading: "Reset and unknown values",
            blocks: [
                "Before the first reset, a register has no defined value. A simulator shows it as x (unknown), and x spreads through anything that depends on it. A test that never resets will see x on the output, which is a clear sign something is missing. Always reset first, and also check that a reset in the middle of a run brings the output back to 0.",
                {
                    type: "choice", id: "x-meaning",
                    question: "The waveform shows the counter output as x for the whole run. What is the most likely cause?",
                    choices: [
                        "Reset was never applied, so the register never got a defined value",
                        "The counter is counting too fast",
                        "The clock frequency is too low"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Speed does not produce unknown values.",
                        "Frequency does not either. The register has no starting value."
                    ],
                    explanation: "Until reset assigns a value, the register is unknown, and counting an unknown value gives another unknown."
                },
                {
                    type: "fill", id: "sim-time",
                    question: "The test applies one reset edge and 17 enabled edges, 18 edges in all, with a 10 ns period. How many nanoseconds of simulated time is that? (A number.)",
                    answers: ["180"],
                    hint: "18 x 10.",
                    explanation: "18 x 10 ns = 180 ns. Simulation time is not wall-clock time, and the simulator runs it in a moment."
                }
            ]
        },
        {
            heading: "Simulation is not hardware",
            blocks: [
                "A simulation that passes tells you your RTL meets the tests you wrote, in an idealised model. Real hardware has more: clock frequency limits and setup and hold times, noisy supplies, switch bounce, pin voltages and the actual wiring. A design can pass every test in simulation and still fail on a board because the button bounces or the clock is too fast for the logic. When you report a result, say what was verified and how. Say simulation only if that is all it was.",
                {
                    type: "choice", id: "what-verified",
                    question: "All your testbenches pass in simulation, and you have no board. What is the honest way to report it?",
                    choices: [
                        "Verified in simulation against these requirements; not tested on hardware",
                        "Fully verified and ready to build",
                        "Works on real hardware"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That claims more than a simulation can show.",
                        "Nothing has been tried on hardware."
                    ],
                    explanation: "Report the evidence you have and its limits. That is what makes the result trustworthy."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Testing only the easy cases",
                    text: "Tests that never reach a limit cannot find a bug at the limit. Add the boundary and one step past it."
                },
                {
                    type: "note", title: "Copying expected values from the design's output",
                    text: "That checks the design against itself. Work out expected values from the requirement."
                },
                {
                    type: "note", title: "Skipping reset",
                    text: "Without reset the registers are unknown. Reset first, and test reset in the middle of a run."
                },
                {
                    type: "note", title: "Changing inputs exactly on the clock edge",
                    text: "That is a race. Change inputs away from the active edge, as the testbench above does."
                }
            ]
        }
    ],
    recap: [
        "A testbench wraps the design, generates a clock and stimulus, and checks results. A self-checking test compares with an expected value from the requirement.",
        "Derive tests from each sentence of the requirement and focus on boundaries: the last valid value and one step past it. A wrapping counter passes the three easy tests and fails only the two that go past 15.",
        "An output of x usually means the register was never reset. Reset at the start and in the middle of a run.",
        "A passing simulation covers only the cases tried, in an idealised model. Say so, and say what is not verified on hardware."
    ],
    quiz: [
        {
            question: "What is a self-checking testbench?",
            choices: ["One that compares outputs with expected values and reports pass or fail", "One that only draws a waveform", "One with no clock"],
            answer: 0,
            explanation: "It decides pass or fail itself."
        },
        {
            question: "Where should expected values come from?",
            choices: ["The requirement", "The design's own output", "The simulator's default"],
            answer: 0,
            explanation: "They must be independent of the design."
        },
        {
            question: "What is the clock frequency if the testbench toggles every 5 ns?",
            choices: ["100 MHz", "200 MHz", "10 MHz"],
            answer: 0,
            explanation: "A 10 ns period is 100 MHz."
        },
        {
            question: "What is the final count of the correct saturating counter after reset and 17 enabled edges?",
            choices: ["15", "1", "17"],
            answer: 0,
            explanation: "It holds at 15."
        },
        {
            question: "What does the buggy wrapping counter end on after 17 counts?",
            choices: ["1", "15", "0"],
            answer: 0,
            explanation: "17 mod 16 is 1."
        },
        {
            question: "Which of these tests would pass on both designs?",
            choices: ["Count five times", "Count 16 times", "Count 17 times"],
            answer: 0,
            explanation: "They only differ past 15."
        },
        {
            question: "What does x on an output mean?",
            choices: ["The value is unknown", "The value is 10", "The output is disabled"],
            answer: 0,
            explanation: "No defined value has been assigned."
        },
        {
            question: "How many nanoseconds of simulated time are 18 clock edges at 10 ns?",
            choices: ["180", "18", "1800"],
            answer: 0,
            explanation: "18 x 10."
        },
        {
            question: "A simulation passes. What should you report?",
            choices: ["Verified in simulation only, with the tests you ran", "Hardware verified, since the simulation passed", "Always correct, for any input"],
            answer: 0,
            explanation: "State the evidence and its limits."
        }
    ]
};
