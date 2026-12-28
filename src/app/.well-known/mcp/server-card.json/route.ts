import { MCP_SERVER, toolList } from "@/lib/agent/tools";
import { SITE } from "@/lib/site";

/** MCP Server Card (SEP-1649): tells agents where the /mcp endpoint is and what it offers. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(
    {
      name: MCP_SERVER.name,
      title: MCP_SERVER.title,
      version: MCP_SERVER.version,
      description: MCP_SERVER.description,
      serverInfo: { name: MCP_SERVER.name, title: MCP_SERVER.title, version: MCP_SERVER.version },
      websiteUrl: SITE.url,
      url: `${SITE.url}/mcp`,
      transport: { type: "streamable-http", endpoint: "/mcp" },
      authentication: { required: false },
      capabilities: { tools: {} },
      tools: toolList,
    },
    { headers: { "cache-control": "public, max-age=3600", "access-control-allow-origin": "*" } },
  );
}
