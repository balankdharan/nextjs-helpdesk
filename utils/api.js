// Where the tickets API (json-server) runs.
// NEXT_PUBLIC_API_URL is used by the browser; API_URL_INTERNAL lets the Next.js
// server reach it under a different name (the "api" container in Docker).
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
export const SERVER_API_URL = process.env.API_URL_INTERNAL || API_URL;
