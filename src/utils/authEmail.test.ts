import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSignInNotificationEmail,
  escapeHtml,
  isValidEmailAddress,
  normalizeAuthProvider,
  resolveEmailTransportConfig,
} from './authEmail';

test('escapeHtml neutralizes HTML injection characters', () => {
  assert.equal(
    escapeHtml('<script>alert("x")</script> & \'y\''),
    '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;',
  );
});

test('isValidEmailAddress validates basic email addresses', () => {
  assert.equal(isValidEmailAddress('guest@gmail.com'), true);
  assert.equal(isValidEmailAddress('not-an-email'), false);
  assert.equal(isValidEmailAddress(''), false);
});

test('normalizeAuthProvider maps google vs password providers', () => {
  assert.equal(normalizeAuthProvider('google.com'), 'google');
  assert.equal(normalizeAuthProvider('password'), 'password');
  assert.equal(normalizeAuthProvider(undefined), 'password');
});

test('resolveEmailTransportConfig prefers Gmail App Password and strips spaces', () => {
  const cfg = resolveEmailTransportConfig({
    GMAIL_USER: 'restaurant@gmail.com',
    GMAIL_APP_PASSWORD: 'abcd efgh ijkl mnop',
  });
  assert.equal(cfg.configured, true);
  assert.equal(cfg.mode, 'gmail');
  assert.equal(cfg.user, 'restaurant@gmail.com');
  assert.equal(cfg.pass, 'abcdefghijklmnop');
});

test('resolveEmailTransportConfig supports generic SMTP and reports unconfigured cleanly', () => {
  assert.equal(resolveEmailTransportConfig({}).configured, false);
  const smtp = resolveEmailTransportConfig({
    SMTP_HOST: 'smtp.example.com',
    SMTP_PORT: '465',
    SMTP_USER: 'mailer@example.com',
    SMTP_PASS: 'secret',
  });
  assert.equal(smtp.configured, true);
  assert.equal(smtp.mode, 'smtp');
  assert.equal(smtp.secure, true);
  assert.equal(smtp.port, 465);
});

test('buildSignInNotificationEmail escapes untrusted display name in HTML output', () => {
  const mail = buildSignInNotificationEmail({
    email: 'maya@gmail.com',
    displayName: '<b>Maya</b>',
    event: 'register',
    provider: 'google',
    timestampIso: '2026-12-22T12:30:00.000Z',
  });
  assert.match(mail.subject, /Welcome/);
  assert.match(mail.html, /&lt;b&gt;Maya&lt;\/b&gt;/);
  assert.doesNotMatch(mail.html, /<b>Maya<\/b>/);
  assert.match(mail.text, /Google Sign-In/);
  assert.match(mail.text, /maya@gmail\.com/);
});
