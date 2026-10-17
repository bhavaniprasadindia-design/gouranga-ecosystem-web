import { createFileRoute } from "@tanstack/react-router";

import { lookupClientTool } from "@/lib/tools-directory.functions";

export const Route = createFileRoute("/tools/$client")({
  loader: ({ params }) => lookupClientTool({ data: { client: params.client } }),
  head: ({ loaderData }) => {
    const title =
      loaderData && loaderData.status === "ok" ? loaderData.tool.fullName : "Tool | Gouranga Technologies";
    return {
      meta: [
        { title },
        { name: "description", content: "Secure client tool provided by Gouranga Technologies LLP." },
        { name: "robots", content: "noindex, nofollow" },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: "Secure client tool provided by Gouranga Technologies LLP.",
        },
      ],
    };
  },
  component: ClientToolPage,
  notFoundComponent: () => <FallbackMessage />,
  errorComponent: () => <FallbackMessage />,
});

function FallbackMessage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6 text-center">
      <p className="max-w-md text-base text-muted-foreground">
        Tool not found. Please check the link or contact Gouranga Technologies.
      </p>
    </div>
  );
}

function ClientToolPage() {
  const result = Route.useLoaderData();

  if (result.status !== "ok") return <FallbackMessage />;

  return (
    <iframe
      src={result.tool.scriptUrl}
      title={result.tool.fullName}
      className="fixed inset-0 h-full w-full border-0"
      allow="clipboard-read; clipboard-write"
    />
  );
}
