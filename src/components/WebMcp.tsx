"use client";

import { useEffect } from "react";
import type { ToolInfo } from "@/lib/agent/tools";

type ModelContext = {
  registerTool: (tool: ToolInfo & { annotations?: object; execute: (args: unknown) => Promise<unknown> }, options?: { signal?: AbortSignal }) => unknown;
};

async function call(name: string, args: unknown) {
  const r = await fetch("/mcp", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args ?? {} } }),
  });
  const msg = await r.json();
  if (msg.error) throw new Error(msg.error.message);
  return msg.result;
}

/** Registers the site's read-only tools with in-browser AI agents (WebMCP). Does nothing in browsers without it. */
export function WebMcp({ tools }: { tools: ToolInfo[] }) {
  useEffect(() => {
    const ctx = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!ctx?.registerTool) return;
    const stop = new AbortController();
    for (const t of tools) {
      // An experimental browser API: a refusal must never break the page.
      try {
        Promise.resolve(ctx.registerTool({ ...t, annotations: { readOnlyHint: true }, execute: (args) => call(t.name, args) }, { signal: stop.signal })).catch(() => {});
      } catch {}
    }
    return () => stop.abort();
  }, [tools]);
  return null;
}
