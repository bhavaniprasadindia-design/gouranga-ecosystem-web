import { createServerFn } from "@tanstack/react-start";

export type ToolEntry = {
  shortName: string;
  scriptUrl: string;
  fullName: string;
};

const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/1p9QcizDFSz_GjTNNlWdqcEcLO4ex4ZPLCOmy-0ZyngA/export?format=csv";

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

export const lookupClientTool = createServerFn({ method: "GET" })
  .inputValidator((data: { client: string }) => ({
    client: String(data?.client ?? "").trim(),
  }))
  .handler(async ({ data }): Promise<{ status: "ok"; tool: ToolEntry } | { status: "not-found" } | { status: "error" }> => {
    if (!data.client) return { status: "not-found" };

    try {
      const response = await fetch(SHEET_CSV_URL, { redirect: "follow" });
      if (!response.ok) return { status: "error" };

      const body = await response.text();
      // A private/unshared sheet returns a Google sign-in HTML page instead of CSV.
      if (body.trimStart().startsWith("<")) return { status: "error" };

      const rows = parseCsv(body);
      if (rows.length < 2) return { status: "error" };

      const headers = rows[0].map((h) => h.trim().toLowerCase());
      const shortNameIdx = headers.indexOf("client short name");
      const scriptUrlIdx = headers.indexOf("apps script link");
      const fullNameIdx = headers.indexOf("client full name");

      if (shortNameIdx === -1 || scriptUrlIdx === -1) return { status: "error" };

      const target = data.client.toLowerCase();
      for (const row of rows.slice(1)) {
        const shortName = (row[shortNameIdx] ?? "").trim();
        const scriptUrl = (row[scriptUrlIdx] ?? "").trim();
        const fullName = fullNameIdx !== -1 ? (row[fullNameIdx] ?? "").trim() : "";
        if (shortName.toLowerCase() === target && scriptUrl) {
          return {
            status: "ok",
            tool: { shortName, scriptUrl, fullName: fullName || shortName },
          };
        }
      }
      return { status: "not-found" };
    } catch {
      return { status: "error" };
    }
  });
