// Refreshes src/data/resume.json from the resume gist (or a local file:
// `npm run sync-resume -- ../path/to/resume.json`).
// Only the fields the site uses are copied, so email, phone and photo URL
// never reach this public repo.
import { readFile, writeFile } from "node:fs/promises";

const GIST_URL =
  "https://gist.githubusercontent.com/ten24bytes/ea486395767481dcaecf5c2b06c4db83/raw/resume.json";

async function load(source) {
  if (!source.startsWith("https://")) return readFile(source, "utf8");
  const response = await fetch(source);
  if (!response.ok) throw new Error(`Could not fetch ${source}: HTTP ${response.status}`);
  return response.text();
}

const source = process.argv[2] ?? GIST_URL;
const { basics, work, education, certificates, skills } = JSON.parse(await load(source));

for (const [name, value] of Object.entries({ basics, work, education, certificates, skills })) {
  if (!value) throw new Error(`"${name}" is missing from ${source}`);
}

const { name, url, summary, location } = basics;
const resume = {
  basics: { name, url, summary, location: { city: location.city, countryCode: location.countryCode } },
  work,
  education,
  certificates,
  skills,
};

await writeFile(
  new URL("../src/data/resume.json", import.meta.url),
  JSON.stringify(resume, null, 2) + "\n",
);
console.log(`Updated src/data/resume.json from ${source}`);
