# learning-platform

Run: `npm install`, then `npm run dev` (see workflow/vite_setup.txt). Tests: `npm test`. Interactive lessons and the coach: workflow/interactive_lessons.txt.

Learning platform, MVP is just good ui, and different topics separated
actual learning topics could be:
    content creation
    - editing
    - uploading
    - algorithms
    hardware
    - gpus, cpus
    - storage
    - specific cables
    cyber
    - safety
    - encryption
    coding
    - only what certain languages do/made for
    - applications

eventually could have quizzes, assignments like khan academy
data backend could be stored for progress eventually

and way down the road could have ads on side from adsense just like miniclip games stuff like that
## Contributors

- husiou
- Claude (AI assistant), interactive timeline lesson, editor and course UI

## Project structure

- `index.html` and `src/main.jsx`: the React app (home, course and lesson pages)
- `src/courses/`: course content, one file per course (lessons, quizzes)
- `src/components/`, `src/pages/`: React components and pages
- `lessons/` and `src/lessons/`: the interactive lessons and the coach
- `tests/`: Vitest tests
- `workflow/`: plans, design rules and notes

## Adding a lesson

Add an object to a course file in `src/courses/` (slug, title, summary, body, takeaway and a quiz).
The tests in `tests/topics.test.js` check that every lesson has text and a valid quiz.
For an interactive lesson, see `workflow/interactive_lessons.txt`.

## Commands

- `npm run dev`: start the app at localhost:5173
- `npm test`: run the tests
- `npm run build`: make a production build

## More

See DEPLOY.md, CONTRIBUTING.md, CHANGELOG.md and LICENSE.

Deploy steps are in DEPLOY.md.
