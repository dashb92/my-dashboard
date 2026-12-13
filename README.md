# My Dashboard (standalone)

A static page plus a scheduled job. No Claude needed.

- `index.html` is the dashboard. It reads `data.json` when opened.
- `scripts/build-data.mjs` fetches the feeds, Google News topic searches, ESPN UK tables and the Irish rugby fixtures page, and writes `data.json`.
- `scripts/check.mjs` prints what the score and fixture parsers read, so a changed site layout shows up in the job log.
- `.github/workflows/update.yml` runs the build every 20 minutes and publishes to GitHub Pages.

## Set up (about 5 minutes)

1. Create a new GitHub repository and upload everything in this folder (keep the `.github` folder).
2. In the repository, open Settings, then Pages, and set Source to **GitHub Actions**.
3. Open the Actions tab, choose "Update dashboard" and press **Run workflow**.
4. When it finishes, your page is at `https://<your-username>.github.io/<repo-name>/`.

If the repository is private, GitHub Pages needs a paid plan, so a public repository is simplest. The page contains no personal data. Saved articles and cached data stay in your own browser.

## Where scores come from

- **Detroit Lions:** the open nflverse schedule file on GitHub for scores and kick-off times (converted from US Eastern to UK time), plus the Yahoo Sports Lions schedule page for the TV channel. If Yahoo can't be read, the Lions panel still works and the channel chip just shows NFL. If nflverse can't be read, the job falls back to the ESPN UK page.
- **Man United:** the club's own fixtures page on manutd.com, which gives the score, kick-off time and TV channel. If that page can't be read, the job falls back to football-data.org when you have added a free key as a repository secret named `FOOTBALL_DATA_TOKEN`, and finally to the ESPN UK page. The first run's log shows which one was used.
- **Irish rugby:** next fixture from the Irish rugby union's men's fixtures page. Last result from the ESPN UK rugby results page, the only score still read from ESPN.

## What to check after the first run

1. Open the page and confirm the My Sports tab shows the right last result and next fixture for each team.
2. Compare the kick-off times with the club or league site once. ESPN may show times for the server's region, and this is the one thing I could not test.
3. If a source fails on a later run, the job keeps its last good copy, so panels don't blank out.

GitHub turns off scheduled runs after 60 days without repository activity. The last workflow step re-enables the schedule on every run to prevent that. If you ever see the updates stop, press Run workflow once.

## If a score panel goes empty

Open the latest run in the Actions tab and read the "check" step. A line marked EMPTY means ESPN or the Irish rugby site changed its layout. Send me that log and I'll fix the parser.

## Other hosts

Any static host works (Netlify, Cloudflare Pages). Serve `index.html` and `data.json` from the same folder, and run `node scripts/build-data.mjs data.json` on a schedule.
