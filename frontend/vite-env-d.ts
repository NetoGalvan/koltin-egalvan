/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_WS_URL: string
  readonly VITE_WS_KEY: string
  readonly VITE_WS_CLUSTER: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  Pusher: any;
}