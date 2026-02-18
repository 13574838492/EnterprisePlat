
export enum ViewType {
  DASHBOARD = 'DASHBOARD',
  ORDERS = 'ORDERS',
  CUSTOMER_PANORAMA = 'CUSTOMER_PANORAMA',
  MONITORING = 'MONITORING',
  REPORTS = 'REPORTS'
}

export interface Order {
  id: string;
  customerName: string;
  type: '专线' | '云' | '5G专网' | '物联网';
  progress: number;
  status: string;
  manager: string;
  updateTime: string;
}

export interface Project {
  name: string;
  manager: string;
  progress: number;
  status: '进行中' | '已完成' | '延期风险' | '交付中' | '起步阶段';
}

export interface KPIItem {
  label: string;
  value: string;
  trend: string;
  isPositive: boolean;
  type: 'money' | 'count' | 'percent' | 'status';
}
