import { system } from "@/lib/db";
import type { OpsCounts, OpsKey } from "./sections";

/**
 * How many things are waiting in each queue. One read per queue; a queue that can't be counted
 * just shows no number, so the menu never fails because of a count.
 */
export async function opsCounts(): Promise<OpsCounts> {
  const q: [OpsKey, string][] = [
    ["tickets", "SELECT COUNT(*) AS n FROM hardware_tickets WHERE status NOT IN ('resolved','closed')"],
    ["fellows", "SELECT COUNT(DISTINCT fellow_id) AS n FROM vetting_steps WHERE status = 'submitted'"],
    ["courses", "SELECT COUNT(*) AS n FROM course_drafts WHERE status = 'submitted'"],
    ["quality", "SELECT COUNT(*) AS n FROM quality_flags WHERE status = 'open'"],
    ["cases", "SELECT (SELECT COUNT(*) FROM disputes WHERE status <> 'resolved') + (SELECT COUNT(*) FROM removal_cases WHERE status = 'notice') AS n"],
    ["enquiries", "SELECT COUNT(*) AS n FROM enquiries WHERE status = 'open'"],
    ["home", "SELECT COUNT(*) AS n FROM refund_requests WHERE status = 'requested'"],
  ];
  const out: OpsCounts = {};
  await system(async (c) => {
    for (const [k, sql] of q) {
      try { out[k] = Number((await c.query(sql)).rows[0]?.n ?? 0); } catch { /* leave it out */ }
    }
  }).catch(() => undefined);
  return out;
}
