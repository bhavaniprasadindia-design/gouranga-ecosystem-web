## Contextual Backlink Ecosystem — Verification Plan

The previous turn already implemented every requirement in this brief. Re-issuing the plan unchanged so you can approve it and I'll verify + close out in build mode.

### 1. About section (`src/routes/index.tsx` → `About()`)
Confirm the paragraph reads naturally with:
- "Bhavani Prasad" → https://bhavaniprasad.in
- "CredUnique" → https://credunique.com
Both `target="_blank" rel="noopener noreferrer"`, dofollow.

### 2. Contact section (`Contact()`)
Confirm the editorial line "For financial advisory services, see our vertical CredUnique." with one link to https://credunique.com.

### 3. Footer (`Footer()`)
Confirm the sentence "Gouranga Technologies LLP is led by founder Bhavani Prasad and operates ventures including CredUnique." with only "CredUnique" linked. Existing "Our Ventures" column untouched. Discreet `/privacy` and `/terms` links present in the copyright strip.

### 4. Organization JSON-LD
- `src/routes/__root.tsx` `ORG_JSONLD`: verify `url`, `founder` (Person, url + sameAs), `subOrganization` (CredUnique), `sameAs` on apex domains.
- `src/routes/index.tsx` `LOCAL_JSONLD`: mirror founder + subOrganization for LocalBusiness consistency.

### 5. Legal routes
- `src/routes/privacy.tsx` — contains "This website is owned and operated by Gouranga Technologies LLP.", unique title/description/canonical, no external links.
- `src/routes/terms.tsx` — same ownership sentence, unique head, no external links.
- `sitemap.xml` includes `/privacy` and `/terms`.

### 6. Link hygiene guardrails
- Exactly one CredUnique link each in About / Contact / Footer.
- Exactly one Bhavani Prasad link, in About only.
- All external anchors `target="_blank" rel="noopener noreferrer"`, no `nofollow`.
- No design/layout changes.

### Verification steps (build mode)
1. Read `src/routes/index.tsx`, `src/routes/__root.tsx`, `src/routes/privacy.tsx`, `src/routes/terms.tsx` and grep for the three external URLs to confirm counts (About: 2 links; Contact: 1; Footer: 1; legal: 0).
2. Confirm JSON-LD blocks contain `founder` + `subOrganization` in both root and index.
3. Run typecheck.
4. If any count/schema field is off, patch in place (no design changes).
