import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import type { Route } from "./+types/dashboard.$id";
import { createSupersetService } from "../lib/superset/service";
import type { SupersetDashboard } from "../lib/superset/types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard Details" },
    {
      name: "description",
      content: "View dashboard details and charts",
    },
  ];
}

export default function DashboardDetail() {
  const { id } = useParams<{ id: string }>();
  const [dashboard, setDashboard] = useState<SupersetDashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      if (!id) {
        setError("Dashboard ID is required");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const service = createSupersetService();
        const dashboardId = parseInt(id, 10);
        if (isNaN(dashboardId)) {
          throw new Error("Invalid dashboard ID");
        }
        const data = await service.getDashboardById(dashboardId);
        setDashboard(data);
      } catch (err) {
        console.error("Error loading dashboard:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load dashboard"
        );
        setDashboard(null);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-8">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Dashboards
        </Link>

        {loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Loading dashboard...
            </p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-800 dark:text-red-200 font-semibold">
              Error
            </p>
            <p className="text-red-600 dark:text-red-300 text-sm mt-1">
              {error}
            </p>
          </div>
        )}

        {!loading && dashboard && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Header */}
            <div className="p-8 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {dashboard.dashboard_title}
                  </h1>
                  {dashboard.description && (
                    <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
                      {dashboard.description}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    {dashboard.changed_by_name && (
                      <span>
                        Last updated by{" "}
                        <span className="font-semibold text-gray-700 dark:text-gray-300">
                          {dashboard.changed_by_name}
                        </span>
                      </span>
                    )}
                    {dashboard.changed_on_delta_humanized && (
                      <span>{dashboard.changed_on_delta_humanized}</span>
                    )}
                    {dashboard.published !== undefined && (
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          dashboard.published
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {dashboard.published ? "Published" : "Draft"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            {dashboard.charts && dashboard.charts.length > 0 && (
              <div className="p-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Charts ({dashboard.charts.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dashboard.charts.map((chart) => (
                    <div
                      key={chart.id}
                      className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-6 h-6 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {chart.chart_name}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Chart ID: {chart.id}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags Section */}
            {dashboard.tags && dashboard.tags.length > 0 && (
              <div className="px-8 pb-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {dashboard.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Owners Section */}
            {dashboard.owners && dashboard.owners.length > 0 && (
              <div className="px-8 pb-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Owners
                </h2>
                <div className="flex flex-wrap gap-4">
                  {dashboard.owners.map((owner) => (
                    <div
                      key={owner.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg"
                    >
                      <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {owner.first_name?.[0] ||
                            owner.username[0].toUpperCase()}
                          {owner.last_name?.[0] || ""}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {owner.first_name && owner.last_name
                            ? `${owner.first_name} ${owner.last_name}`
                            : owner.username}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          @{owner.username}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
