import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
  Network,
  Sparkles,
  Compass,
  Building2,
  Wrench,
  TrendingUp,
  Cpu,
  Banknote,
  Lightbulb,
  Palette,
  Workflow,
  Settings2,
  Handshake,
  Star,
  HeartHandshake,
  Quote,
} from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import emblem from "@/assets/gouranga-emblem.png.asset.json";
import heroBg from "@/assets/hero-bg.jpg.asset.json";
import founderImg from "@/assets/founder-photo.jpg.asset.json";

const PHONE_TEL = "+919949462001";
const PHONE_DISPLAY = "+91 99494 62001";
const EMAIL = "connect@gourangatechnologies.com";
const WHATSAPP_URL =
  "https://wa.me/919949462001?text=" +
  encodeURIComponent(
    "Hello Gouranga Technologies LLP, I would like to know more about your business ecosystem and services.",
  );
const MAILTO_URL =
  `mailto:${EMAIL}?subject=` +
  encodeURIComponent("Business Enquiry") +
  "&body=" +
  encodeURIComponent(
    "Hello Gouranga Technologies LLP,\n\nI would like to know more about your business ecosystem.\n\nRegards,",
  );
const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Wellwork, Vasavi MPM Grand, Ameerpet, Hyderabad, Telangana 500073",
  );
const MAPS_EMBED =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(
    "Wellwork, Vasavi MPM Grand, Ameerpet, Hyderabad, Telangana 500073",
  ) +
  "&output=embed";

