import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { FaTelegram } from 'react-icons/fa6';
import { site } from '../data/site';
import { telegramBot } from '../data/telegram';
import { Reveal } from '../components/Reveal';
import { SocialIcon } from '../components/SocialIcon';
import { useLang } from '../hooks/useLang';

/**
 * Telegram delivery.
 * Preferred: a serverless proxy (VITE_TG_ENDPOINT) keeps the bot token off the
 * site. Otherwise direct mode calls the Telegram Bot API from the browser using
 * the credentials in `src/data/telegram.ts` (inlined into the public bundle —
 * only for this contact bot). Without any of these, the form falls back to the
 * visitor's mail app.
 */
const telegramEndpoint = import.meta.env.VITE_TG_ENDPOINT?.trim() || '';
const telegramToken = import.meta.env.VITE_TG_BOT_TOKEN?.trim() || telegramBot.token;
const telegramChatId = import.meta.env.VITE_TG_CHAT_ID?.trim() || telegramBot.chatId;
const hasTelegram = Boolean(telegramEndpoint || (telegramToken && telegramChatId));

type SendState = 'idle' | 'sending' | 'sent' | 'error';

interface MessagePayload {
  name: string;
  email: string;
  message: string;
}

function mailtoHref({ name, email, message }: MessagePayload) {
  const subject = encodeURIComponent(name ? `Portfolio contact from ${name}` : 'Portfolio contact');
  const lines = [message, name ? `\n— ${name}` : '', email ? `\n${email}` : ''];
  return `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(lines.join(''))}`;
}

async function deliverViaProxy(payload: MessagePayload) {
  const res = await fetch(telegramEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json || json.ok !== true) throw new Error('proxy failed');
}

async function deliverDirect(payload: MessagePayload) {
  const name = payload.name.trim() || '—';
  const email = payload.email.trim();
  const text = [
    '📩 رسالة جديدة من موقع FZA3HA',
    '',
    `👤 الاسم: ${name}`,
    ...(email ? [`✉️ الإيميل: ${email}`] : []),
    '',
    payload.message.trim(),
  ].join('\n');

  // Plain text only (no parse_mode): whatever the visitor types stays inert.
  const body = {
    chat_id: telegramChatId,
    text,
    disable_web_page_preview: true,
    ...(email
      ? {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: '✉️ رد على الإيميل',
                  url: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    email,
                  )}&su=${encodeURIComponent(`رد: FZA3HA — ${name}`)}`,
                },
              ],
            ],
          },
        }
      : {}),
  };

  const res = await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => null);
  if (!json || json.ok !== true) {
    throw new Error(typeof json?.description === 'string' ? json.description : 'telegram failed');
  }
}

async function deliverTelegram(payload: MessagePayload) {
  if (telegramEndpoint) {
    await deliverViaProxy(payload);
    return;
  }
  await deliverDirect(payload);
}

export function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sendState, setSendState] = useState<SendState>('idle');

  const payload: MessagePayload = { name, email, message };

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the mailto link above still works.
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Honeypot: real visitors never see or fill this field.
    if (new FormData(event.currentTarget).get('company')) {
      setSendState('sent');
      return;
    }

    if (!hasTelegram) {
      window.location.href = mailtoHref(payload);
      return;
    }

    setSendState('sending');
    try {
      await deliverTelegram({ name, email, message });
      setSendState('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setSendState('error');
    }
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <Reveal>
          <div className="contact__intro">
            <div className="section-meta">
              <span className="section-meta__index">04</span>
              <span className="section-meta__label">{t('contact.eyebrow')}</span>
              <span className="section-meta__rule" aria-hidden="true" />
            </div>
            <h2 className="section-title" id="contact-title">
              {t('contact.title')}
            </h2>
            <p className="section-lead">{t('contact.lead')}</p>

            <div className="contact__channels">
              <div>
                <span className="micro-label">{t('contact.email')}</span>
                <div className="channel__row">
                  <a className="contact__email" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                  <button
                    type="button"
                    className={`copy-btn${copied ? ' copy-btn--done' : ''}`}
                    onClick={copyEmail}
                    aria-live="polite"
                  >
                    {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                    {copied ? t('contact.copied') : t('contact.copy')}
                  </button>
                </div>
              </div>

              <div>
                <span className="micro-label">{t('contact.telegram')}</span>
                <a
                  className="channel__telegram"
                  href={site.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaTelegram aria-hidden="true" focusable="false" />
                  <span className="telegram-handle">{site.telegram.handle}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>

              <div>
                <span className="micro-label">{t('contact.socials')}</span>
                <div className="social-row">
                  {site.socials.map((social) => (
                    <a
                      key={social.id}
                      className="social-btn"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SocialIcon name={social.icon} />
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form className="contact__form" onSubmit={onSubmit} aria-labelledby="contact-form-title">
            <h3 className="contact__form-title" id="contact-form-title">
              {t('contact.formTitle')}
            </h3>
            <div className="field">
              <label htmlFor="contact-name">{t('contact.formName')}</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="—"
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">{t('contact.formEmail')}</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="—"
                dir="ltr"
              />
            </div>
            <div className="field">
              <label htmlFor="contact-message">{t('contact.formMessage')}</label>
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="—"
              />
            </div>
            <input
              className="sr-only"
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="contact__actions">
              <button type="submit" className="btn btn--primary" disabled={sendState === 'sending'}>
                {sendState === 'sending' ? t('contact.sending') : t('contact.formSend')}
                <Send className="nudge" aria-hidden="true" />
              </button>
            </div>

            <p className="contact__hint">
              {hasTelegram ? t('contact.formHint') : t('contact.formHintMail')}
            </p>

            {sendState !== 'idle' && (
              <p className={`contact__status contact__status--${sendState}`} role="status" aria-live="polite">
                {sendState === 'sending' && t('contact.sending')}
                {sendState === 'sent' && t('contact.sent')}
                {sendState === 'error' && t('contact.error')}
              </p>
            )}
            {sendState === 'error' && (
              <a className="contact__mailto" href={mailtoHref(payload)}>
                {t('contact.mailtoInstead')}
              </a>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
