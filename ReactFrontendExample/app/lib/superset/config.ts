import type { SupersetConfig } from "./types";

/**
 * Superset Configuration
 *
 * TODO: Fill in your Superset instance details here
 * For production, consider using environment variables or a secure config management solution
 */
export const supersetConfig: SupersetConfig = {
  baseUrl: process.env.SUPERSET_BASE_URL || "http://localhost:8088",
  username: process.env.SUPERSET_USERNAME || "", // TODO: Fill in your username
  password: process.env.SUPERSET_PASSWORD || "", // TODO: Fill in your password
};
