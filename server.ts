import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactViewNotificationPayload {
  id?: string;
  viewerId?: string;
  viewerName?: string;
  viewerPhone?: string;
  viewerRole?: string;
  targetId?: string;
  targetName?: string;
  targetRole?: string;
  targetPhone?: string;
  targetEmail?: string;
  companyName?: string;
  city?: string;
  context?: string;
  viewedAt?: string;
}

const escapeHtml = (value: unknown): string =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sanitizeText = (value: unknown, fallback = '-'): string => {
  const str = String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
  return str || fallback;
};

const formatDisplayTime = (iso?: string): string => {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return new Date().toISOString();
  try {
    return `${d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'medium' })} IST`;
  } catch {
    return d.toISOString();
  }
};

const isAuthError = (err: unknown): boolean => {
  const code = String((err as { code?: string })?.code || '');
  const msg = String((err as { message?: string })?.message || '').toLowerCase();
  return code === 'EAUTH' || msg.includes('535') || msg.includes('authentication');
};

async function sendContactViewEmail(payload: ContactViewNotificationPayload) {
  const host = (process.env.SMTP_HOST || 'smtp.hostinger.com').trim();
  const configuredPort = Number(process.env.SMTP_PORT || 465);
  const user = (process.env.SMTP_USER || 'saddam@constructionmartshk.com').trim();
  const pass = process.env.SMTP_PASS || '';
  const fromEmail = (process.env.CONTACT_NOTIFY_FROM || user).trim();
  const toEmail = (process.env.CONTACT_NOTIFY_TO || 'constructionmartshk@gmail.com').trim();

  if (!pass) {
    throw new Error('SMTP_PASS is not configured on the server.');
  }

  const viewerName = sanitizeText(payload.viewerName, 'Registered User');
  const viewerPhone = sanitizeText(payload.viewerPhone, '-');
  const viewerRole = sanitizeText(payload.viewerRole, '-');
  const viewerId = sanitizeText(payload.viewerId, '-');
  const targetName = sanitizeText(payload.targetName, 'Verified Contact');
  const targetRole = sanitizeText(payload.targetRole, '-');
  const targetPhone = sanitizeText(payload.targetPhone, '-');
  const targetEmail = sanitizeText(payload.targetEmail, '-');
  const companyName = sanitizeText(payload.companyName, '-');
  const city = sanitizeText(payload.city, '-');
  const context = sanitizeText(payload.context, 'Directory Listing');
  const viewedAt = sanitizeText(payload.viewedAt, new Date().toISOString());
  const displayTime = formatDisplayTime(viewedAt);
  const logId = sanitizeText(payload.id, `cv-${Date.now()}`);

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
          <thead>
            <tr>
              <th colspan="2" style="text-align:left;background:#fff7ed;color:#9a3412;padding:8px 12px;border:1px solid #fed7aa;">Viewer (Who Saw)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;width:140px;color:#6b7280;">Name</td><td style="padding:7px 12px;border:1px solid #e5e7eb;font-weight:600;">${escapeHtml(viewerName)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">Phone</td><td style="padding:7px 12px;border:1px solid #e5e7eb;font-family:monospace;">${escapeHtml(viewerPhone)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">Role</td><td style="padding:7px 12px;border:1px solid #e5e7eb;">${escapeHtml(viewerRole)}</td></tr>
            <tr><td style="padding:7px 12px;border:1px solid #e5e7eb;color:#6b7280;">User ID</td><td style="padding:7px 12px;border:1px solid #e5e7eb;font-family:monospace;">${escapeHtml(viewerId)}</td></tr>
          </tbody>
        </table>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr>
              <th colspan="2" style="text-align:left;background:#eff6ff;color:#1e40af;padding:8px 12px;border:1px solid #bfdbfe;">Target Contact (Whose Contact Was Viewed)</th>
            </tr>
          </thead>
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

  const trySend = async (port: number, secure: boolean, timeoutMs = 5000) => {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      requireTLS: !secure,
      auth: { user, pass },
      connectionTimeout: timeoutMs,
      greetingTimeout: timeoutMs,
      socketTimeout: 8000,
    });
    return transporter.sendMail(mailOptions);
  };

  const primarySecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : configuredPort === 465;

  try {
    const info = await trySend(configuredPort, primarySecure, configuredPort === 465 ? 3500 : 6000);
    return { messageId: info.messageId, from: fromEmail, to: toEmail, port: configuredPort };
  } catch (primaryErr) {
    if (configuredPort === 465 && !isAuthError(primaryErr)) {
      const info = await trySend(587, false, 6000);
      return { messageId: info.messageId, from: fromEmail, to: toEmail, port: 587 };
    }
    throw primaryErr;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      smtpConfigured: Boolean(process.env.SMTP_PASS),
    });
  });

  app.post('/api/contact-view-notify', async (req: Request, res: Response) => {
    const body = (req.body || {}) as ContactViewNotificationPayload;
    if (!body.viewerName && !body.targetName) {
      res.status(400).json({ ok: false, error: 'Missing contact view payload.' });
      return;
    }

    try {
      const result = await sendContactViewEmail(body);
      res.json({ ok: true, ...result });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to send notification email.';
      console.error('[contact-view-notify] Email delivery error:', message);
      res.status(500).json({ ok: false, error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Construction Mart server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
