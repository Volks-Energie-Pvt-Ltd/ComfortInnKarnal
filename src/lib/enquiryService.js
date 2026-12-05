import nodemailer from 'nodemailer';

const DEFAULT_OPENWA_BASE_URL = 'http://127.0.0.1:8000';
const DEFAULT_OPENWA_SEND_TEXT_PATH = '/sendText';
const DEFAULT_OPENWA_TIMEOUT_MS = 9000;
const DEFAULT_WHATSAPP_GROUP_ID = '120363431529953843@g.us';
const DEFAULT_WHATSAPP_INDIVIDUAL_ID = '9138636361@c.us';
const DEFAULT_ENQUIRY_EMAIL_TO = 'gm@comfortinnkarnal.com';
const DEFAULT_SMTP_TIMEOUT_MS = 10000;

// Lightweight in-memory per-IP rate limiter
const rateLimitStore = new Map();
let lastPruneAt = Date.now();

export function getIstTimestamp(date = new Date()) {
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
  return `${formatted} IST`;
}

export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0].trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}

export function checkRateLimit(ip) {
  const maxRequests = Math.max(1, Number(process.env.ENQUIRY_RATE_LIMIT_MAX) || 5);
  const windowMs = Math.max(1000, Number(process.env.ENQUIRY_RATE_LIMIT_WINDOW_MS) || 600000);
  const now = Date.now();

  if (now - lastPruneAt > windowMs) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((ts) => now - ts < windowMs);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recent);
      }
    }
    lastPruneAt = now;
  }

  const key = ip || 'unknown';
  const existing = (rateLimitStore.get(key) || []).filter((ts) => now - ts < windowMs);

  if (existing.length >= maxRequests) {
    rateLimitStore.set(key, existing);
    const retryAfterSec = Math.ceil((windowMs - (now - existing[0])) / 1000);
    return { allowed: false, retryAfterSec };
  }

  existing.push(now);
  rateLimitStore.set(key, existing);
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeText(value, maxLength = 200) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiline(value, maxLength = 1000) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLength);
}

function normalizePhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function parseEnquiryPayload(request) {
  const contentType = (request.headers.get('content-type') || '').toLowerCase();

  if (contentType.includes('application/json')) {
    const json = await request.json();
    return json && typeof json === 'object' ? json : {};
  }

  const formData = await request.formData();
  const obj = {};
  for (const [key, val] of formData.entries()) {
    obj[key] = typeof val === 'string' ? val : '';
  }
  return obj;
}

