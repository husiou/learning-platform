# Deploying to Netlify (free plan)

The free plan gives 300 credits a month. Each production deploy costs about 15 credits
(about 20 live updates a month); deploy previews are free. So the live site deploys from a
`release` branch, not from `main`. You keep merging small pull requests to `main`, and update
the live site on purpose.

## One-time setup
1. Sign in at netlify.com with GitHub.
2. Add new project > Import an existing project > GitHub. When GitHub asks, choose
   "Only select repositories" and pick this one.
3. Production branch: `release` (create it first: on GitHub, open the branch menu on `main`,
   type `release`, and choose Create branch). The build settings come from `netlify.toml`.
4. Deploy.

## Update the live site
Open a pull request from `main` into `release` and merge it. That is one production deploy.

## Notes
- `public/_redirects` makes refreshing `/topics/hardware` work. Real files still load as they are.
- `public/_headers` sets security headers.
- Progress is saved in each visitor's own browser (localStorage), per web address.
- Never commit API keys. Use the site's environment variables in Netlify.
- To disconnect later: GitHub > Settings > Applications, remove Netlify (Installed GitHub Apps
  and Authorized OAuth Apps). The repository is not affected.

## Optional accounts, usernames and lesson comments
Off by default: with no settings the site is exactly as before, and no account code is even loaded.

**Set up**
1. Make a free project at supabase.com. In it, open SQL Editor, paste all of `supabase/schema.sql`, and run it.
   It is safe to run again whenever the file changes (it upgrades in place).
2. Authentication > Sign In / Providers > Email: leave Email on, set the minimum password length to 8, and
   decide on "Confirm email" (on = people must click a link before first sign-in; off = less friction, but
   nobody verifies that an address is real).
   Authentication > URL Configuration: set Site URL to your live address and add it, and any preview or
   Codespaces address, under Redirect URLs. Sign-in, reset and email-change links return there.
3. Project Settings > API: copy the Project URL and the `anon` (publishable) key. In the host's build
   settings set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to them, then redeploy.
   Those two are meant to be public. **Never** put the `service_role` key anywhere: the build refuses it,
   but keep it off your host entirely.

**What is stored** (also described to visitors on the Privacy page; update both together)
- Email and password (the password is handled and hashed by Supabase Auth), a unique public username,
  saved progress (small JSON), comments, and private votes and reports.
- The database's row rules, tested in `tests/schema.test.js`, decide who can read and change what. Signed-out
  visitors can read usernames and comments and nothing else.
- Deleting an account removes the email, username, progress, votes and reports. Comments stay and show as
  [deleted account].

**Moderating** (all in the Supabase dashboard; ordinary users cannot see any of it)
- Three different learners reporting a comment hides it. Table Editor > `comments`: set `hidden` back to
  false to restore it, or delete the row.
- Suspend someone: Table Editor > `suspensions` > Insert row (their `user_id`, optional `until`, optional
  `reason`). Delete the row to lift it. Banning in Authentication > Users also works. Either stops
  commenting, voting and reporting immediately, not only at their next sign-in.
- Hides and suspensions are recorded in `moderation_log`.
- Limits you can rely on: 3 comments a minute and 50 a day per person, 1000 characters, identical repeats refused.

**Know the limits**
- Free projects pause after about a week with no use; the first visit after that can be slow.
- The free plan has no automatic backups or point-in-time recovery. To keep a copy, use Table Editor >
  Export, or `pg_dump` against the connection string in Project Settings > Database.
- Free-plan email sending is rate limited (a few messages an hour). Sign-up confirmation, reset and
  email-change messages all count. Add your own SMTP server under Authentication > Emails if it becomes a
  problem.
- Someone suspended can still make a new account with another email. There is no reliable free way to
  stop that; the rate limits and the report-and-hide rule keep the damage small.
- Passwords are not checked against leaked-password lists (a paid-plan feature).
- Merging progress: passed quizzes, labs and checks only ever add up across devices. The list of missed
  questions comes from whichever device changed that lesson last. Signing out leaves progress on the device.

## Search and analytics (optional)
- **Search:** every lab page has its own title, description, canonical link and structured data
  (see `seo/labs.js`). On Netlify the build reads the site address from the `URL` variable, writes
  `sitemap.xml` and points `robots.txt` at it. On another host, set `SITE_URL` (for example
  `https://yourname.netlify.app`) in the build settings. With no address, those two files are left alone
  rather than guessed. Then submit `/sitemap.xml` in Google Search Console.
- **Page views:** nothing is counted by default. To count visits without cookies or accounts, make a free
  GoatCounter site and set `ANALYTICS_GOATCOUNTER` to its code (the part before `.goatcounter.com`), or
  set `ANALYTICS_PLAUSIBLE` to your domain if you use Plausible. Redeploy, and the script is added to
  every page. Only page views are counted, with no personal data. If you add analytics, mention it in
  the privacy note on the site.

## Other hosts
`vercel.json` is kept in case Vercel is used later: it sets the Vite build and sends every path to
`index.html`. Cloudflare Pages also works with the same `public/_redirects` and `public/_headers`
files (build command `npm run build`, output `dist`).