const LOCAL_JSONLD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Gouranga Technologies LLP",
  image: emblem.url,
  url: "https://gourangatechnologies.com",
  telephone: "+91-99494-62001",
  email: EMAIL,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Wellwork, Plot No. 8-3-323/3, Ground Floor, Vasavi MPM Grand, Ameerpet",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500073",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 17.4375, longitude: 78.4483 },
  founder: {
    "@type": "Person",
    name: "Bhavani Prasad",
    url: "https://bhavaniprasad.in",
    sameAs: ["https://bhavaniprasad.in"],
  },
  subOrganization: {
    "@type": "Organization",
    name: "CredUnique",
    url: "https://credunique.com",
  },
  sameAs: ["https://credunique.com", "https://bhavaniprasad.in"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
};


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Gouranga Technologies — Building Trusted Business Ventures",
      },
      {
        name: "description",
        content:
          "Gouranga Technologies LLP is a Hyderabad-based parent company building a trusted ecosystem across finance, advisory, and technology.",
      },
      {
        property: "og:title",
        content: "Gouranga Technologies — Building Trusted Business Ventures",
      },
      {
        property: "og:description",
        content:
          "Hyderabad-based parent company behind CredUnique, BhavaniPrasad and a growing ecosystem of trusted business ventures.",
      },
      { property: "og:url", content: "https://gourangatechnologies.com/" },
      { property: "og:image", content: emblem.url },
      { name: "twitter:title", content: "Gouranga Technologies LLP" },
      {
        name: "twitter:description",
        content:
          "Building businesses. Enabling growth. A trusted holding company across finance, advisory, technology, and business enablement.",
      },
      { name: "twitter:image", content: emblem.url },
    ],
    links: [
      { rel: "canonical", href: "https://gourangatechnologies.com/" },
      { rel: "preload", as: "image", href: heroBg.url, fetchpriority: "high" },
    ],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(LOCAL_JSONLD),
      },
    ],
  }),
  component: HomePage,
});

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Our Ventures", href: "#ventures" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 " +
        (scrolled
          ? "bg-[color:var(--navy-deep)]/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(201,162,76,0.18)]"
          : "bg-[color:var(--navy-deep)]/70 backdrop-blur-sm")
      }
    >
      <div className="container-pro flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src={emblem.url}
            alt="Gouranga Technologies LLP"
            width={44}
            height={44}
            className="h-11 w-11 rounded-md object-contain"
          />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-serif text-[color:var(--ivory)] text-lg tracking-wide">
              Gouranga Technologies
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gold)]">
              LLP · Holding Company
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-white/80 hover:text-[color:var(--gold)] transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-[color:var(--gold)]/60 px-5 py-2 text-sm text-[color:var(--gold)] hover:bg-[color:var(--gold)] hover:text-[color:var(--navy-deep)] transition-colors"
          >
            Contact Us
            <ArrowUpRight className="size-4" />
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-white/90 hover:text-[color:var(--gold)]"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="lg:hidden border-t border-white/10 bg-[color:var(--navy-deep)]/95 backdrop-blur-md">
          <div className="container-pro py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-white/85 hover:bg-white/5 hover:text-[color:var(--gold)]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--gold)] px-5 py-3 text-sm font-medium text-[color:var(--navy-deep)]"
            >
              Contact Us <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-32 text-[color:var(--ivory)]"
    >
      <img
        src={heroBg.url}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1280}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[color:var(--navy-deep)]/85 via-[color:var(--navy-deep)]/80 to-[color:var(--navy-deep)]"
      />

      <div className="container-pro">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--gold)]/40 bg-white/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.28em] text-[color:var(--gold)]">
              <span className="gold-rule" />
              Parent Company · Est. India
              <span className="gold-rule" />
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-8 mx-auto max-w-5xl text-center font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            Building Businesses.
            <span className="block text-[color:var(--gold)]">Enabling Growth.</span>
          </h1>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-8 mx-auto max-w-3xl text-center text-base sm:text-lg text-white/80 leading-relaxed">
            Gouranga Technologies LLP is the parent company behind a growing ecosystem of
            businesses focused on financial guidance, business advisory, technology, digital
            solutions, and business enablement.
          </p>
          <p className="mt-4 mx-auto max-w-3xl text-center text-base sm:text-lg text-white/70 leading-relaxed">
            Creating trusted ventures that solve real business challenges through technology,
            finance, strategic guidance, and innovation.
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#ventures"
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--gold)] px-7 py-3.5 text-sm font-medium text-[color:var(--navy-deep)] hover:bg-[color:var(--gold-soft)] transition-colors"
            >
              Explore Our Ventures <ArrowUpRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm text-white hover:border-[color:var(--gold)] hover:text-[color:var(--gold)] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </Reveal>

        <Reveal delay={420}>
          <ul className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { icon: Network, label: "Business Ecosystem" },
              { icon: Cpu, label: "Technology Driven" },
              { icon: HeartHandshake, label: "Customer Focused" },
              { icon: TrendingUp, label: "Long-Term Vision" },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm"
              >
                <span className="grid size-9 place-items-center rounded-full bg-[color:var(--gold)]/15 text-[color:var(--gold)]">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm text-white/85">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3 text-[color:var(--gold)]">
      <span className="gold-rule" />
      <span className="text-[11px] uppercase tracking-[0.32em]">{children}</span>
      <span className="gold-rule" />
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <Reveal>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 font-serif text-3xl sm:text-5xl tracking-tight text-[color:var(--navy-deep)]">
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={160}>
          <p className="mt-5 mx-auto max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-background">
      <div className="container-pro">
        <SectionTitle eyebrow="About the Company" title="A parent company for trusted ventures" />

        <div className="mt-14 grid md:grid-cols-2 gap-10 lg:gap-16">
          <Reveal>
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              Gouranga Technologies LLP is the parent organisation that builds, supports, and
              manages specialised business ventures. We bring together technology, financial
              guidance, branding, operational excellence, and practical business advisory under
              a single, accountable umbrella.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              Founded by{" "}
              <a
                href="https://bhavaniprasad.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[color:var(--navy-deep)] underline decoration-[color:var(--gold)] underline-offset-4 hover:text-[color:var(--gold)] transition-colors"
              >
                Bhavani Prasad
              </a>
              , Gouranga Technologies LLP builds and operates specialised business verticals,
              including{" "}
              <a
                href="https://credunique.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[color:var(--navy-deep)] underline decoration-[color:var(--gold)] underline-offset-4 hover:text-[color:var(--gold)] transition-colors"
              >
                CredUnique
              </a>
              , a strategic financial consultancy. Every venture is shaped by clarity of purpose,
              customer success, and a quiet commitment to doing things the right way.
            </p>
          </Reveal>

        </div>

        <Reveal delay={220}>
          <div className="mt-14 rounded-3xl border border-[color:var(--gold)]/30 bg-[color:var(--navy-deep)] px-6 sm:px-12 py-10 text-center">
            <p className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[color:var(--ivory)] tracking-tight">
              Helping Businesses{" "}
              <span className="text-[color:var(--gold)]">Establish, Organize, Grow & Scale.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section id="philosophy" className="py-24 sm:py-28 bg-[color:var(--ivory)]">
      <div className="container-pro">
        <SectionTitle
          eyebrow="Our Philosophy"
          title={<>Built on trust, structure & long-term value</>}
        />
        <Reveal delay={160}>
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              We believe successful businesses are built on trust, structured systems, meaningful
              relationships, continuous innovation, and a commitment to long-term value creation.
            </p>
            <p className="mt-5 text-base sm:text-lg text-foreground/70 leading-relaxed">
              Every venture under Gouranga Technologies LLP reflects these principles.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhyWeExist() {
  return (
    <section className="py-24 sm:py-28 bg-background">
      <div className="container-pro grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionEyebrow>Why We Exist</SectionEyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-3xl sm:text-5xl leading-[1.1] tracking-tight text-[color:var(--navy-deep)]">
              Every successful business begins with a strong foundation.
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-[color:var(--gold)]/40">
          <Reveal delay={160}>
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              At Gouranga Technologies LLP, we believe entrepreneurs deserve structured guidance,
              practical expertise, modern technology, and trusted partnerships throughout their
              business journey.
            </p>
            <p className="mt-5 text-base sm:text-lg text-foreground/75 leading-relaxed">
              Our mission is to create businesses that deliver meaningful value while empowering
              clients to establish, organize, grow, and scale with confidence.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type Venture = {
  name: string;
  tagline: string;
  description: string;
  href?: string;
  cta?: string;
  comingSoon?: boolean;
};

const VENTURES: Venture[] = [
  {
    name: "CredUnique",
    tagline: "Financial Guidance & Funding Solutions",
    description:
      "Structured Financial Guidance, Business Banking Solutions & Financial Advisory — helping businesses, professionals, and individuals access funding through structured guidance, banking coordination, documentation support, and lender relationships.",
    href: "https://www.credunique.com",
    cta: "Visit credunique.com",
  },
  {
    name: "BhavaniPrasad",
    tagline: "Founder-led Business Advisory",
    description:
      "Founder-led Business Advisory platform for entrepreneurs, startups, professionals, and MSMEs — covering business planning, compliance guidance, branding, digital presence, and strategic growth.",
    href: "https://www.bhavaniprasad.in",
    cta: "Visit bhavaniprasad.in",
  },
  {
    name: "Business SmartFlow",
    tagline: "No-Code Google Sheets Lookup & Data Workflow",
    description:
      "Turn any Google Sheet into an instant, searchable lookup portal and custom data-collection form with zero coding — designed for schools, shops, warehouses, and growing businesses.",
    href: "https://bsmartflow.lovable.app",
    cta: "Visit bsmartflow.lovable.app",
  },
  {
    name: "Future Ventures",
    tagline: "More Ventures Coming Soon",
    description:
      "A continuing commitment to building innovative, customer-focused businesses and expanding the Gouranga Technologies LLP ecosystem with care and intent.",
    comingSoon: true,
  },
];

function Ventures() {
  return (
    <section id="ventures" className="py-24 sm:py-32 bg-[color:var(--navy-deep)] text-[color:var(--ivory)]">
      <div className="container-pro">
        <div className="text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-3 text-[color:var(--gold)]">
              <span className="gold-rule" />
              <span className="text-[11px] uppercase tracking-[0.32em]">Our Ventures</span>
              <span className="gold-rule" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-3xl sm:text-5xl tracking-tight">
              A connected ecosystem under one umbrella
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 mx-auto max-w-3xl text-white/75 text-base sm:text-lg leading-relaxed">
              Each venture under Gouranga Technologies LLP is purpose-built to solve a specific
              business need — together they form a holistic, trusted ecosystem.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {VENTURES.map((v, i) => (
            <Reveal key={v.name} delay={i * 100}>
              <article className="group h-full flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm hover:border-[color:var(--gold)]/50 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gold)]">
                    {v.comingSoon ? "Coming Soon" : "Venture"}
                  </span>
                  <span className="grid size-10 place-items-center rounded-full border border-white/15 text-[color:var(--gold)]">
                    {v.comingSoon ? <Sparkles className="size-4" /> : <Building2 className="size-4" />}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-2xl sm:text-3xl">{v.name}</h3>
                <p className="mt-2 text-sm text-[color:var(--gold)]/90">{v.tagline}</p>
                <p className="mt-5 text-sm text-white/75 leading-relaxed flex-1">
                  {v.description}
                </p>
                <div className="mt-8">
                  {v.href ? (
                    <a
                      href={v.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[color:var(--gold)] px-5 py-2.5 text-sm font-medium text-[color:var(--navy-deep)] hover:bg-[color:var(--gold-soft)] transition-colors"
                    >
                      {v.cta} <ArrowUpRight className="size-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/70">
                      Announcement to follow
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const LIFECYCLE = [
  {
    icon: Compass,
    title: "Discover & Establish",
    body: "Business setup, registrations, compliance foundations, and documentation support.",
  },
  {
    icon: Wrench,
    title: "Build & Digitize",
    body: "Brand identity, websites, digital presence, and technology adoption.",
  },
  {
    icon: Workflow,
    title: "Generate & Organize",
    body: "Lead generation, workflows, automation, CRM systems, and operational improvements.",
  },
  {
    icon: TrendingUp,
    title: "Grow & Enable",
    body: "Expansion strategies, financial enablement, operational scalability, and long-term support.",
  },
];

function Lifecycle() {
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container-pro">
        <SectionTitle
          eyebrow="Business Lifecycle Framework"
          title="A structured journey for every business"
          intro="From the first registration to long-term scale — a clear, four-stage framework that guides every engagement."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LIFECYCLE.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <article className="group relative h-full rounded-3xl border border-border bg-card p-7 hover:border-[color:var(--gold)] hover:-translate-y-1 transition-all">
                <span className="absolute right-6 top-6 font-serif text-3xl text-[color:var(--gold)]/40">
                  0{i + 1}
                </span>
                <span className="grid size-12 place-items-center rounded-full bg-[color:var(--navy-deep)] text-[color:var(--gold)]">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-6 font-serif text-xl text-[color:var(--navy-deep)]">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const CAPABILITIES = [
  { icon: Cpu, title: "Business Technology", body: "Modern, dependable technology tailored to how businesses actually operate." },
  { icon: Banknote, title: "Financial Enablement", body: "Structured guidance for funding, banking, and financial readiness." },
  { icon: Lightbulb, title: "Business Advisory", body: "Practical advice on planning, compliance, and strategic decisions." },
  { icon: Palette, title: "Branding & Digital Presence", body: "Cohesive identity, websites, and digital touchpoints that build trust." },
  { icon: Workflow, title: "Business Automation", body: "CRM, workflows, and automation that quietly remove operational friction." },
  { icon: Settings2, title: "Operational Excellence", body: "Processes and systems that help businesses run organised and resilient." },
];

function Capabilities() {
  return (
    <section id="capabilities" className="py-24 sm:py-32 bg-[color:var(--ivory)]">
      <div className="container-pro">
        <SectionTitle
          eyebrow="Core Capabilities"
          title="What we bring to every venture"
          intro="A multidisciplinary capability set, applied with discipline across the ecosystem."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 80}>
              <article className="h-full rounded-3xl border border-border bg-card p-7 hover:shadow-[0_18px_40px_-20px_rgba(11,27,59,0.35)] transition-shadow">
                <span className="grid size-12 place-items-center rounded-2xl bg-[color:var(--navy-deep)] text-[color:var(--gold)]">
                  <c.icon className="size-5" />
                </span>
                <h3 className="mt-6 font-serif text-xl text-[color:var(--navy-deep)]">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY_CHOOSE = [
  { icon: Sparkles, title: "Practical Solutions", body: "Grounded recommendations that fit real-world business realities." },
  { icon: Network, title: "Integrated Business Support", body: "One ecosystem covering finance, advisory, technology, and growth." },
  { icon: ShieldCheck, title: "Professional Guidance", body: "Experienced, accountable counsel at every stage of the business." },
  { icon: Lightbulb, title: "Innovation-Driven Thinking", body: "A bias toward modern tools, smart systems, and better methods." },
  { icon: Handshake, title: "Trust & Transparency", body: "Clear communication and honest delivery — without surprises." },
  { icon: Star, title: "Long-Term Partnerships", body: "We build relationships, not transactions — for the long run." },
];

function WhyChooseUs() {
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container-pro">
        <SectionTitle
          eyebrow="Why Choose Us"
          title={<>Why businesses choose Gouranga Technologies LLP</>}
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <article className="h-full rounded-3xl border border-border bg-card p-7">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[color:var(--gold)]/15 text-[color:var(--gold)]">
                    <f.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-[color:var(--navy-deep)]">{f.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.body}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section id="leadership" className="py-24 sm:py-32 bg-[color:var(--ivory)]">
      <div className="container-pro">
        <SectionTitle eyebrow="Leadership" title="Leadership & Vision" />

        <div className="mt-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md aspect-[4/5] overflow-hidden rounded-3xl border border-[color:var(--gold)]/30 bg-[color:var(--navy-deep)] shadow-[0_30px_80px_-40px_rgba(11,27,59,0.6)]">
              <img
                src={founderImg.url}
                alt="Bhavani Prasad Chittimalla, Founder & Director, Gouranga Technologies LLP"
                width={800}
                height={1000}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-[color:var(--navy-deep)]/85 px-4 py-1.5 text-[10px] uppercase tracking-[0.28em] text-[color:var(--gold)] backdrop-blur">
                <span className="gold-rule" /> Founder
              </span>
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-7">
            <Quote className="size-8 text-[color:var(--gold)]" aria-hidden="true" />
            <blockquote className="mt-5 font-serif text-2xl sm:text-3xl leading-snug tracking-tight text-[color:var(--navy-deep)]">
              “Our vision is to build trusted businesses that create meaningful value through
              technology, financial guidance, innovation, and practical business solutions.
              Every venture under Gouranga Technologies LLP is built with a long-term commitment
              to professionalism, customer success, integrity, and sustainable growth.”
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <span className="gold-rule" />
              <div>
                <p className="font-serif text-xl text-[color:var(--navy-deep)]">
                  Bhavani Prasad Chittimalla
                </p>
                <p className="text-sm text-muted-foreground tracking-wide">
                  Founder &amp; Director
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const COMPANY_INFO = [
  { label: "Company Name", value: "Gouranga Technologies LLP" },
  { label: "LLPIN", value: "ACS-6036" },
  { label: "GSTIN", value: "36ABDFG7544F1ZD" },
  { label: "Trade Name", value: "CredUnique" },
  {
    label: "Directors",
    value: "Bhavani Prasad Chittimalla · Manasa Kumari Chittimalla",
  },
];

function CompanyInfo() {
  return (
    <section className="py-24 sm:py-28 bg-background">
      <div className="container-pro">
        <SectionTitle eyebrow="Company Information" title="Registered entity details" />
        <Reveal delay={120}>
          <div className="mt-12 mx-auto max-w-3xl rounded-3xl border border-border bg-card overflow-hidden">
            <dl className="divide-y divide-border">
              {COMPANY_INFO.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-6 sm:px-8 py-5"
                >
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-2 text-base text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type Action = {
  icon: typeof Phone;
  title: string;
  description: string;
  href: string;
  external?: boolean;
};

const ACTIONS: Action[] = [
  {
    icon: Phone,
    title: "Call Us",
    description: PHONE_DISPLAY,
    href: `tel:${PHONE_TEL}`,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Chat with our team",
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: Mail,
    title: "Email Us",
    description: EMAIL,
    href: MAILTO_URL,
  },
  {
    icon: MapPin,
    title: "View Location",
    description: "Ameerpet, Hyderabad",
    href: MAPS_LINK,
    external: true,
  },
];

function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-[color:var(--navy-deep)] text-[color:var(--ivory)]">
      <div className="container-pro">
        <div className="text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-3 text-[color:var(--gold)]">
              <span className="gold-rule" />
              <span className="text-[11px] uppercase tracking-[0.32em]">Contact</span>
              <span className="gold-rule" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-3xl sm:text-5xl tracking-tight">
              Let's start a conversation
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 mx-auto max-w-2xl text-white/75 text-base sm:text-lg leading-relaxed">
              Reach our team directly. We respond to every enquiry personally. For financial
              advisory services, see our vertical{" "}
              <a
                href="https://credunique.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[color:var(--gold)] underline underline-offset-4 hover:text-[color:var(--gold-soft)] transition-colors"
              >
                CredUnique
              </a>
              .
            </p>
          </Reveal>

        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ACTIONS.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <a
                href={a.href}
                {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 hover:border-[color:var(--gold)]/60 hover:bg-white/[0.07] transition-colors"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-[color:var(--gold)] text-[color:var(--navy-deep)]">
                  <a.icon className="size-5" />
                </span>
                <h3 className="mt-6 font-serif text-xl">{a.title}</h3>
                <p className="mt-2 text-sm text-white/70 break-words">{a.description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[color:var(--gold)]">
                  Open <ArrowUpRight className="size-3.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 h-full">
              <h3 className="font-serif text-2xl">Our Office</h3>
              <p className="mt-1 text-[color:var(--gold)] text-sm">
                Gouranga Technologies LLP
              </p>
              <address className="not-italic mt-6 text-sm leading-7 text-white/80">
                Wellwork<br />
                Plot No. 8-3-323/3, Ground Floor<br />
                Vasavi MPM Grand, Ameerpet<br />
                Hyderabad – 500073<br />
                Telangana, India
              </address>
              <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[color:var(--gold)]">
                Landmark
              </p>
              <p className="mt-1 text-sm text-white/80">Near Metro Pillar No. 1062</p>

              <div className="mt-8 grid gap-3 text-sm">
                <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-3 text-white/85 hover:text-[color:var(--gold)]">
                  <Phone className="size-4 text-[color:var(--gold)]" /> {PHONE_DISPLAY}
                </a>
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 text-white/85 hover:text-[color:var(--gold)]">
                  <Mail className="size-4 text-[color:var(--gold)]" /> {EMAIL}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] h-full min-h-[360px]">
              <iframe
                title="Gouranga Technologies LLP office location"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[360px] border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[color:var(--navy-deep)] text-white/80 border-t border-white/10">
      <div className="container-pro py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={emblem.url}
              alt="Gouranga Technologies LLP"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="font-serif text-lg text-[color:var(--ivory)]">
                Gouranga Technologies
              </p>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gold)]">
                LLP · Holding Company
              </p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-white/65">
            The parent company behind a growing ecosystem of trusted ventures across finance,
            advisory, technology, and business enablement.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Gouranga Technologies LLP is led by founder Bhavani Prasad and operates ventures
            including{" "}
            <a
              href="https://credunique.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[color:var(--gold)] underline underline-offset-4 hover:text-[color:var(--gold-soft)] transition-colors"
            >
              CredUnique
            </a>
            .
          </p>

        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--gold)]">
            Quick Links
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Our Ventures", "#ventures"],
              ["Leadership", "#leadership"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-white/75 hover:text-[color:var(--gold)] transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--gold)]">
            Our Ventures
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href="https://www.credunique.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-[color:var(--gold)]"
              >
                CredUnique <ArrowUpRight className="size-3.5" />
              </a>
            </li>
            <li>
              <a
                href="https://www.bhavaniprasad.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-[color:var(--gold)]"
              >
                BhavaniPrasad.in <ArrowUpRight className="size-3.5" />
              </a>
            </li>
            <li>
              <a
                href="https://bsmartflow.lovable.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-[color:var(--gold)]"
              >
                Business SmartFlow <ArrowUpRight className="size-3.5" />
              </a>
            </li>
            <li className="text-white/55">Future Ventures</li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--gold)]">
            Registered Entity
          </p>
          <ul className="mt-5 space-y-2 text-sm text-white/75">
            <li>Gouranga Technologies LLP</li>
            <li>LLPIN: ACS-6036</li>
            <li>GSTIN: 36ABDFG7544F1ZD</li>
            <li>Trade Name: CredUnique</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-pro py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>© 2026 Gouranga Technologies LLP. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[color:var(--gold)] transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[color:var(--gold)] transition-colors">
              Terms
            </Link>
            <span className="text-[color:var(--gold)]/80 tracking-wide">
              Building Businesses. Enabling Growth.
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Philosophy />
        <WhyWeExist />
        <Ventures />
        <Lifecycle />
        <Capabilities />
        <WhyChooseUs />
        <Leadership />
        <CompanyInfo />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
