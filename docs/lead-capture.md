# Email capture for the AI adoption check

The site is static (GitHub Pages), so it can't store emails itself. The "Email me the
report" form posts to a free Google Apps Script web app that:

1. adds a row to a Google Sheet you own (email, company, answers, stage),
2. emails the visitor their report from your Google account,
3. emails you a notification with their summary.

Until it is set up, the form stays hidden and visitors send their report on WhatsApp.

## Setup (about 10 minutes)

1. Create a new Google Sheet, for example "AI adoption check leads".
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste in
   everything from `docs/lead-capture.gs`.
3. Change `OWNER_EMAIL` at the top to the address that should receive notifications.
4. Click **Deploy → New deployment**, choose type **Web app**, set
   *Execute as*: **Me** and *Who has access*: **Anyone**, then **Deploy**.
   Approve the permissions Google asks for (Sheets and sending email).
5. Copy the **Web app URL** (it ends in `/exec`).
6. In GitHub: **Settings → Secrets and variables → Actions → Variables → New repository
   variable**. Name: `NEXT_PUBLIC_LEAD_ENDPOINT`, value: the URL from step 5.
7. Re-run the deploy workflow (or push any change). The form now appears under the report.

## Notes

- Google limits free accounts to about 100 emails a day (1,500 on Google Workspace).
- The web app URL is public by design; the script only accepts valid emails, and sends at
  most one report per address every 10 minutes. The form also has a hidden spam trap.
- If you change the script later, use **Deploy → Manage deployments → Edit → New version**
  so the URL stays the same.
- The privacy policy already mentions this. Keep the sheet private.
