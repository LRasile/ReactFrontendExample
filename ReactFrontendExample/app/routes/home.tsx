import { useState, useEffect } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/home";
import { createSupersetService } from "../lib/superset/service";
import type { SupersetDashboard } from "../lib/superset/types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Superset Dashboards" },
    {
      name: "description",
      content: "View and manage your Superset dashboards",
    },
  ];
}

export default function Home() {
  const [dashboards, setDashboards] = useState<SupersetDashboard[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboards() {
      try {
        setLoading(true);
        setError(null);
        const service = createSupersetService();
        const data = await service.getAllDashboards();
        console.log("Loaded dashboards:", data);
        setDashboards(data);
      } catch (err) {
        console.error("Error loading dashboards:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load dashboards"
        );
        setDashboards([]);
      } finally {
        setLoading(false);
      }
    }

    loadDashboards();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Superset Dashboards
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Browse and access your analytics dashboards
          </p>
        </header>

        {loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Loading dashboards...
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
            <p className="text-red-600 dark:text-red-300 text-sm mt-2">
              Please check your Superset configuration and credentials.
            </p>
          </div>
        )}

        {!loading && !error && dashboards.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No dashboards found.
            </p>
          </div>
        )}

        {!loading && dashboards.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dashboards.map((dashboard) => (
              <DashboardTile key={dashboard.id} dashboard={dashboard} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface DashboardTileProps {
  dashboard: SupersetDashboard;
}

function DashboardTile({ dashboard }: DashboardTileProps) {
  const dashboardUrl = dashboard.url;
  const isExternalUrl =
    dashboardUrl?.startsWith("http") || dashboardUrl?.startsWith("//");

  const tileContent = (
    <>
      {dashboard.thumbnail_url ? (
        <div className="aspect-video bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <img
            src={dashboard.thumbnail_url}
            alt={dashboard.dashboard_title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
      ) : (
        <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 dark:from-blue-600 dark:to-purple-700 flex items-center justify-center">
          <svg
            className="w-16 h-16 text-white opacity-80"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        </div>
      )}

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {dashboard.dashboard_title}
        </h3>

        {dashboard.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
            {dashboard.description}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
          {dashboard.charts && dashboard.charts.length > 0 && (
            <span className="flex items-center gap-1">
              <svg
                className="w-4 h-4"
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
              {dashboard.charts.length} chart
              {dashboard.charts.length !== 1 ? "s" : ""}
            </span>
          )}

          {dashboard.changed_on_delta_humanized && (
            <span>{dashboard.changed_on_delta_humanized}</span>
          )}
        </div>

        {dashboard.tags && dashboard.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {dashboard.tags.slice(0, 3).map((tag) => (
              <span
                key={tag.id}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
              >
                {tag.name}
              </span>
            ))}
            {dashboard.tags.length > 3 && (
              <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                +{dashboard.tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </>
  );

  // If it's an external URL (Superset instance), open in new tab
  if (isExternalUrl && dashboardUrl) {
    return (
      <a
        href={dashboardUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden border border-gray-200 dark:border-gray-700 group"
      >
        {tileContent}
      </a>
    );
  }

  // Use React Router Link for internal navigation to dashboard detail page
  return (
    <Link
      to={`/dashboard/${dashboard.id}`}
      className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden border border-gray-200 dark:border-gray-700 group"
    >
      {tileContent}
    </Link>
  );
}
