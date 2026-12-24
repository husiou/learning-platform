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

## Other hosts
`vercel.json` is kept in case Vercel is used later: it sets the Vite build and sends every path to
`index.html`. Cloudflare Pages also works with the same `public/_redirects` and `public/_headers`
files (build command `npm run build`, output `dist`).
