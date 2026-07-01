import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — Gouranga Technologies LLP" },
      {
        name: "description",
        content:
          "Terms of Use governing your access to and use of gourangatechnologies.com, owned and operated by Gouranga Technologies LLP.",
      },
      { property: "og:title", content: "Terms of Use — Gouranga Technologies LLP" },
      {
        property: "og:description",
        content: "Terms governing your use of gourangatechnologies.com.",
      },
    ],
    links: [{ rel: "canonical", href: "https://gourangatechnologies.com/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="container-pro max-w-3xl py-24 sm:py-32">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--gold)]">Legal</p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl tracking-tight text-[color:var(--navy-deep)]">
          Terms of Use
        </h1>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/80">
          <p>
            This website is owned and operated by Gouranga Technologies LLP. By accessing or
            using gourangatechnologies.com, you agree to these Terms of Use.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">Content</h2>
          <p>
            All content on this website — including text, graphics, logos, and images — is the
            property of Gouranga Technologies LLP or its ventures and is provided for general
            information only. It does not constitute financial, legal, or professional advice.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">Acceptable use</h2>
          <p>
            You agree not to misuse the site, attempt to disrupt its operation, or use it for
            any unlawful purpose. We may update or remove content at any time without notice.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">External links</h2>
          <p>
            Our website may reference our own ventures and other third-party resources. We are
            not responsible for the content or practices of external websites.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">Governing law</h2>
          <p>
            These terms are governed by the laws of India. Any disputes are subject to the
            jurisdiction of the courts of Hyderabad, Telangana.
          </p>
          <h2 className="font-serif text-2xl text-[color:var(--navy-deep)]">Contact</h2>
          <p>
            For questions about these terms, contact us at{" "}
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
