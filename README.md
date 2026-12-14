# Fieldwork

Avinash Kempi’s portfolio runs on Next.js App Router, React and TypeScript. Install dependencies with `npm ci` and start development with `npm run dev`.

## Editing the portfolio

- Edit the profile, project records, competition results and work history in `portfolio.ts`. Only competitor entries count toward the finalist rate.
- Edit the three featured walkthroughs and layer descriptions in `cases.ts`. Keep study IDs aligned with the underlying project records. Product illustrations are local examples. There is no inference endpoint, microphone access or storage of visitor input.
- The résumé link uses the printable page at `/resume`. Place a PDF at `public/Avinash-Kempi-Resume.pdf` and rebuild to link to it instead.
- Project links use `/work/<project-id>`. Fragments such as `#system-2` open a specific architecture step.

## Visual assets

The Three.js scenes use procedural geometry and material maps. Each visible stage renders on demand. The selected-work stage shares a canvas across its three project chapters. Offscreen stages unmount. Visitors using reduced motion or browsers without WebGL see local WebP renders and retain the labeled navigation controls.

To regenerate the posters, run the dev server at http://127.0.0.1:3000 and run `node tests/check.cjs --render` in a second terminal with Google Chrome available. The script renders the scene at high resolution and saves the four WebPs under `public/`.

## Checks

Run `npm run typecheck`, then `npm run build` and `npm test`. The Playwright tests start the production app at http://127.0.0.1:3100 and use installed Chrome. Screenshots are written to `test-results/`. Run `npm start` to serve the built site.
