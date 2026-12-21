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

- Keep bilingual legal text in a shared content module and render it through the shared legal page; this keeps the two legal routes consistent.
- Use the existing Embla carousel for farm photos, and keep the home landscape image uncropped below desktop width; this preserves image inspection on small screens.
- Public review submissions must use pendingReview and public reads must filter approved status; this keeps unmoderated content private.
- Subscribe to identity-changing auth events once in the root shell, and share visitor totals through React Query; this avoids duplicate listeners and inconsistent counters.
- Use FARM_ADDRESS from the shared site module for farm contact details, enquiries, and future invoices; one source prevents inconsistent addresses.
- Keep logo-derived browser and mobile icons in public and link them through root head metadata and a web manifest; mobile launchers require explicit icon sizes.
- Generate product inquiry messages through the shared site helper using the active language; optional Hindi translations fall back to English for untranslated site text.
- Serve the site logo from public/gavranfarm-logo.jpg, not the Lovable asset URL; the site is also hosted outside Lovable (gavranfarm.in), where asset paths 404.

- Persist authenticated farmer modules in the versioned farm_records document, with owner-only RLS and atomic save_farm_records; this preserves existing data and prevents cross-farmer access or silent overwrites.
- Load private records through authenticated server functions and a dashboard route query; public demo figures never enter permanent farm records.
- Centralize contact destinations and commercial offer values in the shared site module so contact pages, product enquiries, and pricing stay consistent.

- Share login/demo presentation through EntryShell, the farm hero through HeroShowcase, the interactive dashboard/e-book through DashboardShowcase, and pricing through ComboPlans; presentation stays isolated from authentication and farm-record logic.
