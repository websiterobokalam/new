import { schoolContext, ist } from "@/lib/schools/context";
import { system } from "@/lib/db";
import { JsonForm } from "@/components/app/JsonForm";
import { Empty, PageHead, SectionHead } from "@/components/app/PageParts";
import { maskContact } from "@/lib/auth/mask";

export const metadata = { title: "Staff" };


export default async function SchoolStaff() {
  const { staff, account } = await schoolContext("/app/school/staff", "school_admin");
  const people = await system(async (c) => (await c.query(
    "SELECT st.account_id, st.display_name, st.role, st.added_at, a.phone_e164, a.login_email FROM school_staff st JOIN accounts a ON a.id = st.account_id WHERE st.school_id = $1 AND st.removed_at IS NULL ORDER BY st.role, st.display_name",
    [staff.schoolId],
  )).rows);

  return (
    <section className="py-6 sm:py-10">
      <div className="wrap grid gap-8 [&>*]:min-w-0">
        <PageHead icon="users" accent="k-teal" eyebrow="People" title="Staff"><p>Only people on this list can sign in at the school door. Removing someone signs them out at once.</p></PageHead>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <section className="card p-6" aria-labelledby="add-h">
            <SectionHead id="add-h" className="mb-4" icon="user" accent="k-green" title="Add someone" hint="Add a trainer or another admin. They sign in with their email; no password." />
            <JsonForm url="/api/school/staff" submit="Add to staff" done="Added. They can sign in now." fields={[
              { name: "name", label: "Full name" },
              { name: "email", label: "Email", type: "email", hint: "They sign in with a one-time code sent to this email" },
              { name: "phone", label: "Mobile number (optional)", type: "text", optional: true, hint: "For sign-in by SMS later" },
              { name: "role", label: "Role", type: "select", options: [["trainer", "Trainer or lab instructor"], ["school_admin", "School admin"]] },
            ]} />
          </section>
          <section aria-labelledby="list-h">
            <SectionHead id="list-h" icon="users" accent="k-blue" title="On the list" hint="Everyone who can sign in for your school today." />
            <ul className="mt-4 grid gap-3">
              {people.map((p) => (
                <li key={p.account_id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
                  <span><strong className="text-heading">{p.display_name}</strong> · {p.role === "school_admin" ? "School admin" : "Trainer"} · {maskContact(p.login_email ?? p.phone_e164)} · since {ist(p.added_at, { day: "numeric", month: "short", year: "numeric" })}</span>
                  {p.account_id !== account.id && <JsonForm compact tone="danger" url="/api/school/staff/remove" fixed={{ accountId: p.account_id }} submit={`Remove ${p.display_name}`} done="Removed" fields={[]} />}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
