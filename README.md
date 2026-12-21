> **Moved.** The Foundation website now lives in the shared She & Success repo, as a Next.js app (`apps/foundation`) that reads its pages and stories from the one She & Success CMS: https://github.com/skuddin0410/sheandsuccess. This Eleventy version stays here for reference until the new site is live.

# She & Success Foundation website

Static website (Eleventy) rebuilt from sheandsuccessfoundation.ca with the same design. No Webflow or WordPress code is used.

- `src/pages/` – the 10 pages (same web addresses as the old site, plus /advertise)
- `src/stories/` – stories added by the team through the website editor at `/admin`
- `src/images/` – every picture, stored on the new site
- `src/_includes/` – header (menu), footer and page layouts

Build: `npm install` then `npm run build` (output in `_site/`).
Host settings: build command `npm run build`, output folder `_site`.

Adding stories: see the team guide. Stories live in `src/stories/` and are edited through `/admin`.
