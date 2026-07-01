## Contextual Backlink Ecosystem Plan

Add natural, editorial in-content links so Gouranga Technologies LLP references CredUnique (vertical) and Bhavani Prasad (founder), plus extend JSON-LD. Since the site is one-page, "Footer / About / Contact / Privacy / Terms" map to the corresponding sections and route files.

### 1. About section (`src/routes/index.tsx` → `About()`)
Rewrite the second paragraph to naturally include ONE link each:
- "Founded by [Bhavani Prasad](https://bhavaniprasad.in), Gouranga Technologies LLP builds and operates specialised business verticals, including [CredUnique](https://credunique.com), a strategic financial consultancy…"
- Both links: `target="_blank" rel="noopener noreferrer"` (dofollow, no `nofollow`).

### 2. Contact section (`Contact()`)
Add ONE short editorial line under the sub-heading paragraph:
- "For financial advisory services, see our vertical [CredUnique](https://credunique.com)."
- Single link, new tab, noopener noreferrer.

### 3. Footer (`Footer()`)
Add one editorial sentence under the brand blurb (top-left column):
- "Gouranga Technologies LLP is led by founder Bhavani Prasad and operates ventures including CredUnique."
- Link only "CredUnique" → https://credunique.com (founder unlinked here to avoid sitewide repetition per requirements).
- Keep the existing "Our Ventures" quick-link column intact (already single links per destination, editorial column context).

### 4. Organization JSON-LD (`src/routes/__root.tsx` → `ORG_JSONLD`)
Extend with:
- `url`: absolute `https://gourangatechnologies.com`
- `founder`: `{ "@type":"Person", "name":"Bhavani Prasad", "url":"https://bhavaniprasad.in", "sameAs":["https://bhavaniprasad.in"] }`
- `subOrganization`: `{ "@type":"Organization", "name":"CredUnique", "url":"https://credunique.com" }`
- `sameAs`: keep existing profiles (credunique.com, bhavaniprasad.in), use apex domains.

Also mirror the founder/subOrg into `LOCAL_JSONLD` in `src/routes/index.tsx` for consistency.

### 5. Privacy & Terms
Site currently has no Privacy/Terms routes. Create two minimal routes so the ownership statement lives somewhere natural:
- `src/routes/privacy.tsx` — short Privacy Policy with sentence "This website is owned and operated by Gouranga Technologies LLP." Each route has its own `head()` (unique title/description, canonical).
- `src/routes/terms.tsx` — short Terms of Use with the same ownership sentence.
- Add discreet footer links to `/privacy` and `/terms` in the copyright strip.
- No external links inside these pages (per requirements).

### 6. Link hygiene guardrails
- One contextual link per destination per section (About: CredUnique + Bhavani Prasad; Contact: CredUnique; Footer: CredUnique).
- All external anchors: `target="_blank" rel="noopener noreferrer"`, no `rel="nofollow"`.
- Natural anchor text ("CredUnique", "Bhavani Prasad", "credunique.com" where already present), no keyword stuffing.
- No design/layout changes beyond added inline sentences and two new minimal legal pages.

### Acceptance
- Typecheck + build pass.
- Existing sections, styling, animations untouched.
- Verified: exactly one CredUnique link in About, Contact, Footer; one Bhavani Prasad link in About only; JSON-LD includes `founder` + `subOrganization`.
