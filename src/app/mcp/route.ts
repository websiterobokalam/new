import { limit, HttpError } from "@/lib/api";
import { callTool, MCP_SERVER, toolList } from "@/lib/agent/tools";

/**
 * /mcp: a public, read-only MCP server (Streamable HTTP, stateless, plain JSON
 * replies). It is advertised at /.well-known/mcp/server-card.json.
 */
export const dynamic = "force-dynamic";

const VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
const MAX_BODY = 16_384;

const reply = (id: string | number | null, rest: object, status = 200) => Response.json({ jsonrpc: "2.0", id, ...rest }, { status, headers: { "cache-control": "no-store" } });
const error = (id: string | number | null, code: number, message: string, status = 200) => reply(id, { error: { code, message } }, status);

export async function POST(req: Request) {
  try {
    limit(req, "mcp", 60, 60_000);
  } catch (e) {
    if (e instanceof HttpError) return error(null, -32000, e.message, e.status);
    throw e;
  }
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return error(null, -32600, "Request too large", 413);
  const raw = await req.text();
  if (raw.length > MAX_BODY) return error(null, -32600, "Request too large", 413);

  let msg: unknown;
  try {
    msg = JSON.parse(raw);
  } catch {
    return error(null, -32700, "Parse error", 400);
  }
  if (!msg || typeof msg !== "object" || Array.isArray(msg)) return error(null, -32600, "Send one JSON-RPC message per request", 400);
  const { id, method, params } = msg as { id?: unknown; method?: unknown; params?: Record<string, unknown> };
  if (typeof method !== "string") return error(null, -32600, "Invalid request", 400);
  // Notifications carry no id and get no reply.
  if (id === undefined) return new Response(null, { status: 202 });
  if (typeof id !== "string" && typeof id !== "number") return error(null, -32600, "Invalid request", 400);

  switch (method) {
    case "initialize": {
      const asked = params?.protocolVersion;
      return reply(id, {
        result: {
          protocolVersion: typeof asked === "string" && VERSIONS.includes(asked) ? asked : VERSIONS[0],
          capabilities: { tools: {} },
          serverInfo: { name: MCP_SERVER.name, title: MCP_SERVER.title, version: MCP_SERVER.version },
          instructions: MCP_SERVER.description,
        },
      });
    }
    case "ping":
      return reply(id, { result: {} });
    case "tools/list":
      return reply(id, { result: { tools: toolList.map((t) => ({ ...t, annotations: { readOnlyHint: true, openWorldHint: false } })) } });
    case "tools/call": {
      const name = String(params?.name ?? "");
      const result = callTool(name, params?.arguments);
      return result ? reply(id, { result }) : error(id, -32602, `Unknown tool: ${name.slice(0, 80)}`);
    }
    default:
      return error(id, -32601, "Method not found");
  }
}

/** No server-initiated stream and no sessions to end. */
const notAllowed = () => new Response(null, { status: 405, headers: { allow: "POST" } });
export { notAllowed as GET, notAllowed as DELETE };
