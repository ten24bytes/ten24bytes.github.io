/** When each kind of experience began (UTC, first of the month). */
const STARTED = {
  career: { year: 2010, month: 2 },
  genai: { year: 2023, month: 9 },
};

function fullYearsSince({ year, month }: { year: number; month: number }, now: Date) {
  const years = now.getUTCFullYear() - year;
  return now.getUTCMonth() + 1 >= month ? years : years - 1;
}

/** Fills {career} and {genai} with the number of full years as of `now`. */
export function fillYears(text: string, now: Date) {
  return text
    .replaceAll("{career}", String(fullYearsSince(STARTED.career, now)))
    .replaceAll("{genai}", String(fullYearsSince(STARTED.genai, now)));
}
