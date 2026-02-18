
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '1月', value: 400 },
  { name: '3月', value: 300 },
  { name: '5月', value: 500 },
  { name: '7月', value: 450 },
  { name: '9月', value: 700 },
  { name: '11月', value: 650 },
  { name: '1月', value: 900 },
];

const projects = [
  { name: '上海通用云端迁移项目', manager: '李思源', progress: 75, status: '进行中' },
  { name: '广州南沙港5G自动化改造', manager: '陈志明', progress: 100, status: '已完成' },
  { name: '北京金融大厦宽带覆盖', manager: '赵敏', progress: 45, status: '延期风险' },
  { name: '全国高校数字图书馆系统', manager: '王海东', progress: 90, status: '交付中' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">政企运营全景看板</h2>
          <p className="text-sm text-slate-500">更新时间: 2024年5月20日 10:30:45</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
          <span className="material-symbols-outlined text-[18px]">add</span> 新建项目
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: '累计收入', value: '¥42.8M', trend: '+12.5%', color: 'text-success', icon: 'payments' },
          { label: '在建项目', value: '156个', trend: '-2.3%', color: 'text-warning', icon: 'foundation' },
          { label: '客户满意度', value: '98.5%', trend: '+0.5%', color: 'text-success', icon: 'thumb_up' },
          { label: '告警信息', value: '12条', trend: '+4条', color: 'text-warning', icon: 'warning' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-slate-500">{kpi.label}</span>
              <span className="material-symbols-outlined text-primary/60">{kpi.icon}</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-black text-slate-900">{kpi.value}</p>
                <p className={`text-xs font-bold mt-1 ${kpi.color}`}>{kpi.trend}</p>
              </div>
              <div className="h-8 w-16 bg-slate-50 rounded"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trend Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">月度营收增长趋势</h3>
            <div className="flex gap-4">
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full bg-primary"></span> 今年
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-200"></span> 去年
              </span>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8400d1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8400d1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#8400d1" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders Feed */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">最新订单</h3>
            <button className="text-xs font-bold text-primary hover:underline">查看全部</button>
          </div>
          <div className="space-y-6">
            {[
              { name: '中国银行-5G专网升级', price: '¥2,400,000', time: '刚刚', active: true },
              { name: '字节跳动-云机房扩容', price: '¥850,000', time: '10分钟前', active: false },
              { name: '北京市政府-智慧政务', price: '¥12,000,000', time: '45分钟前', active: false },
              { name: '京东集团-物联网接入', price: '¥420,000', time: '2小时前', active: false },
            ].map((order, i) => (
              <div key={i} className={`flex items-start gap-4 pl-4 border-l-2 ${order.active ? 'border-primary' : 'border-slate-100'}`}>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800">{order.name}</p>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">{order.time} · {order.price}</p>
                </div>
                {order.active && <span className="w-2 h-2 rounded-full bg-primary animate-pulse mt-1.5"></span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Table & Regional Ranking */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900">重点项目进度概览</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                <tr>
                  <th className="px-6 py-4">项目名称</th>
                  <th className="px-6 py-4">负责人</th>
                  <th className="px-6 py-4">进度</th>
                  <th className="px-6 py-4 text-right">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projects.map((p, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-700 text-sm">{p.name}</td>
                    <td className="px-6 py-4 text-slate-500 text-sm">{p.manager}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-24 rounded-full bg-slate-100 overflow-hidden">
                          <div className={`h-full rounded-full ${p.progress === 100 ? 'bg-success' : 'bg-primary'}`} style={{width: `${p.progress}%`}}></div>
                        </div>
                        <span className="text-xs font-bold text-slate-600">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.status === '已完成' ? 'bg-success/10 text-success' : 
                        p.status === '延期风险' ? 'bg-warning/10 text-warning' : 
                        'bg-primary/10 text-primary'
                      }`}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">区域业务量排行</h3>
          <div className="space-y-6">
            {[
              { label: '北京', count: '1,245 单', width: '92%' },
              { label: '上海', count: '1,120 单', width: '84%' },
              { label: '广州', count: '980 单', width: '72%' },
              { label: '深圳', count: '950 单', width: '68%' },
              { label: '成都', count: '640 单', width: '45%' },
            ].map((reg, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs font-bold text-slate-600 mb-2">
                  <span>{reg.label}</span>
                  <span>{reg.count}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{width: reg.width}}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-primary/5 rounded-xl text-[10px] text-slate-500 leading-relaxed text-center">
             <span className="material-symbols-outlined text-[14px] inline-block align-middle mr-1">info</span>
             数据反映了过去30天内各一级分公司的正式签约量。
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
