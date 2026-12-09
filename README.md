# She & Success Foundation website

Static website (Eleventy) rebuilt from sheandsuccessfoundation.ca with the same design. No Webflow or WordPress code is used.

- `src/pages/` – the 10 pages (same web addresses as the old site, plus /advertise)
- `src/stories/` – stories added by the team through the website editor at `/admin`
- `src/images/` – every picture, stored on the new site
- `src/_includes/` – header (menu), footer and page layouts

Build: `npm install` then `npm run build` (output in `_site/`).
Host settings: build command `npm run build`, output folder `_site`.

Adding stories: see the team guide. Stories live in `src/stories/` and are edited through `/admin`.
