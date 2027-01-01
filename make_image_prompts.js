// Writes image_prompts.md: one image prompt per teaching phrase, for an AI image tool.
// Run: node make_image_prompts.js   (not uploaded to GitHub; it's a working file)
const { TEACH } = require("./phrases.js");
const fs = require("fs");

const STYLE = [
  "Simple hand-drawn cartoon in the style of a Telugu household humour cartoon:",
  "clean black ink outlines, light shading, plain background, one or two characters,",
  "Indian home setting, expressive faces. Show the situation clearly so the scene itself",
  "reminds the viewer of the meaning. No watermark, no signature, no real person's likeness.",
].join(" ");

function prompt(p, i) {
  return [
    `${STYLE}`,
    `Situation: ${p.en}.`,
    `Scene idea: ${p.mission}`,
    `The speaker is a woman in a sari. Put a speech bubble above her with exactly this text, large and clear: "${p.roman}".`,
  ].join(" ");
}

const out = [];
out.push("# Image prompts for cue cards");
out.push("");
out.push(`${TEACH.length} prompts, one per teaching phrase. Paste one prompt into an image tool and save the result under the phrase's number, for example \`001.png\`.`);
out.push("");
out.push("Notes: the speech bubble uses the roman spelling, because image tools garble Telugu script. Check each image for stray text before using it.");
out.push("");
TEACH.forEach((p, i) => {
  const n = String(i + 1).padStart(4, "0");
  out.push(`## ${n} ${p.roman}`);
  out.push("");
  out.push(prompt(p, i));
  out.push("");
});
fs.writeFileSync("image_prompts.md", out.join("\n"), "utf8");
console.log("wrote", TEACH.length, "prompts");
