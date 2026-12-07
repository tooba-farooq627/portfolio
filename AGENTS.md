# Portfolio conventions

This is Tooba Farooq's static Astro portfolio, deployed at `/portfolio/` on GitHub Pages.

- Preserve the Burgundy Editorial design: ivory `#FCF6EE`, burgundy `#4A262B`, copper `#B94D16`, caramel `#C68B59`, secondary text `#71544E`.
- Use shared CSS tokens, layouts and typed content. Use `url()` from `src/lib/urls.ts` for local URLs.
- Typography: locally hosted Newsreader (Production Type) for editorial headings, DM Sans (Colophon Foundry) for body text and controls. Preserve optical sizing and readable body sizes.
- Keep core content, navigation and project explanations usable without JavaScript. Use native links, buttons and disclosure elements.
- Keep animations brief and optional; respect reduced motion. Do not hide content pending a scroll observer.
- Every page load starts in light mode. The appearance toggle applies only to the current page; do not restore a saved theme or follow the system's dark preference.
- AuctionNow replaces Lookin. Use documented engineering contributions; do not invent a formal job title, tenure, metrics, deployment status or sole authorship.
- Public architecture must omit credentials, internal endpoints, infrastructure identifiers, private code and customer data. The standalone collector rollout is separate from the backend workflow.
- Preserve original photographs. Project cover illustrations are editorial artwork, never product screenshots.
- Source content belongs in `src/data/`; use a common template for project pages.
- Run `npm run verify`, then check desktop/mobile navigation, diagram interactions, theme, links and direct routes in the browser.
- Do not deploy or push changes unless explicitly requested.
