
import { Header } from "@/components/layout/header";

export default function Settings() {
  return (
    <div className="min-h-screen bg-[var(--app-background)]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
          <p className="text-gray-600 mt-1">Configure your application settings</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500">Settings page content will go here.</p>
        </div>
      </main>
    </div>
  );
}
