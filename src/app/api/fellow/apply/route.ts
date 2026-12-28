import { z } from "zod";
import { body, handler, ok, requireAccount, limit } from "@/lib/api";
import { apply } from "@/lib/fellows/core";
import { osEnabled, osHasKey, osWebsiteEnquiry } from "@/lib/os";

const W = z.enum(["robotics", "iot", "ai", "finlit", "space", "coding"]);
export const POST = handler(async (req) => {
  limit(req, "fellow-apply", 10, 60 * 60_000);
  const a = await requireAccount();
  const b = await body(req, z.object({
    fullName: z.string().trim().min(2).max(80), college: z.string().trim().min(2).max(120), course: z.string().trim().min(2).max(80),
    year: z.enum(["1", "2", "3", "4", "5", "PG", "Graduated"]), collegeEmail: z.string().trim().email().optional().or(z.literal("")),
    worlds: z.array(W).min(1, "Pick at least one world"), languages: z.array(z.enum(["en", "te", "hi"])).min(1),
    hoursPerWeek: z.coerce.number().int().min(1).max(40), city: z.string().trim().min(2).max(60),
    ageConfirmed: z.literal(true, { message: "Kalamites must be 18 or older" }),
    ref: z.string().trim().regex(/^[A-Za-z0-9]{4,12}$/).optional().or(z.literal("").transform(() => undefined)),
  }));
  const r = await apply(a, b);
  // Keep the OS CRM in the loop (the Kalamite team's workflows start there). Best effort: the application is already saved.
  if (osEnabled() && osHasKey()) {
    await osWebsiteEnquiry({ kind: "kalamite", name: b.fullName, phone: a.phone, email: b.collegeEmail || null, city: b.city,
      data: { college: b.college, course: b.course, year: b.year, worlds: b.worlds.join(", "), hours_per_week: b.hoursPerWeek, via: "website portal" } }).catch(() => undefined);
  }
  return ok(r);
});
