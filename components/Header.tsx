
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md px-8">
      <div className="flex items-center gap-8">
        <div className="relative hidden sm:block">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </span>
          <input
            className="h-10 w-72 rounded-lg border-none bg-slate-100 pl-10 text-sm focus:ring-2 focus:ring-primary transition-all"
            placeholder="搜索项目、订单或客户..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-warning rounded-full ring-2 ring-white"></span>
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 text-slate-600">
          <span className="material-symbols-outlined">help</span>
        </button>
        <div className="h-8 w-px bg-slate-200 mx-2"></div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700">系统管理员</span>
          <span className="material-symbols-outlined text-slate-400">expand_more</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
