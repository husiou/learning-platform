// Lesson 3 of Intro Electronics: Boolean logic (Unit 1, step 2).
export const booleanLogic = {
    slug: "boolean-logic",
    title: "Boolean logic",
    summary: "Gates, truth tables, De Morgan's laws and simplifying logic.",
    minutes: 45,
    lesson: "/lessons/truth-tables.html",
    sections: [
        {
            heading: "Values and gates",
            blocks: [
                "Boolean logic works with two values: true and false, or 1 and 0. Every digital circuit is built from a few simple operations on these values, and the circuits that perform them are called gates.",
                "Three gates are the foundation. AND gives 1 only when both inputs are 1. OR gives 1 when at least one input is 1. NOT has one input and flips it. Three more are built from these: NAND (AND, then NOT), NOR (OR, then NOT) and XOR, which gives 1 when its two inputs are different.",
                { type: "figure", diagram: "gates", caption: "The six common gates. The outputs are listed for the inputs 00, 01, 10 and 11, in that order." },
                {
                    type: "choice", id: "xor-11",
                    question: "What does an XOR gate output when both inputs are 1?",
                    choices: ["1", "0", "It depends on the gate"],
                    answer: 1,
                    feedback: [
                        "XOR is 1 only when the inputs are different. Both inputs are 1, so they are not different.",
                        "",
                        "The question names the gate, so the output is fixed."
                    ],
                    explanation: "XOR is 1 only when the inputs differ. Here they are the same, so the output is 0."
                },
                {
                    type: "fill", id: "nor-00",
                    question: "A NOR gate gets the inputs 0 and 0. What does it output?",
                    answers: ["1"],
                    hint: "NOR is OR followed by NOT. What does OR give for 0 and 0?",
                    explanation: "OR gives 0, and NOT turns that into 1. NOR is 1 only when both inputs are 0."
                }
            ]
        },
        {
            heading: "Truth tables",
            blocks: [
                "A truth table lists every possible input combination and the output for each. It is the plain, complete description of what a logic function does. With n inputs there are 2^n rows, so two inputs give 4 rows, three give 8 and four give 16. List the inputs in counting order (00, 01, 10, 11) so you never skip or repeat a row.",
                {
                    type: "example", title: "Worked example: the truth table of A AND (NOT B)",
                    steps: [
                        "Two inputs, so four rows: AB = 00, 01, 10, 11.",
                        "NOT B for each row: 1, 0, 1, 0.",
                        "AND that with A: 0 AND 1 = 0, 0 AND 0 = 0, 1 AND 1 = 1, 1 AND 0 = 0.",
                        "The output column is 0, 0, 1, 0. It is 1 only in the row where A = 1 and B = 0."
                    ]
                },
                {
                    type: "fill", id: "rows-4",
                    question: "How many rows does the truth table of a function with 4 inputs have?",
                    answers: ["16"],
                    hint: "Each input can be 0 or 1. Multiply 2 by itself once per input.",
                    explanation: "2 x 2 x 2 x 2 = 16."
                },
                {
                    type: "choice", id: "table-a-and-notb",
                    question: "For A AND (NOT B), what is the output when A = 1 and B = 1?",
                    choices: ["1", "0"],
                    answer: 1,
                    feedback: [
                        "NOT B turns the 1 into a 0. What is 1 AND 0?",
                        ""
                    ],
                    explanation: "NOT B is 0, and 1 AND 0 is 0."
                }
            ]
        },
        {
            heading: "Writing logic as expressions",
            blocks: [
                "A Boolean expression writes the same function with symbols. The usual notation is A·B for AND, A + B for OR and A' for NOT. Here + means OR, not addition: 1 + 1 = 1. AND is done before OR, just as multiplication is done before addition, so A + B·C means A + (B·C).",
                "Any truth table can be turned into an expression. For each row with output 1, write an AND term that is true only for that row (use A' for an input that is 0 in that row), then OR the terms together. This is called a sum of products.",
                {
                    type: "example", title: "Worked example: XOR as a sum of products",
                    steps: [
                        "XOR is 1 in two rows: A = 0, B = 1 and A = 1, B = 0.",
                        "The row 01 is true only for A'·B (A is 0 so we use A', B is 1 so we use B).",
                        "The row 10 is true only for A·B'.",
                        "OR them: A XOR B = A'·B + A·B'."
                    ]
                },
                {
                    type: "choice", id: "xor-expression",
                    question: "Which expression is XOR?",
                    choices: ["A·B + A'·B'", "A'·B + A·B'", "A + B"],
                    answer: 1,
                    feedback: [
                        "That one is 1 when the inputs are the same (both 1 or both 0). That is the opposite, XNOR.",
                        "",
                        "A + B is OR. It is also 1 when both inputs are 1, where XOR gives 0."
                    ],
                    explanation: "XOR is 1 only when the inputs differ: A is 0 and B is 1, or A is 1 and B is 0."
                }
            ]
        },
        {
            heading: "Simplifying with identities",
            blocks: [
                "Different expressions can describe the same function, and the simpler one makes a cheaper, faster circuit. A few identities do most of the work.",
                {
                    type: "code",
                    text: "A·1 = A        A + 0 = A\nA·0 = 0        A + 1 = 1\nA·A = A        A + A = A\nA·A' = 0       A + A' = 1\n(A')' = A\nA·(B + C) = A·B + A·C     (distribute)\nA + A·B = A                (absorption)"
                },
                {
                    type: "example", title: "Worked example: simplify A·B + A·B'",
                    steps: [
                        "Factor out A: A·(B + B').",
                        "B + B' = 1, because B is either 0 or 1, so one of them is 1.",
                        "A·1 = A.",
                        "A circuit with two AND gates and an OR gate can be replaced by a plain wire."
                    ]
                },
                {
                    type: "fill", id: "identity-aa",
                    question: "What is A·A' equal to? Answer 0 or 1.",
                    answers: ["0"],
                    hint: "A and A' are never both 1 at the same time.",
                    explanation: "A and its opposite can never both be true, so the AND is always 0."
                },
                {
                    type: "choice", id: "absorption",
                    question: "What does A + A·B simplify to?",
                    choices: ["A", "B", "A·B"],
                    answer: 0,
                    feedback: [
                        "",
                        "If A is 1 the result is 1 no matter what B is, so B alone is wrong.",
                        "If A is 1 and B is 0 the original is 1, but A·B is 0."
                    ],
                    explanation: "If A is 1, the first term is already 1. If A is 0, both terms are 0. So the whole thing equals A."
                },
                {
                    type: "choice", id: "a-plus-a-prime-b",
                    question: "What does A + A'·B simplify to?",
                    choices: ["A", "A + B", "B"],
                    answer: 1,
                    feedback: [
                        "Check the row A = 0, B = 1: the original is 0 + 1 = 1, but A is 0.",
                        "",
                        "Check the row A = 1, B = 0: the original is 1, but B is 0."
                    ],
                    explanation: "Where A is 1 the result is 1. Where A is 0, A' is 1 and the result is B. That is exactly A + B."
                }
            ]
        },
        {
            heading: "De Morgan's laws",
            blocks: [
                "De Morgan's laws say how a NOT passes through AND and OR: NOT (A AND B) = (NOT A) OR (NOT B), and NOT (A OR B) = (NOT A) AND (NOT B). To push a NOT inside, flip AND to OR (or OR to AND) and put a NOT on every input.",
                "This is why a NAND gate is useful: NOT (A·B) = A' + B', so a NAND with inverted inputs behaves like an OR gate. In fact, any logic function can be built from NAND gates alone.",
                {
                    type: "example", title: "Worked example: simplify (A·B')'",
                    steps: [
                        "Flip the AND to OR and put a NOT on each input: A' + (B')'.",
                        "A double NOT cancels: (B')' = B.",
                        "So (A·B')' = A' + B."
                    ]
                },
                {
                    type: "fill", id: "demorgan-or",
                    question: "Use De Morgan's law to write (A + B)' as an AND of inverted inputs. (Write it like A'·B'.)",
                    answers: ["a'·b'", "a'b'", "a'*b'", "a'&b'", "b'·a'", "b'a'", "b'*a'", "b'&a'"],
                    hint: "Flip the OR to AND and put a NOT on each input.",
                    explanation: "(A + B)' = A'·B'. The output is 1 only when both inputs are 0, which is exactly a NOR gate."
                },
                {
                    type: "choice", id: "demorgan-and",
                    question: "Which expression equals (A·B)'?",
                    choices: ["A'·B'", "A' + B'", "A + B"],
                    answer: 1,
                    feedback: [
                        "That is (A + B)'. For the AND version the AND becomes an OR.",
                        "",
                        "That has no NOTs. Put a NOT on each input as you flip the operator."
                    ],
                    explanation: "(A·B)' = A' + B'. Check A = 1, B = 1: the left side is 0 and the right side is 0 + 0 = 0."
                }
            ]
        },
        {
            heading: "Karnaugh maps",
            blocks: [
                {
                    type: "choice", id: "pretest-gray", pretest: true,
                    question: "Before we explain it: a K-map's columns are labeled 00, 01, 11, 10, not 00, 01, 10, 11. What do you guess is the reason?",
                    choices: [
                        "Neighboring columns differ in only one input",
                        "It is alphabetical order, just written in binary",
                        "It was chosen at random, and any other order would do"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Not quite. Look at how many bits change between neighbors.",
                        "It is not random. Look at how many bits change between neighbors."
                    ],
                    explanation: "Each step changes exactly one bit, so neighboring cells differ in one input. That is what lets you read simplifications off the grid."
                },
                "Algebra works, but it is easy to miss a simplification. A Karnaugh map (K-map) is a grid that makes the pattern visible. Each cell is one row of the truth table. The rows and columns are ordered so that neighboring cells differ in exactly one input, using the order 00, 01, 11, 10 (not counting order). The grid also wraps around: the left and right edges are neighbors.",
                { type: "figure", diagram: "kmap", caption: "A K-map for a function of A, B and C that is 1 whenever C is 1. The four cells with C = 1 form one rectangle, so the function simplifies to C." },
                "To simplify, circle rectangular groups of 1s. The group sizes must be powers of two: 1, 2, 4 or 8. Make each group as large as you can, and cover every 1. Groups may overlap, so a cell can belong to two groups. Each group becomes one term. Inputs that change inside the group drop out, and inputs that stay constant stay in the term. The fewer and the larger the groups, the simpler the circuit.",
                {
                    type: "example", title: "Worked example: F is 1 for the rows 3 and 7",
                    steps: [
                        "Row 3 is A = 0, B = 1, C = 1 and row 7 is A = 1, B = 1, C = 1.",
                        "In the K-map they are in the same column (BC = 11), one above the other, so they are neighbors. Circle the group of two.",
                        "Inside the group A changes (0 and 1), so A drops out. B and C stay at 1.",
                        "So F = B·C."
                    ]
                },
                {
                    type: "fill", id: "kmap-01",
                    question: "F is 1 for the rows 0 and 1 (A B C = 000 and 001) and 0 everywhere else. Simplify F. (Write it like A·B.)",
                    answers: ["a'·b'", "a'b'", "a'*b'", "a'&b'", "b'·a'", "b'a'", "b'*a'", "b'&a'"],
                    hint: "Only C changes between the two rows, so C drops out. What do A and B stay at?",
                    explanation: "A and B stay at 0 in both rows, so F = A'·B'. C is 1 in one row and 0 in the other, so it drops out."
                },
                {
                    type: "choice", id: "kmap-group-size",
                    question: "Which group of 1s in a K-map is allowed?",
                    choices: ["A group of 3 cells in a row", "A group of 4 cells in a 2 x 2 square", "A group of 5 cells"],
                    answer: 1,
                    feedback: [
                        "Group sizes must be powers of two. A group of 3 cannot become a single term. Three 1s in a row need two groups of 2 that share the middle cell.",
                        "",
                        "Group sizes must be powers of two: 1, 2, 4 or 8. Five is not."
                    ],
                    explanation: "A group of 4 in a 2 x 2 square works. Only groups of 1, 2, 4 or 8 cells give a single simpler term."
                }
            ]
        },
        {
            heading: "Common mistakes",
            blocks: [
                {
                    type: "note", title: "Reading + as addition",
                    text: "In Boolean algebra + means OR, so 1 + 1 = 1. Ordinary addition is not involved. Likewise A·B is AND, not multiplication of numbers."
                },
                {
                    type: "note", title: "Pushing a NOT through without flipping the operator",
                    text: "(A·B)' is not A'·B'. The AND must become an OR: (A·B)' = A' + B'. Try an input pair like A = 1, B = 0 to catch it: (1·0)' = 1, but 1'·0' = 0·1 = 0."
                },
                {
                    type: "note", title: "Forgetting the precedence of AND over OR",
                    text: "A + B·C means A + (B·C), not (A + B)·C. Use brackets whenever you are unsure."
                },
                {
                    type: "choice", id: "mistake-check",
                    question: "You simplify an expression and want to be sure you did not make a mistake. What is the most reliable check?",
                    choices: [
                        "Compare the truth tables of the original and the simplified expression",
                        "Check that the new expression is shorter than the old one",
                        "Check that the new expression uses fewer NOT gates"
                    ],
                    answer: 0,
                    feedback: [
                        "",
                        "Shorter does not mean equal. A wrong answer can be shorter.",
                        "The number of NOTs says nothing about whether the two expressions agree."
                    ],
                    explanation: "Two expressions are the same function exactly when their truth tables are identical. With a few inputs this takes a minute."
                }
            ]
        }
    ],
    recap: [
        "Gates compute AND, OR, NOT, NAND, NOR and XOR. n inputs give a truth table with 2^n rows.",
        "A truth table converts to an expression: OR together one AND term for each row with output 1 (sum of products).",
        "Identities such as A + A' = 1 and A + A·B = A simplify expressions. Two expressions are equal exactly when their truth tables match.",
        "De Morgan's laws: (A·B)' = A' + B' and (A + B)' = A'·B'. Flip the operator and invert each input.",
        "In a K-map, circle groups of 1s of size 1, 2, 4 or 8, as large as possible. Inputs that change inside a group drop out."
    ],
    quiz: [
        {
            question: "What does a NAND gate output when both inputs are 1?",
            choices: ["1", "0", "Its inputs flipped"],
            answer: 1,
            explanation: "NAND is AND followed by NOT. AND gives 1, and NOT turns it into 0."
        },
        {
            question: "How many rows does the truth table of a function with three inputs have?",
            choices: ["6", "8", "9"],
            answer: 1,
            explanation: "2 x 2 x 2 = 8."
        },
        {
            question: "By De Morgan's law, (A·B)' equals which expression?",
            choices: ["A'·B'", "A' + B'", "A + B"],
            answer: 1,
            explanation: "Flip AND to OR and invert each input."
        },
        {
            question: "What does A·B + A·B' simplify to?",
            choices: ["A", "B", "1"],
            answer: 0,
            explanation: "A·(B + B') = A·1 = A."
        },
        {
            question: "What does A + A'·B simplify to?",
            choices: ["A", "A + B", "B"],
            answer: 1,
            explanation: "Where A is 1 the result is 1. Where A is 0 the result is B. That is A + B."
        },
        {
            question: "Which expression is XOR?",
            choices: ["A·B + A'·B'", "A'·B + A·B'", "A·B"],
            answer: 1,
            explanation: "XOR is 1 when exactly one input is 1: A'·B (only B is 1) or A·B' (only A is 1)."
        },
        {
            question: "How is A + B·C read?",
            choices: ["(A + B)·C", "A + (B·C)", "It is ambiguous"],
            answer: 1,
            explanation: "AND is done before OR, like multiplication before addition."
        },
        {
            question: "Which group of 1s is not allowed in a K-map?",
            choices: ["A group of 2", "A group of 3", "A group of 4"],
            answer: 1,
            explanation: "Group sizes must be powers of two: 1, 2, 4 or 8."
        },
        {
            question: "What does (A + B)' equal?",
            choices: ["A'·B'", "A' + B'", "A·B"],
            answer: 0,
            explanation: "Flip OR to AND and invert each input. This is the NOR gate."
        }
    ]
};
