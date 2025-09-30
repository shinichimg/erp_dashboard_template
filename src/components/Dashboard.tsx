import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import OverviewCards from './OverviewCards';
import RevenueChart from './charts/RevenueChart';
import InventoryChart from './charts/InventoryChart';
import SalesTable from './tables/SalesTable';
import PurchaseOrdersTable from './tables/PurchaseOrdersTable';
import SuppliersTable from './tables/SuppliersTable';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <OverviewCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RevenueChart />
              <InventoryChart />
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <SalesTable />
              <PurchaseOrdersTable />
            </div>
          </div>
        );
      case 'inventory':
        return (
          <div className="space-y-6">
            <InventoryChart />
            <SuppliersTable />
          </div>
        );
      case 'sales':
        return (
          <div className="space-y-6">
            <RevenueChart />
            <SalesTable />
          </div>
        );
      case 'purchases':
        return (
          <div className="space-y-6">
            <PurchaseOrdersTable />
            <SuppliersTable />
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            <OverviewCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RevenueChart />
              <InventoryChart />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
