/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional URL of a serverless proxy that forwards contact messages to Telegram. */
  readonly VITE_TG_ENDPOINT?: string;
}
