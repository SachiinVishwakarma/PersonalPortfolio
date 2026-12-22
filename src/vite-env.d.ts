/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly SAM_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
