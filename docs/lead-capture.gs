/**
 * CNC Intelligence — AI adoption check: email capture.
 *
 * Paste into a Google Apps Script project attached to a Google Sheet
 * (Extensions → Apps Script), set OWNER_EMAIL, then Deploy → New deployment →
 * Web app (Execute as: Me, Who has access: Anyone). See docs/lead-capture.md.
 */

const OWNER_EMAIL = "you@example.com"; // where new-lead notifications go
const SHEET_NAME = "Leads";
const FROM_NAME = "CNC Intelligence";
const SITE = "https://cncintelligence.my";

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const email = String(d.email || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out({ ok: false });

    // Simple flood guard: one report per email address every 10 minutes.
    const cache = CacheService.getScriptCache();
    if (cache.get(email)) return out({ ok: true });
    cache.put(email, "1", 600);

    const sheet = getSheet();
    const a = d.areas || {};
    sheet.appendRow([
      new Date(), email, clip(d.company), clip(d.industry), clip(d.size), clip(d.stage),
      a.data, a.process, a.people, a.tools,
      (d.opportunities || []).join(", "), clip(d.hours), clip(d.goal), clip(d.story, 2000),
    ]);

    MailApp.sendEmail({
      to: email,
      name: FROM_NAME,
      replyTo: OWNER_EMAIL,
      subject: "Your AI adoption report",
      htmlBody: reportHtml(d),
    });
    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: "New AI adoption check: " + (d.company || email) + " (" + d.stage + ")",
      body: "Email: " + email + "\nCompany: " + (d.company || "-") + "\n\n" + clip(d.summary, 4000),
    });
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  }
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow([
      "Time", "Email", "Company", "Industry", "Size", "Stage",
      "Data %", "Processes %", "People %", "Tools %",
      "Opportunities", "Hours a week", "Goal", "In their words",
    ]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function reportHtml(d) {
  const a = d.areas || {};
  const bar = (name, v) =>
    '<tr><td style="padding:6px 12px 6px 0;font-weight:600">' + name + "</td><td style=\"padding:6px 0;width:100%\">" +
    (v === null || v === undefined
      ? '<span style="color:#4d5966">Not sure: we\'ll check this in your audit</span>'
      : '<div style="background:#cdd4da;border-radius:4px;height:8px"><div style="background:#00705d;border-radius:4px;height:8px;width:' +
        Math.max(6, v) + '%"></div></div>') +
    "</td></tr>";
  const opps = (d.opportunities || []).map((o) => "<li>" + esc(o) + "</li>").join("");
  return (
    '<div style="font-family:Arial,sans-serif;color:#17212b;max-width:560px;margin:auto">' +
    '<p style="font-size:12px;letter-spacing:2px;color:#4d5966">YOUR AI ADOPTION REPORT</p>' +
    '<h1 style="font-family:Georgia,serif;font-weight:400;font-size:34px;margin:8px 0">' + esc(d.stage) + "</h1>" +
    '<table style="width:100%;border-collapse:collapse;margin:20px 0">' +
    bar("Data", a.data) + bar("Processes", a.process) + bar("People", a.people) + bar("Tools", a.tools) +
    "</table>" +
    (opps ? "<h2 style=\"font-size:16px\">Your best first AI projects</h2><ol>" + opps + "</ol>" : "") +
    (d.tip ? "<h2 style=\"font-size:16px\">One thing to do this week</h2><p>" + esc(d.tip) + "</p>" : "") +
    '<p style="margin-top:28px">Want us to look at it properly? Book a free 45-minute AI audit: just reply to this email, or message us on WhatsApp from <a href="' +
    SITE + '">' + SITE.replace("https://", "") + "</a>.</p>" +
    '<p style="color:#4d5966;font-size:12px;margin-top:28px">This is a self-assessment based only on your answers. CNC Intelligence, Johor Bahru, Malaysia.</p>' +
    "</div>"
  );
}

function clip(v, n) {
  return String(v == null ? "" : v).slice(0, n || 200);
}
function esc(v) {
  return clip(v, 2000).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
