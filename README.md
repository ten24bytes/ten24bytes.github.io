# ten24bytes.github.io

Personal website of Ahmad Zaib: <https://ten24bytes.github.io>

One static page built with Next.js, Tailwind CSS and Motion. Every push to `main` deploys it to GitHub Pages.

## Editing

| To change | Edit |
| --- | --- |
| Work, skills, education, certifications, About | The [resume gist](https://gist.github.com/ten24bytes/ea486395767481dcaecf5c2b06c4db83), then run `npm run sync-resume` and commit |
| Tagline and links | `src/data/resume.ts` |
| Start dates behind the "years of experience" counts | `src/lib/experience.ts` (the counts update themselves) |
| Photo | `public/ahmad-zaib.webp` |
| Link preview image | `public/og.png` |

`sync-resume` copies only the fields the site uses, so contact details in the gist stay out of this repo.

## Development

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in out/
```

## Credits

Based on the [portfolio template](https://github.com/dillionverma/portfolio) by Dillion Verma, MIT licensed. See [LICENSE](LICENSE).
