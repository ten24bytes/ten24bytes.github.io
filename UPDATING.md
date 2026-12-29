# Updating the site

Every push to `main` runs lint and build, then deploys to <https://ten24bytes.github.io> (about a minute). A push publishes publicly.

## What to edit

| To change | Edit |
| --- | --- |
| Work, skills, education, certifications, About | The [resume gist](https://gist.github.com/ten24bytes/ea486395767481dcaecf5c2b06c4db83), then follow "Updating resume content" below |
| Tagline and links | `src/data/resume.ts` |
| Start dates behind the "years of experience" counts | `src/lib/experience.ts` (the counts update themselves) |
| Photo | `public/ahmad-zaib.webp` |
| Link preview image | `public/og.png` |

## Updating resume content

1. Edit `resume.json` in the gist. Don't edit `src/data/resume.json` directly; the next sync overwrites it.
2. Pull the changes into the repo:

   ```sh
   npm run sync-resume
   ```

   To sync from a local copy instead: `npm run sync-resume -- /path/to/resume.json`.
3. Check the result:

   ```sh
   npm run lint
   npm run build
   npm run dev      # http://localhost:3000
   ```
4. Review `git diff`, commit and push to `main`.

`sync-resume` copies only the fields the site uses, so email, phone and other contact details in the gist stay out of this public repo.

## Years of experience

The About summary must keep the phrases "N+ years of experience" and "N+ years applying GenAI". The site replaces the numbers with counts calculated in the visitor's browser, and the build fails if either phrase is missing. The start dates (Feb 2010 and Sep 2023) are in `src/lib/experience.ts`.
