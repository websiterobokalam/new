import { expect, test } from "@playwright/test";

/** What AI agents see: Content-Signal, Markdown, Link header, the MCP server and its card, and WebMCP. */
test.skip(({ isMobile }) => isMobile, "same responses on every screen; checked once");

test("robots.txt states how content may be used", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toMatch(/^Content-Signal: search=yes, ai-train=no$/m);
});

test("home page is Markdown when asked for, HTML otherwise, and links to its alternates", async ({ request }) => {
  const md = await request.get("/", { headers: { accept: "text/markdown, text/plain;q=0.5" } });
  expect(md.headers()["content-type"]).toContain("text/markdown");
  expect((await md.text()).startsWith("# Robokalam")).toBe(true);
  const html = await request.get("/", { headers: { accept: "text/html,*/*;q=0.8" } });
  expect(html.headers()["content-type"]).toContain("text/html");
  // Both live at "/", so a shared cache must never store the Markdown one.
  expect(md.headers()["cache-control"]).toContain("no-store");
  expect(html.headers()["link"]).toContain("</llms.txt>");
});

test("the server card points at a working MCP server", async ({ request }) => {
  const res = await request.get("/.well-known/mcp/server-card.json");
  expect(res.status()).toBe(200);
  const card = await res.json();
  expect(card).toMatchObject({ name: "robokalam", version: expect.any(String), capabilities: { tools: {} } });
  const rpc = async (method: string, params: object = {}) => (await request.post(card.transport.endpoint, { data: { jsonrpc: "2.0", id: 1, method, params } })).json();
  expect((await rpc("initialize", { protocolVersion: "2025-06-18" })).result.protocolVersion).toBe("2025-06-18");
  expect((await rpc("tools/list")).result.tools.map((t: { name: string }) => t.name)).toEqual(card.tools.map((t: { name: string }) => t.name));
  const found = await rpc("tools/call", { name: "search_site", arguments: { query: "robotics classes in Warangal" } });
  expect(JSON.stringify(found.result.structuredContent.results)).toContain("/locations/warangal");
  const young = await rpc("tools/call", { name: "list_programmes", arguments: { age: 6 } });
  for (const p of young.result.structuredContent.programmes) expect(p.startingAge ?? 0).toBeLessThanOrEqual(6);
  expect((await rpc("tools/call", { name: "search_site", arguments: {} })).result.isError).toBe(true);
  expect((await rpc("tools/call", { name: "nope" })).error.code).toBe(-32602);
  expect((await rpc("nope")).error.code).toBe(-32601);
  expect((await request.post("/mcp", { data: { jsonrpc: "2.0", method: "notifications/initialized" } })).status()).toBe(202);
  expect((await request.get("/mcp")).status()).toBe(405);
});

test("WebMCP tools are registered on page load and run", async ({ page }) => {
  await page.addInitScript(() => {
    const tools: { name: string; execute: (a: unknown) => Promise<unknown> }[] = [];
    Object.assign(window, { __tools: tools });
    Object.defineProperty(navigator, "modelContext", { value: { registerTool: (t: (typeof tools)[number]) => { tools.push(t); } }, configurable: true });
  });
  await page.goto("/");
  type W = { __tools: { name: string; execute: (a: unknown) => Promise<{ structuredContent: { email: string } }> }[] };
  await expect.poll(() => page.evaluate(() => (window as unknown as W).__tools.map((t) => t.name))).toEqual(["search_site", "list_programmes", "get_contact_details"]);
  const contact = await page.evaluate(() => (window as unknown as W).__tools[2].execute({}));
  expect(contact.structuredContent.email).toBe("info@robokalam.com");
});
