# Deploying to Vercel

1. Sign in at vercel.com with GitHub.
2. Add New > Project, and import this repository.
3. Leave the settings as they are: `vercel.json` sets the build and the routing.
4. Press Deploy. Every merge to `main` deploys again by itself.

Notes
- Progress is saved in each visitor's own browser (localStorage), per web address.
- Course pages like `/topics/hardware` work on refresh because `vercel.json` sends every path to `index.html`. Files that exist (the interactive lessons in `/lessons/`) are served as they are.
- Never commit API keys. Put them in the project's environment variables in Vercel.
