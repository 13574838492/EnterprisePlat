
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: ViewType.DASHBOARD, label: '看板', icon: 'dashboard' },
    { id: ViewType.ORDERS, label: '订单管理', icon: 'assignment' },
    { id: ViewType.CUSTOMER_PANORAMA, label: '客户全景', icon: 'group' },
    { id: ViewType.MONITORING, label: '资源监控', icon: 'monitoring' },
    { id: ViewType.REPORTS, label: '分析报告', icon: 'description' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white">
          <span className="material-symbols-outlined text-2xl">hub</span>
        </div>
        <div>
          <h1 className="text-sm font-bold text-slate-800 leading-tight">中国移动</h1>
          <p className="text-[10px] text-primary font-bold tracking-wider">政企运营平台</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
              currentView === item.id
                ? 'bg-primary/10 text-primary font-bold border-l-4 border-primary'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className={`material-symbols-outlined ${currentView === item.id ? 'fill-1' : ''}`}>
              {item.icon}
            </span>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer mb-4">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
             <img src="https://picsum.photos/id/64/100/100" alt="avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-800 truncate">王建国</p>
            <p className="text-[10px] text-slate-500 truncate">高级运营经理</p>
          </div>
          <span className="material-symbols-outlined text-slate-400 text-sm">logout</span>
        </div>
        <button className="w-full bg-primary text-white py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all">
          <span className="material-symbols-outlined text-sm">download</span>
          导出数据报告
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
