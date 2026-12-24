export type SignInNotificationEvent = 'login' | 'register';
export type SignInProviderKind = 'google' | 'password';

export interface EmailTransportConfig {
  configured: boolean;
  mode: 'gmail' | 'smtp' | null;
  from: string;
  user?: string;
  pass?: string;
  host?: string;
  port?: number;
  secure?: boolean;
}

const BASIC_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmailAddress(email: string): boolean {
  return BASIC_EMAIL_PATTERN.test(email.trim());
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function normalizeAuthProvider(providerId?: string | null): SignInProviderKind {
  if (!providerId) return 'password';
  return providerId.toLowerCase().includes('google') ? 'google' : 'password';
}

export function formatReadableTimestamp(isoTimestamp: string): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) {
    return isoTimestamp;
  }
  return `${parsed.toLocaleString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })} UTC`;
}

export function resolveEmailTransportConfig(
  env: Record<string, string | undefined>,
): EmailTransportConfig {
  const gmailUser = (env.GMAIL_USER || '').trim();
  const gmailAppPassword = (env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (gmailUser && isValidEmailAddress(gmailUser) && gmailAppPassword) {
    return {
      configured: true,
      mode: 'gmail',
      from: (env.SMTP_FROM || '').trim() || `Saffron & Hearth <${gmailUser}>`,
      user: gmailUser,
      pass: gmailAppPassword,
    };
  }

  const host = (env.SMTP_HOST || '').trim();
  const smtpUser = (env.SMTP_USER || '').trim();
  const smtpPass = env.SMTP_PASS || '';
  const portNum = Number(env.SMTP_PORT || 587);
  const port = Number.isFinite(portNum) && portNum > 0 && portNum <= 65535 ? portNum : 587;
  const from = (env.SMTP_FROM || '').trim() || smtpUser;

  if (host && smtpUser && smtpPass && from) {
    return {
      configured: true,
      mode: 'smtp',
      from,
      host,
      port,
      secure: port === 465 || env.SMTP_SECURE === 'true',
      user: smtpUser,
      pass: smtpPass,
    };
  }

  return {
    configured: false,
    mode: null,
    from: '',
  };
}

export function buildSignInNotificationEmail(input: {
  email: string;
  displayName: string;
  event: SignInNotificationEvent;
  provider: SignInProviderKind;
  timestampIso: string;
}): { subject: string; text: string; html: string } {
  const safeName = (input.displayName || '').trim().slice(0, 80) || 'Guest';
  const safeEmail = input.email.trim();
  const readableTime = formatReadableTimestamp(input.timestampIso);
  const methodLabel =
    input.provider === 'google' ? 'Google Sign-In' : 'Email & Password';
  const isRegister = input.event === 'register';

  const subject = isRegister
    ? 'Welcome to Saffron & Hearth — Account Created'
    : 'New Sign-In to Your Saffron & Hearth Account';

  const headline = isRegister
    ? `Welcome to the table, ${safeName}!`
    : `New sign-in detected for ${safeName}`;

  const intro = isRegister
    ? 'Your Saffron & Hearth account has been created and signed in successfully.'
    : 'We noticed a new sign-in to your Saffron & Hearth account.';

  const text = [
    headline,
    '',
    intro,
    '',
    `Account: ${safeEmail}`,
    `Method: ${methodLabel}`,
    `Time: ${readableTime}`,
    '',
    'If this was you, no action is needed—enjoy exploring the menu, ordering, and reserving your table.',
    'If you did not sign in, please reset your password immediately or secure your Google account.',
    '',
    '— Saffron & Hearth',
  ].join('\n');

  const escapedName = escapeHtml(safeName);
  const escapedEmail = escapeHtml(safeEmail);
  const escapedMethod = escapeHtml(methodLabel);
  const escapedTime = escapeHtml(readableTime);
  const escapedHeadline = escapeHtml(headline);
  const escapedIntro = escapeHtml(intro);

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#FAF8F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1C1917;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background-color:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #E7E5E4;">
            <tr>
              <td style="background-color:#EA580C;padding:22px 28px;color:#FFFFFF;">
                <p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.9;">Saffron &amp; Hearth</p>
                <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;font-weight:700;">${escapedHeadline}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:26px 28px;">
                <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#292524;">${escapedIntro}</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF8F5;border:1px solid #E7E5E4;border-radius:12px;padding:14px 16px;font-size:14px;line-height:1.6;">
                  <tr>
                    <td style="padding:4px 0;color:#78716C;width:110px;">Name</td>
                    <td style="padding:4px 0;color:#1C1917;font-weight:600;">${escapedName}</td>
                  </tr>
                  <tr>
                    <td style="padding:4px 0;color:#78716C;">Email</td>
                    <td style="padding:4px 0;color:#1C1917;font-weight:600;">${escapedEmail}</td>
                  </tr>
                  <tr>
                    <td style="padding:4px 0;color:#78716C;">Method</td>
                    <td style="padding:4px 0;color:#1C1917;font-weight:600;">${escapedMethod}</td>
                  </tr>
                  <tr>
                    <td style="padding:4px 0;color:#78716C;">Time</td>
                    <td style="padding:4px 0;color:#1C1917;font-weight:600;">${escapedTime}</td>
                  </tr>
                </table>
                <p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:#57534E;">
                  If this was you, no action is needed. If you didn&apos;t recognize this sign-in, please reset your password right away or review your Google account security.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background-color:#FAF8F5;border-top:1px solid #E7E5E4;font-size:12px;color:#78716C;">
                Automated security &amp; welcome notification from Saffron &amp; Hearth.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
