import { useQuery } from "@tanstack/react-query";
import { Laptop, CheckCircle, Gavel, XCircle } from "lucide-react";

interface StatsData {
  totalAssets: number;
  activeAssets: number;
  maintenanceAssets: number;
  inactiveAssets: number;
}

export function StatsCards() {
  const { data: stats, isLoading } = useQuery<StatsData>({
    queryKey: ["/api/assets/stats/overview"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-surface rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
              </div>
              <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
            </div>
            <div className="flex items-center mt-4">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const activePercentage = stats.totalAssets > 0 ? (stats.activeAssets / stats.totalAssets * 100).toFixed(1) : "0.0";
  const maintenancePercentage = stats.totalAssets > 0 ? (stats.maintenanceAssets / stats.totalAssets * 100).toFixed(1) : "0.0";
  const inactivePercentage = stats.totalAssets > 0 ? (stats.inactiveAssets / stats.totalAssets * 100).toFixed(1) : "0.0";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Assets */}
      <div className="bg-surface rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Assets</p>
            <p className="text-3xl font-bold text-gray-900">{stats.totalAssets}</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Laptop className="text-primary text-xl h-6 w-6" />
          </div>
        </div>
        <div className="flex items-center mt-4 text-sm">
          <span className="text-success font-medium">+12%</span>
          <span className="text-gray-600 ml-2">from last month</span>
        </div>
      </div>

      {/* Active Assets */}
      <div className="bg-surface rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Active</p>
            <p className="text-3xl font-bold text-success">{stats.activeAssets}</p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="text-success text-xl h-6 w-6" />
          </div>
        </div>
        <div className="flex items-center mt-4 text-sm">
          <span className="text-success font-medium">{activePercentage}%</span>
          <span className="text-gray-600 ml-2">of total assets</span>
        </div>
      </div>

      {/* Under Maintenance */}
      <div className="bg-surface rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Under Maintenance</p>
            <p className="text-3xl font-bold text-warning">{stats.maintenanceAssets}</p>
          </div>
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
            <Gavel className="text-warning text-xl h-6 w-6" />
          </div>
        </div>
        <div className="flex items-center mt-4 text-sm">
          <span className="text-warning font-medium">{maintenancePercentage}%</span>
          <span className="text-gray-600 ml-2">of total assets</span>
        </div>
      </div>

      {/* Inactive Assets */}
      <div className="bg-surface rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Inactive</p>
            <p className="text-3xl font-bold text-error">{stats.inactiveAssets}</p>
          </div>
          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <XCircle className="text-error text-xl h-6 w-6" />
          </div>
        </div>
        <div className="flex items-center mt-4 text-sm">
          <span className="text-error font-medium">{inactivePercentage}%</span>
          <span className="text-gray-600 ml-2">of total assets</span>
        </div>
      </div>
    </div>
  );
}
