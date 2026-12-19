/**
 * Telegram delivery config for the contact form.
 *
 * The form posts to the Telegram Bot API directly from the browser, so these
 * values are inlined into the public JS bundle at build time (same setup as
 * the previous FZA3HA site). Anyone can read them, so this bot must only be
 * used for contact messages. When a serverless proxy URL is configured in
 * VITE_TG_ENDPOINT, the token stays in the proxy instead and these values
 * are ignored.
 */
export const telegramBot = {
  token: '9189230708:AAGdGJcwMkio1Am5HNtsZJCGgE59Fy8HqXo',
  chatId: '8796599711',
} as const;