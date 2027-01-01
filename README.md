# Academic website

Static site (HTML, CSS, JS). No build step.

- Edit content in `data.js`.
- Add photos as `images/profile.jpg` and `images/teaching.jpg`.
- Run `node scripts/sync-publications.mjs` to pull new papers from DBLP and ORCID
  (via Crossref) into `publications.generated.js`. Use `--dry` to preview.
  Set your DBLP person ID in `site.config.json` (`dblp.pid`) to tighten matching.
- A monthly GitHub Action runs the same script.
