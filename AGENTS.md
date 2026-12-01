# Project decisions

- Keep Roda de Conversa editions and specialist profiles in `src/data/roda/` and derive current/past views from edition dates; this keeps hub, archive, and edition pages synchronized without a second content source.
- Use the locally imported cleaned portrait of Dra. Maria Fiorini in the shared October 1 hero; the invitation remains a reference, not a pasted poster, and Sueli's portrait is excluded from that opening.
- Keep the October 1 edition's editorial hero shared by hub and edition page, with scoped Syne/Plus Jakarta Sans and blue-white tokens; this avoids visual drift without changing prior editions.
- Transition the October 1 event to the archive at the start of October 2 in São Paulo time; the invitation states a start time but no end time, so do not invent a specific event duration.
- The current featured edition owns a dedicated hero/content pair (e.g. `TransacoesHero` + `TransacoesConteudo`, previously `EscalaPraticaHero`) shared by hub and edition page, reusing the scoped `.roda-legado-page` blue-white tokens; hero CTAs carry `data-hero-action` so the mobile sticky CTA hides while they are visible.
- Route-specific share tags live in extra static HTML entries (e.g. `roda-de-conversa/index.html`) registered in `vite.config.ts` build inputs, with share images as real files in `public/og/`; WhatsApp/LinkedIn crawlers never run JS, so Helmet tags alone never reach them. Update these files whenever the featured edition changes.
- Brand icons live in `public/` as a square set (favicon.ico 16/32/48, favicon-48x48/96x96, apple-touch-icon, icon-192/512, site.webmanifest) linked from every static HTML entry; Google ignores non-square favicons and falls back to a generic or cached platform icon.
- The home share image is `public/og/smr-assessoria.jpg` (1200x630); never point og:image at the favicon or any platform asset.
