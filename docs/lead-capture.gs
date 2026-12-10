/**
 * CNC Intelligence: AI adoption check, email capture.
 *
 * Paste into a Google Apps Script project attached to a Google Sheet
 * (Extensions → Apps Script), then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). See docs/lead-capture.md.
 */

const OWNER_EMAIL = "sashakhoo@codencode.my"; // receives every new lead
const SHEET_NAME = "Leads";
const FROM_NAME = "CNC Intelligence";
const SITE = "https://cncintelligence.my";

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const email = clip(d.email).trim();
    const phone = clip(d.phone).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out({ ok: false });
    if (!clip(d.name).trim() || !clip(d.company).trim() || phone.replace(/\D/g, "").length < 8) {
      return out({ ok: false });
    }

    // Flood guard: one report per email address every 10 minutes.
    const cache = CacheService.getScriptCache();
    if (cache.get(email)) return out({ ok: true });
    cache.put(email, "1", 600);

    const a = d.areas || {};
    getSheet().appendRow([
      new Date(), clip(d.name), clip(d.position), clip(d.company), phone, email,
      clip(d.industry), clip(d.size), clip(d.stage),
      a.data, a.process, a.people, a.tools,
      (d.opportunities || []).map((o) => o.title).join(", "),
      clip(d.hours), clip(d.goal), clip(d.story, 2000),
    ]);

    // 1. The visitor's detailed report.
    MailApp.sendEmail({
      to: email,
      name: FROM_NAME,
      replyTo: OWNER_EMAIL,
      subject: "Your AI adoption report: " + clip(d.stage),
      htmlBody: visitorHtml(d),
    });

    // 2. The lead notification, with contact details first. Reply goes to the visitor.
    MailApp.sendEmail({
      to: OWNER_EMAIL,
      name: "AI adoption check",
      replyTo: email,
      subject: "New lead: " + clip(d.name) + ", " + clip(d.company) + " (" + clip(d.stage) + ")",
      htmlBody: ownerHtml(d, email, phone),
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
      "Time", "Name", "Position", "Company", "Phone", "Email", "Industry", "Size", "Stage",
      "Data %", "Processes %", "People %", "Tools %",
      "Suggested AI projects", "Hours a week", "Goal", "In their words",
    ]);
    sh.setFrozenRows(1);
  }
  return sh;
}

/* ----------------------------- Email bodies ----------------------------- */

const INK = "#17212b";
const MUTED = "#4d5966";
const MINT = "#00705d";
const LINE = "#cdd4da";

function bar(v) {
  if (v === null || v === undefined) {
    return '<span style="color:' + MUTED + '">Not sure: we\'ll check this in your audit</span>';
  }
  return (
    '<div style="background:' + LINE + ';border-radius:4px;height:8px"><div style="background:' + MINT +
    ';border-radius:4px;height:8px;width:' + Math.max(6, v) + '%"></div></div>'
  );
}

function h2(text) {
  return (
    '<p style="font-size:11px;letter-spacing:2px;color:' + MUTED +
    ';text-transform:uppercase;margin:32px 0 10px">' + esc(text) + "</p>"
  );
}

function areasHtml(d) {
  return (d.areaDetails || [])
    .map(
      (a) =>
        '<div style="padding:14px 0;border-top:1px solid ' + LINE + '">' +
        '<table style="width:100%;border-collapse:collapse"><tr>' +
        '<td style="font-weight:700;font-size:16px">' + esc(a.name) + "</td>" +
        '<td style="text-align:right;color:' + MUTED + ';font-size:13px">' +
        (a.score === null ? "–" : a.score + "%") + "</td></tr></table>" +
        '<div style="margin:8px 0">' + bar(a.score) + "</div>" +
        '<p style="margin:6px 0 0;color:' + MUTED + ';font-size:14px">' + esc(a.what) + "</p>" +
        '<p style="margin:6px 0 0;font-size:14px"><b>To improve:</b> ' + esc(a.tip) + "</p>" +
        "</div>"
    )
    .join("");
}

function oppsHtml(d) {
  const opps = d.opportunities || [];
  if (!opps.length) {
    return "<p>You didn't pick any time-wasters. In the free audit we'll walk through your week and find them together.</p>";
  }
  return opps
    .map(
      (o, i) =>
        '<div style="padding:12px 0;border-top:1px solid ' + LINE + '">' +
        '<p style="margin:0;font-weight:700">' + (i + 1) + ". " + esc(o.title) + "</p>" +
        '<p style="margin:4px 0 0;color:' + MUTED + ';font-size:14px">' + esc(o.text) + "</p></div>"
    )
    .join("");
}

