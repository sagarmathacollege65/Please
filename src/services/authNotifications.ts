import type { SignInNotificationEvent, SignInProviderKind } from '../utils/authEmail';

export interface NotifySignInEmailResult {
  ok: boolean;
  sent: boolean;
  recipient?: string;
  reason?: 'email_not_configured' | 'cooldown' | 'unauthorized' | 'send_failed' | 'offline';
  error?: string;
}

export async function notifySignInEmail(params: {
  idToken: string;
  event: SignInNotificationEvent;
  provider: SignInProviderKind;
}): Promise<NotifySignInEmailResult> {
  try {
    const response = await fetch('/api/auth/notify-signin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${params.idToken}`,
      },
      body: JSON.stringify({
        event: params.event,
        provider: params.provider,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: false, sent: false, reason: 'offline' };
    }

    const data = (await response.json()) as NotifySignInEmailResult;
    if (!response.ok) {
      return {
        ok: false,
        sent: false,
        reason: response.status === 401 ? 'unauthorized' : data.reason || 'send_failed',
        error: data.error,
      };
    }
    return data;
  } catch {
    return { ok: false, sent: false, reason: 'offline' };
  }
}
