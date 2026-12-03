<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All catalog content (categories, products, occasions, gallery, Instagram tiles, testimonials) lives in `src/data/catalog.ts`; pages only render it. Why: the owner edits the catalog by asking in chat, so one file must hold it.
- Contact channels and every WhatsApp message come from `src/lib/site.ts` (`SITE`, `WHATSAPP_MESSAGES`, `whatsappLink`); never hard-code a wa.me URL or the phone number in a component. Why: one place to change the number or wording.
- Site chrome (Header, Footer, WhatsApp float, help pop-up, music player) is mounted once in `src/routes/__root.tsx`; shared UI lives in `src/components/site/`. Why: every page keeps the same shell.
- The catalog category filter is the `categoria` search param on `/produtos`, not component state. Why: header, footer and category cards deep-link to a filtered catalog.
- Images and audio are referenced through `src/assets/*.asset.json`, and each pointer's file is also committed at `public` + its `url` (`public/__l5e/assets-v1/<id>/<name>`); add the copy whenever a pointer is added. Why: the same URLs must work on Netlify, outside Lovable hosting.
- Netlify hosting is configured in `netlify.toml` (`NITRO_PRESET=netlify`, publish `dist`); never pin a nitro preset in `vite.config.ts`. Why: Lovable builds must keep their own target.
- Colours and fonts are tokens in `src/styles.css` (brand palette in oklch); components use the tokens, never hex or raw colour utilities. Why: the brand palette is fixed by the owner.
- No dark theme: the site has a single light brand theme. Why: the brand identity is cream/green/orange.
- Site copy is Brazilian Portuguese; keep `lang="pt-BR"`.
