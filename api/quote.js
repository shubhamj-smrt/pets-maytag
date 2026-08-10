/**
 * Quote form → Slack webhook
 *
 * Keys (from env / host dashboard):
 *   SLACK_WEBHOOK_URL      required  Incoming Webhook URL
 *   SLACK_NOTIFY_USER_ID   recommended  Slack member ID to @mention (e.g. U012ABCDEF)
 *   SLACK_CHANNEL_NAME     optional  Label shown in the message
 *   QUOTE_FORM_SECRET      optional  If set, require header: x-quote-secret
 *
 * Find a member ID: Slack profile → more menu → Copy member ID
 */

const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;
const SLACK_CHANNEL_NAME = process.env.SLACK_CHANNEL_NAME || "maytag-pickup-requests";
const SLACK_NOTIFY_USER_ID = process.env.SLACK_NOTIFY_USER_ID || "";
const QUOTE_FORM_SECRET = process.env.QUOTE_FORM_SECRET || "";

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function escapeMrkdwn(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function mentionLine() {
  if (!SLACK_NOTIFY_USER_ID) return "";
  // <@U123> triggers a real notification for that person
  return `<@${SLACK_NOTIFY_USER_ID}> new business quote — please follow up.`;
}

function buildSlackPayload(data) {
  const mention = mentionLine();
  const fallback = [
    mention,
    "New pet laundry quote request",
    `Business: ${data.businessName}`,
    `Type: ${data.bizType}`,
    `Est. weekly load: ${data.weeklyLoad || "—"}`,
    `Email / phone: ${data.contactReach}`,
    `Thoughts: ${data.thoughts || "—"}`,
  ]
    .filter(Boolean)
    .join("\n");

  const fields = [
    {
      type: "mrkdwn",
      text: `*Business*\n${escapeMrkdwn(data.businessName)}`,
    },
    {
      type: "mrkdwn",
      text: `*Type*\n${escapeMrkdwn(data.bizType)}`,
    },
    {
      type: "mrkdwn",
      text: `*Est. weekly load*\n${escapeMrkdwn(data.weeklyLoad || "—")}`,
    },
    {
      type: "mrkdwn",
      text: `*Email / phone*\n${escapeMrkdwn(data.contactReach)}`,
    },
  ];

  const blocks = [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: "🐾 New pet laundry quote",
        emoji: true,
      },
    },
  ];

  if (mention) {
    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: mention,
      },
    });
  }

  blocks.push(
    {
      type: "section",
      fields,
    },
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*Additional thoughts*\n${escapeMrkdwn(data.thoughts || "—")}`,
      },
    },
    {
      type: "context",
      elements: [
        {
          type: "mrkdwn",
          text: `Hooman verified · Source: Maytag Pet Laundry form · ${escapeMrkdwn(SLACK_CHANNEL_NAME)}`,
        },
      ],
    }
  );

  return {
    text: fallback,
    blocks,
  };
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-quote-secret");
    return json(res, 204, {});
  }

  if (req.method !== "POST") {
    return json(res, 405, { ok: false, error: "Method not allowed" });
  }

  if (!SLACK_WEBHOOK_URL) {
    return json(res, 500, { ok: false, error: "SLACK_WEBHOOK_URL is not configured" });
  }

  // Optional: only enforce when a secret is configured AND the client sends the header.
  // Browser forms cannot keep this private — leave QUOTE_FORM_SECRET empty for public sites,
  // or call /api/quote from a trusted server with x-quote-secret.
  if (QUOTE_FORM_SECRET) {
    const provided = req.headers["x-quote-secret"];
    if (provided != null && provided !== QUOTE_FORM_SECRET) {
      return json(res, 401, { ok: false, error: "Unauthorized" });
    }
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return json(res, 400, { ok: false, error: "Invalid JSON" });
    }
  }
  body = body || {};

  const businessName = String(body.businessName || "").trim();
  const bizType = String(body.bizType || "").trim();
  const contactReach = String(body.contactReach || "").trim();
  const weeklyLoad = String(body.weeklyLoad || "").trim();
  const thoughts = String(body.thoughts || "").trim();
  const hoomanVerified = body.hoomanVerified;

  if (!businessName || !bizType || !contactReach) {
    return json(res, 400, {
      ok: false,
      error: "Missing required fields: businessName, bizType, contactReach",
    });
  }

  if (!(hoomanVerified === true || hoomanVerified === "true")) {
    return json(res, 400, { ok: false, error: "Hooman verification required" });
  }

  try {
    const slackRes = await fetch(SLACK_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        buildSlackPayload({
          businessName,
          bizType,
          weeklyLoad,
          contactReach,
          thoughts,
          hoomanVerified,
        })
      ),
    });

    if (!slackRes.ok) {
      const detail = await slackRes.text();
      return json(res, 502, {
        ok: false,
        error: "Slack webhook failed",
        detail: detail.slice(0, 200),
      });
    }

    return json(res, 200, { ok: true });
  } catch (err) {
    return json(res, 502, {
      ok: false,
      error: "Failed to reach Slack",
      detail: err && err.message ? err.message : "unknown",
    });
  }
};
