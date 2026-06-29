
# Gouranga Technologies LLP — Premium One-Page Corporate Site

A static, single-page TanStack Start site that reads as a corporate holding company: professional, premium, trustworthy, minimal. No backend, no database, no forms.

## Brand & design system

- Palette: deep navy `#0B1B3B` canvas, white `#FFFFFF`, subtle gold `#C9A24C` accents, slate ink body. Soft neutrals for cards.
- Type: Cormorant Garamond display (echoes the gold "GT" lotus emblem) + Inter body. Loaded via `<link>` in `__root.tsx`. Large headings, generous whitespace.
- Components: rounded-2xl cards, soft shadows, hairline gold dividers, lucide icons in gold-on-navy circles.
- Motion: gentle fade/translate on scroll, smooth anchor scroll, sticky nav with blur. Respects `prefers-reduced-motion`.
- Logo (the uploaded GT lotus emblem) used as-is in header, hero, footer, and favicon. Uploaded via `lovable-assets`.

## Page sections

1. **Sticky header** — emblem + "Gouranga Technologies LLP" wordmark. Nav: Home · About · **Our Ventures** · Capabilities · Leadership · Contact. CTA "Contact Us". Mobile menu.
2. **Hero** — "Building Businesses. Enabling Growth." + sub-copy + new line: *"Creating trusted ventures that solve real business challenges through technology, finance, strategic guidance, and innovation."* Two CTAs (Explore Our Ventures, Contact Us). Four trust badges. Abstract navy/gold background. No founder photo.
3. **About** — two-column copy ending with highlighted statement: *"Helping Businesses Establish, Organize, Grow & Scale."*
4. **Our Philosophy** *(new)* — elegant minimal centered block with the philosophy copy.
5. **Why We Exist** — editorial block with gold accent rule.
6. **Our Ventures** *(renamed)* — three cards:
   - **CredUnique** — "Structured Financial Guidance, Business Banking Solutions & Financial Advisory." → `https://www.credunique.com` (new tab, `rel="noopener noreferrer"`). CTA: "Visit CredUnique".
   - **BhavaniPrasad.in** — "Founder-led Business Advisory platform for entrepreneurs, startups, professionals, and MSMEs." → `https://www.bhavaniprasad.in`. CTA: "Visit BhavaniPrasad.in".
   - **Future Ventures** — coming-soon badge, parent-company commitment line.
7. **Business Lifecycle Framework** — 4 numbered icon cards (Discover & Establish, Build & Digitize, Generate & Organize, Grow & Enable).
8. **Core Capabilities** — 6 icon cards (3×2).
9. **Why Choose Us** — 6 feature cards.
10. **Leadership** — founder photo (single, only-here use), **Bhavani Prasad Chittimalla**, "Founder & Director", quote.
11. **Company Information** — LLPIN `ACS-6036`, GSTIN `36ABDFG7544F1ZD`, Trade Name `CredUnique`, Directors (Bhavani Prasad Chittimalla, Manasa Kumari Chittimalla). PAN not displayed.
12. **Contact** — address block + landmark + responsive Google Maps embed (lazy, no API key). Four premium action cards, one-tap each:
    - 📞 **Call Us** → `tel:+919949462001`
    - 💬 **WhatsApp** → `https://wa.me/919949462001?text=Hello%20Gouranga%20Technologies%20LLP%2C%20I%20would%20like%20to%20know%20more%20about%20your%20business%20ecosystem%20and%20services.`
    - ✉️ **Email Us** → `mailto:connect@gourangatechnologies.com?subject=Business%20Enquiry&body=Hello%20Gouranga%20Technologies%20LLP%2C%0A%0AI%20would%20like%20to%20know%20more%20about%20your%20business%20ecosystem.%0A%0ARegards%2C`
    - 📍 **View Location** → opens Google Maps in a new tab; embedded map shown below the cards.
    No form, no validation, no server function.
13. **Footer** — emblem mark, tagline, © 2026 Gouranga Technologies LLP. Columns:
    - **Quick Links**: Home, About, Our Ventures, Leadership, Contact
    - **Our Ventures**: CredUnique, BhavaniPrasad.in, Future Ventures
    - **Registered Entity**: Gouranga Technologies LLP · LLPIN: ACS-6036 · GSTIN: 36ABDFG7544F1ZD · Trade Name: CredUnique
    Parent-company reinforcement line at the bottom.

## SEO

- `__root.tsx`: viewport, charset, sitewide `og:type=website`, `og:site_name`, favicon (the emblem), font `<link>` tags, Organization JSON-LD with `sameAs: ["https://www.credunique.com", "https://www.bhavaniprasad.in"]`.
- `/` head: SEO title "Gouranga Technologies LLP — Building Businesses. Enabling Growth.", meta description, `og:title/description/url/image` (emblem), `twitter:card=summary_large_image`, canonical `/`.
- LocalBusiness JSON-LD on `/` with Hyderabad address, phone, email, geo, same `sameAs`.
- `public/robots.txt` (Allow all) + server-route `sitemap.xml` (`/`).
- Keyword coverage in copy/meta: Gouranga Technologies LLP, business technology company Hyderabad, business advisory Hyderabad, parent company, holding company, corporate business solutions.
- Anchor copy is descriptive (no "Click Here"); venture links use venture names.

## Technical notes

- Stack: TanStack Start + React 19, Tailwind v4 tokens in `src/styles.css`, shadcn Button/Card primitives.
- Smooth scroll via `scroll-behavior: smooth` + `scroll-margin-top` to offset sticky header.
- No backend, no Lovable Cloud, no server functions, no validation libs. Only `tel:`/`mailto:`/`wa.me`/outbound links.
- Accessibility: semantic landmarks, single H1, alt text, focus rings, `loading="lazy"` on map iframe.

## File structure (new/changed)

```
src/
  styles.css                 # navy/gold tokens, serif/sans font vars
  routes/
    __root.tsx               # fonts, favicon, sitewide meta, Organization JSON-LD
    index.tsx                # full one-pager + LocalBusiness JSON-LD
    sitemap[.]xml.ts         # /sitemap.xml server route
  components/site/
    Header.tsx
    Hero.tsx
    About.tsx
    Philosophy.tsx           # new
    WhyWeExist.tsx
    Ventures.tsx             # renamed from Ecosystem
    Lifecycle.tsx
    Capabilities.tsx
    WhyChooseUs.tsx
    Leadership.tsx
    CompanyInfo.tsx
    Contact.tsx              # address + map + 4 action cards (no form)
    Footer.tsx
    Reveal.tsx               # IntersectionObserver fade-in wrapper
  assets/
    logo-emblem.png.asset.json
    favicon.png.asset.json
    hero-bg.jpg.asset.json
    founder-placeholder.jpg.asset.json
public/
  robots.txt
```

## Open item

- Founder photo: tasteful placeholder used until you upload the real photograph; swap by replacing one file.
