/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional URL of a serverless proxy that forwards contact messages to Telegram. */
  readonly VITE_TG_ENDPOINT?: string;
  /** Direct Telegram mode: bot token + chat id. Inlined into the static bundle at build time. */
  readonly VITE_TG_BOT_TOKEN?: string;
  readonly VITE_TG_CHAT_ID?: string;
}
