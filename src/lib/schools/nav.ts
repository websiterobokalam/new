import { system } from "@/lib/db";
import type { Staff } from "./core";

/**
 * Numbers for the School portal menu: open hardware tickets for the school and, for a trainer,
 * classes from the last week still waiting for attendance. A count that can't be read just isn't shown.
 */
export async function schoolCounts(staff: Staff): Promise<Partial<Record<string, number>>> {
  const out: Partial<Record<string, number>> = {};
  await system(async (c) => {
    try {
      out.tickets = Number((await c.query("SELECT COUNT(*) AS n FROM hardware_tickets WHERE school_id = $1 AND status NOT IN ('resolved','closed')", [staff.schoolId])).rows[0]?.n ?? 0);
    } catch { /* leave it out */ }
    if (staff.role === "trainer") {
      try {
        out.home = Number((await c.query(
          `SELECT COUNT(*) AS n FROM class_sessions cs JOIN school_classes k ON k.id = cs.class_id
           WHERE k.trainer_account_id = $1 AND cs.status = 'planned' AND cs.starts_at <= $2 AND cs.starts_at > $3`,
          [staff.accountId, new Date(), new Date(Date.now() - 7 * 86_400_000)],
        )).rows[0]?.n ?? 0);
      } catch { /* leave it out */ }
    }
  }).catch(() => undefined);
  return out;
}
