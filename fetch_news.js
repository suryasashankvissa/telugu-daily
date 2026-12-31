// Downloads today's top headlines from Google News (free, no account, no key)
// and saves them to news.js. Run every morning by GitHub Actions.
// If the download fails, the old news.js is kept, so the daily message still goes out.

const fs = require("fs");
const path = require("path");

const FEED = "https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en";
const OUT = path.join(__dirname, "news.js");

function decode(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

async function main() {
  const res = await fetch(FEED, { headers: { "User-Agent": "telugu-daily-app" } });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const xml = await res.text();

  // This is a cheerful morning nudge, so skip headlines about death, crime and conflict.
  const DARK = /\b(kill|killed|killing|dead|death|dies|died|murder|murdered|rape|raped|sex|slave|suicide|terror|attack|blast|bomb|shot|stabbed|massacre|avalanche|crash|collapse|missing|victims?|arrested|assault|abuse|war|riot|strike|strikes|hostage|scam|fraud|jail|raid|broke|dwarf)\b/i;

  const headlines = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .slice(0, 40)
    .map(m => {
      const t = m[1].match(/<title>([\s\S]*?)<\/title>/);
      if (!t) return null;
      // Google adds " - Source name" at the end of each title; remove it.
      return decode(t[1]).replace(/\s+-\s+[^-]+$/, "");
    })
    .filter(Boolean)
    .filter(h => !DARK.test(h))
    .slice(0, 10);

  if (headlines.length === 0) throw new Error("no suitable headlines found in the feed");

  fs.writeFileSync(
    OUT,
    "// Today's headlines. Written automatically each morning by fetch_news.js.\n" +
      "const NEWS = " + JSON.stringify(headlines, null, 2) + ";\n\n" +
      "if (typeof module !== \"undefined\") module.exports = NEWS;\n"
  );
  console.log("Saved " + headlines.length + " headlines");
}

main().catch(err => {
  console.error("News update failed, keeping the previous news.js: " + err.message);
  process.exit(0); // not fatal: the daily message still gets sent
});