function answersHtml(d) {
  return (
    '<table style="width:100%;border-collapse:collapse;font-size:13px">' +
    (d.answers || [])
      .map(
        (r) =>
          '<tr><td style="padding:6px 12px 6px 0;color:' + MUTED + ';vertical-align:top;border-top:1px solid ' + LINE + '">' +
          esc(r.q) + '</td><td style="padding:6px 0;vertical-align:top;border-top:1px solid ' + LINE + '">' +
          esc(r.a) + "</td></tr>"
      )
      .join("") +
    "</table>"
  );
}

function visitorHtml(d) {
  const first = esc(clip(d.name).trim());
  return (
    '<div style="font-family:Arial,sans-serif;color:' + INK + ';max-width:600px;margin:auto;line-height:1.5">' +
    "<p>Hi " + first + ",</p>" +
    "<p>Thanks for doing the AI adoption check for " + esc(d.company) + ". Here's your full report.</p>" +
    h2("Your stage") +
    '<h1 style="font-family:Georgia,serif;font-weight:400;font-size:34px;margin:0">' + esc(d.stage) + "</h1>" +
    '<p style="color:' + MUTED + '">' + esc(d.stageSummary) + "</p>" +
    h2("Readiness by area") + areasHtml(d) +
    h2("Your best first AI projects") + oppsHtml(d) +
    (d.hours ? "<p>You said your team spends <b>" + esc(d.hours) + "</b> a week on these jobs. That's the time we'd aim to give back.</p>" : "") +
    (d.story ? '<p style="color:' + MUTED + '"><i>In your words: “' + esc(d.story) + "”</i></p>" : "") +
    h2("Your next 30 days") +
    "<ol style=\"padding-left:20px\">" +
    "<li><b>This week:</b> " + esc(d.tip || "Pick the one job that wastes the most time.") + "</li>" +
    "<li><b>Next two weeks:</b> write down how that job is done today, step by step, and how long each step takes.</li>" +
    "<li><b>This month:</b> try one small AI tool on that single job, and measure the time it saves.</li>" +
    "</ol>" +
    '<div style="background:#172331;color:#e6ecf1;padding:24px;border-radius:6px;margin-top:28px">' +
    '<p style="font-family:Georgia,serif;font-size:24px;margin:0 0 8px">Want us to look at it properly?</p>' +
    "<p style=\"margin:0\">Book a free 45-minute AI audit, online or at your office. We'll check these results against how your business really runs and send a written plan within 3 working days. Just reply to this email.</p></div>" +
    h2("Your answers") + answersHtml(d) +
    '<p style="color:' + MUTED + ';font-size:12px;margin-top:28px">This is a self-assessment based only on your answers, not a formal audit. CNC Intelligence, Johor Bahru, Malaysia · <a href="' +
    SITE + '">' + SITE.replace("https://", "") + "</a></p>" +
    "</div>"
  );
}

function ownerHtml(d, email, phone) {
  const wa = "https://wa.me/" + phone.replace(/\D/g, "").replace(/^0/, "60");
  const row = (k, v) =>
    '<tr><td style="padding:4px 16px 4px 0;color:' + MUTED + '">' + k + '</td><td style="padding:4px 0;font-weight:700">' + v + "</td></tr>";
  return (
    '<div style="font-family:Arial,sans-serif;color:' + INK + ';max-width:600px;line-height:1.5">' +
    '<p style="font-size:11px;letter-spacing:2px;color:' + MUTED + '">NEW LEAD · AI ADOPTION CHECK</p>' +
    '<table style="border-collapse:collapse;font-size:15px">' +
    row("Name", esc(d.name)) +
    row("Position", esc(d.position)) +
    row("Company", esc(d.company)) +
    row("Phone", '<a href="' + wa + '">' + esc(phone) + "</a> (tap for WhatsApp)") +
    row("Email", '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>") +
    (d.industry ? row("Industry", esc(d.industry)) : "") +
    (d.size ? row("Team size", esc(d.size)) : "") +
    row("Stage", esc(d.stage)) +
    (d.hours ? row("Hours a week", esc(d.hours)) : "") +
    (d.goal ? row("Main goal", esc(d.goal)) : "") +
    "</table>" +
    (d.story ? h2("In their words") + "<p><i>“" + esc(d.story) + "”</i></p>" : "") +
    h2("Readiness by area") + areasHtml(d) +
    h2("Suggested AI projects") + oppsHtml(d) +
    h2("All answers") + answersHtml(d) +
    "</div>"
  );
}

/* -------------------------------- Helpers -------------------------------- */

function clip(v, n) {
  return String(v == null ? "" : v).slice(0, n || 200);
}
function esc(v) {
  return clip(v, 2000).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
