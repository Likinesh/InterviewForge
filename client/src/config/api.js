/**
 * Shared API configuration
 * Uses VITE_API_URL env variable in production, falls back to localhost for dev.
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";
