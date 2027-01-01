// Sends one Telugu phrase as a phone notification using ntfy.sh (free, no account).
// Four a day: 8 AM, 2 PM, 8 PM and 2 AM India time. The 2 PM message is a quiz on yesterday's 8 PM phrase. GitHub Actions runs this at each time.
// Needs the NTFY_TOPIC environment variable. Set DRY_RUN=1 to print the message without sending it.

const { pickForMessage, todayDayNumber, latestMessage, istHour } = require("./phrases.js");
let news = [];
try { news = require("./news.js"); } catch (e) { /* no news file yet: send without a headline */ }

const topic = process.env.NTFY_TOPIC;
const pageUrl = process.env.PAGE_URL || "";
const dryRun = process.env.DRY_RUN === "1";

if (!topic && !dryRun) {
  console.error("NTFY_TOPIC is not set. Stopping.");
  process.exit(1);
}

// Which of the four messages this run is (the job runs close to each time).
const msg = latestMessage(todayDayNumber(), istHour());
// MODE=quiz (from the manual "Run workflow" button) sends a quiz now, whatever the time.
const forceQuiz = process.env.MODE === "quiz";
const { phrase: p, review, quiz, talk } = pickForMessage(msg.day, forceQuiz ? 2 : msg.slot);

function short(s, n) {
  return s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "") + "…";
}

// Quiz (2 PM): shows the English only. Tapping opens the page with the Telugu hidden until she checks.
let title, body, click;
if (quiz) {
  title = "Quiz: say it in Telugu";
  body = `How do you say "${p.en}"?\nThink first, then tap to check.`;
  click = pageUrl ? `${pageUrl}?quiz=${encodeURIComponent(p.roman)}` : "";
} else {
  title = review ? `Review: ${p.roman}` : `Telugu: ${p.roman}`;
  const lines = [
    `"${p.roman}" = ${p.en}`,
    `${review ? "From this week. " : ""}Mission: ${p.mission}`,
  ];
  if (news.length) {
    lines.push("", `News: ${short(news[msg.day % news.length], 80)}`, `Talk: "${talk.roman}" (${talk.en})`);
  }
  body = lines.join("\n");
  click = pageUrl;
}

if (dryRun) {
  console.log(title + "\n\n" + body);
  process.exit(0);
}

async function main() {
  // HTTP headers can only hold plain characters; the body can hold anything.
  const headers = { Title: title, Tags: "speech_balloon" };
  if (click) headers.Click = click;

  const res = await fetch(`https://ntfy.sh/${topic}`, {
    method: "POST",
    headers,
    body,
  });
  if (!res.ok) {
    console.error("Failed to send: HTTP " + res.status);
    process.exit(1);
  }
  console.log("Sent: " + p.roman + " (" + p.en + ")" + (quiz ? " [quiz]" : review ? " [review]" : ""));
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
