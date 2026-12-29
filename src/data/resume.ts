import resume from "./resume.json";

const { basics } = resume;

type Work = (typeof resume.work)[number];

export type Role = {
  title: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
};

export type Company = {
  name: string;
  years: string;
  location: string;
  roles: Role[];
};

/** Earlier names of a company, so its roles are shown together. */
const COMPANY_ALIASES: Record<string, string> = {
  Prowareness: "DevOn (formerly Prowareness)",
};

/** "2020-08" -> "Aug 2020" */
function formatMonth(date: string) {
  return new Date(`${date.slice(0, 7)}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function endDate(work: Work) {
  return "endDate" in work ? work.endDate : undefined;
}

function yearRange(start: string, end?: string) {
  const from = start.slice(0, 4);
  const to = end?.slice(0, 4) ?? "Present";
  return from === to ? from : `${from} – ${to}`;
}

/** Groups consecutive roles at the same company (the resume is newest first). */
function groupByCompany(entries: Work[]): Company[] {
  const groups: { name: string; entries: Work[] }[] = [];
  for (const entry of entries) {
    const name = COMPANY_ALIASES[entry.name] ?? entry.name;
    const last = groups.at(-1);
    if (last?.name === name) last.entries.push(entry);
    else groups.push({ name, entries: [entry] });
  }
  return groups.map(({ name, entries }) => ({
    name,
    years: yearRange(entries[entries.length - 1].startDate, endDate(entries[0])),
    location: entries[0].location,
    roles: entries.map((entry) => {
      const end = endDate(entry);
      return {
        title: entry.position,
        start: formatMonth(entry.startDate),
        end: end ? formatMonth(end) : "Present",
        summary: entry.summary,
        highlights: entry.highlights,
      };
    }),
  }));
}

export const SITE = {
  url: "https://ten24bytes.github.io",
  name: basics.name,
  // What the site calls you when it uses a single name: the heading and page titles.
  shortName: "Zaib",
  tagline:
    "Software engineer in Bengaluru. {career}+ years of building for the web, now bringing GenAI into enterprise products.",
  // For search results and link previews, which can't update themselves: no year count.
  description:
    "Software engineer in Bengaluru, building for the web and now bringing GenAI into enterprise products.",
  avatar: "/ahmad-zaib.webp",
  linkedin: basics.url,
  github: "https://github.com/ten24bytes",
};

/** Swaps a year count written in the resume for a placeholder that stays current. */
function withPlaceholder(text: string, pattern: RegExp, placeholder: string) {
  if (!pattern.test(text)) {
    throw new Error(`The resume summary no longer matches ${pattern}. Update src/data/resume.ts.`);
  }
  return text.replace(pattern, placeholder);
}

export const SUMMARY = withPlaceholder(
  withPlaceholder(basics.summary, /\d+(?=\+ years of experience)/, "{career}"),
  /\d+(?=\+ years applying GenAI)/,
  "{genai}",
);
export const LOCATION = basics.location;
export const COMPANIES = groupByCompany(resume.work);
export const SKILLS = resume.skills;

/** "Certified" credentials first, then course certificates in resume order. */
export const CERTIFICATES = [...resume.certificates].sort(
  (a, b) => Number(b.name.includes("Certified")) - Number(a.name.includes("Certified")),
);

/** University education only. */
export const EDUCATION = resume.education
  .filter((entry) => !entry.studyType.includes("School"))
  .map((entry) => ({
    school: entry.institution,
    degree: [entry.studyType, entry.area].filter(Boolean).join(", "),
    years: yearRange(entry.startDate, entry.endDate),
  }));
