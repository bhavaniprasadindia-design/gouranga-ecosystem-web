import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  type ErrorComponentProps,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import emblem from "../assets/gouranga-emblem.png.asset.json";
import { reportLovableError } from "../lib/lovable-error-reporting";

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Gouranga Technologies LLP",
  alternateName: "Gouranga Technologies",
  url: "https://gourangatechnologies.com",
  logo: emblem.url,
  description:
    "Gouranga Technologies LLP is the parent company behind a growing ecosystem of ventures focused on financial guidance, business advisory, technology, and business enablement.",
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
  sameAs: [
    "https://credunique.com",
    "https://bhavaniprasad.in",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Wellwork, Plot No. 8-3-323/3, Ground Floor, Vasavi MPM Grand, Ameerpet",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500073",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-99494-62001",
    contactType: "customer service",
    email: "connect@gourangatechnologies.com",
    areaServed: "IN",
    availableLanguage: ["en", "hi", "te"],
  },
};


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0B1B3B" },
      { name: "google-site-verification", content: "FYuljGq0I4_kZJEjDPHE0OxP4I7kuJ9eXwv2aGv2XDI" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Gouranga Technologies LLP" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Gouranga Technologies LLP" },
      { property: "og:title", content: "Gouranga Technologies LLP" },
      { name: "twitter:title", content: "Gouranga Technologies LLP" },
      { name: "description", content: "Building businesses through technology, financial guidance, business advisory, and innovation. Parent company behind CredUnique, BhavaniPrasad.in, and Business SmartFlow." },
      { property: "og:description", content: "Building businesses through technology, financial guidance, business advisory, and innovation. Parent company behind CredUnique, BhavaniPrasad.in, and Business SmartFlow." },
      { name: "twitter:description", content: "Building businesses through technology, financial guidance, business advisory, and innovation. Parent company behind CredUnique, BhavaniPrasad.in, and Business SmartFlow." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/eXIShOo7SPXZLLCrkIAPqhflWD22/social-images/social-1782731282113-Gouranga_Social_image.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/eXIShOo7SPXZLLCrkIAPqhflWD22/social-images/social-1782731282113-Gouranga_Social_image.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: emblem.url },
      { rel: "apple-touch-icon", href: emblem.url },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(ORG_JSONLD),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
