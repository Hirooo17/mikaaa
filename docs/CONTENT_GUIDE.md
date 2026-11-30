# Content guide

## Edit the public sample

1. Find the month in `src/content/months.ts`. Change the title in its coastline row to rename it everywhere. For example, the SAMPLE record for September 2025 supplies fictional golden-dawn scenery and a lighthouse. Preserve its stable ID for existing links.
2. Adjust time of day, biome, landmark, weather and palette in that row. The illustrated chart is an authored plate of the opening waters. Redraw it and adjust marker coordinates in Atlas.tsx if the geography changes.
3. Put **only approved public artwork** under `public/media/YYYY-MM/`. Add an entry to `src/content/media.ts` with ID, public path, access class, type, provenance, alt text, caption, dimensions and transcript as applicable. Use the ID in chapter media fields. Record licenses in CREDITS.md. Vite copies public files into dist.
4. Run `npm run validate`, `npm test` and `npm run build`. Open Island index, find the month and check its notes. Append a new month row to extend the registry. Extend the acceptance test for the newly authorized calendar span.
5. Draft/published is editorial status. All current personal slots are empty. Keep the public sample free of private material, including free-text scenery descriptions.

## Prepare a private chapter

Keep the master archive **outside the workspace**. The following checklist applies independently to every row of the island register, September 2025 through December 2026. Record permission for each contributor and asset. When a protected content adapter exists, map these materials to the Chapter type in schema.ts. Local rehearsal with protected content and host authorization checks are later work.

- Confirm title, subtitle, date range, highlight, biome, palette, landmark, ambient track and signature interaction.
- Write the Captain's Log and lighthouse letter. Provide an optional voice note with transcript.
- Choose 6–12 photos with context-specific alt text, captions, rights, dimensions and preferred crops. Keep stable media IDs.
- Prepare 3–5 shore notes. Maintain separate IDs for the 25 open-sea bottles.
- Fill song title, artist, legitimate URL and personal context. Supply licensed audio only if desired.
- Choose one of seven game types with usable input. Supply 2–3 quiz questions, choices and correct answers. Review three meaningful statistics with labels and units before enabling the chest.
- Set the secret clue and journal alternative; preserve the constellation star ID.
- Review in the protected preview, test optional omissions, mark published only after approval.

## Global material

config.ts models display names, ship name, separate meeting and relationship-start dates, optional anniversary, intended release date, timezone, decorative ceremony value, constellation shape and final letter. Leave unknown values null. No authenticating password belongs here. Future monthiversary arithmetic uses civil calendar dates; game time advances independently.

Plan separate modules for open-sea bottles, Open When letters, quiz, soundtrack, reasons, keepsakes, future dreams, companion, cosmetics, achievements and finale as their systems arrive. Reuse letter IDs across library and bottles. Track provenance for fonts, music, photos and illustrations. Keep absent optional media silent or visibly empty.

Before gift release, run `npm run validate:gift` to identify incomplete chapters and the final letter. Complete the privacy checks, add release validation for each later content type, and review the whole route on a phone. The validator is an editorial check, not hosting authorization.

## Preview a harbor

Choose **Sail to this harbor** in its chapter notes or select the month in the sailing destination list. The coast uses the chapter palette and weather. Landmark artwork resides in src/world/art.ts and follows registry order. Append future chapters to preserve the existing chart. No private media is needed for sailing.
