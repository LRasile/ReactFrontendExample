import axios from "axios";
import type { AxiosInstance, AxiosError } from "axios";
import type {
  SupersetConfig,
  SupersetLoginResponse,
  SupersetDashboardListResponse,
  SupersetApiError,
} from "./types";

/**
 * Client for interacting with Apache Superset API
 */
export class SupersetApiClient {
  private axiosInstance: AxiosInstance;
  private config: SupersetConfig;
  private accessToken: string | null = null;
  private tokenExpiry: number | null = null;

  constructor(config: SupersetConfig) {
    this.config = config;
    this.axiosInstance = axios.create({
      baseURL: this.config.baseUrl,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Add request interceptor to include auth token
    this.axiosInstance.interceptors.request.use(
      async (config) => {
        // Check if token is expired or missing
        if (
          !this.accessToken ||
          (this.tokenExpiry && Date.now() >= this.tokenExpiry)
        ) {
          await this.authenticate();
        }
        if (this.accessToken) {
          config.headers.Authorization = `Bearer ${this.accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
  }

  /**
   * Authenticate with Superset API and obtain access token
   */
  private async authenticate(): Promise<void> {
    try {
      const response = await this.axiosInstance.post<SupersetLoginResponse>(
        "/api/v1/security/login",
        {
          username: this.config.username,
          password: this.config.password,
          provider: "db",
          refresh: true,
        }
      );

      this.accessToken = response.data.access_token;
      // Tokens typically expire after 1 hour, set expiry to 55 minutes for safety
      this.tokenExpiry = Date.now() + 55 * 60 * 1000;
    } catch (error) {
      const axiosError = error as AxiosError<SupersetApiError>;
      throw new Error(
        `Failed to authenticate with Superset: ${axiosError.response?.data?.message || axiosError.message}`
      );
    }
  }

  /**
   * Get list of all dashboards
   */
  async getDashboards(): Promise<SupersetDashboardListResponse> {
    try {
      const response =
        await this.axiosInstance.get<SupersetDashboardListResponse>(
          "/api/v1/dashboard/"
        );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<SupersetApiError>;
      throw new Error(
        `Failed to fetch dashboards: ${axiosError.response?.data?.message || axiosError.message}`
      );
    }
  }

  /**
   * Get a specific dashboard by ID
   */
  async getDashboard(id: number) {
    try {
      const response = await this.axiosInstance.get(`/api/v1/dashboard/${id}`);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<SupersetApiError>;
      throw new Error(
        `Failed to fetch dashboard ${id}: ${axiosError.response?.data?.message || axiosError.message}`
      );
    }
  }

  /**
   * Check if client is properly configured
   */
  isConfigured(): boolean {
    return !!(
      this.config.baseUrl &&
      this.config.username &&
      this.config.password
    );
  }
}
