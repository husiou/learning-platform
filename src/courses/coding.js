export const coding = {
    id: "coding",
    title: "Coding",
    description: "Learn various programming languages, their core structures, and differences",
    subtopics: [
        {
            slug: "what-each-language-is-made-for",
            title: "What each language is made for",
            summary: "JavaScript for the web, Python for data and scripting, C for systems, SQL for databases.",
            body: [
                "No language is best at everything. Each was shaped by the job it was made for.",
                "JavaScript runs in web browsers and makes pages interactive. Python is popular for data, scripting and AI because it is easy to read. C sits close to the hardware and is used for operating systems and fast programs. SQL is for asking questions of databases.",
                "Most real projects use several languages together."
            ],
            takeaway: "Pick the language that fits the job."
        },
        {
            slug: "variables-and-data-types",
            title: "Variables and data types",
            summary: "How programs store numbers, text and true/false values.",
            body: [
                "A variable is a named box that holds a value, such as score = 10.",
                "Values have types. Common ones are numbers, text (called strings) and true/false values (called booleans). The type decides what you can do with a value: adding two numbers gives a sum, while adding two pieces of text joins them.",
                "Good names say what the value is. userAge is clearer than x."
            ],
            takeaway: "Variables store values; types decide what you can do with them."
        },
        {
            slug: "loops-and-functions",
            title: "Loops and functions",
            summary: "Repeating work and packaging steps you can reuse.",
            body: [
                "A loop repeats steps. Instead of writing the same line 100 times, you say \"do this for each item\".",
                "A function packages steps under a name so you can reuse them. You give it inputs, and it can give back a result.",
                "Together they let small programs do a lot: loop through a list and call a function on every item."
            ],
            takeaway: "Loops repeat; functions reuse."
        },
        {
            slug: "real-world-applications",
            title: "Real-world applications",
            summary: "How websites, apps, games and automation scripts are built from these pieces.",
            body: [
                "A website is HTML for structure, CSS for looks and JavaScript for behavior, often talking to a server that keeps data in a database.",
                "An app, a game or an automation script is built from the same pieces: variables, loops, functions and data, organized into larger parts.",
                "Start small. Real programs are many small pieces that each do one thing."
            ],
            takeaway: "Big programs are small pieces working together."
        }
    ]
};
