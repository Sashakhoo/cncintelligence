# Email capture for the AI adoption check

The site is static (GitHub Pages), so it can't store emails itself. The "Email me the
report" form asks for name, position, company, phone and email, then posts to a free
Google Apps Script web app that:

1. adds a row to a Google Sheet you own (contact details, answers, stage),
2. emails the visitor a detailed report from your Google account,
3. emails sashakhoo@codencode.my a lead notification: name, position, company, phone
   (tap to WhatsApp) and email at the top, then their report and every answer.
   Hitting Reply answers the visitor directly.

Until it is set up, the form stays hidden and visitors send their report on WhatsApp.

## Setup (about 10 minutes)

1. Create a new Google Sheet, for example "AI adoption check leads".
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste in
   everything from `docs/lead-capture.gs`.
3. `OWNER_EMAIL` at the top is set to sashakhoo@codencode.my. Change it if leads should go elsewhere.
   Sign in with the Google account that should send the emails (the visitor sees it as the sender).
4. Click **Deploy → New deployment**, choose type **Web app**, set
   _Execute as_: **Me** and _Who has access_: **Anyone**, then **Deploy**.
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
