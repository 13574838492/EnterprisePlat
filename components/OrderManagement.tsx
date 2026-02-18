
import React, { useState } from 'react';

interface Order {
  id: string;
  customer: string;
  type: string;
  progress: number;
  status: string;
  manager: string;
  time: string;
}

const orders: Order[] = [
  { id: 'ORD-20231024-001', customer: '阿里巴巴(中国)网络技术有限公司', type: '专线', progress: 75, status: '施工中 - 光缆铺设', manager: '张立明', time: '2023-10-24 14:20' },
  { id: 'ORD-20231024-005', customer: '华为技术有限公司', type: '云', progress: 20, status: '处理中 - 资源校验', manager: '李思源', time: '2023-10-24 16:45' },
  { id: 'ORD-20231023-012', customer: '腾讯科技(深圳)有限公司', type: '5G专网', progress: 100, status: '已完成 - 业务交付', manager: '王志强', time: '2023-10-23 09:12' },
  { id: 'ORD-20231022-098', customer: '亚信科技', type: '专线', progress: 5, status: '待受理 - 系统录入', manager: '赵敏', time: '2023-10-22 18:30' },
];

const OrderManagement: React.FC = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const closeDrawer = () => setSelectedOrder(null);

  return (
    <div className="relative space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">订单管理</h2>
        <p className="text-slate-500 text-sm mt-1">管理并跟踪所有政企客户订单进度及业务状态</p>
      </div>

      {/* Status Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: '待受理', value: '12', change: '+2', color: 'primary' },
          { label: '处理中', value: '24', change: '+5', color: 'blue' },
          { label: '施工中', value: '18', change: '-1', color: 'amber' },
          { label: '待开通', value: '9', change: '+3', color: 'indigo' },
          { label: '已完成', value: '142', change: '+12', color: 'emerald' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-primary/30 transition-all cursor-pointer group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm font-medium text-slate-500">{item.label}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold bg-${item.color === 'primary' ? 'purple-50' : item.color + '-50'} text-${item.color === 'primary' ? 'primary' : item.color + '-600'}`}>{item.change}</span>
            </div>
            <div className="text-3xl font-black text-slate-900 group-hover:text-primary transition-colors">{item.value}</div>
            <div className="mt-3 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
               <div className={`h-full bg-${item.color === 'primary' ? 'primary' : item.color + '-500'} w-1/3`}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 items-end">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">订单查询</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-slate-50 border-slate-200 rounded-lg text-sm focus:ring-primary focus:border-primary transition-all" placeholder="订单号/客户名称" type="text" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">业务类型</label>
            <select className="w-full px-4 py-2 bg-slate-50 border-slate-200 rounded-lg text-sm focus:ring-primary focus:border-primary">
              <option>全部业务</option>
              <option>专线</option>
              <option>云</option>
              <option>5G专网</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">订单状态</label>
            <select className="w-full px-4 py-2 bg-slate-50 border-slate-200 rounded-lg text-sm focus:ring-primary focus:border-primary">
              <option>全部状态</option>
              <option>待受理</option>
              <option>处理中</option>
              <option>施工中</option>
            </select>
          </div>
          <div className="flex gap-2 lg:col-span-2">
            <button className="flex-1 bg-primary text-white py-2 px-6 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-md shadow-primary/20">查询</button>
            <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
              <span className="material-symbols-outlined text-lg">restart_alt</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-bold text-slate-800">订单列表</h3>
          <div className="flex gap-2">
            <button className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg border border-primary/20 hover:bg-primary/5">导出数据</button>
            <button className="text-xs font-bold text-white bg-primary px-3 py-1.5 rounded-lg hover:bg-primary/90 flex items-center gap-1 shadow-sm">
              <span className="material-symbols-outlined text-sm">add</span>新建订单
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-6 py-4">订单编号</th>
                <th className="px-6 py-4">客户名称</th>
                <th className="px-6 py-4">业务类型</th>
                <th className="px-6 py-4">当前进度</th>
                <th className="px-6 py-4">负责人</th>
                <th className="px-6 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4"><span className="text-xs font-black text-slate-800">{order.id}</span></td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{order.customer}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center justify-center w-8 h-12 rounded-full bg-primary/10 border border-primary/20">
                      <span className="text-[10px] font-black text-primary leading-tight text-center">{order.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 min-w-[200px]">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{width: `${order.progress}%`}}></div>
                      </div>
                      <span className="text-[10px] font-black text-slate-600">{order.progress}%</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1 font-medium">{order.status}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-black text-primary">{order.manager[0]}</div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-600">{order.manager}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="text-primary font-black text-xs hover:underline uppercase tracking-widest leading-tight block w-full text-right"
                    >
                      详<br/>情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex justify-between items-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">显示 1 到 4 条，共 205 条记录</span>
          <div className="flex gap-1">
             {[1, 2, 3, '...', 21].map((p, i) => (
               <button key={i} className={`w-8 h-8 rounded text-[10px] font-black transition-all ${p === 1 ? 'bg-primary text-white shadow-md' : 'border border-slate-200 text-slate-400 hover:bg-white'}`}>
                 {p}
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Side Detail Drawer */}
      <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${selectedOrder ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={closeDrawer}></div>
        <div className={`absolute top-0 right-0 h-full w-full max-w-xl bg-white shadow-2xl transition-transform duration-500 transform ${selectedOrder ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
          {selectedOrder && (
            <>
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <div>
                  <h3 className="text-lg font-black text-slate-900">{selectedOrder.id}</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">订单详情面板</p>
                </div>
                <button onClick={closeDrawer} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-200 transition-colors text-slate-400">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-10">
                {/* Section: Customer Info */}
                <section>
                  <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4 border-b border-primary/10 pb-2">客户基本信息</h4>
                  <div className="grid grid-cols-2 gap-y-6">
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">客户全称</p>
                      <p className="text-sm font-bold text-slate-800">{selectedOrder.customer}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">业务类型</p>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-primary/5 text-primary text-[10px] font-black border border-primary/10">{selectedOrder.type}</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">客户经理</p>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[8px] font-black text-slate-600">{selectedOrder.manager[0]}</div>
                        <p className="text-sm font-bold text-slate-800">{selectedOrder.manager}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">更新时间</p>
                      <p className="text-sm font-bold text-slate-800">{selectedOrder.time}</p>
                    </div>
                  </div>
                </section>

                {/* Section: Progress */}
                <section>
                  <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4 border-b border-primary/10 pb-2">业务交付进度</h4>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <p className="text-xs font-black text-slate-800">{selectedOrder.status}</p>
                        <p className="text-[10px] text-slate-400 font-medium mt-1">预计交付日期: 2024-06-15</p>
                      </div>
                      <span className="text-2xl font-black text-primary">{selectedOrder.progress}%</span>
                    </div>
                    <div className="h-3 w-full bg-white rounded-full overflow-hidden border border-slate-200">
                      <div className="h-full bg-primary transition-all duration-1000 shadow-[0_0_15px_rgba(132,0,209,0.3)]" style={{width: `${selectedOrder.progress}%`}}></div>
                    </div>
                  </div>
                </section>

                {/* Section: Milestones */}
                <section>
                  <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-6 border-b border-primary/10 pb-2">项目里程碑</h4>
                  <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-100">
                    {[
                      { title: '合同签署与立项', date: '2023-10-22', status: 'completed' },
                      { title: '现场勘察与资源核查', date: '2023-10-24', status: 'completed' },
                      { title: '物理链路铺设与光缆调通', date: '进行中', status: 'current' },
                      { title: '设备安装与联调', date: '预计10-30', status: 'pending' },
                      { title: '业务正式开通与交付', date: '预计11-05', status: 'pending' },
                    ].map((step, i) => (
                      <div key={i} className="flex gap-4 relative pl-8">
                        <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center transition-all ${
                          step.status === 'completed' ? 'bg-success text-white' : 
                          step.status === 'current' ? 'bg-primary text-white scale-110' : 
                          'bg-slate-200 text-slate-400'
                        }`}>
                          {step.status === 'completed' ? (
                            <span className="material-symbols-outlined text-xs font-bold">check</span>
                          ) : (
                            <span className="text-[8px] font-black">{i + 1}</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm font-bold ${step.status === 'pending' ? 'text-slate-400' : 'text-slate-800'}`}>{step.title}</p>
                          <p className="text-[10px] text-slate-400 font-bold mt-1 tracking-wider uppercase">{step.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section: Tech Specs */}
                <section>
                  <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4 border-b border-primary/10 pb-2">技术参数详情</h4>
                  <div className="bg-slate-900 rounded-2xl p-6 text-slate-300 font-mono text-xs leading-relaxed">
                    <p className="text-success mb-2">// 业务配置 JSON 映射</p>
                    <p>{"{"}</p>
                    <div className="pl-4 space-y-1">
                      <p><span className="text-primary">"bandwidth"</span>: <span className="text-amber-400">"1Gbps Dedicated"</span>,</p>
                      <p><span className="text-primary">"vlan_id"</span>: <span className="text-amber-400">1024</span>,</p>
                      <p><span className="text-primary">"interface"</span>: <span className="text-amber-400">"SFP+ Single-Mode"</span>,</p>
                      <p><span className="text-primary">"qos_policy"</span>: <span className="text-amber-400">"Platinum-Grade-01"</span>,</p>
                      <p><span className="text-primary">"ipv4_blocks"</span>: <span className="text-amber-400">["210.12.34.0/29"]</span></p>
                    </div>
                    <p>{"}"}</p>
                  </div>
                </section>
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
                <button className="flex-1 bg-primary text-white py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-opacity-90 shadow-lg shadow-primary/20 transition-all">修改订单信息</button>
                <button className="px-6 py-3 border border-slate-200 rounded-xl font-black text-xs uppercase tracking-widest text-slate-600 hover:bg-slate-200 transition-all">催办进度</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;
