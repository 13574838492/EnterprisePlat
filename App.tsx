
import React, { useState } from 'react';
import { ViewType } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import OrderManagement from './components/OrderManagement';
import CustomerPanorama from './components/CustomerPanorama';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case ViewType.DASHBOARD:
        return <Dashboard />;
      case ViewType.ORDERS:
        return <OrderManagement />;
      case ViewType.CUSTOMER_PANORAMA:
        return <CustomerPanorama />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <p className="text-slate-400">该功能正在开发中...</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f7f5f8]">
      <Sidebar currentView={currentView} onNavigate={setCurrentView} />
      <div className="flex-1 ml-64 flex flex-col min-w-0">
        <Header />
        <main className="p-8 flex-1 overflow-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