export function validateAndSanitizeEnquiry(raw) {
  // Honeypot spam trap
  const honeypot = sanitizeText(raw.website ?? raw.company_url ?? '', 100);
  if (honeypot) {
    return { isSpam: true, valid: true, data: null, fieldErrors: {} };
  }

  const name = sanitizeText(raw.name ?? raw.fname ?? '', 100);
  const phone = normalizePhone(raw.phone ?? '');
  const email = sanitizeText(raw.email ?? '', 150).toLowerCase();
  const checkIn = sanitizeText(raw.checkIn ?? raw.chcek_in ?? '', 20);
  const checkOut = sanitizeText(raw.checkOut ?? raw.chcek_out ?? '', 20);
  const guestsRaw = sanitizeText(raw.guests ?? '1', 10);
  const message = sanitizeMultiline(raw.message ?? raw.notes ?? '', 1000);
  const source = sanitizeText(raw.source ?? 'Website Enquiry Form', 60) || 'Website Enquiry Form';

  const fieldErrors = {};

  if (!name || name.length < 2) {
    fieldErrors.fname = 'Please enter your name.';
  }

  if (!phone) {
    fieldErrors.phone = 'Please enter your phone number.';
  } else if (!/^[0-9]{10}$/.test(phone)) {
    fieldErrors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (email) {
    const hasHeaderInjection = /[\r\n]/.test(String(raw.email || ''));
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (hasHeaderInjection || !validEmail) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
  }

  if (!checkIn) {
    fieldErrors.checkIn = 'Please select a check-in date.';
  } else if (!isValidIsoDate(checkIn)) {
    fieldErrors.checkIn = 'Please enter a valid check-in date.';
  }

  if (!checkOut) {
    fieldErrors.checkOut = 'Please select a check-out date.';
  } else if (!isValidIsoDate(checkOut)) {
    fieldErrors.checkOut = 'Please enter a valid check-out date.';
  } else if (isValidIsoDate(checkIn) && checkOut < checkIn) {
    fieldErrors.checkOut = 'Check-out date must be on or after check-in date.';
  }

  const guestsNum = Number.parseInt(guestsRaw, 10);
  const guests = Number.isInteger(guestsNum) && guestsNum >= 1 && guestsNum <= 20 ? guestsNum : 1;

  if (Object.keys(fieldErrors).length > 0) {
    const firstError = Object.values(fieldErrors)[0];
    return {
      isSpam: false,
      valid: false,
      error: firstError,
      fieldErrors,
      data: null,
    };
  }

  return {
    isSpam: false,
    valid: true,
    error: null,
    fieldErrors: {},
    data: {
      name,
      phone,
      email,
      checkIn,
      checkOut,
      guests,
      message,
      source,
    },
  };
}

export function formatWhatsAppMessage(enquiry, timestampIst) {
  const lines = [
    '*New Booking Enquiry - Comfort Inn Karnal*',
    '',
    `*Name:* ${enquiry.name}`,
    `*Phone:* ${enquiry.phone}`,
  ];

  if (enquiry.email) {
    lines.push(`*Email:* ${enquiry.email}`);
  }

  lines.push(
    `*Check-in:* ${enquiry.checkIn}`,
    `*Check-out:* ${enquiry.checkOut}`,
    `*Adults:* ${enquiry.guests}`
  );

  if (enquiry.message) {
    lines.push(`*Message:* ${enquiry.message}`);
  }

  lines.push(
    `*Source:* ${enquiry.source}`,
    `*Submitted:* ${timestampIst}`
  );

  return lines.join('\n');
}

function buildOpenWaUrl() {
  const baseUrl = (process.env.OPENWA_BASE_URL || DEFAULT_OPENWA_BASE_URL).trim().replace(/\/+$/, '');
  const sessionId = (process.env.OPENWA_SESSION_ID || '').trim();
  const explicitPath = (process.env.OPENWA_SEND_TEXT_PATH || '').trim();

  let sendPath = explicitPath;
  if (!sendPath) {
    sendPath = sessionId
      ? `/api/sessions/${encodeURIComponent(sessionId)}/messages/send-text`
      : DEFAULT_OPENWA_SEND_TEXT_PATH;
  } else if (sessionId && sendPath.includes('{sessionId}')) {
    sendPath = sendPath.replace('{sessionId}', encodeURIComponent(sessionId));
  }

  const normalizedPath = sendPath.startsWith('/') ? sendPath : `/${sendPath}`;
  return `${baseUrl}${normalizedPath}`;
}

function buildOpenWaBody(chatId, message) {
  const explicitFormat = (process.env.OPENWA_PAYLOAD_FORMAT || '').trim().toLowerCase();
  const sessionId = (process.env.OPENWA_SESSION_ID || '').trim();
  const sendPath = (process.env.OPENWA_SEND_TEXT_PATH || '').trim().toLowerCase();
  const isGatewayV2 =
    explicitFormat === 'gateway' ||
    explicitFormat === 'v2' ||
    (!explicitFormat && (Boolean(sessionId) || sendPath.includes('/messages/send-text')));

  if (isGatewayV2) {
    // OpenWA self-hosted gateway (port 2785): POST /api/sessions/{sessionId}/messages/send-text
    return {
      chatId,
      text: message,
    };
  }

  if (explicitFormat === 'flat') {
    return {
      to: chatId,
      chatId,
      content: message,
      message,
      text: message,
    };
  }

  // Legacy @open-wa/wa-automate Easy API /sendText format
  return {
    args: {
      to: chatId,
      content: message,
    },
  };
}

async function sendWhatsAppViaOpenWA({ chatId, message }) {
  if (!chatId) {
    throw new Error('WhatsApp recipient chatId is not configured');
  }

  const url = buildOpenWaUrl();
  const apiKey = (process.env.OPENWA_API_KEY || '').trim();
  const timeoutMs = Math.max(1000, Number(process.env.OPENWA_TIMEOUT_MS) || DEFAULT_OPENWA_TIMEOUT_MS);

  const headers = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['X-API-Key'] = apiKey;
    headers['api_key'] = apiKey;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(buildOpenWaBody(chatId, message)),
      signal: controller.signal,
    });

    const responseText = await response.text().catch(() => '');
    const truncatedBody = responseText.slice(0, 500);

    if (!response.ok) {
      const err = new Error(`OpenWA HTTP ${response.status}: ${truncatedBody || response.statusText}`);
      err.status = response.status;
      err.responseBody = truncatedBody;
      throw err;
    }

    return {
      status: response.status,
      body: truncatedBody,
    };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      const timeoutErr = new Error(`OpenWA request timed out after ${timeoutMs}ms`);
      timeoutErr.status = 408;
      throw timeoutErr;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function sendEnquiryEmail(enquiry, timestampIst) {
  const to = (process.env.ENQUIRY_EMAIL_TO || DEFAULT_ENQUIRY_EMAIL_TO).trim();
  const host = (process.env.SMTP_HOST || '').trim();
  const port = Number(process.env.SMTP_PORT) || 587;
  const secureEnv = (process.env.SMTP_SECURE || '').trim().toLowerCase();
  const secure = secureEnv === 'true' || (!secureEnv && port === 465);
  const user = (process.env.SMTP_USER || '').trim();
  const pass = process.env.SMTP_PASS || '';
  const from =
    (process.env.SMTP_FROM || '').trim() ||
    (user ? `Comfort Inn Karnal Website <${user}>` : 'Comfort Inn Karnal Website <no-reply@comfortinnkarnal.com>');
  const timeoutMs = Math.max(2000, Number(process.env.SMTP_TIMEOUT_MS) || DEFAULT_SMTP_TIMEOUT_MS);

  if (!host) {
    throw new Error('SMTP_HOST is not configured');
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: user ? { user, pass } : undefined,
    connectionTimeout: timeoutMs,
    greetingTimeout: timeoutMs,
    socketTimeout: timeoutMs,
  });

  const subject = `New Booking Enquiry - ${enquiry.name} (${enquiry.checkIn} to ${enquiry.checkOut})`;

  const textLines = [
    'New Booking Enquiry - Comfort Inn Karnal',
    '========================================',
    `Name:       ${enquiry.name}`,
    `Phone:      ${enquiry.phone}`,
    ...(enquiry.email ? [`Email:      ${enquiry.email}`] : []),
    `Check-in:   ${enquiry.checkIn}`,
    `Check-out:  ${enquiry.checkOut}`,
    `Adults:     ${enquiry.guests}`,
    ...(enquiry.message ? [`Message:    ${enquiry.message}`] : []),
    `Source:     ${enquiry.source}`,
    `Submitted:  ${timestampIst}`,
  ];

  const rows = [
    ['Name', enquiry.name],
    ['Phone', enquiry.phone],
    ...(enquiry.email ? [['Email', enquiry.email]] : []),
    ['Check-in', enquiry.checkIn],
    ['Check-out', enquiry.checkOut],
    ['Adults', String(enquiry.guests)],
    ...(enquiry.message ? [['Message', enquiry.message]] : []),
    ['Source', enquiry.source],
    ['Submitted', timestampIst],
  ];

  const tableRowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:8px 12px;border:1px solid #e5e5e5;font-weight:600;background:#f8f5f0;width:140px;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border:1px solid #e5e5e5;">${escapeHtml(val).replace(/\n/g, '<br/>')}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#222;max-width:600px;">
      <h2 style="margin:0 0 12px;color:#aa8453;">New Booking Enquiry - Comfort Inn Karnal</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">
        <tbody>${tableRowsHtml}</tbody>
      </table>
    </div>
  `;

  const mailOptions = {
    from,
    to,
    subject,
    text: textLines.join('\n'),
    html,
  };

  if (enquiry.email) {
    mailOptions.replyTo = enquiry.email;
  }

  const info = await transporter.sendMail(mailOptions);
  return { messageId: info.messageId };
}

export async function dispatchEnquiryNotifications(enquiry) {
  const timestampIst = getIstTimestamp();
  const whatsappMessage = formatWhatsAppMessage(enquiry, timestampIst);

  const groupId = (process.env.WHATSAPP_GROUP_ID || DEFAULT_WHATSAPP_GROUP_ID).trim();
  const individualId = (process.env.WHATSAPP_INDIVIDUAL_ID || DEFAULT_WHATSAPP_INDIVIDUAL_ID).trim();

  const tasks = [
    {
      channel: 'whatsapp_group',
      run: () => sendWhatsAppViaOpenWA({ chatId: groupId, message: whatsappMessage }),
    },
    {
      channel: 'whatsapp_individual',
      run: () => sendWhatsAppViaOpenWA({ chatId: individualId, message: whatsappMessage }),
    },
    {
      channel: 'email',
      run: () => sendEnquiryEmail(enquiry, timestampIst),
    },
  ];

  const settled = await Promise.allSettled(tasks.map((t) => t.run()));

  let succeededCount = 0;
  const results = settled.map((outcome, index) => {
    const channel = tasks[index].channel;
    if (outcome.status === 'fulfilled') {
      succeededCount += 1;
      return { channel, ok: true };
    }

    const err = outcome.reason;
    console.error(
      JSON.stringify({
        event: 'enquiry_delivery_error',
        timestamp: timestampIst,
        channel,
        status: err?.status ?? null,
        message: err?.message || String(err),
        responseBody: err?.responseBody ?? null,
      })
    );

    return { channel, ok: false };
  });

  return {
    timestampIst,
    succeededCount,
    totalCount: tasks.length,
    results,
  };
}
