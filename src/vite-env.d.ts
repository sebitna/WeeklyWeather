/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEOCODING_API_URL?: string;
  readonly VITE_FORECAST_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
