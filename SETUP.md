# Telugu Daily: setup guide (about 20 minutes, one time)

You get:
- A phone page with about 1,500 everyday Telugu phrases written in English letters, each with a fun daily mission. Tap to reveal, swipe or tap Next.
- Under each phrase: the phrase broken into small pieces with the meaning of each piece, a short rule you can reuse elsewhere (for example when to say `-kondi` and when `-ko`), and a **हिंदी में** button for a Hindi explanation.
- Four messages a day, at 8 AM, 2 PM, 8 PM and 2 AM India time. The 8 AM, 8 PM and 2 AM messages each bring a new phrase. The 2 PM message is a **quiz**: it shows the English for yesterday's 8 PM phrase and asks you to say it in Telugu. Tap it to check. Every 7th day, the 8 AM message is a review of a phrase from the past few weeks instead. The list lasts more than a year before it starts again from the beginning.
- Today's news headline on the page, with a Telugu phrase to talk about it.
- A phone notification at each of those four times. The 2 PM one is a quiz, and the rest show the phrase, its mission and today's headline.
- Cost: free. Maintenance: none. Nothing to install on your computer.

## What you need
- A free GitHub account: https://github.com/signup
- The free **ntfy** app on both phones: search "ntfy" in the App Store or Play Store.

## Step 1: Pick a private-ish topic name
In ntfy, a "topic" is like a channel. Anyone who knows its name can read it, so pick something hard to guess, for example `telugu-daily-k7x2qp9m`. Write it down.

## Step 2: Create the GitHub repository
1. Go to https://github.com/new
2. Name it `telugu-daily`. Set it to **Public** (needed for the free web page and free scheduler). The phrases are not personal.
3. Click **Create repository**.
4. Click **uploading an existing file**, then drag in these six files from the `telugu-app` folder: `index.html`, `phrases.js`, `lessons.js`, `news.js`, `send_daily.js`, and `fetch_news.js`. (The `batches` folder is only working material. You don't need to upload it.)
5. Click **Commit changes**.
6. Then do Step 2b below, which adds the scheduler file.

## Step 2b: Add the scheduler file
The scheduler lives in a folder named `.github`, which is hidden on Macs, so don't drag it. Create the file on GitHub instead:
1. In your repo, click **Add file → Create new file**.
2. In the file name box, type exactly: `.github/workflows/daily.yml`
   (Typing the slashes creates the folders automatically.)
3. Copy everything in the box below, and paste it into the big box on GitHub:

```yaml
name: Daily Telugu phrase

on:
  schedule:
    # 02:30, 08:30, 14:30 and 20:30 UTC = 08:00, 14:00, 20:00 and 02:00 in India.
    # GitHub can run these a few minutes late.
    - cron: "30 2,8,14,20 * * *"
  workflow_dispatch: {}   # lets you press "Run workflow" to test it

permissions:
  contents: write   # lets the job save the day's headlines back into the repo

jobs:
  send:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Get today's headlines
        run: node fetch_news.js

      - name: Save headlines so the web page can show them
        run: |
          git config user.name "telugu-daily-bot"
          git config user.email "telugu-daily-bot@users.noreply.github.com"
          # If the headline download failed and there is no news.js yet, skip quietly.
          if [ -f news.js ]; then git add news.js; fi
          git diff --cached --quiet || git commit -m "Update headlines"
          git push || true

      - name: Send the notification
        run: node send_daily.js
        env:
          NTFY_TOPIC: ${{ secrets.NTFY_TOPIC }}
          PAGE_URL: ${{ secrets.PAGE_URL }}
```

4. Click **Commit changes**, then **Commit changes** again.

## Step 3: Turn on the web page
1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`. Click **Save**.
3. After about a minute, the page address appears at the top, like `https://YOUR-USERNAME.github.io/telugu-daily/`. Copy it. Open it on your phone to check it works.

## Step 4: Add your two secrets
1. Go to **Settings → Secrets and variables → Actions → New repository secret**.
2. Create the first secret:
   - Name: `NTFY_TOPIC`
   - Secret: your topic name from Step 1
3. Create the second secret:
   - Name: `PAGE_URL`
   - Secret: your page address from Step 3

## Step 5: Test the notification
1. Go to the **Actions** tab. If asked, click **I understand... enable workflows**.
2. Click **Daily Telugu phrase** on the left, then **Run workflow → Run workflow**.
3. Wait about 30 seconds. On the phones with the ntfy app, subscribe to your topic first (next step), and a notification should arrive.

## Step 6: Subscribe on both phones
1. Open the ntfy app. Tap **+** (subscribe).
2. Type your topic name exactly. Tap **Subscribe**.
3. Turn on notifications for ntfy in your phone's settings if asked.

Done. Four times a day you both get a phrase. Tapping a notification opens the web page.

## Using the page
- Tap the card to see the meaning and how to use it, the breakdown into pieces, and the rule to reuse.
- Tap **हिंदी में** to see the explanation in Hindi.
- A quiz notification (2 PM) opens the page with the Telugu hidden. Say the phrase in your head or out loud, then tap **Show the Telugu** to check.
- Swipe left or right, or use Next/Prev.
- Pick a category from the dropdown at the top.
- Add it to the home screen: Safari → Share → **Add to Home Screen** (iPhone), or Chrome menu → **Add to Home screen** (Android). It then opens like an app.

## Changing or adding phrases (optional)
You don't have to. The list runs more than a year before it starts again from the beginning. If you ever want to add phrases, edit `phrases.js` on GitHub (click the file, then the pencil icon). Copy an existing entry, including its curly brackets `{ }` and the comma after it, then change the text. Keep the same fields: `cat`, `roman`, `en`, and `mission`, and keep the quotation marks. Put new entries above the lines that say `"News talk"`. A phrase with no entry in `lessons.js` still works. It just shows no breakdown.

The news headlines update by themselves every morning. You don't need to touch them.

One thing worth doing once: ask your wife to read through the phrases. The Telugu and the Hindi were written by an AI, and she can spot any phrase or explanation that sounds odd or different from how people really talk. This matters most for the large batch of added phrases, which have only been checked by program for format, not by a native speaker.

## Trying the page on your computer
You can double-click `index.html` to open it. Keep `phrases.js`, `lessons.js` and `news.js` in the same folder.

## Things to know
- GitHub can run a notification a few minutes late. This is normal.
- If the repo gets no changes for about 60 days, GitHub may pause the scheduled job. To restart, go to **Actions**, pick the workflow, and click **Enable workflow**. Or edit any file once to keep it active.
- Headlines come from Google News and are filtered to skip heavy topics (crime, death, war). The filter is simple, so an occasional odd headline may still get through.
- Free limits: GitHub Actions and GitHub Pages are far above what one daily message needs.
