import { createFileRoute } from "@tanstack/react-router";

import { ToolFallback } from "@/components/site/ToolFallback";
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
  notFoundComponent: ToolFallback,
  errorComponent: ToolFallback,
});

function ClientToolPage() {
  const result = Route.useLoaderData();

  if (result.status !== "ok") return <ToolFallback />;

  return (
    <iframe
      src={result.tool.scriptUrl}
      title={result.tool.fullName}
      className="fixed inset-0 h-full w-full border-0"
      allow="clipboard-read; clipboard-write"
    />
  );
}
