

import { useState } from "react";
import { Plus } from "lucide-react";
import { Header } from "@/components/layout/header";
import { AssetTable } from "@/components/asset-table";
import { AssetFormModal } from "@/components/asset-form-modal";
import { Button } from "@/components/ui/button";

export default function Assets() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddAsset = () => {
    setIsAddModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--app-background)]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Asset Management</h2>
              <p className="text-gray-600 mt-1">Manage all your IT assets, add new ones, and track modifications</p>
            </div>
            <Button
              onClick={handleAddAsset}
              className="mt-4 md:mt-0 bg-primary hover:bg-primary-dark text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Asset
            </Button>
          </div>
        </div>

        {/* Asset Management Section */}
        <AssetTable onAddAsset={handleAddAsset} />

        {/* Add Asset Modal */}
        <AssetFormModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
        />
      </main>
    </div>
  );
}

