
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const pieData = [
  { name: '云网融合', value: 45, color: '#8400d1' },
  { name: '物联网', value: 25, color: '#b366e6' },
  { name: 'ICT项目', value: 30, color: '#dfcdea' },
];

const radarData = [
  { subject: '营收规模', A: 120, fullMark: 150 },
  { subject: '品牌影响力', A: 98, fullMark: 150 },
  { subject: '服务稳定性', A: 86, fullMark: 150 },
  { subject: '数字化潜能', A: 99, fullMark: 150 },
  { subject: '合规经营', A: 85, fullMark: 150 },
];

const timeline = [
  { date: '2023-10-24 14:30', title: '省级ICT二期项目 成功签约', desc: '合同总额 ¥2,400,000，包含云桌面与专线扩容服务。', tag: '签约', tagColor: 'emerald' },
  { date: '2023-10-20 09:15', title: '网络故障处理已闭环', desc: 'IDC机房光缆波动，已通过备用链路自动切换并修复。', tag: '运维', tagColor: 'blue' },
  { date: '2023-10-15 16:00', title: '定期客户拜访', desc: '与金融办主任沟通2024年数字化采购计划，意向明确。', tag: '沟通', tagColor: 'purple' },
  { date: '2023-10-08 11:20', title: '业务到期预警', desc: '12条互联网专线将于下月底到期，续约流程已发起。', tag: '预警', tagColor: 'orange' },
];

const CustomerPanorama: React.FC = () => {
  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <header className="flex justify-between items-start">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">某省金融投资控股集团</h2>
            <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border border-primary/20">战略客户</span>
          </div>
          <div className="flex items-center gap-6 text-xs font-bold text-slate-400">
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">category</span> 所属行业：金融服务</span>
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">verified_user</span> 信用等级：AAA</span>
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">person</span> 客户经理：姜春辉</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-black text-slate-600 hover:bg-slate-50 uppercase tracking-widest transition-all">客户动态</button>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-opacity-90 shadow-lg shadow-primary/20 transition-all">编辑画像</button>
        </div>
      </header>

      {/* Detail KPI Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: '年累计贡献', value: '¥12,450,000', trend: '+12.5%', color: 'emerald' },
          { label: '在网业务数', value: '156 个', trend: '+5.4%', color: 'emerald' },
          { label: '平均响应时长', value: '1.2 小时', trend: '-15.2%', color: 'orange' },
          { label: '流失风险', value: '极低', trend: null, color: 'primary' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{kpi.label}</p>
              {kpi.trend && (
                <span className={`text-[10px] font-black bg-${kpi.color}-50 text-${kpi.color}-600 px-1.5 py-0.5 rounded`}>{kpi.trend}</span>
              )}
            </div>
            <p className="text-2xl font-black text-slate-900">{kpi.value}</p>
            <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
               <div className={`bg-${kpi.color === 'primary' ? 'primary' : kpi.color + '-500'} h-full w-2/3 group-hover:w-full transition-all duration-1000`}></div>
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Business Distribution */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">pie_chart</span> 业务全景分布图
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
              <div className="h-48 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <p className="text-2xl font-black text-slate-800">100%</p>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">总业务覆盖</p>
                </div>
              </div>
              <div className="space-y-4">
                {pieData.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></span>
                      <span className="text-xs font-bold text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-black text-slate-800">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Radar Chart */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">hexagon</span> 客户价值雷达图
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#f1f5f9" />
                  <PolarAngleAxis dataKey="subject" tick={{fontSize: 10, fontWeight: 900, fill: '#64748b'}} />
                  <Radar name="客户价值" dataKey="A" stroke="#8400d1" strokeWidth={3} fill="#8400d1" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative">
          <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">timeline</span> 服务轨迹时间轴
          </h3>
          <div className="relative space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-100">
            {timeline.map((item, i) => (
              <div key={i} className="relative pl-8 group">
                <span className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm transition-all group-hover:scale-125 ${i === 0 ? 'bg-primary' : 'bg-slate-200'}`}></span>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold tracking-widest">{item.date}</p>
                  <p className="text-sm font-black text-slate-800 mt-1">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.desc}</p>
                  <span className={`mt-3 inline-block bg-${item.tagColor}-50 text-${item.tagColor}-600 text-[10px] font-black px-2 py-0.5 rounded border border-${item.tagColor}-100`}>{item.tag}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-3 text-slate-400 text-[10px] font-black uppercase tracking-widest border border-dashed border-slate-200 rounded-xl hover:border-primary hover:text-primary transition-all">
             查看更多历史轨迹
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerPanorama;
