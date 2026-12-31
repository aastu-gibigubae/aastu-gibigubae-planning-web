import createClient from "openapi-fetch";
import type { paths } from "./schema";

const rawBaseUrl = import.meta.env.VITE_API_URL?.trim() || "http://localhost:4010";
export const API_BASE_URL = rawBaseUrl.replace(/\/$/, "");
export const TOKEN_STORAGE_KEY = "gibi_planning_token";

export const api = createClient<paths>({ baseUrl: API_BASE_URL });

api.use({
  onRequest({ request }) {
    const token = getAuthToken();
    if (token) {
      request.headers.set("Authorization", `Bearer ${token}`);
    }
    return request;
  },
});

export function getAuthToken(): string | null {
  return sessionStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setAuthToken(token: string): void {
  sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function clearAuthToken(): void {
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}
