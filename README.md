# Tooba Farooq — portfolio

A static Astro portfolio in the Copper & Burgundy palette. The homepage introduces AuctionNow engineering work, four personal projects, experience, education and contact details. The AuctionNow case study includes three interactive architecture views with a complete HTML fallback.

## Develop locally

Use Node 24 LTS or another version supported by `package.json`.

```sh
npm ci
npm run dev
```

Open the printed address, including `/portfolio/`.

```sh
npm run verify
npm run preview
```

Verification runs Astro's TypeScript checks, builds the static site and checks generated routes, links, assets, headings, metadata and the résumé. The deployable output is `dist/`.

## Update content

- `src/data/profile.ts`: introduction, contact details, experience and skills.
- `src/data/projects.ts`: personal project descriptions, source/prototype links and workflows.
- `src/data/systems.ts`: AuctionNow diagram stages, explanations and implementation status.
- `src/styles/global.css`: shared palette, typography, spacing and responsive styles.
- `public/resume.pdf`: the downloadable résumé. Replace this with a current PDF when needed.

Original portrait photos are kept in `images/`. The two generated project covers are editorial artwork, not screenshots of the applications. Astro generates optimized WebP variants at build time. Fonts are served locally.

The AuctionNow case study describes documented contribution areas. It does not claim sole authorship of the entire platform or a completed production rollout of the standalone collector. Keep internal endpoints, identifiers, credentials and customer data out of public content.

## GitHub Pages

The project is configured for `https://tooba-farooq627.github.io/portfolio/` in `astro.config.mjs`.

1. Commit the source, `package-lock.json` and `.github/workflows/deploy.yml` to the portfolio repository.
2. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` or run **Deploy portfolio to GitHub Pages** manually from the Actions tab.

The workflow installs locked dependencies, runs verification, uploads `dist/` and deploys that static output. It does not require a server, database, secret, SPA routing fallback or a custom domain. If the repository name changes, update `base` in the Astro configuration.

Deep links such as `/portfolio/work/auctionnow/?view=review&stage=decision#architecture` are actual static pages. View and stage selections are allowlisted against the local diagram data. Browser back/forward restores the selected system.

## Accessibility and interaction

Navigation, experience disclosures, workflow explanations, contact links and résumé downloads work without JavaScript. JavaScript enhances the mobile menu, optional appearance control and architecture explorer. Essential content is never hidden by scroll-reveal effects. Reduced-motion preferences disable optional transitions and smooth scrolling.

Every page load starts in light mode. The optional appearance switch changes only the current page and does not persist a dark preference. Motion is limited to a gentle hero entrance, small hover movement and brief disclosure/diagram transitions; all are disabled with reduced motion.

The public website uses the original supplied résumé PDF; its contents are maintained separately from the site's structured content.
