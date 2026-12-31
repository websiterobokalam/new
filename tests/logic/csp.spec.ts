import { test, expect } from "@playwright/test";
// @ts-expect-error plain JavaScript module shared with next.config.mjs
import { buildCsp, hotjarId, resolveHotjarId } from "../../csp.mjs";

const dir = (csp: string, name: string) => csp.split("; ").find((d) => d.startsWith(name + " ")) ?? "";

test("without a Hotjar Site ID, Hotjar is blocked like every other tracker", () => {
  expect(buildCsp({ hotjar: false })).not.toMatch(/hotjar/);
});

test("with a Hotjar Site ID, only Hotjar's own hosts are added; Meta and others stay blocked", () => {
  const csp = buildCsp({ hotjar: true });
  expect(dir(csp, "script-src")).toContain("https://*.hotjar.com");
  for (const h of ["https://*.hotjar.com", "https://*.hotjar.io", "wss://*.hotjar.com"]) expect(dir(csp, "connect-src")).toContain(h);
  expect(csp).not.toMatch(/facebook|fbcdn|clarity\.ms|doubleclick|(^|\s)\*(\s|;|$)|https:(\s|;|$)/);
  expect(dir(csp, "default-src")).toBe("default-src 'self'");
});

test("Hotjar Site ID must be digits only", () => {
  expect(hotjarId("1234567")).toBe("1234567");
  expect(hotjarId(" 1234567 ")).toBe("1234567");
  for (const bad of ["", "abc", "123", "12345678901", "1234567<script>", undefined]) expect(hotjarId(bad)).toBeUndefined();
});

test("Robokalam's Hotjar Site ID is the default; \"off\" switches it off", () => {
  expect(resolveHotjarId(undefined)).toBe("1939643");
  expect(resolveHotjarId("off")).toBeUndefined();
  expect(resolveHotjarId("7654321")).toBe("7654321");
});
