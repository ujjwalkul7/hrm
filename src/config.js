// Backend origin. Set VITE_API_URL (e.g. https://api.example.com) for deployed builds.
export const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
export const API_URL = `${API_ORIGIN}/api`;
