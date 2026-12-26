import { osDemoSlots, osLinks } from "@/lib/os";

const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const grades = (a: number | null, b: number | null) => (a && b ? (a === 1 && b === 12 ? "All school grades" : `Grades ${a}–${b}`) : null);

/**
 * Upcoming demo workshops, read live from Robokalam OS. Booking, payment and
 * the parent's confirmation all happen on the OS booking page.
 */
export async function OsWorkshops({ medium, heading = "Upcoming workshops", lede }: { medium: string; heading?: string; lede?: string }) {
  const d = await osDemoSlots();
  const book = osLinks.bookDemo(medium);
  return (
    <section aria-labelledby="ws-h" className="grid gap-6">
      <div className="max-w-3xl">
        <h2 id="ws-h" className="display-md">{heading}</h2>
        {lede && <p className="lede mt-3">{lede}</p>}
      </div>
      {d && d.slots.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {d.slots.map((s) => (
            <li key={s.id} className="solution-card flex flex-col p-6">
              <p className="eyebrow !text-xs">{s.online ? "Online" : s.location ?? "In person"}</p>
              <h3 className="mt-2 text-lg font-semibold text-heading">{s.title}</h3>
              <p className="mt-1 text-muted">{when(s.starts_at)}</p>
              <p className="mt-1 text-sm text-muted">{[grades(s.grade_min, s.grade_max), `${s.seats_left} seat${s.seats_left === 1 ? "" : "s"} left`].filter(Boolean).join(" · ")}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <span className="text-lg font-bold text-heading">{s.price > 0 ? `₹${s.price}` : "Free"}</span>
                <a href={book} className="btn btn-primary !min-h-10">Book a seat</a>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-line px-5 py-4 text-muted">
          {d ? "New workshop dates are being added. " : "Workshop dates are loading slowly right now. "}
          <a className="font-semibold text-link underline" href={book}>See all dates and book</a>
          {d?.whatsapp ? <>, or WhatsApp us on {d.whatsapp}.</> : "."}
        </p>
      )}
      <p className="text-sm text-muted">Booking, payment and your confirmation happen on Robokalam OS, where your child&apos;s classes and progress live.</p>
    </section>
  );
}
