const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  console.warn("[ENV] VITE_API_URL is not defined. Falling back to '/api'.");
}

export const ENV = {
  APP_NAME: "Newsha Shop",

  API_URL: API_URL ?? "/api",

  MODE: import.meta.env.MODE,
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
} as const;
