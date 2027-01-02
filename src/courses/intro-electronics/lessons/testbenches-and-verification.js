// Unit 7, step 9 of Intro Electronics: what a testbench is, tests from requirements, reset and unknown values, and the limits of simulation,
// in the short task-first shape. Exhaustive testing, coverage and assertions are in the next lesson.
export const testbenchesAndVerification = {
    unit: 7,
    order: 9,
    slug: "testbenches-and-verification",
    format: "task",
    title: "Testbenches and verification",
    summary: "Write a self-checking testbench, choose tests from the requirement, handle reset and unknown values, and know what simulation can and cannot tell you.",
    minutes: 13,
    sections: [
        {
            heading: "What a testbench is",
            blocks: [
                "A testbench is a Verilog module with no ports that wraps the design under test (DUT). It generates the clock, applies reset and inputs over time, and checks the outputs. The best are self-checking: they compare the output with an expected value and print a pass or fail message. The expected values must come from the requirement, not from running the design, or a wrong design checks itself and passes. In the code, always #5 clk = ~clk flips the clock every 5 ns, #12 is a wait, and !== counts an unknown (x) as a mismatch, which a plain != would not.",
                {
                    type: "code",
                    text: "module tb;\n    reg clk = 0, rst = 1, en = 0;\n    wire [3:0] count;\n    satcount dut (.clk(clk), .rst(rst), .en(en), .count(count));\n\n    always #5 clk = ~clk;          // half period 5 ns, so a 10 ns period (100 MHz)\n\n    initial begin\n        #12 rst = 0; en = 1;       // release reset away from a clock edge\n        #170;                      // 17 enabled edges\n        if (count !== 4'd15) $display(\"FAIL: expected 15, got %d\", count);\n        else                 $display(\"PASS\");\n        $finish;\n    end\nendmodule"
                },
                {
                    type: "fill", id: "clock-mhz",
                    question: "The testbench toggles the clock every 5 ns. What is the clock frequency in MHz? (A number.)",
                    answers: ["100"],
                    hint: "The period is two half-periods.",
                    explanation: "1 / 10 ns = 100 MHz."
                },
                {
                    type: "choice", id: "expected-source",
                    question: "Where should the expected value in a self-checking test come from?",
                    choices: [
                        "The requirement, written down before the design is run",
                        "The design's own output, copied from the first run",
                        "Whatever value makes the test pass"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Then a wrong design would confirm itself.",
                        "A test that always passes tests nothing."
                    ],
                    explanation: "Expected results must be independent of the design. Otherwise a wrong design checks itself and passes."
                }
            ]
        },
        {
            heading: "Tests from requirements",
            blocks: [
                "Our requirement: a 4-bit counter that resets to 0, counts up by one each clock edge while enable is high, and saturates at 15 (it holds there instead of wrapping). Each sentence suggests tests, and the interesting ones sit at boundaries: the first and last values, one step past the end, and the very start.",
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
                    hint: "The buggy design wraps to 0 on the 16th count.",
                    explanation: "The first three tests pass on both designs. Only the tests that go past 15 expose the wrap. A suite of just the easy cases would have called the buggy design correct."
                },
                { type: "figure", diagram: "counter-waveform", caption: "The same 17 counts on both designs. The curves agree until the counter reaches 15." },
                {
                    type: "choice", id: "which-test",
                    question: "Which single extra test most efficiently exposes a counter that wraps instead of saturating?",
                    choices: [
                        "Count one step past the top value and check it still reads 15",
                        "Count to 7 and check it reads 7",
                        "Reset twice in a row"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Both designs agree at 7, so this cannot tell them apart.",
                        "Both designs reset the same way."
                    ],
                    explanation: "Bugs cluster at the edges of the specified range. Test the last valid value and the first invalid one."
                }
            ]
        },
        {
            heading: "Reset, unknowns and the limits of simulation",
            blocks: [
                "Before the first reset, a register has no defined value. A simulator shows it as x (unknown), and x spreads through anything that depends on it, so a test that never resets sees x on the output. Always reset first, and check that a reset in the middle brings the output back to 0. Also, a passing simulation shows only that your RTL meets the tests you wrote in an idealised model. Real hardware has setup and hold times, noisy supplies, button bounce and the real wiring, so say \"verified in simulation\" if that is all it was.",
                {
                    type: "fill", id: "sim-time",
                    question: "The test applies one reset edge and 17 enabled edges, 18 edges in all, with a 10 ns period. How many nanoseconds of simulated time is that? (A number.)",
                    answers: ["180"],
                    hint: "18 × 10 ns.",
                    explanation: "18 × 10 ns = 180 ns. Simulation time is not wall-clock time."
                },
                {
                    type: "choice", id: "x-meaning",
                    question: "The waveform shows the counter output as x for the whole run. What is the most likely cause?",
                    choices: [
                        "The design was never reset, so the register has no defined value",
                        "The clock is too fast for the simulator",
                        "The counter has reached its maximum"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Simulated clocks are ideal, so speed is not the problem.",
                        "At the maximum it would show 15, not x."
                    ],
                    explanation: "Until reset assigns a value, the register is unknown, and counting an unknown value gives another unknown."
                },
                {
                    type: "choice", id: "what-verified",
                    question: "All your testbenches pass in simulation, and you have no board. What is the honest way to report it?",
                    choices: [
                        "It passes my tests in simulation, and it is untested on hardware",
                        "It works",
                        "It is fully verified, since every test passed"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "That claims more than the evidence supports.",
                        "Passing tests show the tests pass, not that the design is fully verified."
                    ],
                    explanation: "Report the evidence you have and its limits. That is what makes the result trustworthy."
                }
            ]
        },
        {
            heading: "Make it",
            blocks: [
                {
                    type: "make", id: "make-tb", title: "Test a design you wrote",
                    brief: "Take a small design you wrote earlier, such as the decade counter or a shift register, and write a self-checking testbench for it. Write the requirement in three or four sentences first, list the tests it suggests (including boundaries and a mid-run reset), and write the expected result for each from the requirement, before running anything. Then plant one deliberate bug in a copy of the design and see which of your tests catch it.",
                    rules: [
                        "Write the requirement, and a list of tests taken from it, with expected values",
                        "Write a self-checking testbench that prints PASS or FAIL for each test",
                        "Include a boundary test and a reset in the middle of a run",
                        "Plant a bug, see which tests catch it, and add a test for any bug that slipped through"
                    ],
                    lookFor: ["Did your tests all pass on the correct design and at least one fail on the buggy one?", "Did any bug slip past, and what test would have caught it?"],
                    push: "Report in two sentences what your testbench verified and what it did not.",
                    reflect: {
                        question: "What did the planted bug show you?",
                        options: [
                            { label: "My tests missed it", next: "That is the most valuable result. Add the test and record why you missed it, so you can look for that kind of gap again." },
                            { label: "The boundary test caught it", next: "Boundaries are where bugs live. Make them the first tests you write for every design." },
                            { label: "Many tests caught it", next: "Overlapping tests are fine for important behaviour. Check the rest of the design is as well covered." }
                        ]
                    }
                }
            ]
        }
    ],
    recap: [
        "A self-checking testbench wraps the design, drives clock, reset and inputs, and compares outputs with expected values taken from the requirement.",
        "Choose tests at boundaries: the last valid value and one past it. Reset first, because an unreset register is x.",
        "Simulation shows that the tests pass in an idealised model, so say that and no more."
    ],
    quiz: [
        {
            question: "Your counter passes tests for 0, 5 and 15 but fails in use. What kind of test did you skip?",
            choices: ["One past the top value", "A second reset", "A longer clock period"],
            answer: 0,
            explanation: "Boundary tests expose bugs that easy tests miss."
        },
        {
            question: "Your output shows x for the whole run. What do you check first?",
            choices: ["That the design was reset", "The clock frequency", "The module name"],
            answer: 0,
            explanation: "Unreset registers are unknown, and x spreads."
        },
        {
            question: "You must report a result with no hardware available. What do you say?",
            choices: ["It passes in simulation, and is untested on hardware", "It works", "It is fully verified"],
            answer: 0,
            explanation: "Report what you verified and how."
        },
        {
            question: "You ran a testbench that toggles its clock every 5 ns. What is the period?",
            choices: ["10 ns", "5 ns", "20 ns"],
            answer: 0,
            explanation: "Two half-periods make one period."
        }
    ]
};
