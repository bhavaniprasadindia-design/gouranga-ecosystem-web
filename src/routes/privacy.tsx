import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Gouranga Technologies LLP" },
      {
        name: "description",
        content:
          "Privacy Policy for gourangatechnologies.com — how Gouranga Technologies LLP handles information collected through this website.",
      },
      { property: "og:title", content: "Privacy Policy — Gouranga Technologies LLP" },
      {
        property: "og:description",
        content: "How Gouranga Technologies LLP handles information collected through this website.",
      },
    ],
    links: [{ rel: "canonical", href: "https://gourangatechnologies.com/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="container-pro max-w-3xl py-24 sm:py-32">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--gold)]">Legal</p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl tracking-tight text-[color:var(--navy-deep)]">
          Privacy Policy
        </h1>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/80">
          <p>
            This website is owned and operated by Gouranga Technologies LLP. This Privacy Policy
            explains what information we collect when you interact with gourangatechnologies.com
            and how we use it.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">Information we collect</h2>
          <p>
            We collect only the information you voluntarily provide when you contact us — such as
            your name, email address, phone number, and the content of your enquiry. Basic,
            anonymous analytics (pages visited, device type) may be collected to help us improve
            the site.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">How we use it</h2>
          <p>
            We use the information you share solely to respond to your enquiry and to provide the
            services you request. We do not sell or rent personal information to third parties.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">Cookies</h2>
          <p>
            We use only essential cookies required for the site to function. Third-party embeds
            (such as maps) may set their own cookies, governed by their respective policies.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">Contact</h2>
          <p>
            For any privacy-related questions, write to us at{" "}
            <a
              href="mailto:connect@gourangatechnologies.com"
              className="text-[color:var(--navy-deep)] underline decoration-[color:var(--gold)] underline-offset-4"
            >
              connect@gourangatechnologies.com
            </a>
            .
          </p>
        </div>
        <div className="mt-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--navy-deep)]/20 px-5 py-2.5 text-sm text-[color:var(--navy-deep)] hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
