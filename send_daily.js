// Sends today's Telugu phrase, its mission, and today's headline as a phone notification
// using ntfy.sh (free, no account). On every 7th day it sends a review of a phrase from the past week.
// Run by GitHub Actions every morning. Needs the NTFY_TOPIC environment variable.
// Set DRY_RUN=1 to print the message without sending it.

const { pickForDay, todayDayNumber, TALK } = require("./phrases.js");
let news = [];
try { news = require("./news.js"); } catch (e) { /* no news file yet: send without a headline */ }

const topic = process.env.NTFY_TOPIC;
const pageUrl = process.env.PAGE_URL || "";
const dryRun = process.env.DRY_RUN === "1";

if (!topic && !dryRun) {
  console.error("NTFY_TOPIC is not set. Stopping.");
  process.exit(1);
}

const day = todayDayNumber();
const { phrase: p, review } = pickForDay(day);

const title = review ? `Review: ${p.roman}` : `Telugu of the day: ${p.roman}`;
const mission = review
  ? `From this week. Today's mission: ${p.mission}`
  : `Today's mission: ${p.mission}`;
let body = `"${p.roman}" means "${p.en}"\n\n${mission}`;

if (news.length && TALK.length) {
  const headline = news[day % news.length];
  const talk = TALK[day % TALK.length];
  body += `\n\nHeadline: ${headline}\nTalk about it: "${talk.roman}" (${talk.en})`;
}

if (dryRun) {
  console.log(title + "\n\n" + body);
  process.exit(0);
}

async function main() {
  // HTTP headers can only hold plain characters; the body can hold anything.
  const headers = { Title: title, Tags: "speech_balloon" };
  if (pageUrl) headers.Click = pageUrl;

  const res = await fetch(`https://ntfy.sh/${topic}`, {
    method: "POST",
    headers,
    body,
  });
  if (!res.ok) {
    console.error("Failed to send: HTTP " + res.status);
    process.exit(1);
  }
  console.log("Sent: " + p.roman + " (" + p.en + ")" + (review ? " [review]" : ""));
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
