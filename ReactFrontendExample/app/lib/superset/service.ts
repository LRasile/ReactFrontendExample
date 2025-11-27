import { SupersetApiClient, type SupersetConfig } from "./index";
import { supersetConfig } from "./config";
import type { SupersetDashboard } from "./types";

/**
 * Service layer for Superset operations
 * This provides a higher-level interface for the API client
 */
export class SupersetService {
  private client: SupersetApiClient | null = null;
  private config: SupersetConfig;

  constructor(config: SupersetConfig) {
    this.config = config;
    // Don't create client immediately - only when needed for real API calls
  }

  /**
   * Get the API client (lazy initialization)
   */
  private getClient(): SupersetApiClient {
    if (!this.client) {
      this.client = new SupersetApiClient(this.config);
    }
    return this.client;
  }

  /**
   * Get all dashboards
   */
  async getAllDashboards(): Promise<SupersetDashboard[]> {
    // TODO: Uncomment when ready to use actual API
    // const response = await this.getClient().getDashboards();
    // return response.result || [];

    // Mock data for development/testing
    // Return mock data immediately
    return [
      {
        id: 1,
        dashboard_title: "Sales Performance Dashboard",
        slug: "sales-performance",
        published: true,
        url: "/superset/dashboard/sales-performance/",
        changed_by: "admin",
        changed_by_name: "Admin User",
        changed_on: "2024-01-15T10:30:00Z",
        changed_on_delta_humanized: "2 days ago",
        description:
          "Comprehensive overview of sales metrics, revenue trends, and performance indicators",
        charts: [
          { id: 101, chart_name: "Monthly Revenue" },
          { id: 102, chart_name: "Sales by Region" },
          { id: 103, chart_name: "Top Products" },
        ],
        tags: [
          { id: 1, name: "Sales", type: "custom" },
          { id: 2, name: "Revenue", type: "custom" },
        ],
        owners: [
          {
            id: 1,
            username: "admin",
            first_name: "Admin",
            last_name: "User",
          },
        ],
      },
      {
        id: 2,
        dashboard_title: "Marketing Analytics",
        slug: "marketing-analytics",
        published: true,
        url: "/superset/dashboard/marketing-analytics/",
        changed_by: "marketing_team",
        changed_by_name: "Marketing Team",
        changed_on: "2024-01-14T14:20:00Z",
        changed_on_delta_humanized: "3 days ago",
        description:
          "Track marketing campaigns, user engagement, and conversion rates",
        charts: [
          { id: 201, chart_name: "Campaign Performance" },
          { id: 202, chart_name: "User Engagement" },
          { id: 203, chart_name: "Conversion Funnel" },
          { id: 204, chart_name: "Channel Attribution" },
        ],
        tags: [
          { id: 3, name: "Marketing", type: "custom" },
          { id: 4, name: "Analytics", type: "custom" },
        ],
      },
      {
        id: 3,
        dashboard_title: "Operations Dashboard",
        slug: "operations",
        published: true,
        url: "/superset/dashboard/operations/",
        changed_by: "ops_manager",
        changed_by_name: "Operations Manager",
        changed_on: "2024-01-13T09:15:00Z",
        changed_on_delta_humanized: "4 days ago",
        description:
          "Monitor system performance, resource utilization, and operational metrics",
        charts: [
          { id: 301, chart_name: "Server Load" },
          { id: 302, chart_name: "Response Times" },
        ],
        tags: [
          { id: 5, name: "Operations", type: "custom" },
          { id: 6, name: "Infrastructure", type: "custom" },
        ],
      },
      {
        id: 4,
        dashboard_title: "Customer Insights",
        slug: "customer-insights",
        published: false,
        url: "/superset/dashboard/customer-insights/",
        changed_by: "analyst",
        changed_by_name: "Data Analyst",
        changed_on: "2024-01-16T11:45:00Z",
        changed_on_delta_humanized: "1 day ago",
        description:
          "Deep dive into customer behavior, segmentation, and lifetime value analysis",
        charts: [
          { id: 401, chart_name: "Customer Segments" },
          { id: 402, chart_name: "Lifetime Value" },
          { id: 403, chart_name: "Churn Analysis" },
          { id: 404, chart_name: "Purchase Patterns" },
          { id: 405, chart_name: "Geographic Distribution" },
        ],
        tags: [
          { id: 7, name: "Customers", type: "custom" },
          { id: 8, name: "Analytics", type: "custom" },
        ],
      },
      {
        id: 5,
        dashboard_title: "Financial Overview",
        slug: "financial-overview",
        published: true,
        url: "/superset/dashboard/financial-overview/",
        changed_by: "finance",
        changed_by_name: "Finance Team",
        changed_on: "2024-01-12T16:30:00Z",
        changed_on_delta_humanized: "5 days ago",
        description:
          "Financial metrics, expenses, profit margins, and budget tracking",
        charts: [
          { id: 501, chart_name: "Profit & Loss" },
          { id: 502, chart_name: "Expense Breakdown" },
          { id: 503, chart_name: "Budget vs Actual" },
        ],
        tags: [{ id: 9, name: "Finance", type: "custom" }],
      },
      {
        id: 6,
        dashboard_title: "Product Performance",
        slug: "product-performance",
        published: true,
        url: "/superset/dashboard/product-performance/",
        changed_by: "product_manager",
        changed_by_name: "Product Manager",
        changed_on: "2024-01-11T13:20:00Z",
        changed_on_delta_humanized: "6 days ago",
        description:
          "Track product usage, features, and user satisfaction metrics",
        charts: [
          { id: 601, chart_name: "Feature Usage" },
          { id: 602, chart_name: "User Satisfaction" },
        ],
        tags: [{ id: 10, name: "Product", type: "custom" }],
      },
    ];
  }

  /**
   * Get published dashboards only
   */
  async getPublishedDashboards(): Promise<SupersetDashboard[]> {
    const dashboards = await this.getAllDashboards();
    return dashboards.filter((dashboard) => dashboard.published !== false);
  }

  /**
   * Get dashboard by ID
   */
  async getDashboardById(id: number): Promise<SupersetDashboard> {
    // TODO: Uncomment when ready to use actual API
    // return await this.getClient().getDashboard(id);

    // Mock data - find dashboard by ID from mock list
    const dashboards = await this.getAllDashboards();
    const dashboard = dashboards.find((d) => d.id === id);

    if (!dashboard) {
      throw new Error(`Dashboard with id ${id} not found`);
    }

    return dashboard;
  }
}

/**
 * Get Superset configuration
 * Uses the config file or environment variables
 */
export function getSupersetConfig(): SupersetConfig {
  return supersetConfig;
}

/**
 * Create a SupersetService instance with default configuration
 */
export function createSupersetService(): SupersetService {
  return new SupersetService(getSupersetConfig());
}
