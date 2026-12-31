// Sends today's Telugu phrase as a phone notification using ntfy.sh (free, no account).
// Run by GitHub Actions every morning. Needs the NTFY_TOPIC environment variable.
// Set DRY_RUN=1 to print the message without sending it.

const phrases = require("./phrases.js");

const topic = process.env.NTFY_TOPIC;
const pageUrl = process.env.PAGE_URL || "";
const dryRun = process.env.DRY_RUN === "1";

if (!topic && !dryRun) {
  console.error("NTFY_TOPIC is not set. Stopping.");
  process.exit(1);
}

// Pick one phrase per day, using India time so the day changes at the right moment.
// The web page uses the same rule, so the phone opens on the same phrase.
const ymd = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); // "YYYY-MM-DD"
const [y, m, d] = ymd.split("-").map(Number);
const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
const p = phrases[dayNumber % phrases.length];

const title = "Telugu phrase of the day";
const body = `${p.te}\n${p.roman} = ${p.en}\n${p.use}`;

if (dryRun) {
  console.log(title + "\n\n" + body);
  process.exit(0);
}

async function main() {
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
  console.log("Sent: " + p.roman + " (" + p.en + ")");
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
