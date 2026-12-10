import nodemailer from 'nodemailer';

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sanitizeText = (value, fallback = '-') => {
  const str = String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
  return str || fallback;
};

const formatDisplayTime = (iso) => {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return new Date().toISOString();
  try {
    return `${d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'medium' })} IST`;
  } catch {
    return d.toISOString();
  }
};

const isAuthError = (err) => {
  const code = String(err?.code || '');
  const msg = String(err?.message || '').toLowerCase();
  return code === 'EAUTH' || msg.includes('535') || msg.includes('authentication');
};

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Method Not Allowed' }),
    };
  }

  let body = {};
  try {
    body = event.body ? JSON.parse(event.body) : {};
  } catch {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Invalid JSON body' }),
    };
  }

  if (!body.viewerName && !body.targetName) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Missing contact view payload.' }),
    };
  }

  const host = (process.env.SMTP_HOST || 'smtp.hostinger.com').trim();
  const configuredPort = Number(process.env.SMTP_PORT || 465);
  const user = (process.env.SMTP_USER || 'saddam@constructionmartshk.com').trim();
  const pass = process.env.SMTP_PASS || '';
  const fromEmail = (process.env.CONTACT_NOTIFY_FROM || user).trim();
  const toEmail = (process.env.CONTACT_NOTIFY_TO || 'constructionmartshk@gmail.com').trim();

  if (!pass) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'SMTP_PASS is not configured.' }),
    };
  }

  const viewerName = sanitizeText(body.viewerName, 'Registered User');
  const viewerPhone = sanitizeText(body.viewerPhone, '-');
  const viewerRole = sanitizeText(body.viewerRole, '-');
  const viewerId = sanitizeText(body.viewerId, '-');
  const targetName = sanitizeText(body.targetName, 'Verified Contact');
  const targetRole = sanitizeText(body.targetRole, '-');
  const targetPhone = sanitizeText(body.targetPhone, '-');
  const targetEmail = sanitizeText(body.targetEmail, '-');
  const companyName = sanitizeText(body.companyName, '-');
  const city = sanitizeText(body.city, '-');
  const context = sanitizeText(body.context, 'Directory Listing');
  const viewedAt = sanitizeText(body.viewedAt, new Date().toISOString());
  const displayTime = formatDisplayTime(viewedAt);
  const logId = sanitizeText(body.id, `cv-${Date.now()}`);

  const subject = `[Construction Mart] Contact Viewed: ${viewerName} viewed ${targetName}`;

  const textBody = [
    'Construction Mart — Contact View Notification',
    '==============================================',
    `Viewed At: ${displayTime} (${viewedAt})`,
    `Log ID: ${logId}`,
    `Source / Context: ${context}`,
    '',
    'WHO VIEWED (Viewer):',
    `  Name:  ${viewerName}`,
    `  Phone: ${viewerPhone}`,
    `  Role:  ${viewerRole}`,
    `  ID:    ${viewerId}`,
    '',
    'WHOSE CONTACT WAS VIEWED (Target):',
    `  Name:    ${targetName}`,
    `  Role:    ${targetRole}`,
    `  Company: ${companyName}`,
    `  City:    ${city}`,
    `  Phone:   ${targetPhone}`,
    `  Email:   ${targetEmail}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;color:#111827;">
      <div style="background:#0f172a;color:#ffffff;padding:18px 22px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#fb923c;">Construction Mart Audit Alert</div>
        <h2 style="margin:6px 0 0;font-size:18px;">Contact Details Viewed</h2>
      </div>
      <div style="padding:20px 22px;background:#ffffff;">
        <p style="margin:0 0 14px;font-size:14px;line-height:1.5;color:#374151;">
          <strong>${escapeHtml(viewerName)}</strong> revealed the contact details for <strong>${escapeHtml(targetName)}</strong>.
        </p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px 14px;margin-bottom:16px;font-size:13px;">
          <div><strong>Time:</strong> ${escapeHtml(displayTime)}</div>
          <div><strong>Listing / Context:</strong> ${escapeHtml(context)}</div>
          <div><strong>Log ID:</strong> <span style="font-family:monospace;">${escapeHtml(logId)}</span></div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;">
          <thead><tr><th colspan="2" style="text-align:left;background:#fff7ed;color:#9a3412;padding:8px 12px;border:1px solid #fed7aa;">Viewer (Who Saw)</th></tr></thead>
          <tbody>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;width:140px;color:#6b7280;">Name</td><td style="padding:7px 12px;border:1px solid #e5e7eb;font-weight:600;">${escapeHtml(viewerName)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">Phone</td><td style="padding:7px 12px;border:1px solid #e5e7eb;font-family:monospace;">${escapeHtml(viewerPhone)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">Role</td><td style="padding:7px 12px;border:1px solid #e5e7eb;">${escapeHtml(viewerRole)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">User ID</td><td style="padding:7px 12px;border:1px solid #e5e7eb;font-family:monospace;">${escapeHtml(viewerId)}</td></tr>
          </tbody>
        </table>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead><tr><th colspan="2" style="text-align:left;background:#eff6ff;color:#1e40af;padding:8px 12px;border:1px solid #bfdbfe;">Target Contact (Whose Contact Was Viewed)</th></tr></thead>
          <tbody>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;width:140px;color:#6b7280;">Name</td><td style="padding:7px 12px;border:1px solid #e5e7eb;font-weight:600;">${escapeHtml(targetName)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">Role</td><td style="padding:7px 12px;border:1px solid #e5e7eb;">${escapeHtml(targetRole)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">Company</td><td style="padding:7px 12px;border:1px solid #e5e7eb;">${escapeHtml(companyName)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">City</td><td style="padding:7px 12px;border:1px solid #e5e7eb;">${escapeHtml(city)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">Phone</td><td style="padding:7px 12px;border:1px solid #e5e7eb;font-family:monospace;">${escapeHtml(targetPhone)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">Email</td><td style="padding:7px 12px;border:1px solid #e5e7eb;">${escapeHtml(targetEmail)}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"Construction Mart Alerts" <${fromEmail}>`,
    to: toEmail,
    replyTo: fromEmail,
    subject,
    text: textBody,
    html: htmlBody,
  };

  const trySend = async (port, secure, timeoutMs = 4500) => {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      requireTLS: !secure,
      auth: { user, pass },
      connectionTimeout: timeoutMs,
      greetingTimeout: timeoutMs,
      socketTimeout: 6000,
    });
    return transporter.sendMail(mailOptions);
  };

  const primarySecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : configuredPort === 465;

  try {
    const info = await trySend(configuredPort, primarySecure, configuredPort === 465 ? 3500 : 5000);
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: true, messageId: info.messageId, from: fromEmail, to: toEmail, port: configuredPort }),
    };
  } catch (err) {
    if (configuredPort === 465 && !isAuthError(err)) {
      try {
        const info = await trySend(587, false, 5000);
        return {
          statusCode: 200,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ok: true, messageId: info.messageId, from: fromEmail, to: toEmail, port: 587 }),
        };
      } catch (fallbackErr) {
        return {
          statusCode: 500,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ok: false, error: fallbackErr?.message || 'SMTP send failed' }),
        };
      }
    }
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: err?.message || 'SMTP send failed' }),
    };
  }
};
