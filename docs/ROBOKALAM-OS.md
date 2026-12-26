# The website and Robokalam OS

robokalam.com is the front door: it explains Robokalam and helps people decide.
**Robokalam OS (os.robokalam.in) is the system of record** for every lead, learner,
booking, payment and certificate. With OS mode on (the default), the website keeps
no data of its own and needs no database.

## What goes where

| On the website | Goes to the OS as |
|---|---|
| Learner door form, parent questions on the contact form (with a phone) | a **CRM lead** via the public enquiry endpoint, with a counsellor assigned round-robin and the day 1/3/7 follow-ups (`POST /api/public/demo/rk/enquire`). The website doesn't ask for the child's name, so the lead says "Child of ‹parent›" and the age band becomes an approximate grade; the counsellor corrects it on the call. |
| School demo form, Lab Planner, Kalamite application, other contact-form topics, newsletter | a **contact** labelled `website` + `school` / `kalamite` / `contact` / `newsletter` (when there is a phone), and a custom event **`website_enquiry`** carrying every field (`POST /api/v1/contacts`, `POST /api/v1/events`). Needs `OS_API_KEY`. |
| Free Build Session, Courses | live workshop dates, prices and seats from the OS; **Book a seat** opens `os.robokalam.in/book-demo/rk` (payment, confirmation and the parent's manage link happen there) |
| Login (header, `/login`, the three doors, everything under `/app`) | the OS sign-in page |
| Validate a certificate, certificate links | `os.robokalam.in/verify/‹code›` |
| Events | the OS's public events for `rk`; each event opens its OS sign-up page |

Every enquiry carries where it came from: `source` is `website:‹door› ‹page›` and
`campaign` is the page's `utm_campaign` (or `utm_source`), so the OS's funnel and
attribution reports show which pages bring families.

If the OS can't be reached, the visitor is told to try again or to WhatsApp
+91 94915 84580 / email info@robokalam.com. Nothing is silently dropped.

## Settings (Hostinger → Environment variables, then Redeploy)

| Setting | Value |
|---|---|
| `OS_URL` | `https://os.robokalam.in` (default). `off` switches OS mode off and brings back the website's own database flows. |
| `OS_ORG` | `rk` (default): the organization's slug, as in `/book-demo/rk` |
| `OS_API_KEY` | a key from the OS, see below |

### Make the API key (once)

1. In the OS, go to **WhatsApp Engage → Developers → API keys**.
2. Create a key named "robokalam.com website" with **contacts:write** and **events:write** only.
3. Paste it into Hostinger as `OS_API_KEY` and click **Redeploy**.

Until the key is set, parent enquiries, bookings, sign-in, certificates and events
all work; school, Kalamite, contact-form (non-parent) and newsletter enquiries ask
the visitor to WhatsApp or email instead.

### Turn website enquiries into tasks (recommended, in the OS)

In **WhatsApp Engage → Workflows**, create a workflow with the trigger
*A custom event* named `website_enquiry`, and for example:

- `kind` is `school`: assign to the schools team and e-mail them the details;
- `kind` is `kalamite`: assign to the Kalamite coordinator;
- `kind` is `newsletter`: add the `newsletter` label (send only with consent).

## Health check

In OS mode, `/api/health` is `{ ok, os }`: 200 when the OS answers, 503 when not.

## Tests

The test suite runs with `OS_URL=off` (see `scripts/test.env`) so the website's own
flows stay covered, and `tests/logic/os.spec.ts` checks exactly what the website
sends to the OS against a fake OS. Build for tests with the test settings loaded:

```bash
set -a; . scripts/test.env; set +a; npm run build
```
